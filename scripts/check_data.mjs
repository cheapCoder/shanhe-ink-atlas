// 内容数据的离线检查：结构、双语齐备、年代与坐标的合理性、相互引用。不联网。
// 用法：node scripts/check_data.mjs            检查全部内容（引用关系从严）
//       node scripts/check_data.mjs <文件…>    只检查指定数据文件（引用不到的条目只给警告）
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import { geoDistance } from 'd3-geo';
import { checkTerms } from './lib/terms.mjs';

const SPRITES = new Set(['battle', 'ship', 'horse', 'seal', 'scroll', 'fire', 'wall', 'temple', 'crown', 'pyramid', 'steam', 'rocket', 'plague', 'volcano', 'printing', 'atom', 'flag', 'walker', 'camel', 'cannon', 'mushroom', 'wreath', 'galley', 'galleon', 'steamer', 'airship', 'plane']);
const VESSELS = new Set(['ship', 'galley', 'galleon', 'steamer']);
const CATEGORIES = new Set(['war', 'politics', 'culture', 'science', 'religion', 'exploration', 'disaster', 'economy']);
const SITE_KINDS = new Set(['battle', 'siege', 'landing', 'capture', 'crossing', 'junction', 'treaty']);
const CORRIDOR_KINDS = new Set(['road', 'sea', 'wall', 'canal', 'rail']);
const REGIONS = new Set(['china', 'east-asia', 'south-asia', 'central-asia', 'west-asia', 'europe', 'africa', 'americas']);
const { LINEAGES: LINEAGE_LIST, LINEAGE_GROUPS } = await import('../src/data/lineages.ts');
const LINEAGES = new Set(LINEAGE_LIST.map((l) => l.id));
const YEAR_MIN = -3200;
const YEAR_MAX = 2025;

const files = process.argv.slice(2);
const partial = files.length > 0;
const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

const CJK = /[㐀-鿿]/;
const zhLen = (s) => [...s].length;
const words = (s) => s.trim().split(/\s+/).length;
const km = (a, b) => geoDistance(a, b) * 6371;

function text(where, field, v, { zh, en, required = true } = {}) {
  if (v === undefined || v === null) {
    if (required) err(where, `缺少 ${field}`);
    return;
  }
  if (typeof v !== 'object' || typeof v.zh !== 'string' || typeof v.en !== 'string') return err(where, `${field} 应为 { zh, en }`);
  if (!v.zh.trim()) err(where, `${field}.zh 为空`);
  if (!v.en.trim()) err(where, `${field}.en 为空`);
  if (v.zh.trim() && !CJK.test(v.zh) && !/^[\d\s.—–-]+$/.test(v.zh)) warn(where, `${field}.zh 不含中文：${v.zh.slice(0, 30)}`);
  if (CJK.test(v.en)) err(where, `${field}.en 含中文：${v.en.slice(0, 30)}`);
  if (/[，。；：！？（）“”‘’《》、]/.test(v.en)) err(where, `${field}.en 含全角标点：${v.en.slice(0, 40)}`);
  if (zh && (zhLen(v.zh) < zh[0] || zhLen(v.zh) > zh[1])) warn(where, `${field}.zh 长度 ${zhLen(v.zh)} 字，建议 ${zh[0]}—${zh[1]}`);
  if (en && (words(v.en) < en[0] || words(v.en) > en[1])) warn(where, `${field}.en 长度 ${words(v.en)} 词，建议 ${en[0]}—${en[1]}`);
}

function coord(where, field, c) {
  if (!Array.isArray(c) || c.length !== 2 || !c.every((n) => typeof n === 'number' && Number.isFinite(n))) return err(where, `${field} 应为 [经度, 纬度]`);
  if (c[0] < -180 || c[0] > 180) err(where, `${field} 经度越界 ${c[0]}`);
  if (c[1] < -85 || c[1] > 85) err(where, `${field} 纬度越界 ${c[1]}（是否把经纬度写反了）`);
}

