// 播放驱动：纵览按卷面匀速推进并在大事处停驻，专题与国别路线则一站站径直飞过去；
// 人物沿路线逐段行进；战役逐阶段推移战线；疆域逐代切换
import { useEffect } from 'react';
import { useAtlas, YEAR_MIN, type Speed } from '@/store/useAtlas';
import { FIGURE_BY_ID } from '@/data/figures';
import { LINEAGE_BY_ID } from '@/data/lineages';
import { BATTLE_BY_ID } from '@/data/battles';
import type { BattlePhase, HistoryEvent, Waypoint } from '@/types';
import { getMapEngine } from '@/modules/map_view/mapBus';
import { FULL_RUN_SECONDS, tToYear, yearToT } from '@/modules/time_line/timeScale';
import { lineagePeriods, periodAt } from '@/modules/territory/lineage';
import { haversineKm, legLonLats } from '@/modules/figure_route/geometry';
import { frameBattle, framePhase } from '@/modules/battle_map/framing';
import { playAccent } from '@/modules/sound/useAmbience';
import { currentPlan, dwellMs, LEG_SECONDS, paceOf, readSeconds } from './tour';

type State = ReturnType<typeof useAtlas.getState>;

// 本轮通史导览中已停驻过的大事
const presented = new Set<string>();

// 由一站飞往下一站的途中：年份与镜头同时走到
interface Hop {
  to: HistoryEvent;
  fromT: number;
  toT: number;
  start: number;
  ms: number;
}
let hop: Hop | null = null;

// 路线上最近讲过的一站：读者收起详情卡后，仍知道该往下讲哪一则
let lastStop: string | null = null;

// 行迹站点的停留时长：随讲解篇幅伸缩
function stationMs(w: Waypoint, speed: Speed): number {
  return Math.min(24, Math.max(2.2, (1.6 + readSeconds(w.detail)) * paceOf(speed))) * 1000;
}

// 战局阶段的停留时长：讲解多一些，停得也久一些
function phaseMs(p: BattlePhase, speed: Speed): number {
  return Math.min(24, Math.max(5, (2.5 + readSeconds(p.detail)) * paceOf(speed))) * 1000;
}

const flyToEvent = (e: HistoryEvent, ms = 2000) => getMapEngine()?.flyTo(e.coord, e.zoom ?? 3.2, ms);

// 展开一则大事。hold 为导览到站停驻；否则是读者自己点开的，导览就此停下，免得看到一半被翻走
export function presentEvent(e: HistoryEvent, hold: boolean, fly = true) {
  const s = useAtlas.getState();
  hop = null;
  // 疆域、人物、战役各有自己的详情，大事卡要到纪事里才展得开
  if (s.mode !== 'overview' && s.mode !== 'events') s.setMode('events');
  if (!hold) s.setPlaying(false);
  s.openEvent(e.id);
  s.setYear(e.year);
  presented.add(e.id);
  lastStop = e.id;
  if (fly) flyToEvent(e);
  if (hold) {
    // 手动翻页时一直停着，等读者点“继续”
    s.setHold(s.tourManual ? Infinity : performance.now() + dwellMs(e, s.speed));
    playAccent(e.category);
  }
}

// 启程走一条路线：专题与国别从第一站讲起；通史从当前年份接着走，已在卷末则从头开始
export function startRoute(routeId: string) {
  const s = useAtlas.getState();
  if (s.mode !== 'overview') s.setMode('overview');
  s.setRouteId(routeId);
  presented.clear();
  hop = null;
  lastStop = null;
  const plan = currentPlan();
  s.setPlaying(true);
  if (plan.direct && plan.stops[0]) presentEvent(plan.stops[0], true);
  else {
    s.openEvent(null);
    if (yearToT(s.year) >= 0.995) s.setYear(YEAR_MIN);
  }
}

// 放大看图等时候让导览原地等着，返回的函数恢复原状：停驻的接着计时，行进中的接着走
export function holdStill(): () => void {
  const s = useAtlas.getState();
  if (!s.playing) return () => undefined;
  if (s.holdUntil === null) {
    s.setPlaying(false);
    return () => useAtlas.getState().setPlaying(true);
  }
  const left = s.holdUntil - performance.now();
  useAtlas.setState({ holdUntil: Infinity });
  return () => {
    const { playing, holdUntil } = useAtlas.getState();
    if (playing && holdUntil === Infinity) useAtlas.setState({ holdUntil: performance.now() + Math.max(left, 1500) });
  };
}

