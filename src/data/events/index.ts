// 大事纪年，按时代分文件存放。年份负数为公元前；approx 表示年代为约数；date 为可考的日期（公元前及 1582 年以前为儒略历）。
// 讲解文字依据所列维基百科条目及其引用的史料撰写；撰写约定见 docs/content-guide.md
import type { HistoryEvent } from '../../types.ts';
import { EVENTS_ANTIQUITY } from './antiquity.ts';
import { EVENTS_ANTIQUITY_2 } from './antiquity_2.ts';
import { EVENTS_MEDIEVAL } from './medieval.ts';
import { EVENTS_MEDIEVAL_2 } from './medieval_2.ts';
import { EVENTS_EARLY_MODERN } from './early_modern.ts';
import { EVENTS_EARLY_MODERN_2 } from './early_modern_2.ts';
import { EVENTS_MODERN } from './modern.ts';
import { EVENTS_MODERN_2 } from './modern_2.ts';
import { EVENTS_MODERN_3 } from './modern_3.ts';

// 同一年内按日期先后（没有日期的排在前面，保持文件里的次序）
const dayOf = (e: HistoryEvent): number => {
  const m = e.date?.match(/^-?\d+-(\d{2})(?:-(\d{2}))?$/);
  return m ? Number(m[1]) * 32 + Number(m[2] ?? 0) : 0;
};

export const EVENTS: HistoryEvent[] = [
  ...EVENTS_ANTIQUITY,
  ...EVENTS_ANTIQUITY_2,
  ...EVENTS_MEDIEVAL,
  ...EVENTS_MEDIEVAL_2,
  ...EVENTS_EARLY_MODERN,
  ...EVENTS_EARLY_MODERN_2,
  ...EVENTS_MODERN,
  ...EVENTS_MODERN_2,
  ...EVENTS_MODERN_3,
].sort((a, b) => a.year - b.year || dayOf(a) - dayOf(b));

export const EVENT_BY_ID = new Map(EVENTS.map((e) => [e.id, e]));