function wiki(where, v, required) {
  if (!v) {
    if (required) err(where, '缺少 wiki');
    return;
  }
  if (typeof v.zh !== 'string' || typeof v.en !== 'string' || !v.zh.trim() || !v.en.trim()) err(where, 'wiki 应为 { zh, en } 两个条目名');
  else if (CJK.test(v.en)) err(where, `wiki.en 含中文：${v.en}`);
}

// 日期：YYYY-MM 或 YYYY-MM-DD，年份须与所属条目一致
function date(where, field, d, year) {
  if (d === undefined) return;
  const m = String(d).match(/^(-?\d+)-(\d{2})(?:-(\d{2}))?$/);
  if (!m) return err(where, `${field} 格式应为 YYYY-MM 或 YYYY-MM-DD：${d}`);
  if (year !== undefined && Number(m[1]) !== year) err(where, `${field} 的年份与 year 不一致：${d} / ${year}`);
  if (Number(m[2]) < 1 || Number(m[2]) > 12 || (m[3] && (Number(m[3]) < 1 || Number(m[3]) > 31))) err(where, `${field} 月日无效：${d}`);
}

const kebab = (id) => typeof id === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(id);

function checkEvent(e, known) {
  const where = `大事 ${e.id ?? '?'}`;
  if (!kebab(e.id)) err(where, 'id 应为小写连字符形式');
  text(where, 'title', e.title);
  text(where, 'place', e.place);
  text(where, 'summary', e.summary, { zh: [55, 175], en: [35, 100] });
  if (!Number.isInteger(e.year) || e.year < YEAR_MIN || e.year > YEAR_MAX || e.year === 0) err(where, `year 无效：${e.year}`);
  if (e.endYear !== undefined && (!Number.isInteger(e.endYear) || e.endYear < e.year)) err(where, `endYear 无效：${e.endYear}`);
  if (e.date !== undefined) {
    const m = String(e.date).match(/^(-?\d+)-(\d{2})(?:-(\d{2}))?$/);
    if (!m) err(where, `date 格式应为 YYYY-MM 或 YYYY-MM-DD：${e.date}`);
    else if (Number(m[1]) !== e.year) err(where, `date 的年份与 year 不一致：${e.date} / ${e.year}`);
    else if (Number(m[2]) < 1 || Number(m[2]) > 12 || (m[3] && (Number(m[3]) < 1 || Number(m[3]) > 31))) err(where, `date 月日无效：${e.date}`);
  }
  coord(where, 'coord', e.coord);
  if (!CATEGORIES.has(e.category)) err(where, `category 无效：${e.category}`);
  if (!SPRITES.has(e.sprite)) err(where, `sprite 无效：${e.sprite}`);
  if (![1, 2, 3].includes(e.importance)) err(where, `importance 应为 1/2/3`);
  if (e.lineage !== undefined && !LINEAGES.has(e.lineage)) err(where, `lineage 无效：${e.lineage}`);
  if (e.zoom !== undefined && (typeof e.zoom !== 'number' || e.zoom < 1 || e.zoom > 8)) err(where, `zoom 应在 1—8 之间`);
  for (const f of e.figures ?? []) if (!known.figures.has(f)) (partial ? warn : err)(where, `figures 引用了不存在的人物 ${f}`);
  wiki(where, e.wiki, true);
}