// 路线上与当前画面相邻的一站
function neighbour(s: State, dir: 1 | -1): HistoryEvent | undefined {
  const { stops } = currentPlan();
  const at = stops.findIndex((e) => e.id === (s.eventId ?? lastStop));
  if (at >= 0) return stops[at + dir];
  return dir > 0 ? stops.find((e) => e.year > s.year) : [...stops].reverse().find((e) => e.year < s.year);
}

// 导览中跳到上一站或下一站，不打断播放
export function skipStop(dir: 1 | -1) {
  const s = useAtlas.getState();
  const next = neighbour(s, dir);
  if (next) presentEvent(next, s.playing);
}

const nextStop = (from: number, to: number) =>
  currentPlan().stops.find((e) => {
    const t = yearToT(e.year);
    return t >= from && t <= to && !presented.has(e.id);
  });

// 专题与国别路线：镜头直飞下一站，沿途年代快速翻过
function stepDirect(s: State, now: number) {
  if (!hop) {
    const to = neighbour(s, 1);
    if (!to) {
      s.setPlaying(false);
      getMapEngine()?.resetView(2600);
      return;
    }
    hop = { to, fromT: yearToT(s.year), toT: yearToT(to.year), start: now, ms: LEG_SECONDS * paceOf(s.speed) * 1000 };
    getMapEngine()?.prefetchYear(to.year);
    flyToEvent(to, hop.ms);
    return;
  }
  const u = Math.min(1, (now - hop.start) / hop.ms);
  if (u >= 1) return presentEvent(hop.to, true, false);
  s.setYear(tToYear(hop.fromT + (hop.toT - hop.fromT) * (u * u * (3 - 2 * u))));
}

function stepOverview(s: State, dt: number, now: number) {
  if (s.tour && currentPlan().direct) return stepDirect(s, now);
  const t0 = yearToT(s.year);
  const t1 = Math.min(1, t0 + (dt * s.speed) / FULL_RUN_SECONDS);
  if (s.tour) {
    const hit = nextStop(t0, t1);
    if (hit) return presentEvent(hit, true);
  }
  s.setYear(tToYear(t1));
  if (t1 >= 1) s.setPlaying(false);
}

// 停驻结束：下一则大事若近在眼前（两秒多的卷面路程以内），不必先退回全图，届时直接从此处飞过去
const CHAIN_SECONDS = 2.4;

function leaveEvent(s: State) {
  if (s.tour && currentPlan().direct) return;
  const t0 = yearToT(s.year);
  const ahead = (CHAIN_SECONDS * s.speed) / FULL_RUN_SECONDS;
  if (s.tour && nextStop(t0, t0 + ahead)) return;
  getMapEngine()?.resetView(2600);
}

// 每段路程的时长：与距离相关，限制在 1.6—5 秒之间
const legSeconds = (a: Waypoint, b: Waypoint) => Math.min(5, Math.max(1.6, 1.3 + haversineKm(a.coord, b.coord) / 2200));

export function frameLeg(figureId: string, index: number) {
  const f = FIGURE_BY_ID.get(figureId);
  const a = f?.route[index];
  const b = f?.route[index + 1];
  if (!a) return;
  const pts = b ? legLonLats(a, b) : [a.coord];
  getMapEngine()?.flyToBounds(pts, b ? 5 : 4.5, 1500);
}

function stepRoute(s: State, dt: number, now: number) {
  const f = s.figureId ? FIGURE_BY_ID.get(s.figureId) : null;
  if (!f) return s.setPlaying(false);
  const i = Math.floor(s.routeStep);
  if (i >= f.route.length - 1) return s.setPlaying(false);
  const a = f.route[i];
  const b = f.route[i + 1];
  const next = Math.min(i + 1, s.routeStep + (dt * s.speed) / legSeconds(a, b));
  s.setRouteStep(next);
  s.setYear(a.year + (b.year - a.year) * (next - i));
  if (next >= i + 1) {
    s.setHold(now + stationMs(b, s.speed));
    frameLeg(f.id, i + 1);
  }
}

