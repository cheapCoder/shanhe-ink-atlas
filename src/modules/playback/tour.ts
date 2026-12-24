// 导览路线：通史沿时间匀速推进、遇大事停驻；专题与国别路线由一则大事径直飞往下一则
import { useAtlas, type RouteId, type Speed, type TourDepth } from '@/store/useAtlas';
import { getLang, t, tf, tx } from '@/locale';
import { EVENTS } from '@/data/events';
import { LINEAGES, LINEAGE_BY_ID } from '@/data/lineages';
import { TOUR_BY_ID } from '@/data/tours';
import type { HistoryEvent, Text } from '@/types';
import { FULL_RUN_SECONDS } from '@/modules/time_line/timeScale';

export interface Plan {
  id: string;
  name: string;
  stops: HistoryEvent[];
  // 径直飞往下一站，不等时间匀速走到
  direct: boolean;
}

// 一国的大事达到这个数目，才单独成一条国别路线
const MIN_NATION_STOPS = 6;

// 专题与国别路线中，由一站飞往下一站的时间（秒）
export const LEG_SECONDS = 2.6;

// 导览详略对应的最低重要度
export const minImportance = (depth: TourDepth) => 4 - depth;

// 读完一段文字大约要多少秒：中文按每秒 7.5 字，英文按每秒 3.6 词
export function readSeconds(text: Text | undefined): number {
  const s = tx(text);
  if (!s) return 0;
  return getLang() === 'zh' ? [...s].length / 7.5 : s.trim().split(/\s+/).length / 3.6;
}

export const paceOf = (speed: Speed) => (speed === 0.5 ? 1.35 : speed === 2 ? 0.7 : 1);

// 大事的停驻时长：镜头飞抵约两秒，加上读完讲解所需的时间，篇幅越长停得越久。
// 只取决于这一则的篇幅，与路线上共有多少则无关
export function dwellMs(e: HistoryEvent, speed: Speed): number {
  return Math.min(28, Math.max(7, (4.5 + readSeconds(e.summary)) * paceOf(speed))) * 1000;
}

const plans = new Map<string, Plan>();

export function planOf(routeId: RouteId, depth: TourDepth): Plan {
  const key = `${getLang()}|${routeId || depth}`;
  let plan = plans.get(key);
  if (!plan) {
    const id = routeId.slice(2);
    if (routeId.startsWith('t:') && TOUR_BY_ID.has(id)) {
      const tour = TOUR_BY_ID.get(id)!;
      const members = new Set(tour.events);
      plan = { id: routeId, name: tx(tour.name), stops: EVENTS.filter((e) => members.has(e.id)), direct: true };
    } else if (routeId.startsWith('l:') && LINEAGE_BY_ID.has(id)) {
      plan = { id: routeId, name: tf('tour_nation', { name: tx(LINEAGE_BY_ID.get(id)!.name) }), stops: EVENTS.filter((e) => e.lineage === id), direct: true };
    } else {
      plan = { id: '', name: t(`tour_name_${depth}`), stops: EVENTS.filter((e) => e.importance >= minImportance(depth)), direct: false };
    }
    plans.set(key, plan);
  }
  return plan;
}

// 当前所走的路线
export const currentPlan = (): Plan => {
  const s = useAtlas.getState();
  return planOf(s.routeId, s.tourDepth);
};

// 走完一条路线大约多少分钟
export function planMinutes(plan: Plan, speed: Speed): number {
  const hold = plan.stops.reduce((sum, e) => sum + dwellMs(e, speed) / 1000, 0);
  const travel = plan.direct ? plan.stops.length * LEG_SECONDS * paceOf(speed) : FULL_RUN_SECONDS / speed;
  return Math.max(1, Math.round((hold + travel) / 60));
}

// 可单独成线的国家，按大事多少排列
export const nationRoutes = (): { id: string; count: number }[] =>
  LINEAGES.map((l) => ({ id: l.id, count: EVENTS.filter((e) => e.lineage === l.id).length }))
    .filter((n) => n.count >= MIN_NATION_STOPS)
    .sort((a, b) => b.count - a.count);

export const isRoute = (routeId: string): boolean =>
  (routeId.startsWith('t:') && TOUR_BY_ID.has(routeId.slice(2))) || (routeId.startsWith('l:') && LINEAGE_BY_ID.has(routeId.slice(2)) && EVENTS.some((e) => e.lineage === routeId.slice(2)));