function checkFigure(f, known) {
  const where = `人物 ${f.id ?? '?'}`;
  if (!kebab(f.id)) err(where, 'id 应为小写连字符形式');
  text(where, 'name', f.name);
  text(where, 'title', f.title);
  text(where, 'summary', f.summary, { zh: [70, 230], en: [45, 135] });
  if (!Number.isInteger(f.birth) || !Number.isInteger(f.death) || f.birth >= f.death) err(where, `生卒年无效：${f.birth}—${f.death}`);
  if (!REGIONS.has(f.region)) err(where, `region 无效：${f.region}`);
  if (f.lineage !== undefined && !LINEAGES.has(f.lineage)) err(where, `lineage 无效：${f.lineage}`);
  if (!SPRITES.has(f.sprite)) err(where, `sprite 无效：${f.sprite}`);
  if (f.vessel !== undefined && !VESSELS.has(f.vessel)) err(where, `vessel 无效：${f.vessel}`);
  wiki(where, f.wiki, true);
  if (!Array.isArray(f.route) || f.route.length < 5) return err(where, `route 至少 5 个站点（现有 ${f.route?.length ?? 0}）`);
  if (f.route[0].year < f.birth - 1 || f.route[0].year > f.birth + 1) warn(where, `首个站点（${f.route[0].year}）通常应是出生（${f.birth}）`);
  f.route.forEach((p, i) => {
    const at = `${where} 站点#${i + 1}(${p.year})`;
    if (!Number.isInteger(p.year) || p.year === 0) err(at, `year 无效：${p.year}`);
    if (i > 0 && p.year < f.route[i - 1].year) err(at, `年份早于上一站点（${f.route[i - 1].year}）`);
    if (p.year < f.birth - 1) err(at, `年份早于出生（${f.birth}）`);
    if (p.year > f.death + 1) warn(at, `年份晚于去世（${f.death}），若为身后事请确认`);
    coord(at, 'coord', p.coord);
    text(at, 'place', p.place);
    text(at, 'note', p.note);
    if (p.note && zhLen(p.note.zh ?? '') > 26) warn(at, `note.zh 宜为一句话标题（现 ${zhLen(p.note.zh)} 字）`);
    if (p.note && (p.note.en ?? '').length > 90) warn(at, `note.en 宜为一句话标题（现 ${p.note.en.length} 字符）`);
    if (!p.detail) warn(at, '缺少 detail 讲解');
    else text(at, 'detail', p.detail, { zh: [28, 150], en: [14, 85] });
    for (const v of p.via ?? []) coord(at, 'via', v);
    if (p.sea !== undefined && typeof p.sea !== 'boolean') err(at, 'sea 应为布尔值');
    if (p.air !== undefined && (p.air !== true || p.sea || p.year < 1783)) err(at, 'air 只能写 true，不与 sea 并用，且不早于 1783 年（首次载人飞行）');
    if (p.event !== undefined && !known.events.has(p.event)) (partial ? warn : err)(at, `event 引用了不存在的大事 ${p.event}`);
    wiki(at, p.wiki, false);
    if (i > 0 && Array.isArray(p.coord) && Array.isArray(f.route[i - 1].coord)) {
      const d = km(f.route[i - 1].coord, p.coord);
      const years = p.year - f.route[i - 1].year;
      // 远洋航行一年内横渡大洋并不稀奇，只对陆路提醒
      if (!p.sea && p.year < 1850 && years === 0 && d > 4500) warn(at, `与上一站点同年却相距 ${Math.round(d)} 公里，请核对年份或坐标`);
      if (d < 1 && p.note.zh === f.route[i - 1].note.zh) warn(at, '与上一站点重复');
    }
  });
}

