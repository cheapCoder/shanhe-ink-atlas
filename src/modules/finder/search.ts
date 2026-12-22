// 全站检索：年份、大事、人物与其到过的地方、国家与朝代、战役、专题。中英文互相可搜，不分大小写与变音符号
import type { Text } from '@/types';
import { t, tf, tx, type LocaleKey } from '@/locale';
import { useAtlas, YEAR_MAX, YEAR_MIN } from '@/store/useAtlas';
import { EVENTS } from '@/data/events';
import { FIGURES } from '@/data/figures';
import { BATTLES } from '@/data/battles';
import { LINEAGES } from '@/data/lineages';
import { TOURS } from '@/data/tours';
import { battleMedia, eventMedia, figureMedia, thumbUrl } from '@/data/media';
import { getMapEngine } from '@/modules/map_view/mapBus';
import { CATEGORY_BY_ID } from '@/modules/common/categories';
import { lineagePeriods } from '@/modules/territory/lineage';
import { openBattleAt } from '@/modules/battle_map/framing';
import { frameLeg, presentEvent, startRoute } from '@/modules/playback/usePlayback';
import { formatRange, formatYear, formatYearShort } from '@/utils/year';

export interface Hit {
  key: string;
  group: LocaleKey;
  glyph: string;
  thumb?: string | null;
  title: string;
  meta: string;
  go: () => void;
}

// 每组最多列出的条数
const PER_GROUP = 5;

export const fold = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

// 匹配得分：整名 > 词首 > 名中 > 别的字段；不匹配为 0
function score(q: string, names: Text[], others: Text[] = []): number {
  let best = 0;
  for (const name of names) {
    for (const s of [fold(name.zh), fold(name.en)]) {
      if (s === q) best = Math.max(best, 100);
      else if (s.startsWith(q)) best = Math.max(best, 80);
      else if (s.includes(` ${q}`)) best = Math.max(best, 70);
      else if (s.includes(q)) best = Math.max(best, 60);
    }
  }
  if (!best && others.some((o) => fold(o.zh).includes(q) || fold(o.en).includes(q))) best = 30;
  return best;
}

// “前221”“公元前221年”“221 BC”“1492”“AD 79” → 年份
export function parseYear(raw: string): number | null {
  const s = raw.trim().toLowerCase();
  const zh = s.match(/^(公元前|前|公元|西元前|西元)?\s*(\d{1,4})\s*年?$/);
  if (zh) return clamp(/前/.test(zh[1] ?? '') ? -Number(zh[2]) : Number(zh[2]));
  const en = s.match(/^(?:(ad|ce)\s*)?(\d{1,4})\s*(bce|bc|ad|ce|b\.c\.|a\.d\.)?$/);
  if (en) return clamp(/^b/.test(en[3] ?? '') ? -Number(en[2]) : Number(en[2]));
  return null;
}

const clamp = (y: number) => (y === 0 || y < YEAR_MIN || y > YEAR_MAX ? null : y);

function goYear(year: number) {
  const s = useAtlas.getState();
  s.setMode('overview');
  s.openEvent(null);
  s.setYear(year);
}

export function goFigure(id: string, stop = -1) {
  const f = FIGURES.find((x) => x.id === id)!;
  const s = useAtlas.getState();
  s.setMode('figure');
  s.openFigure(id);
  if (stop >= 0) {
    s.setRouteStep(stop);
    s.setYear(f.route[stop].year);
    frameLeg(id, stop);
    return;
  }
  s.setYear(f.route[0].year);
  getMapEngine()?.flyToBounds(
    f.route.map((w) => w.coord),
    4.5,
    1600,
  );
}

function goLineage(id: string, year?: number) {
  const s = useAtlas.getState();
  const years = lineagePeriods(LINEAGES.find((l) => l.id === id)!, getMapEngine()?.store.list.map((m) => m.year) ?? []);
  s.setMode('territory');
  s.openLineage(id);
  // 没有指明朝代时，留在离当前年份最近的一代
  const to = year ?? s.year;
  const i = years.reduce((best, y, k) => (Math.abs(y - to) < Math.abs(years[best] - to) ? k : best), 0);
  s.setPeriodStep(i);
  s.setYear(years[i] ?? to);
}

const byScore = <T extends { n: number }>(list: T[]) =>
  list
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n)
    .slice(0, PER_GROUP);

export function eventHit(e: (typeof EVENTS)[number], group: LocaleKey = 'find_events', lead = ''): Hit {
  const cat = CATEGORY_BY_ID.get(e.category);
  return {
    key: `e:${e.id}`,
    group,
    glyph: cat ? t(cat.glyph) : '',
    thumb: thumbUrl(eventMedia(e.id)),
    title: tx(e.title),
    meta: `${lead}${formatYear(e.year)} · ${tx(e.place)}`,
    go: () => {
      useAtlas.getState().setMode('overview');
      presentEvent(e, false);
    },
  };
}

