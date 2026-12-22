// 历史疆域构建：清洗 → 校勘 → 合成关键年份 → 简化 → TopoJSON
// 用法：node scripts/build_borders.mjs <historical-basemaps/geojson 目录> <输出目录>
import fs from 'node:fs';
import path from 'node:path';
import { fixes, synthetic, yearNames } from './borders_fixes.mjs';
import { SIMPLIFY_INTERVAL_M, applyFixes, cloneFeats, put, rename, runMapshaper, useEarth, warn, writeSnapshot } from './lib/border_fixer.mjs';
import { toMulti, isEmpty, union, difference } from './lib/geo_ops.mjs';

const [srcDir, outDir] = process.argv.slice(2);
if (!srcDir || !outDir) {
  console.error('用法：node scripts/build_borders.mjs <src> <out>');
  process.exit(1);
}
fs.mkdirSync(outDir, { recursive: true });
useEarth(path.join(srcDir, '..', 'naturalearth'));

const yearOfFile = (f) => {
  const n = f.slice(6, -8);
  return n.startsWith('bc') ? -Number(n.slice(2)) : Number(n);
};
// 上游后来增补、尚未逐条校勘的年份，暂不采用
const UNREVIEWED = new Set([1871, 1872, 1873, 1879, 2012]);
const files = fs.readdirSync(srcDir).filter((f) => /^world_.*\.geojson$/.test(f) && !UNREVIEWED.has(yearOfFile(f)));
const fileByYear = new Map(files.map((f) => [yearOfFile(f), f]));
const years = [...fileByYear.keys()].sort((a, b) => a - b);

// 读取原始切片：只保留有名称的政权，修复自交与重叠（重叠区域归面积较小者，避免嵌套政权被吞并），按名称合并
const cleanedCache = new Map();
async function loadCleaned(year) {
  if (cleanedCache.has(year)) return cleanedCache.get(year);
  const raw = fs.readFileSync(path.join(srcDir, fileByYear.get(year)), 'utf8');
  const cmd = [
    '-i in.json',
    `-filter "NAME != null && String(NAME).trim().length > 0"`,
    `-each "NAME = String(NAME).trim().replace(/\\s+/g, ' ')"`,
    '-clean overlap-rule=min-area',
    '-dissolve NAME copy-fields=SUBJECTO,BORDERPRECISION',
    '-o out.json format=geojson',
  ].join(' ');
  const gj = await runMapshaper(cmd, { 'in.json': raw });
  const feats = new Map();
  for (const f of gj.features) {
    const p = f.properties;
    const geom = toMulti(f.geometry);
    if (isEmpty(geom)) continue;
    const subj = p.SUBJECTO && String(p.SUBJECTO).trim() !== p.NAME ? String(p.SUBJECTO).trim() : null;
    feats.set(p.NAME, { name: p.NAME, subj, prec: p.BORDERPRECISION ?? 1, geom, fixed: false });
  }
  cleanedCache.set(year, feats);
  return feats;
}

const applied = [];
const correctedCache = new Map();
async function loadCorrected(year) {
  if (!correctedCache.has(year)) {
    const feats = cloneFeats(await loadCleaned(year));
    applied.push(...(await applyFixes(year, feats, fixes, { raw: loadCleaned, corrected: loadCorrected })));
    for (const yn of yearNames.filter((x) => x.years.includes(year))) rename(feats, yn.from, yn.to);
    correctedCache.set(year, feats);
  }
  return correctedCache.get(year);
}

// 合成切片：在 base 年份基础上执行移植、合并、删除、更名
async function buildSynthetic(def) {
  const feats = cloneFeats(await loadCorrected(def.base));
  for (const step of def.steps) {
    if (step.op === 'transplant') {
      const donor = await loadCorrected(step.donor);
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

const index = [];
console.log('构建年代切片…');
for (const year of years) index.push(await writeSnapshot(outDir, year, await loadCorrected(year), { synthetic: false }));
for (const def of synthetic) {
  const feats = await buildSynthetic(def);
  correctedCache.set(def.year, feats);
  index.push(await writeSnapshot(outDir, def.year, feats, { synthetic: true, base: def.base, note: def.note, noteEn: def.noteEn, source: def.source }));
}
index.sort((a, b) => a.year - b.year);

// 每个政权在各切片中的面积，用于疆域面积曲线
const areaSeries = {};
for (const s of index) for (const [name, a] of s.stats) (areaSeries[name] ??= []).push([s.year, a]);

fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify({
  source: { name: 'historical-basemaps', author: 'André Ourednik', url: 'https://github.com/aourednik/historical-basemaps', license: 'GPL-3.0' },
  simplify: `${SIMPLIFY_INTERVAL_M} m`,
  snapshots: index.map(({ stats, ...rest }) => rest),
}, null, 1));
fs.writeFileSync(path.join(outDir, 'areas.json'), JSON.stringify(areaSeries));
fs.writeFileSync(path.join(outDir, 'corrections.json'), JSON.stringify([
  ...applied,
  ...synthetic.map((d) => ({ year: d.year, op: 'synthetic', target: `基于 ${d.base} 年`, result: '合成切片', note: d.note, noteEn: d.noteEn, source: d.source })),
], null, 1));
const total = fs.readdirSync(outDir).reduce((s, f) => s + fs.statSync(path.join(outDir, f)).size, 0);
console.log(`完成：${index.length} 个切片，校勘 ${applied.length} 条，合计 ${(total / 1024 / 1024).toFixed(1)} MB`);