// 战线由一个阶段推移到下一阶段约需 2.6 秒；起步时镜头先框住前后两个阶段
const MORPH_SECONDS = 2.6;

function stepBattle(s: State, dt: number, now: number) {
  const b = s.battleId ? BATTLE_BY_ID.get(s.battleId) : null;
  if (!b) return s.setPlaying(false);
  const i = Math.floor(s.battleStep + 1e-6);
  if (i >= b.phases.length - 1) {
    // 推演完毕：镜头拉远到整场战役，历次战线的残影一并收在眼底
    s.setPlaying(false);
    frameBattle(b, 2200);
    return;
  }
  if (s.battleStep - i < 1e-6) framePhase(b, i + 1, 1300);
  const next = Math.min(i + 1, s.battleStep + (dt * s.speed) / MORPH_SECONDS);
  const [p, q] = [b.phases[i], b.phases[i + 1]];
  s.setBattleStep(next);
  s.setYear(p.year + (q.year - p.year) * (next - i));
  if (next >= i + 1) s.setHold(now + phaseMs(q, s.speed));
}

const PERIOD_MS = 3000;

function periodsOf(s: State): number[] {
  const lineage = s.lineageId ? LINEAGE_BY_ID.get(s.lineageId) : null;
  return lineage ? lineagePeriods(lineage, getMapEngine()?.store.list.map((m) => m.year) ?? []) : [];
}

function stepPeriod(s: State, now: number) {
  const periods = periodsOf(s);
  const i = periodAt(periods, s.year) + 1;
  if (i >= periods.length) return s.setPlaying(false);
  s.setYear(periods[i]);
  s.setHold(now + PERIOD_MS / s.speed);
}

// 起步。人物行迹先框住要走的一程；已经走到尽头的，从头再来
function setOff(s: State, now: number) {
  const f = s.mode === 'figure' && s.figureId ? FIGURE_BY_ID.get(s.figureId) : null;
  const b = s.mode === 'battle' && s.battleId ? BATTLE_BY_ID.get(s.battleId) : null;
  if (f) {
    const done = s.routeStep >= f.route.length - 1;
    if (done) {
      s.setRouteStep(0);
      s.setYear(f.route[0].year);
    }
    if (s.holdUntil === null) frameLeg(f.id, done ? 0 : Math.floor(s.routeStep));
  } else if (b && s.battleStep >= b.phases.length - 1) {
    s.setBattleStep(0);
    s.setYear(b.phases[0].year);
  } else if (s.mode === 'territory') {
    const periods = periodsOf(s);
    if (!periods.length || periodAt(periods, s.year) < periods.length - 1) return;
    s.setYear(periods[0]);
    s.setHold(now + PERIOD_MS / s.speed);
  } else if (s.mode !== 'overview' && s.mode !== 'events') return;
  else if (s.tour && currentPlan().direct) {
    if (!neighbour(s, 1)) presentEvent(currentPlan().stops[0], true);
  } else if (yearToT(s.year) >= 1) {
    presented.clear();
    s.openEvent(null);
    s.setYear(YEAR_MIN);
  }
}

export function usePlayback() {
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let lastYear = useAtlas.getState().year;
    let running = false;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const elapsed = now - last;
      const dt = Math.min(0.1, elapsed / 1000);
      last = now;
      const s = useAtlas.getState();

      // 年份往回走之后，允许已讲解过的大事再次停驻；眼前展开着的这一则除外
      if (s.year < lastYear - 1) {
        presented.clear();
        if (s.eventId) presented.add(s.eventId);
      }
      lastYear = s.year;
      if (!s.playing) {
        hop = null;
        running = false;
        return;
      }
      if (!running) {
        running = true;
        return setOff(s, now);
      }
      if (s.holdUntil !== null) {
        // 读者正在看详情卡：停驻顺延，不催着往前走
        if (s.holdPaused && s.holdUntil > 0) return s.shiftHold(elapsed);
        if (now < s.holdUntil) return;
        s.setHold(null);
        if (s.mode === 'overview') leaveEvent(s);
        return;
      }
      if (s.mode === 'figure') stepRoute(s, dt, now);
      else if (s.mode === 'battle') stepBattle(s, dt, now);
      else if (s.mode === 'territory') stepPeriod(s, now);
      else stepOverview(s, dt, now);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
}
