import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { FULL_MARKS, ROUNDS, drawRounds, rankOf, scoreOf, stepYear, yearsApart } from '@/modules/quiz/rounds';

const years = (JSON.parse(readFileSync('public/data/borders/index.json', 'utf8')) as { snapshots: { year: number }[] }).snapshots.map((s) => s.year);

describe('识年', () => {
  it('同一天的题目人人相同，换一天就换题', () => {
    expect(drawRounds('2026-12-22', years)).toEqual(drawRounds('2026-12-22', years));
    const days = Array.from({ length: 30 }, (_, i) => drawRounds(`2026-11-${i + 1}`, years).join());
    expect(new Set(days).size).toBeGreaterThan(28);
  });

  it('五题互不相同，都有现成的疆域切片', () => {
    for (let i = 0; i < 400; i++) {
      const picks = drawRounds(`day-${i}`, years);
      expect(new Set(picks).size).toBe(ROUNDS);
      expect(picks.every((y) => years.includes(y))).toBe(true);
    }
  });

  it('猜中满分，差得越远分越低，越古远容差越大', () => {
    expect(scoreOf(1492, 1492)).toBe(FULL_MARKS);
    expect(scoreOf(1994, 1994)).toBe(FULL_MARKS);
    expect(scoreOf(1000, 1100)).toBeGreaterThan(scoreOf(1000, 1200));
    expect(scoreOf(-500, -400)).toBeGreaterThan(scoreOf(1900, 2000));
    expect(rankOf(ROUNDS * FULL_MARKS)).toBe(0);
    expect(rankOf(0)).toBe(6);
  });

  it('没有公元 0 年：前后调整与计算差距都跳过它', () => {
    expect(stepYear(1, -1)).toBe(-1);
    expect(stepYear(-1, 1)).toBe(1);
    expect(stepYear(5, -10)).toBe(-6);
    expect(stepYear(-221, 10)).toBe(-211);
    expect(yearsApart(-1, 1)).toBe(1);
    expect(yearsApart(-10, 10)).toBe(19);
    expect(yearsApart(1400, 1453)).toBe(53);
  });
});