export function search(raw: string): Hit[] {
  const q = fold(raw);
  if (!q) return [];
  const hits: Hit[] = [];

  const year = parseYear(raw);
  if (year !== null) {
    hits.push({ key: `y:${year}`, group: 'find_year', glyph: t('find_glyph_year'), title: formatYear(year), meta: t('find_year_hint'), go: () => goYear(year) });
    const near = EVENTS.filter((e) => Math.abs(e.year - year) <= 12)
      .sort((a, b) => Math.abs(a.year - year) - Math.abs(b.year - year) || b.importance - a.importance)
      .slice(0, PER_GROUP)
      .sort((a, b) => a.year - b.year);
    hits.push(...near.map((e) => eventHit(e)));
    return hits;
  }

  // 国家与朝代：命中国名列国家，命中朝代名直达那一代
  const nations: { n: number; hit: Hit }[] = [];
  for (const l of LINEAGES) {
    const n = score(q, [l.name]);
    if (n) nations.push({ n, hit: { key: `l:${l.id}`, group: 'find_nations', glyph: t('find_glyph_nation'), title: tx(l.name), meta: formatRange(l.members[0].from, l.members[l.members.length - 1].to), go: () => goLineage(l.id) } });
    const seen = new Set<string>();
    for (const m of l.members) {
      const k = score(q, [m.label]);
      if (!k || seen.has(m.label.en)) continue;
      seen.add(m.label.en);
      nations.push({ n: k - 5, hit: { key: `l:${l.id}:${m.from}`, group: 'find_nations', glyph: t('find_glyph_nation'), title: tx(m.label), meta: `${tx(l.name)} · ${formatYear(m.from)}`, go: () => goLineage(l.id, m.from) } });
    }
  }
  hits.push(...byScore(nations).map((x) => x.hit));

  hits.push(
    ...byScore(FIGURES.map((f) => ({ f, n: score(q, [f.name], [f.title]) }))).map(({ f }) => ({
      key: `f:${f.id}`,
      group: 'find_figures' as const,
      glyph: t('find_glyph_figure'),
      thumb: thumbUrl(figureMedia(f.id)),
      title: tx(f.name),
      meta: `${formatYearShort(f.birth)}—${formatYearShort(f.death)} · ${tx(f.title)}`,
      go: () => goFigure(f.id),
    })),
  );

  hits.push(
    ...byScore(
      EVENTS.map((e) => ({ e, n: score(q, [e.title], [e.place, ...(q.length > 1 ? [e.summary] : [])]) }))
        // 得分相同时重要的在前
        .map((x) => (x.n ? { ...x, n: x.n + x.e.importance } : x)),
    ).map(({ e }) => eventHit(e)),
  );

  hits.push(
    ...byScore([
      ...BATTLES.map((b) => ({
        n: score(q, [b.name], [b.place, ...b.sides.map((s) => s.name)]),
        hit: { key: `b:${b.id}`, group: 'find_battles', glyph: t('find_glyph_battle'), thumb: thumbUrl(battleMedia(b)), title: tx(b.name), meta: formatRange(b.from, b.to), go: () => (useAtlas.getState().setMode('battle'), openBattleAt(b)) } as Hit,
      })),
      ...TOURS.map((r) => ({
        n: score(q, [r.name], [r.note]),
        hit: { key: `t:${r.id}`, group: 'find_battles', glyph: r.glyph, title: tx(r.name), meta: tx(r.note), go: () => startRoute(`t:${r.id}`) } as Hit,
      })),
    ]).map((x) => x.hit),
  );

  // 到过此地的人：同一人物只列首次到访
  const stops = FIGURES.flatMap((f) => {
    let best = { n: 0, i: -1 };
    f.route.forEach((w, i) => {
      const n = score(q, [w.place]);
      if (n > best.n) best = { n, i };
    });
    return best.i < 0 ? [] : [{ f, i: best.i, n: best.n }];
  });
  hits.push(
    ...byScore(stops).map(({ f, i }) => ({
      key: `w:${f.id}:${i}`,
      group: 'find_stops' as const,
      glyph: t('find_glyph_stop'),
      thumb: thumbUrl(figureMedia(f.id)),
      title: tf('find_stop_title', { name: tx(f.name), place: tx(f.route[i].place) }),
      meta: `${formatYear(f.route[i].year)} · ${tx(f.route[i].note)}`,
      go: () => goFigure(f.id, i),
    })),
  );
  return hits;
}

// 未输入时的引子：历史上的今天，以及随手翻到的几则
export function suggestions(today: Date, random: () => number): Hit[] {
  const md = `${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const anniversary = EVENTS.filter((e) => e.date?.endsWith(`-${md}`));
  const pool = EVENTS.filter((e) => e.importance >= 2 && !anniversary.includes(e));
  const picks = Array.from({ length: 4 }, () => pool.splice(Math.floor(random() * pool.length), 1)[0]);
  const people = [...FIGURES].sort(() => random() - 0.5).slice(0, 2);
  return [
    ...anniversary.slice(0, 3).map((e) => eventHit(e, 'find_today')),
    ...picks.map((e) => eventHit(e, 'find_random')),
    ...people.map((f) => ({
      key: `f:${f.id}`,
      group: 'find_random' as const,
      glyph: t('find_glyph_figure'),
      thumb: thumbUrl(figureMedia(f.id)),
      title: tx(f.name),
      meta: `${tx(f.title)} · ${tf('figure_stops', { n: f.route.length })}`,
      go: () => goFigure(f.id),
    })),
  ];
}
