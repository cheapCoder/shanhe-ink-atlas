// 地址栏状态：把当前所看的年份、模式与选中项写进地址的 # 片段，复制地址即可分享同一画面
import { useEffect } from 'react';
import { useAtlas, YEAR_MAX, YEAR_MIN } from '@/store/useAtlas';
import { EVENT_BY_ID } from '@/data/events';
import { FIGURE_BY_ID } from '@/data/figures';
import { LINEAGE_BY_ID } from '@/data/lineages';
import { BATTLE_BY_ID } from '@/data/battles';
import { isRoute } from '@/modules/playback/tour';
import { startRoute } from '@/modules/playback/usePlayback';
import { openBattleAt } from '@/modules/battle_map/framing';
import type { Mode } from '@/types';
import { getLang } from '@/locale';
import { getMapEngine } from '@/modules/map_view/mapBus';

const MODES: Mode[] = ['overview', 'territory', 'figure', 'battle', 'events'];

interface Link {
  mode?: Mode;
  route?: string;
  year?: number;
  event?: string;
  figure?: string;
  step?: number;
  lineage?: string;
  battle?: string;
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
  return link;
}

let initial = parse(location.hash);

export const hasDeepLink = () => Object.keys(initial).length > 0;

// 开篇的捷径：展卷后直接去往某一画面，写法与地址栏片段相同
export const presetLink = (hash: string) => (initial = parse(hash));

function apply(link: Link) {
  const s = useAtlas.getState();
  const engine = getMapEngine();
  const mode = link.mode ?? (link.figure ? 'figure' : link.battle ? 'battle' : link.lineage ? 'territory' : 'overview');
  s.setMode(mode);
  if (mode === 'overview' && link.route) {
    // 只给了路线就从头走起；同时指明某一则大事时停在那里，由读者决定何时继续
    if (!link.event) return startRoute(link.route);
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
    if (link.year !== undefined) s.setYear(link.year);
  } else if (link.event) {
    const e = EVENT_BY_ID.get(link.event)!;
    s.openEvent(e.id);
    s.setYear(e.year);
    engine?.flyTo(e.coord, e.zoom ?? 3.2, 2000);
  } else if (link.year !== undefined) s.setYear(link.year);
}

export function serialize(): string {
  const s = useAtlas.getState();
  const p = new URLSearchParams();
  if (s.mode !== 'overview') p.set('m', s.mode);
  if (s.mode === 'figure' && s.figureId) {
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
    if (s.mode === 'overview' && s.routeId) p.set('r', s.routeId);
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
        if (`#${hash}` !== location.hash) history.replaceState(null, '', `${location.pathname}${location.search}#${hash}`);
      }, 400);
    };
    const unsub = useAtlas.subscribe((s, prev) => {
      if (s.playing && s.holdUntil === null) return;
      if (s.mode !== prev.mode || s.routeId !== prev.routeId || s.eventId !== prev.eventId || s.figureId !== prev.figureId || s.lineageId !== prev.lineageId || s.battleId !== prev.battleId || Math.round(s.battleStep) !== Math.round(prev.battleStep) || Math.round(s.year) !== Math.round(prev.year) || Math.round(s.routeStep) !== Math.round(prev.routeStep) || s.playing !== prev.playing) write();
    });
    const onHash = () => apply(parse(location.hash));
    window.addEventListener('hashchange', onHash);
    return () => {
      unsub();
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', onHash);
    };
  }, [started]);
}

// 当前画面的完整链接：带上语言，朋友打开时与自己看到的一致
export const shareUrl = () => `${location.origin}${location.pathname}?lang=${getLang()}#${serialize()}`;