function checkBattle(b, known) {
  const where = `战役 ${b.id ?? '?'}`;
  if (!kebab(b.id)) err(where, 'id 应为小写连字符形式');
  text(where, 'name', b.name);
  text(where, 'place', b.place);
  text(where, 'summary', b.summary, { zh: [70, 230], en: [45, 135] });
  text(where, 'basis', b.basis, { zh: [30, 200], en: [20, 120] });
  if (!Number.isInteger(b.from) || !Number.isInteger(b.to) || b.from > b.to || b.from === 0 || b.to === 0 || b.from < YEAR_MIN || b.to > YEAR_MAX) err(where, `起讫年份无效：${b.from}—${b.to}`);
  if (!REGIONS.has(b.region)) err(where, `region 无效：${b.region}`);
  if (b.lineage !== undefined && !LINEAGES.has(b.lineage)) err(where, `lineage 无效：${b.lineage}`);
  if (!SPRITES.has(b.sprite)) err(where, `sprite 无效：${b.sprite}`);
  if (!Array.isArray(b.sides) || b.sides.length !== 2) err(where, 'sides 应为交战双方两项');
  else b.sides.forEach((s, i) => text(`${where} 交战方#${i + 1}`, 'name', s?.name));
  if (b.event !== undefined && !known.events.has(b.event)) (partial ? warn : err)(where, `event 引用了不存在的大事 ${b.event}`);
  wiki(where, b.wiki, true);
  if (!Array.isArray(b.phases) || b.phases.length < 3) return err(where, `phases 至少 3 个阶段（现有 ${b.phases?.length ?? 0}）`);
  const line = (at, field, pts, min) => {
    if (!Array.isArray(pts) || pts.length < min) return err(at, `${field} 至少 ${min} 个点`);
    pts.forEach((c) => coord(at, field, c));
  };
  b.phases.forEach((p, i) => {
    const at = `${where} 阶段#${i + 1}(${p.year})`;
    if (!Number.isInteger(p.year) || p.year === 0) err(at, `year 无效：${p.year}`);
    if (p.year < b.from || p.year > b.to) err(at, `年份不在战役起讫（${b.from}—${b.to}）之内`);
    if (i > 0 && p.year < b.phases[i - 1].year) err(at, `年份早于上一阶段（${b.phases[i - 1].year}）`);
    if (i > 0 && p.date && b.phases[i - 1].date && p.date < b.phases[i - 1].date && p.year === b.phases[i - 1].year) err(at, `日期早于上一阶段（${b.phases[i - 1].date}）`);
    date(at, 'date', p.date, p.year);
    text(at, 'title', p.title);
    if (p.title && zhLen(p.title.zh ?? '') > 18) warn(at, `title.zh 宜为一句话标题（现 ${zhLen(p.title.zh)} 字）`);
    if (p.title && words(p.title.en ?? '') > 10) warn(at, `title.en 宜为一句话标题（现 ${words(p.title.en)} 词）`);
    text(at, 'detail', p.detail, { zh: [45, 170], en: [25, 100] });
    for (const f of p.front ?? []) line(at, 'front', f, 2);
    for (const t of p.thrusts ?? []) {
      if (t.side !== 0 && t.side !== 1) err(at, `thrust.side 应为 0 或 1`);
      line(at, 'thrust.path', t.path, 2);
      if (t.sea !== undefined && typeof t.sea !== 'boolean') err(at, 'thrust.sea 应为布尔值');
      if (t.strength !== undefined && !(Array.isArray(t.strength) && t.strength.length === 2 && t.strength.every((n) => Number.isFinite(n) && n > 0))) err(at, 'thrust.strength 应为起止两端的兵力 [人数, 人数]');
    }
    (p.sites ?? []).forEach((s, j) => {
      const st = `${at} 纪事#${j + 1}`;
      if (!SITE_KINDS.has(s.kind)) err(st, `kind 无效：${s.kind}`);
      if (s.side !== undefined && s.side !== 0 && s.side !== 1) err(st, 'side 应为 0、1 或省略');
      coord(st, 'coord', s.coord);
      text(st, 'name', s.name);
      text(st, 'note', s.note, { zh: [8, 70], en: [5, 45] });
      date(st, 'date', s.date);
      if (s.date) {
        const y = parseInt(s.date, 10);
        if (y < b.from || y > b.to) err(st, `日期不在战役起讫（${b.from}—${b.to}）之内：${s.date}`);
      }
      if (s.event !== undefined && !known.events.has(s.event)) (partial ? warn : err)(st, `event 引用了不存在的大事 ${s.event}`);
      wiki(st, s.wiki, false);
    });
    wiki(at, p.wiki, false);
    if (!p.front?.length && !p.thrusts?.length && !p.sites?.length) warn(at, '这一阶段在地图上没有任何标绘（战线、攻势或纪事）');
  });
  // 纪事的日期不应晚于下一阶段，否则多半是放错了阶段（早于上一阶段则可能是并行的战役，不提示）
  const dayOf = (year, d) => {
    const m = d?.match(/^-?\d+-(\d{2})(?:-(\d{2}))?$/);
    return year * 400 + (m ? Number(m[1]) * 32 + Number(m[2] ?? 0) : 0);
  };
  b.phases.forEach((p, i) => {
    const next = b.phases[i + 1];
    const hi = next ? dayOf(next.year, next.date ?? `${next.year}-12-31`) : Infinity;
    (p.sites ?? []).forEach((st, j) => {
      if (st.date && dayOf(parseInt(st.date, 10), st.date) > hi) warn(`${where} 阶段#${i + 1} 纪事#${j + 1}`, `日期 ${st.date} 晚于下一阶段，是否放错了阶段`);
    });
  });
  // 段数相同的相邻战线会逐点推移，记录方向须一致（甲方始终在左），否则推移时会翻转
  for (let i = 1; i < b.phases.length; i++) {
    const [a, c] = [b.phases[i - 1].front ?? [], b.phases[i].front ?? []];
    if (!a.length || a.length !== c.length) continue;
    a.forEach((seg, k) => {
      const [p0, p1, q0, q1] = [seg[0], seg[seg.length - 1], c[k][0], c[k][c[k].length - 1]];
      if (!p0 || !q0) return;
      if (km(p0, q1) + km(p1, q0) < km(p0, q0) + km(p1, q1) - 50) warn(`${where} 阶段#${i + 1}`, `第 ${k + 1} 段战线与上一阶段记录方向相反，推移时会翻转`);
    });
  }
}

