// 疆域切片的校勘与输出：逐条执行 borders_fixes.mjs 里的修正，写成 TopoJSON。
// 全量构建（build_borders.mjs）与就地增补（patch_borders.mjs）共用
import fs from 'node:fs';
import path from 'node:path';
import mapshaper from 'mapshaper';
import { geoContains } from 'd3-geo';
import { feature as topoFeature } from 'topojson-client';
import { toMulti, isEmpty, union, difference, intersection, maskFromLine, boxMask, bbox, boxesOverlap, areaKm2, labelAnchor, baseProjection, interiorPoint } from './geo_ops.mjs';

export const SIMPLIFY_INTERVAL_M = 5000;
const MIN_PART_KM2 = 30;
const projection = baseProjection();

// Natural Earth 图层：补绘用的陆地轮廓（1:50m，与底图同源）、争议地区、中国视角的国界
let earthDir = '';
export const useEarth = (dir) => (earthDir = dir);
const readEarth = (name) => JSON.parse(fs.readFileSync(path.join(earthDir, `${name}.geojson`), 'utf8'));

export async function runMapshaper(cmd, input) {
  const out = await mapshaper.applyCommands(cmd, input);
  const key = Object.keys(out)[0];
  return JSON.parse(out[key].toString());
}

export const cloneFeats = (feats) => new Map([...feats].map(([k, v]) => [k, { ...v }]));

export function put(feats, name, geom, template = {}) {
  if (isEmpty(geom)) return;
  const existing = feats.get(name);
  if (existing) {
    existing.geom = union(existing.geom, geom);
    existing.fixed = true;
    return;
  }
  feats.set(name, { subj: null, prec: 1, ...template, name, geom, fixed: true });
}

export function rename(feats, from, to) {
  const f = feats.get(from);
  if (!f) return false;
  feats.delete(from);
  put(feats, to, f.geom, { subj: f.subj, prec: f.prec });
  return true;
}

let landParts = null;
function landIn(ring) {
  landParts ??= readEarth('ne_50m_land').features.flatMap((f) => toMulti(f.geometry).map((poly) => ({ poly, box: bbox([poly]) })));
  const mask = [[ring]];
  const box = bbox(mask);
  const parts = landParts.filter((p) => boxesOverlap(p.box, box)).map((p) => p.poly);
  return parts.length ? intersection(parts, mask) : [];
}

// 中国主张的争议地区（Natural Earth 争议地区中由 admin 管辖、中国视角不承认的部分）
let disputed = null;
const disputedFeatures = () => (disputed ??= readEarth('ne_10m_admin_0_disputed_areas').features);
function disputedArea({ admin, box }) {
  return disputedFeatures()
    .filter((f) => f.properties.ADMIN === admin && f.properties.FCLASS_CN === 'Unrecognized')
    .flatMap((f) => toMulti(f.geometry))
    .filter((poly) => boxesOverlap(bbox([poly]), box));
}

// 划归范围取中国视角的中国轮廓在 box 内的部分，使争议地区与原数据边界之间的缝隙一并划入
let viewFeatures = null;
const loadView = () => (viewFeatures ??= readEarth('ne_10m_admin_0_countries_chn').features);
const claimCache = new Map();
function claimArea({ box }) {
  const key = box.join(',');
  if (!claimCache.has(key)) {
    const china = toMulti(loadView().find((f) => f.properties.ADM0_A3 === 'CHN').geometry);
    claimCache.set(key, intersection(china, boxMask(box)));
  }
  return claimCache.get(key);
}

// 中国视角数据中某点所属的国家名
const viewAdmin = (p) => loadView().find((f) => geoContains(f, p))?.properties.ADMIN;
const REMNANT_KM2 = 2000;
const VIEW_MIN_KM2 = 200;

// 从 geom 中扣除与之相邻的其他政权，只留下无人认领的空白
function blankPart(feats, geom, except) {
  const box = bbox(geom);
  const others = [...feats.values()].filter((f) => f.name !== except && boxesOverlap(bbox(f.geom), box)).map((f) => f.geom);
  return others.length ? difference(geom, ...others) : geom;
}

// 校勘记里“对象 / 结果”两栏的写法
export const describe = (fix) => ({
  target: fix.from || fix.target || fix.source_name || fix.land || fix.within,
  result: fix.to || fix.into || [fix.a, fix.b].filter(Boolean).join(' / ') || fix.name,
});

export const warn = (msg) => console.warn('  ⚠', msg);

