import { beforeEach, describe, expect, it } from 'vitest';
import { useLocale } from '@/locale';
import { displayYear, formatArea, formatDated, formatLife, formatRange, formatWhen, formatYear, formatYearShort } from '@/utils/year';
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

  it('面积：中文以万平方公里计并加千分位，英文以百万平方公里计', () => {
    expect(formatArea(9_440_000)).toBe('944');
    expect(formatArea(23_123_456)).toBe('2,312');
    expect(formatArea(301_000)).toBe('30.1');
    useLocale.setState({ lang: 'en' });
    expect(formatArea(9_440_000)).toBe('9.44');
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

describe('大事与人物的年代', () => {
  beforeEach(() => useLocale.setState({ lang: 'zh' }));

  it('历时数年的写起讫，单日的写到日，不确切的注明', () => {
    expect(formatWhen({ year: 1939, endYear: 1945, date: '1939-09-01' })).toBe('1939—1945年');
    expect(formatWhen({ year: 1453, date: '1453-05-29' })).toBe('1453年5月29日');
    expect(formatWhen({ year: -3200, approx: true })).toBe('约公元前3200年');
    expect(formatLife({ birth: -63, death: 14 })).toBe('公元前63—公元14年');
    useLocale.setState({ lang: 'en' });
    expect(formatLife({ birth: -470, death: -399, approx: true })).toBe('c. 470–399 BCE');
  });
});
