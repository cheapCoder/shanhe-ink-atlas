import type { BattleSite, BattleSiteKind, BattleThrust, LonLat, WikiRef } from '../../types.ts';

// 一种语言下的纪事文案：地名、一句话（发生了什么）
type Lines = [name: string, note: string];

interface SiteExtra {
  date?: string;
  event?: string;
  wiki?: WikiRef;
}

// 战地纪事：种类、主动的一方（双方之事写 null）、经度、纬度、中文文案、英文文案。
// date 为可考的日期，event 关联纪事中的大事，wiki 指向延伸阅读与配图所依据的条目
export function site(kind: BattleSiteKind, side: 0 | 1 | null, lon: number, lat: number, zh: Lines, en: Lines, extra: SiteExtra = {}): BattleSite {
  return { kind, ...(side === null ? {} : { side }), coord: [lon, lat], name: { zh: zh[0], en: en[0] }, note: { zh: zh[1], en: en[1] }, ...extra };
}

// 攻势：一方、点列（自出发地经途经点至兵锋所及）；sea 为渡海、登陆
export const push = (side: 0 | 1, path: LonLat[], sea = false): BattleThrust => (sea ? { side, path, sea } : { side, path });

const km = (a: LonLat, b: LonLat) => {
  const r = Math.PI / 180;
  const h = Math.sin(((b[1] - a[1]) * r) / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin(((b[0] - a[0]) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};

// 按兵力定宽的进军路线（仿米纳德流图）：一条路线、起止两端的兵力，在 cuts 所列的点序号处切成几段，
// 各段分给相继的阶段；切点处的兵力按沿途路程线性插值，只作箭头宽窄的示意
export function band(side: 0 | 1, route: LonLat[], men: [number, number], cuts: number[] = []): BattleThrust[] {
  const dist = route.map((_, i) => route.slice(0, i + 1).reduce((d, p, j) => (j ? d + km(route[j - 1], p) : 0), 0));
  const total = dist[dist.length - 1] || 1;
  const at = (i: number) => Math.round(men[0] + ((men[1] - men[0]) * dist[i]) / total);
  const edges = [0, ...cuts, route.length - 1];
  return edges.slice(1).map((end, k) => ({ side, path: route.slice(edges[k], end + 1), strength: [at(edges[k]), at(end)] }));
}
