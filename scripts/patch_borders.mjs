// 就地增补疆域校勘：把 borders_fixes.mjs 里尚未记入 corrections.json 的修正，直接施加到已有切片上。
// 上游底图仍在更新，全量重建（build_borders.mjs）会牵动别处的边界；只想改几处时用这一条，未涉及的切片原样不动。
// 合成切片取自改动过的年份，或其定义有变，则一并重建
// 用法：node scripts/patch_borders.mjs <切片目录> <naturalearth 目录>
//       加 --notes：只改了说明或来源、没有动边界时，把新文字同步进 corrections.json，不碰切片
import fs from 'node:fs';
import path from 'node:path';
import { feature } from 'topojson-client';
import { fixes, synthetic, yearNames } from './borders_fixes.mjs';
import { applyFixes, buildSynthetic, cloneFeats, describe, rename, syntheticMeta, syntheticRecord, useEarth, writeSnapshot } from './lib/border_fixer.mjs';
import { toMulti } from './lib/geo_ops.mjs';

const [dir, earth] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!dir || !earth) {
  console.error('用法：node scripts/patch_borders.mjs <切片目录> <naturalearth 目录>');
  process.exit(1);
}
useEarth(earth);
const read = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const index = read('index.json');
const corrections = read('corrections.json');

// 年份、操作、对象、结果都相同即为同一条修正；同一键下有数条时按先后对应
if (process.argv.includes('--notes')) {
  const idOf = (c) => [c.year, c.op, c.target, c.result].join('|');
  const queue = new Map();
  for (const f of fixes) {
    const { target, result } = describe(f);
    const id = idOf({ year: f.year, op: f.op, target, result });
    queue.set(id, [...(queue.get(id) ?? []), f]);
  }
  let changed = 0;
  for (const c of corrections) {
    const f = queue.get(idOf(c))?.shift();
    if (!f || (f.note === c.note && f.noteEn === c.noteEn && f.source === c.source)) continue;
    Object.assign(c, { note: f.note, noteEn: f.noteEn, source: f.source });
    changed++;
  }
  fs.writeFileSync(path.join(dir, 'corrections.json'), JSON.stringify(corrections, null, 1));
  console.log(`同步说明 ${changed} 条`);
  process.exit(0);
}

const keyOf = (c) => [c.year, c.op, c.note].join('|');
const known = new Map();
for (const c of corrections) known.set(keyOf(c), (known.get(keyOf(c)) ?? 0) + 1);
// 同一说明可用于数条修正，按出现次数逐条抵消
const fresh = fixes.filter((f) => {
  const left = known.get(keyOf(f)) ?? 0;
  known.set(keyOf(f), left - 1);
  return left <= 0;
});
// 定义有变的合成切片
const redefined = synthetic.filter((d) => {
  const s = index.snapshots.find((x) => x.year === d.year);
  return s?.base !== d.base || s?.note !== d.note;
});
if (!fresh.length && !redefined.length) {
  console.log('没有待增补的校勘');
  process.exit(0);
}

const cache = new Map();
function load(year) {
  if (!cache.has(year)) {
    const topo = read(`${year}.json`);
    const feats = new Map(feature(topo, topo.objects.polities).features.map(({ properties: p, geometry }) => [p.n, { name: p.n, subj: p.s ?? null, prec: p.p ?? 1, geom: toMulti(geometry), fixed: p.x === 1 }]));
    cache.set(year, feats);
  }
  return cache.get(year);
}

const years = [...new Set(fresh.map((f) => f.year))].sort((a, b) => a - b);
const done = [];
// 先改被借用的年份，再改借用它的年份
const pending = [...years];
const working = new Set();
async function patch(year) {
  if (!pending.includes(year) || working.has(year)) return;
  working.add(year);
  for (const f of fresh.filter((x) => x.year === year && x.op === 'borrow' && !x.within)) await patch(f.from);
  const feats = cloneFeats(load(year));
  const names = yearNames.filter((x) => x.years.includes(year));
  // 已有切片里的名字是定稿后的，先还原成修正条目里所用的
  for (const n of names) rename(feats, n.to, n.from);
  done.push(...(await applyFixes(year, feats, fresh, { raw: load, corrected: load })));
  for (const n of names) rename(feats, n.from, n.to);
  cache.set(year, feats);
  const entry = index.snapshots.find((s) => s.year === year);
  const { count } = await writeSnapshot(dir, year, feats, {}, { simplify: false });
  entry.count = count;
  pending.splice(pending.indexOf(year), 1);
}
for (const y of years) await patch(y);

const touched = new Set(years);
for (const def of synthetic) {
  const sources = [def.base, ...def.steps.map((x) => x.donor)];
  if (!redefined.includes(def) && !sources.some((y) => touched.has(y))) continue;
  const feats = await buildSynthetic(def, load);
  cache.set(def.year, feats);
  touched.add(def.year);
  const { stats, ...entry } = await writeSnapshot(dir, def.year, feats, syntheticMeta(def), { simplify: false });
  const at = index.snapshots.findIndex((s) => s.year === def.year);
  if (at < 0) index.snapshots.push(entry);
  else index.snapshots[at] = entry;
  const record = corrections.findIndex((c) => c.op === 'synthetic' && c.year === def.year);
  if (record < 0) corrections.push(syntheticRecord(def));
  else corrections[record] = syntheticRecord(def);
}
index.snapshots.sort((a, b) => a.year - b.year);

// 校勘记按年份排列，合成切片在后
for (const c of done) {
  const after = corrections.findLastIndex((x) => x.op !== 'synthetic' && x.year <= c.year);
  corrections.splice(after + 1, 0, c);
}
const areas = {};
for (const s of index.snapshots) for (const { properties: p } of read(s.file).objects.polities.geometries) (areas[p.n] ??= []).push([s.year, p.a]);
fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify(index, null, 1));
fs.writeFileSync(path.join(dir, 'corrections.json'), JSON.stringify(corrections, null, 1));
fs.writeFileSync(path.join(dir, 'areas.json'), JSON.stringify(areas));
console.log(`增补 ${done.length} 条，涉及 ${touched.size} 个切片：${[...touched].sort((a, b) => a - b).join('、')}`);
