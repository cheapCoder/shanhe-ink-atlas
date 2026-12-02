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
