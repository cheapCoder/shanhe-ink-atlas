import { getLang, tx } from '@/locale';
import type { ReignAt } from '@/data/reigns';
import { approxText, displayYear, rangeText, yearText } from './yearText';

export { displayYear };

// 界面里的纪年一律取当前语言，写法见 yearText.ts
export const formatYear = (y: number, withUnit = true): string => yearText(y, getLang(), withUnit);

export const formatRange = (from: number, to?: number): string => rangeText(from, to, getLang());

// 时间轴刻度等紧凑场景：前221 / 1206；221 BC / 1206
export function formatYearShort(y: number): string {
  const r = displayYear(y);
  if (getLang() === 'en') return r < 0 ? `${-r} BC` : `${r}`;
  return r < 0 ? `前${-r}` : `${r}`;
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// 带日期的纪年：'1453-05-29' → 1453年5月29日 / 29 May 1453；'-44-03-15' → 公元前44年3月15日 / 15 March 44 BCE
export function formatDated(year: number, date?: string): string {
  const m = date?.match(/^-?\d+-(\d{2})(?:-(\d{2}))?$/);
  if (!m) return formatYear(year);
  const month = Number(m[1]);
  if (getLang() === 'en') return `${m[2] ? `${Number(m[2])} ` : ''}${MONTHS[month - 1]} ${formatYear(year)}`;
  return `${formatYear(year)}${month}月${m[2] ? `${Number(m[2])}日` : ''}`;
}

// 大事的年代：历时数年的写起讫，有确切日期的写到日，年代不确切的注明
export function formatWhen(e: { year: number; endYear?: number; date?: string; approx?: boolean }): string {
  return approxText(e.approx, getLang()) + (e.endYear ? formatRange(e.year, e.endYear) : formatDated(e.year, e.date));
}

// 人物的生卒年
export const formatLife = (f: { birth: number; death: number; approx?: boolean }): string => approxText(f.approx, getLang()) + formatRange(f.birth, f.death);

// 取整并加千分位。不用 toLocaleString：它首次调用要载入各国数字格式，会在点开国家的那一下停顿数十毫秒
export const thousands = (n: number): string => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ',');

// 面积：中文以“万平方公里”计，英文以 million km² 计
export function formatArea(km2: number): string {
  if (getLang() === 'en') {
    const m = km2 / 1e6;
    return m >= 10 ? m.toFixed(1) : m >= 0.1 ? m.toFixed(2) : m.toFixed(3);
  }
  const wan = km2 / 1e4;
  return wan >= 100 ? thousands(wan) : wan.toFixed(1);
}

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// 只到月份的纪年（地图上的战线题注）：1950年9月 / Sep 1950；没有日期时只写年份
export function formatMonth(year: number, date?: string): string {
  const m = date?.match(/^-?\d+-(\d{2})/);
  if (!m) return formatYear(year);
  const month = Number(m[1]);
  if (getLang() === 'en') return `${MONTHS_SHORT[month - 1]} ${formatYear(year)}`;
  return `${formatYear(year)}${month}月`;
}

const DIGITS = '〇一二三四五六七八九';

// 年号纪年的年数：1 → 元，4 → 四，39 → 三十九
function hanYear(n: number): string {
  if (n === 1) return '元';
  const tens = Math.floor(n / 10);
  return `${tens > 1 ? DIGITS[tens] : ''}${tens ? '十' : ''}${n % 10 ? DIGITS[n % 10] : ''}`;
}

// 在位者与年号：唐太宗 · 贞观四年 / Emperor Taizong of Tang · Zhenguan 4；没有年号的写在位年数：周平王四十九年
export function formatReign({ reign, era, count }: ReignAt): string {
  const en = getLang() === 'en';
  const name = `${approxText(reign.approx, getLang())}${tx(reign.name)}`;
  if (!count) return name;
  // 年号已含在国号里（中华民国 · 民国）时不重复
  const own = era && !reign.name.zh.includes(era.name.zh);
  if (en) return own ? `${name} · ${era.name.en} ${count}` : `${name}, year ${count}`;
  if (era) return `${own ? `${name} · ` : ''}${era.name.zh}${hanYear(count)}年`;
  return `${name}${hanYear(count)}年`;
}
