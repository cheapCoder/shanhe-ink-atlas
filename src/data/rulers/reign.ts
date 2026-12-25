import type { Reign } from '../../types.ts';

type Eras = [from: number, zh: string, en: string][];

const eraList = (eras: Eras) => (eras.length ? { eras: eras.map(([from, zh, en]) => ({ from, name: { zh, en } })) } : {});

// 一位君主：在位起讫、中文名、英文名，可选的年号表 [改元之年, 中文, 英文]，
// 以及在位纪年的起算之年 epoch（主线上晚于其元年才轮到的君主）
export function r(from: number, to: number, zh: string, en: string, eras: Eras = [], epoch?: number): Reign {
  return { from, to, name: { zh, en }, ...eraList(eras), ...(epoch === undefined ? {} : { epoch }) };
}

// 在位年代为约数的君主
export function ra(from: number, to: number, zh: string, en: string, eras: Eras = []): Reign {
  return { ...r(from, to, zh, en, eras), approx: true };
}