// 城市的始建之年可早于时间轴的起点
const validYear = (y) => Number.isInteger(y) && y !== 0 && y >= -10000 && y <= YEAR_MAX;

function span(where, field, from, to) {
  if (!validYear(from) || (to !== undefined && (!validYear(to) || to < from))) err(where, `${field} 年代无效：${from}—${to ?? ''}`);
}

function checkCity(c) {
  const where = `名城 ${c.id ?? '?'}`;
  if (!kebab(c.id)) err(where, 'id 应为小写连字符形式');
  coord(where, 'coord', c.coord);
  if (![1, 2, 3].includes(c.rank)) err(where, 'rank 应为 1/2/3');
  span(where, 'founded 至 ruined', c.founded, c.ruined);
  if (c.lineage !== undefined && !LINEAGES.has(c.lineage)) err(where, `lineage 无效：${c.lineage}`);
  if (!c.names?.length) err(where, 'names 至少一项');
  (c.names ?? []).forEach((n, i) => {
    const at = `${where} 名称#${i + 1}`;
    span(at, 'from', n.from);
    text(at, 'name', n.name);
    if (i > 0 && n.from <= c.names[i - 1].from) err(at, `应晚于上一个名称（${c.names[i - 1].from}）`);
  });
  if (c.names?.[0]?.from > c.founded + 300) warn(where, `第一个名称（${c.names[0].from}）远晚于建城（${c.founded}）`);
  (c.capital ?? []).forEach((s, i) => {
    const at = `${where} 都城#${i + 1}`;
    span(at, '起讫', s.from, s.to);
    text(at, 'of', s.of);
  });
  text(where, 'summary', c.summary, { zh: [60, 190], en: [35, 115] });
  wiki(where, c.wiki, true);
}

function checkCorridor(c) {
  const where = `古道 ${c.id ?? '?'}`;
  if (!kebab(c.id)) err(where, 'id 应为小写连字符形式');
  text(where, 'name', c.name);
  if (!CORRIDOR_KINDS.has(c.kind)) err(where, `kind 无效：${c.kind}`);
  span(where, '使用', c.from, c.to);
  if (!c.paths?.length) err(where, 'paths 至少一条');
  (c.paths ?? []).forEach((p, i) => {
    if (p.length < 2) err(where, `路线#${i + 1} 至少两个点`);
    p.forEach((q) => coord(`${where} 路线#${i + 1}`, '点', q));
  });
  text(where, 'summary', c.summary, { zh: [55, 175], en: [35, 100] });
  wiki(where, c.wiki, true);
}

