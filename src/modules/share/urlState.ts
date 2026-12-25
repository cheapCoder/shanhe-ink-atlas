// 地址栏状态：把当前所看的年份、模式与选中项写进地址的 # 片段，复制地址即可分享同一画面；
// 也认得条目的固定网址（见 utils/permalink.ts），分享时优先给出固定网址，转发后带有标题与题图
import { useEffect } from 'react';
import { useAtlas, YEAR_MAX, YEAR_MIN } from '@/store/useAtlas';
import { EVENT_BY_ID } from '@/data/events';
import { FIGURE_BY_ID } from '@/data/figures';
import { LINEAGE_BY_ID } from '@/data/lineages';
import { BATTLE_BY_ID } from '@/data/battles';
import { CITY_BY_ID } from '@/data/cities';
import { CORRIDOR_BY_ID } from '@/data/corridors';
import { isRoute, planOf } from '@/modules/playback/tour';
import { startRoute } from '@/modules/playback/usePlayback';
import { openBattleAt } from '@/modules/battle_map/framing';
import { goCity, goCorridor } from '@/modules/places/goPlace';
import type { Mode } from '@/types';
import { getLang } from '@/locale';
import { parsePath, pathOf, type EntryKind } from '@/utils/permalink';
import { getMapEngine } from '@/modules/map_view/mapBus';
import { bestYear } from '@/modules/territory/lineage';
import { leaveQuiz, startQuiz, useQuiz } from '@/modules/quiz/useQuiz';

const MODES: Mode[] = ['overview', 'territory', 'figure', 'battle', 'events'];

export interface Link {
  mode?: Mode;
  route?: string;
  year?: number;
  event?: string;
  figure?: string;
  step?: number;
  lineage?: string;
  battle?: string;
  city?: string;
  corridor?: string;
  quiz?: boolean;
}