// 对某一年的切片依次执行修正，返回实际生效的条目（写入 corrections.json）。
// raw、corrected 按年份给出其他切片的原貌与校勘后的样子，供 borrow 取用
export async function applyFixes(year, feats, fixes, { raw, corrected }) {
  const applied = [];
  for (const fix of fixes.filter((x) => x.year === year)) {
    let ok = true;
    if (fix.op === 'rename') ok = rename(feats, fix.from, fix.to);
    if (fix.op === 'drop') ok = feats.delete(fix.target);
    if (fix.op === 'merge') {
      const from = feats.get(fix.from);
      if (!from) ok = false;
      else {
        feats.delete(fix.from);
        put(feats, fix.into, from.geom);
      }
    }
    if (fix.op === 'splitByLine') {
      const target = feats.get(fix.target);
      if (!target) ok = false;
      else {
        const mask = fix.box ? boxMask(fix.box) : maskFromLine(fix.line, fix.side);
        const partA = intersection(target.geom, mask);
        const partB = difference(target.geom, mask);
        feats.delete(fix.target);
        put(feats, fix.a, partA, { prec: 1 });
        put(feats, fix.b, partB, { prec: 1 });
      }
    }
    if (fix.op === 'borrow') {
      const donor = (await (fix.within ? raw : corrected)(fix.from)).get(fix.source_name);
      const within = fix.within && feats.get(fix.within);
      if (!donor || (fix.within && !within)) ok = false;
      else if (within) {
        const shared = intersection(donor.geom, within.geom);
        const piece = fix.skip ? difference(shared, boxMask(fix.skip)) : shared;
        within.geom = difference(within.geom, piece);
        within.fixed = true;
        put(feats, fix.name, piece, { prec: 1, subj: fix.subject ?? null });
      } else put(feats, fix.name, blankPart(feats, donor.geom, fix.name), { prec: 1, subj: fix.subject ?? null });
    }
    // 中国视角数据中某国在 within 境内的部分改归 into；两套海岸线、边界线之间的碎片不算
    if (fix.op === 'view') {
      const within = feats.get(fix.within);
      const country = toMulti(loadView().find((f) => f.properties.ADM0_A3 === fix.country).geometry);
      const area = fix.box ? intersection(country, boxMask(fix.box)) : country;
      const piece = within ? intersection(within.geom, area).filter((poly) => areaKm2([poly]) >= VIEW_MIN_KM2) : [];
      if (isEmpty(piece)) ok = false;
      else {
        within.geom = difference(within.geom, piece);
        within.fixed = true;
        if (isEmpty(within.geom)) feats.delete(fix.within);
        put(feats, fix.into, piece, { prec: fix.prec ?? 3 });
      }
    }
    // 两国争议、归属未定的地区（Natural Earth 争议地区数据中的 parts）从实际控制各方划出单列；keep 的领土不动
    if (fix.op === 'contested') {
      const parts = new Set(fix.parts);
      const keep = feats.get(fix.keep);
      const all = union(...disputedFeatures().filter((f) => parts.has(f.properties.BRK_NAME)).map((f) => toMulti(f.geometry)));
      const area = keep ? difference(all, keep.geom) : all;
      const box = bbox(area);
      const holders = [...feats.values()].filter((f) => f !== keep && boxesOverlap(bbox(f.geom), box) && !isEmpty(intersection(f.geom, area)));
      for (const f of holders) {
        f.geom = difference(f.geom, area);
        f.fixed = true;
        // 两套数据边界不重合，与本体分离的碎块随该地区一并划出
        const bits = f.geom.filter((p) => boxesOverlap(bbox([p]), box) && areaKm2([p]) < REMNANT_KM2);
        f.geom = f.geom.filter((p) => !bits.includes(p));
        for (const p of bits) area.push(p);
      }
      if (!holders.length) ok = false;
      else put(feats, fix.into, union(area), { prec: 1 });
    }
    if (fix.op === 'claimLand') {
      const piece = blankPart(feats, landIn(fix.area), fix.into);
      if (isEmpty(piece)) ok = false;
      else put(feats, fix.into, piece, { prec: 1, subj: fix.subject ?? null });
    }
    // 按示意轮廓划定一地，不论原先属谁
    if (fix.op === 'draw') {
      const piece = landIn(fix.area);
      const box = bbox(piece);
      for (const f of [...feats.values()]) {
        if (f.name === fix.into || !boxesOverlap(bbox(f.geom), box) || isEmpty(intersection(f.geom, piece))) continue;
        f.geom = difference(f.geom, piece);
        f.fixed = true;
        if (isEmpty(f.geom)) feats.delete(f.name);
      }
      put(feats, fix.into, piece, { prec: 1, subj: fix.subject ?? null });
    }
    if (fix.op === 'transfer') {
      const area = claimArea(fix.claim);
      const held = disputedArea(fix.claim);
      const box = bbox(area);
      const pieces = [];
      const donors = [];
      for (const f of feats.has(fix.into) ? feats.values() : []) {
        if (f.name === fix.into || !boxesOverlap(bbox(f.geom), box) || isEmpty(intersection(f.geom, held))) continue;
        const piece = intersection(f.geom, area);
        if (isEmpty(piece)) continue;
        pieces.push(piece);
        donors.push(f);
        f.geom = difference(f.geom, area);
        f.fixed = true;
      }

      // 两套数据边界不重合，出让方会在划归范围边缘留下与本体分离的小块：按中国视角数据交给其实际所属的政权

      for (const f of donors) {
        for (const poly of f.geom.filter((p) => boxesOverlap(bbox([p]), box) && areaKm2([p]) < REMNANT_KM2)) {
          const owner = feats.get(viewAdmin(interiorPoint(poly)));
          if (!owner || owner === f) continue;
          f.geom = f.geom.filter((p) => p !== poly);
          put(feats, owner.name, [poly]);
        }
      }
      for (const f of [...feats.values()]) if (isEmpty(f.geom)) feats.delete(f.name);
      if (pieces.length === 0) ok = false;
      else put(feats, fix.into, union(...pieces), { prec: 1 });
    }
    const { target, result } = describe(fix);
    if (!ok) warn(`${year} ${fix.op} 未命中：${target}`);
    else applied.push({ year, op: fix.op, target, result, note: fix.note, noteEn: fix.noteEn, source: fix.source });
  }
  return applied;
}

