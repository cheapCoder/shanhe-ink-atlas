// 全站检索：年份、大事、人物与其到过的地方、名城与古道、国家与朝代、战役、专题。中英文互相可搜，不分大小写与变音符号
import type { Text } from '@/types';
import { t, tf, tx, type LocaleKey } from '@/locale';
import { useAtlas, YEAR_MAX, YEAR_MIN } from '@/store/useAtlas';
import { EVENTS } from '@/data/events';
import { FIGURES } from '@/data/figures';
import { BATTLES } from '@/data/battles';
import { CITIES, cityNameAt } from '@/data/cities';
import { CORRIDORS } from '@/data/corridors';
import { LINEAGES } from '@/data/lineages';
import { TOURS } from '@/data/tours';
import { battleMedia, eventMedia, figureMedia, thumbUrl, topicMedia } from '@/data/media';
import { getMapEngine } from '@/modules/map_view/mapBus';
import { CATEGORY_BY_ID } from '@/modules/common/categories';
import { lineagePeriods } from '@/modules/territory/lineage';
import { openBattleAt } from '@/modules/battle_map/framing';
import { goFigure } from '@/modules/figure_route/goFigure';
import { formatSpan, goCity, goCorridor } from '@/modules/places/goPlace';
import { presentEvent, startRoute } from '@/modules/playback/usePlayback';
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

// 通行的简称 → 站内的写法
const ALIASES: Record<string, string> = {
  usa: 'united states',
  us: 'united states',
  america: 'united states',
  uk: 'britain',
  england: 'britain',
  ussr: '苏联',
  prc: '中华人民共和国',
  wwi: '第一次世界大战',
  ww1: '第一次世界大战',
  一战: '第一次世界大战',
  wwii: '第二次世界大战',
  ww2: '第二次世界大战',
  二战: '第二次世界大战',
};

const LATIN = /^[a-z0-9 .'-]+$/;

// 一个词在一段文字里的位置：1 整段即是，0.8 开头，0.7 词首，0.6 词中；没有为 0。
// 三个字母以内的西文词只认词首，免得 uk 找出 Timbuktu
function place(s: string, q: string): number {
  if (s === q) return 1;
  if (s.startsWith(q)) return 0.8;
  const latin = LATIN.test(q);
  for (let i = s.indexOf(q); i > 0; i = s.indexOf(q, i + 1)) {
    if (/[^a-z0-9]/.test(s[i - 1])) return 0.7;
    if (!latin || q.length > 3) return 0.6;
  }
  return 0;
}

// 几个西文词可以不相连、不按次序，但每个都要以词首出现
function everyWord(s: string, q: string): boolean {
  const words = LATIN.test(q) ? q.split(/\s+/) : [];
  return words.length > 1 && words.every((w) => place(s, w) >= 0.7);
}

// 匹配得分：整名 > 名首 > 词首 > 名中 > 各词俱在 > 别的字段；不匹配为 0
function score(q: string, names: Text[], others: Text[] = []): number {
  let best = 0;
  for (const word of ALIASES[q] ? [q, ALIASES[q]] : [q]) {
    for (const s of names.flatMap((n) => [fold(n.zh), fold(n.en)])) best = Math.max(best, place(s, word) * 100 || (everyWord(s, word) ? 55 : 0));
    if (!best && others.flatMap((o) => [fold(o.zh), fold(o.en)]).some((s) => place(s, word) || everyWord(s, word))) best = 30;
  }
  return best;
}

// 朝代的习惯叫法：唐朝、明代、大宋 → 唐、明、北宋与南宋
function dynastyScore(q: string, label: Text): number {
  const n = score(q, [label]);
  const bare = q.match(/^大?([^古近现当时年后]{1,3}?)(?:王朝|朝|代)$/)?.[1] ?? q.match(/^大([^朝代]{1,2})$/)?.[1];
  if (n || !bare) return n;
  if (label.zh === bare) return 95;
  return new RegExp(`(^|[东西南北前后·、与])${bare}($|[·、与（])`).test(label.zh) ? 75 : 0;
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

function goLineage(id: string, year?: number) {
  const s = useAtlas.getState();
  const years = lineagePeriods(LINEAGES.find((l) => l.id === id)!, getMapEngine()?.store.list.map((m) => m.year) ?? []);
  s.setMode('territory');
  s.openLineage(id);
  // 没有指明朝代时，留在离当前年份最近的一代
  const to = year ?? s.year;
  const i = years.reduce((best, y, k) => (Math.abs(y - to) < Math.abs(years[best] - to) ? k : best), 0);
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
      const k = dynastyScore(q, m.label);
      // 与国名同名的一代不重复列出
      if (!k || seen.has(m.label.en) || (n && m.label.en === l.name.en)) continue;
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

  // 名城：以古城名找到的，去往用这个名称的年份
  hits.push(
    ...byScore([
      ...CITIES.map((c) => {
        const n = score(q, c.names.map((x) => x.name));
        const matched = (name: Text) => score(q, [name]) === n;
        const now = c.names[c.names.length - 1].name;
        const past = [...new Set(c.names.map((x) => tx(x.name)))].filter((x) => x !== tx(now));
        return {
          // 得分相同时大城在前
          n: n && n + c.rank,
          hit: {
            key: `c:${c.id}`,
            group: 'find_places',
            glyph: t('city_glyph'),
            thumb: thumbUrl(topicMedia(c.wiki)),
            title: tx(now),
            meta: past.join(' · ') || `${t('city_founded')} ${formatYear(c.founded)}`,
            go: () => {
              const { year } = useAtlas.getState();
              goCity(c.id, matched(cityNameAt(c, year)) ? year : c.names.findLast((x) => matched(x.name))!.from);
            },
          } as Hit,
        };
      }),
      ...CORRIDORS.map((c) => ({
        n: score(q, [c.name]),
        hit: { key: `way:${c.id}`, group: 'find_places', glyph: t(`corridor_glyph_${c.kind}`), thumb: thumbUrl(topicMedia(c.wiki)), title: tx(c.name), meta: formatSpan(c.from, c.to), go: () => goCorridor(c.id) } as Hit,
      })),
    ]).map((x) => x.hit),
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
