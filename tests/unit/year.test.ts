import { beforeEach, describe, expect, it } from 'vitest';
import { useLocale } from '@/locale';
import { displayYear, formatDated, formatRange, formatYear, formatYearShort } from '@/utils/year';
import { tToYear, yearToT } from '@/modules/time_line/timeScale';
import { YEAR_MAX, YEAR_MIN } from '@/store/useAtlas';

describe('纪年', () => {
  beforeEach(() => useLocale.setState({ lang: 'zh' }));

  it('没有公元 0 年', () => {
    expect(displayYear(0)).toBe(1);
    expect(displayYear(-0.4)).toBe(1);
  });

  it('中文写法', () => {
    expect(formatYear(-221)).toBe('公元前221年');
    expect(formatYearShort(-221)).toBe('前221');
    expect(formatRange(-27, 14)).toBe('公元前27—公元14年');
    expect(formatRange(1405, 1433)).toBe('1405—1433年');
    expect(formatDated(-44, '-44-03-15')).toBe('公元前44年3月15日');
  });

  it('英文写法', () => {
    useLocale.setState({ lang: 'en' });
    expect(formatYear(-221)).toBe('221 BCE');
    expect(formatYear(79)).toBe('79 CE');
    expect(formatYear(1405)).toBe('1405');
    expect(formatRange(-221, -207)).toBe('221–207 BCE');
    expect(formatDated(1453, '1453-05-29')).toBe('29 May 1453');
  });
});

describe('时间轴比例尺', () => {
  it('年份与卷面位置互为反函数，且单调', () => {
    let last = -1;
    for (let y = YEAR_MIN; y <= YEAR_MAX; y += 37) {
      const t = yearToT(y);
      expect(t).toBeGreaterThan(last);
      expect(tToYear(t)).toBeCloseTo(y, 6);
      last = t;
    }
  });

  it('越界的值收在两端', () => {
    expect(yearToT(-9999)).toBe(0);
    expect(yearToT(9999)).toBe(1);
  });
});