// 合成切片：在 base 年份基础上执行移植、合并、删除、更名；corrected 按年份给出校勘后的切片
export async function buildSynthetic(def, corrected) {
  const feats = cloneFeats(await corrected(def.base));
  for (const step of def.steps) {
    if (step.op === 'transplant') {
      const donor = await corrected(step.donor);
      const keep = (step.keep || []).map((n) => feats.get(n)?.geom).filter(Boolean);
      const pieces = step.names.map((n) => {
        const f = donor.get(n);
        if (!f) warn(`合成 ${def.year} 移植未命中：${n}@${step.donor}`);
        return f ? { ...f, geom: difference(f.geom, ...keep) } : null;
      }).filter(Boolean);
      const transplanted = union(...pieces.map((p) => p.geom));
      for (const [name, f] of feats) {
        if ((step.keep || []).includes(name)) continue;
        f.geom = difference(f.geom, transplanted);
        if (isEmpty(f.geom)) feats.delete(name);
      }
      for (const p of pieces) feats.set(p.name, { ...p, fixed: true });
    }
    if (step.op === 'unionInto') {
      const geoms = step.names.map((n) => feats.get(n)?.geom).filter(Boolean);
      step.names.forEach((n) => feats.delete(n));
      put(feats, step.name, union(...geoms));
    }
    if (step.op === 'remove') step.names.forEach((n) => feats.delete(n));
    if (step.op === 'rename') rename(feats, step.from, step.to);
  }
  return feats;
}

export const syntheticMeta = (d) => ({ synthetic: true, base: d.base, note: d.note, noteEn: d.noteEn, source: d.source });
export const syntheticRecord = (d) => ({ year: d.year, op: 'synthetic', target: `基于 ${d.base} 年`, result: '合成切片', note: d.note, noteEn: d.noteEn, source: d.source });

// 输出：简化为 TopoJSON，计算面积与标注锚点
export async function writeSnapshot(outDir, year, feats, meta, { simplify = true } = {}) {
  const fc = { type: 'FeatureCollection', features: [] };
  for (const f of feats.values()) {
    const geom = f.geom.filter((poly) => areaKm2([poly]) >= MIN_PART_KM2 || f.geom.length === 1);
    if (isEmpty(geom)) continue;
    fc.features.push({ type: 'Feature', properties: { n: f.name, s: f.subj, p: f.prec, x: f.fixed ? 1 : 0 }, geometry: { type: 'MultiPolygon', coordinates: geom } });
  }
  const cmd = `-i in.json ${simplify ? `-simplify interval=${SIMPLIFY_INTERVAL_M} keep-shapes ` : ''}-rename-layers polities -o out.json format=topojson quantization=100000`;
  const topo = await runMapshaper(cmd, { 'in.json': JSON.stringify(fc) });
  // 坐标取整后缩没了的碎块不留
  topo.objects.polities.geometries = topo.objects.polities.geometries.filter((g) => g.type);
  const geoms = topo.objects.polities.geometries;
  const decoded = topoFeature(topo, topo.objects.polities).features;
  const stats = [];
  geoms.forEach((g, i) => {
    const multi = toMulti(decoded[i].geometry);
    const a = Math.round(areaKm2(multi));
    const anchor = labelAnchor(multi, projection);
    g.properties = { ...g.properties, a, ...(anchor ? { l: anchor.lonlat, r: anchor.r } : {}) };
    if (!g.properties.s) delete g.properties.s;
    if (!g.properties.x) delete g.properties.x;
    stats.push([g.properties.n, a]);
  });
  const file = `${year}.json`;
  fs.writeFileSync(path.join(outDir, file), JSON.stringify(topo));
  const size = fs.statSync(path.join(outDir, file)).size;
  console.log(`  ${String(year).padStart(7)}  ${geoms.length} 个政权  ${(size / 1024).toFixed(0)} KB${meta.synthetic ? '  [合成]' : ''}`);
  return { year, file, count: geoms.length, ...meta, stats };
}
