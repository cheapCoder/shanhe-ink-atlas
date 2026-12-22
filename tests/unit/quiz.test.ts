import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { FULL_MARKS, ROUNDS, drawRounds, rankOf, scoreOf } from '@/modules/quiz/rounds';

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
});