function checkReigns(id, list) {
  if (!LINEAGES.has(id)) err(`君主 ${id}`, '没有这个国家谱系');
  list.forEach((r, i) => {
    const at = `君主 ${id}#${i + 1}（${r.name?.zh ?? '?'}）`;
    text(at, 'name', r.name);
    span(at, '在位', r.from, r.to);
    if (r.epoch !== undefined && (!validYear(r.epoch) || r.epoch > r.from)) err(at, `epoch 应为不晚于 from 的纪年起算之年：${r.epoch}`);
    if (i > 0 && r.from < list[i - 1].from) err(at, `应晚于上一位（${list[i - 1].from}）`);
    (r.eras ?? []).forEach((e, j) => {
      text(at, `年号#${j + 1}`, e.name);
      if (!validYear(e.from) || e.from > r.to) err(at, `年号 ${e.name?.zh} 的改元之年 ${e.from} 晚于在位结束`);
      if (j > 0 && e.from < r.from) err(at, `只有第一个年号可以沿用即位前的年号（${e.name?.zh}）`);
      if (j > 0 && e.from < r.eras[j - 1].from) err(at, `年号 ${e.name?.zh} 早于上一个年号`);
    });
  });
}

const isEvent = (x) => x && typeof x === 'object' && 'category' in x && 'importance' in x;
const isFigure = (x) => x && typeof x === 'object' && 'route' in x && 'birth' in x;
const isBattle = (x) => x && typeof x === 'object' && 'phases' in x && 'sides' in x;
const isCity = (x) => x && typeof x === 'object' && 'names' in x && 'founded' in x;
const isCorridor = (x) => x && typeof x === 'object' && 'paths' in x && 'kind' in x;
const isReigns = (v) => Array.isArray(v) && v.length > 0 && v.every((r) => 'from' in r && 'to' in r && 'name' in r && !('id' in r));

async function load(file) {
  const mod = await import(pathToFileURL(path.resolve(file)).href);
  const got = { events: [], figures: [], battles: [], cities: [], corridors: [], rulers: [] };
  for (const v of Object.values(mod)) {
    if (!Array.isArray(v)) {
      // 君主年表：以国家谱系为键
      if (v && typeof v === 'object') got.rulers.push(...Object.entries(v).filter(([, list]) => isReigns(list)));
      continue;
    }
    for (const item of v) {
      if (isEvent(item)) got.events.push(item);
      else if (isFigure(item)) got.figures.push(item);
      else if (isBattle(item)) got.battles.push(item);
      else if (isCity(item)) got.cities.push(item);
      else if (isCorridor(item)) got.corridors.push(item);
    }
  }
  return got;
}

const INDEXES = ['src/data/events/index.ts', 'src/data/figures/index.ts', 'src/data/battles/index.ts', 'src/data/cities/index.ts', 'src/data/corridors/index.ts', 'src/data/rulers/index.ts'];
const targets = partial ? files : INDEXES;
const { events, figures, battles, cities, corridors, rulers } = (await Promise.all(targets.map(load))).reduce((all, got) => Object.fromEntries(Object.entries(all).map(([k, list]) => [k, [...list, ...got[k]]])));

// 引用检查的已知集合：全量检查时即数据本身；局部检查时再并入已有的全量数据（读不到则略过）
const known = { events: new Set(events.map((e) => e.id)), figures: new Set(figures.map((f) => f.id)) };
if (partial) {
  for (const file of INDEXES) {
    try {
      const got = await load(file);
      got.events.forEach((e) => known.events.add(e.id));
      got.figures.forEach((f) => known.figures.add(f.id));
    } catch {
      // 全量索引尚不可用时，引用只能给出警告
    }
  }
}

const dup = (items, kind) => {
  const seen = new Set();
  for (const it of items) {
    if (seen.has(it.id)) err(`${kind} ${it.id}`, 'id 重复');
    seen.add(it.id);
  }
};
dup(events, '大事');
dup(figures, '人物');
dup(battles, '战役');
dup(cities, '名城');
dup(corridors, '古道');
events.forEach((e) => checkEvent(e, known));
figures.forEach((f) => checkFigure(f, known));
battles.forEach((b) => checkBattle(b, known));
cities.forEach(checkCity);
corridors.forEach(checkCorridor);
rulers.forEach(([id, list]) => checkReigns(id, list));

