// 某国某年的在位者与年号，供顶部纪年显示。年表在展卷前后另行载入（见 prose.ts），到达之前按没有数据处理
import type { EraName, Reign } from '../types.ts';

let rulers: Record<string, Reign[]> = {};

export const installRulers = (all: Record<string, Reign[]>) => {
  rulers = all;
};

export interface ReignAt {
  reign: Reign;
  era?: EraName;
  // 年号或在位的第几年（中国无年号的君主按在位年数计）
  count?: number;
}

// 从 from 起算的第几年：没有公元 0 年，跨过公元前后时少算一年
const nth = (from: number, year: number) => year - from + 1 - (from < 0 && year > 0 ? 1 : 0);

// 某国某年在位者：取在位期覆盖该年的最后一位；年号取其改元不晚于该年的最后一个，
// 有年号表而尚未改元时沿用紧接其前的上一位君主的最后一个年号（没有年号表的君主不沿用）；
// 中国无年号的君主按在位纪年计年，年代为约数的不计
export function reignAt(lineageId: string, year: number): ReignAt | null {
  const list = rulers[lineageId];
  if (!list) return null;
  let i = -1;
  for (let j = 0; j < list.length; j++) if (list[j].from <= year && year <= list[j].to) i = j;
  if (i < 0) return null;
  const reign = list[i];
  let era: EraName | undefined;
  for (const e of reign.eras ?? []) if (e.from <= year) era = e;
  const prev = list[i - 1];
  if (!era && reign.eras?.length && prev?.eras?.length && prev.to >= year - 1) era = prev.eras[prev.eras.length - 1];
  if (era) return { reign, era, count: nth(era.from, year) };
  if (lineageId === 'china' && !reign.approx) return { reign, count: nth(reign.epoch ?? reign.from, year) };
  return { reign };
}
