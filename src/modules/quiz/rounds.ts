// “识年”的出题与评分：给一张隐去年份的疆域图，猜它画的是哪一年。
// 五题分别取自五个时段，远近都有；同一天的题目人人相同，由日期推得

export const FULL_MARKS = 1000;

export interface Answer {
  year: number;
  guess: number;
  score: number;
}

// 五个时段，各出一题
const BANDS: [number, number][] = [
  [-1000, 0],
  [0, 1000],
  [1000, 1500],
  [1500, 1850],
  [1850, 2100],
];

export const ROUNDS = BANDS.length;

// 由种子得到一列固定的随机数（FNV-1a 散列 + mulberry32）
function dice(seed: string): () => number {
  let h = 0x811c9dc5;
  for (const c of seed) h = Math.imul(h ^ c.codePointAt(0)!, 0x01000193);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let x = Math.imul(h ^ (h >>> 15), 1 | h);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

// 从现有切片的年份里抽五题，次序打乱，免得题号透露年代
export function drawRounds(seed: string, years: number[]): number[] {
  const roll = dice(seed);
  const picks = BANDS.map(([from, to]) => {
    const pool = years.filter((y) => y >= from && y < to);
    return pool[Math.floor(roll() * pool.length)];
  });
  for (let i = picks.length - 1; i > 0; i--) {
    const j = Math.floor(roll() * (i + 1));
    [picks[i], picks[j]] = [picks[j], picks[i]];
  }
  return picks;
}

// 两个年份相隔几年。没有公元 0 年，前 1 年与公元 1 年只差一年
export const yearsApart = (a: number, b: number): number => Math.abs(a - b) - (a < 0 !== b < 0 ? 1 : 0);

// 从某一年往前或往后数几年，同样跳过 0
export function stepYear(year: number, by: number): number {
  const to = year + by;
  return year > 0 && to <= 0 ? to - 1 : year < 0 && to >= 0 ? to + 1 : to;
}

// 离今越远，容差越大：1400 年的图差 8 年以内算正中，差一百年得四成分；1994 年的图差四十年就只剩四成
export function scoreOf(year: number, guess: number): number {
  const age = Math.max(0, 2025 - year);
  const off = Math.max(0, yearsApart(guess, year) - (2 + age * 0.01));
  return Math.round(FULL_MARKS * Math.exp(-off / (40 + age * 0.1)));
}

export const totalOf = (answers: Answer[]): number => answers.reduce((n, a) => n + a.score, 0);

// 名次：0 最高
const RANK_FLOORS = [4800, 4400, 4000, 3300, 2500, 1500];
export function rankOf(total: number): 0 | 1 | 2 | 3 | 4 | 5 | 6 {
  const i = RANK_FLOORS.findIndex((floor) => total >= floor);
  return (i < 0 ? RANK_FLOORS.length : i) as 0 | 1 | 2 | 3 | 4 | 5 | 6;
}

// 分享文字里的一格：分数越高越红
export const markOf = (score: number): string => (score >= 950 ? '🟥' : score >= 700 ? '🟧' : score >= 400 ? '🟨' : score >= 150 ? '⬜' : '⬛');

export function localDate(d = new Date()): string {
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
}