// 地名与措辞：正文之外，界面文字、谱系、年表、导览、译名与校勘说明也在内
const terms = (kind) => (at, found, use) => err(`${kind} ${at}`, `“${found}”宜作：${use}`);
for (const [kind, items] of [['大事', events], ['人物', figures], ['战役', battles], ['名城', cities], ['古道', corridors]]) items.forEach((it) => checkTerms(it, terms(kind), it.id));
checkTerms(rulers, terms('君主'));
if (!partial) {
  const { zh } = await import('../src/locale/zh.ts');
  const { en } = await import('../src/locale/en.ts');
  const { CHRONOLOGIES } = await import('../src/data/chronology.ts');
  const { TOURS } = await import('../src/data/tours.ts');
  const { POLITY_ZH, POLITY_EN } = await import('../src/data/polityNames.ts');
  const { RIVER_EN, SEA_LABEL_EN } = await import('../src/data/geoNames.ts');
  for (const [kind, v] of Object.entries({ 界面: { zh, en }, 谱系: LINEAGE_LIST, 年表: CHRONOLOGIES, 导览: TOURS, 译名: { POLITY_ZH, POLITY_EN, RIVER_EN, SEA_LABEL_EN } })) checkTerms(v, terms(kind));
  checkTerms(JSON.parse(fs.readFileSync('public/data/borders/corrections.json', 'utf8')), terms('校勘'));
}

// 国家谱系：各归一组、都有年表，首看年份落在谱系之内
if (!partial) {
  const { CHRONOLOGIES } = await import('../src/data/chronology.ts');
  const grouped = LINEAGE_GROUPS.flatMap((g) => g.ids);
  for (const id of grouped) if (!LINEAGES.has(id)) err('谱系分组', `没有这个谱系：${id}`);
  for (const l of LINEAGE_LIST) {
    const where = `谱系 ${l.id}`;
    if (grouped.filter((id) => id === l.id).length !== 1) err(where, '应归入且只归入 LINEAGE_GROUPS 的一组');
    if (!CHRONOLOGIES[l.id]?.length) err(where, 'chronology.ts 里没有年表');
    if (l.showcase !== undefined && !l.members.some((m) => l.showcase >= m.from && l.showcase <= m.to)) err(where, `showcase ${l.showcase} 不在任何一代的年份内`);
  }
}

// 专题导览只在全量检查时核对：引用的大事须存在、不重复，条数适中
if (!partial) {
  const { TOURS } = await import(pathToFileURL(path.resolve('src/data/tours.ts')).href);
  dup(TOURS, '导览');
  for (const r of TOURS) {
    const where = `导览 ${r.id}`;
    text(where, 'name', r.name, { zh: [2, 10], en: [2, 7] });
    text(where, 'note', r.note, { zh: [6, 24], en: [4, 14] });
    if ([...r.glyph].length !== 1) err(where, 'glyph 应为一个汉字');
    r.events.forEach((id) => !known.events.has(id) && err(where, `引用的大事不存在：${id}`));
    if (new Set(r.events).size !== r.events.length) err(where, '大事重复');
    if (r.events.length < 8 || r.events.length > 30) warn(where, `共 ${r.events.length} 则，宜在 8—30 则之间`);
  }
}

const stations = figures.reduce((n, f) => n + (f.route?.length ?? 0), 0);
const phases = battles.reduce((n, b) => n + (b.phases?.length ?? 0), 0);
console.log(`检查 ${events.length} 则大事、${figures.length} 位人物、${stations} 个站点、${battles.length} 场战役、${phases} 个战局阶段、${cities.length} 座名城、${corridors.length} 条古道、${rulers.reduce((n, [, list]) => n + list.length, 0)} 位君主`);
if (events.length) {
  const by = (k) => Object.entries(events.reduce((m, e) => ((m[e[k]] = (m[e[k]] ?? 0) + 1), m), {})).map(([a, b]) => `${a}:${b}`).join(' ');
  console.log(`  重要度 ${by('importance')}；类别 ${by('category')}`);
}
for (const w of warnings) console.log(`  ⚠ ${w}`);
for (const e of errors) console.log(`  ✗ ${e}`);
console.log(errors.length ? `共 ${errors.length} 处错误、${warnings.length} 处警告` : `通过（${warnings.length} 处警告）`);
process.exit(errors.length ? 1 : 0);