export function parse(hash: string): Link {
  const p = new URLSearchParams(hash.replace(/^#/, ''));
  const link: Link = {};
  const mode = p.get('m') as Mode | null;
  if (mode && MODES.includes(mode)) link.mode = mode;
  const route = p.get('r');
  if (route && isRoute(route)) link.route = route;
  const year = Number(p.get('y'));
  if (p.has('y') && Number.isFinite(year) && year >= YEAR_MIN && year <= YEAR_MAX) link.year = year;
  const event = p.get('e');
  if (event && EVENT_BY_ID.has(event)) link.event = event;
  const figure = p.get('f');
  if (figure && FIGURE_BY_ID.has(figure)) link.figure = figure;
  const step = Number(p.get('s'));
  if (p.has('s') && Number.isInteger(step) && step >= 0) link.step = step;
  const lineage = p.get('l');
  if (lineage && LINEAGE_BY_ID.has(lineage)) link.lineage = lineage;
  const battle = p.get('b');
  if (battle && BATTLE_BY_ID.has(battle)) link.battle = battle;
  const city = p.get('c');
  if (city && CITY_BY_ID.has(city)) link.city = city;
  const corridor = p.get('w');
  if (corridor && CORRIDOR_BY_ID.has(corridor)) link.corridor = corridor;
  if (p.has('quiz')) link.quiz = true;
  return link;
}

// 固定网址所指的条目，写成与 # 片段相同的形式；不存在的条目按没有处理
export function entryHash(kind: EntryKind, id: string): string {
  const key: Record<EntryKind, string> = { event: `e=${id}`, figure: `m=figure&f=${id}`, nation: `m=territory&l=${id}`, battle: `m=battle&b=${id}`, tour: `r=t:${id}`, city: `c=${id}`, corridor: `w=${id}` };
  return key[kind];
}

function initialLink(): Link {
  const link = parse(location.hash);
  if (Object.keys(link).length) return link;
  const page = parsePath(location.pathname);
  return page?.kind && page.id ? parse(entryHash(page.kind, page.id)) : {};
}

let initial = initialLink();

export const hasDeepLink = () => Object.keys(initial).length > 0;

export const initialEntry = (): Readonly<Link> => initial;

// 开篇的捷径：展卷后直接去往某一画面，写法与地址栏片段相同
export const presetLink = (hash: string) => (initial = parse(hash));

function apply(link: Link) {
  if (link.quiz) return startQuiz();
  if (useQuiz.getState().on) leaveQuiz();
  const s = useAtlas.getState();
  const engine = getMapEngine();
  const mode = link.mode ?? (link.figure ? 'figure' : link.battle ? 'battle' : link.lineage ? 'territory' : 'overview');
  s.setMode(mode);
  // 没有指明年份时，名城看今天的样子（已毁弃的看最后一年），古道看开通之年
  if (link.city) return goCity(link.city, link.year ?? YEAR_MAX);
  if (link.corridor) return goCorridor(link.corridor, link.year ?? YEAR_MIN);
  if (mode === 'overview' && link.route) {
    // 只给了路线就从头走起；同时指明某一则大事或某一年时停在那里，由读者决定何时继续
    if (!link.event && link.year === undefined) return startRoute(link.route);
    s.setRouteId(link.route);
  }
  if (mode === 'figure' && link.figure) {
    const f = FIGURE_BY_ID.get(link.figure)!;
    const step = Math.min(f.route.length - 1, link.step ?? 0);
    s.openFigure(f.id);
    s.setRouteStep(step);
    s.setYear(f.route[step].year);
    engine?.flyToBounds(f.route.map((w) => w.coord), 4.5, 1600);
  } else if (mode === 'battle' && link.battle) {
    openBattleAt(BATTLE_BY_ID.get(link.battle)!, link.step ?? 0);
  } else if (mode === 'territory' && link.lineage) {
    s.openLineage(link.lineage);
    const year = link.year ?? (engine ? bestYear(LINEAGE_BY_ID.get(link.lineage)!, engine.store.areas, engine.store.list.map((m) => m.year)) : null);
    if (year !== null) s.setYear(year);
  } else if (link.event) {
    const e = EVENT_BY_ID.get(link.event)!;
    s.openEvent(e.id);
    s.setYear(e.year);
    engine?.flyTo(e.coord, e.zoom ?? 3.2, 2000);
  } else if (link.year !== undefined) s.setYear(link.year);
}

export function serialize(): string {
  // 答题时地址栏不能透露年份
  if (useQuiz.getState().on) return 'quiz';
  const s = useAtlas.getState();
  const p = new URLSearchParams();
  if (s.mode !== 'overview') p.set('m', s.mode);
  if (s.cityId) p.set('c', s.cityId);
  else if (s.corridorId) p.set('w', s.corridorId);
  else if (s.mode === 'figure' && s.figureId) {
    p.set('f', s.figureId);
    const step = Math.round(s.routeStep);
    if (step > 0) p.set('s', String(step));
  } else if (s.mode === 'battle' && s.battleId) {
    p.set('b', s.battleId);
    const step = Math.round(s.battleStep);
    if (step > 0) p.set('s', String(step));
  } else if (s.mode === 'territory' && s.lineageId) {
    p.set('l', s.lineageId);
    p.set('y', String(Math.round(s.year)));
  } else {
    // 路线只在眼前展开的正是其中一站时写入；走完或离开之后，分享的是眼前的画面，不是整条路线
    if (s.mode === 'overview' && s.routeId && planOf(s.routeId, s.tourDepth).stops.some((e) => e.id === s.eventId)) p.set('r', s.routeId);
    if (s.eventId) p.set('e', s.eventId);
  }
  if (![...p.keys()].some((k) => 'fble'.includes(k))) p.set('y', String(Math.round(s.year)));
  return p.toString();
}

// 展卷后套用链接里的画面；此后状态变化时（稍作节流）回写地址栏
export function useUrlState() {
  const started = useAtlas((s) => s.started);
  useEffect(() => {
    if (!started) return;
    if (hasDeepLink()) apply(initial);
    let timer = 0;
    const write = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const hash = serialize();
        // 离开固定网址所指的条目后，路径回到首页，免得路径与画面对不上
        const home = parsePath(location.pathname) ? pathOf(getLang()) : location.pathname;
        if (`#${hash}` !== location.hash) history.replaceState(null, '', `${home}${location.search}#${hash}`);
      }, 400);
    };
    const unsub = useAtlas.subscribe((s, prev) => {
      if (s.playing && s.holdUntil === null) return;
      if (s.mode !== prev.mode || s.routeId !== prev.routeId || s.eventId !== prev.eventId || s.figureId !== prev.figureId || s.lineageId !== prev.lineageId || s.battleId !== prev.battleId || s.cityId !== prev.cityId || s.corridorId !== prev.corridorId || Math.round(s.battleStep) !== Math.round(prev.battleStep) || Math.round(s.year) !== Math.round(prev.year) || Math.round(s.routeStep) !== Math.round(prev.routeStep) || s.playing !== prev.playing) write();
    });
    const unsubQuiz = useQuiz.subscribe((s, prev) => s.on !== prev.on && write());
    const onHash = () => apply(parse(location.hash));
    window.addEventListener('hashchange', onHash);
    return () => {
      unsub();
      unsubQuiz();
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', onHash);
    };
  }, [started]);
}

// 当前画面的完整链接：条目有固定网址就用固定网址，所停的站点、年份等细节仍写在 # 片段里
export function shareUrl(): string {
  const hash = serialize();
  const link = parse(hash);
  const [kind, id] = ((): [EntryKind?, string?] => {
    if (link.city) return ['city', link.city];
    if (link.corridor) return ['corridor', link.corridor];
    if (link.figure) return ['figure', link.figure];
    if (link.battle) return ['battle', link.battle];
    if (link.lineage) return ['nation', link.lineage];
    if (link.event) return ['event', link.event];
    return [];
  })();
  const path = pathOf(getLang(), kind, id);
  const same = kind && id && new URLSearchParams(entryHash(kind, id)).toString() === hash;
  return `${location.origin}${path}${same ? '' : `#${hash}`}`;
}
