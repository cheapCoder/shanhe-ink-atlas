// 纪年的写法。语言作为参数传入，不依赖界面状态，应用与构建脚本（scripts/vite/pages.ts）共用
import type { Lang } from '../types.ts';

// 连续年份取整用于展示；不存在公元 0 年，0 归入公元元年
export function displayYear(y: number): number {
  const r = Math.round(y);
  return r === 0 ? 1 : r;
}

// 公元前221年 / 1405年；221 BCE / 79 CE / 1405
export function yearText(y: number, lang: Lang, withUnit = true): string {
  const r = displayYear(y);
  if (lang === 'en') {
    if (r < 0) return `${-r} BCE`;
    return withUnit && r < 1000 ? `${r} CE` : `${r}`;
  }
  const unit = withUnit ? '年' : '';
  return r < 0 ? `公元前${-r}${unit}` : `${r}${unit}`;
}

// 公元前221—前207年 / 公元前27—公元14年 / 1405—1433年；221–207 BCE / 27 BCE – 14 CE / 1405–1433
export function rangeText(from: number, to: number | undefined, lang: Lang): string {
  if (to === undefined || displayYear(to) === displayYear(from)) return yearText(from, lang);
  const a = displayYear(from);
  const b = displayYear(to);
  if (lang === 'en') {
    if (a < 0 && b < 0) return `${-a}–${-b} BCE`;
    if (a < 0) return `${-a} BCE – ${b} CE`;
    return `${a}–${b}${b < 1000 ? ' CE' : ''}`;
  }
  if (a < 0 && b < 0) return `公元前${-a}—前${-b}年`;
  if (a < 0) return `公元前${-a}—公元${b}年`;
  return `${a}—${b}年`;
}

// 年代不确切的，前面加“约”
export const approxText = (approx: boolean | undefined, lang: Lang): string => (!approx ? '' : lang === 'en' ? 'c. ' : '约');
