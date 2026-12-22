import { beforeEach, describe, expect, it } from 'vitest';
import { useLocale } from '@/locale';
import { fold, parseYear, search, suggestions } from '@/modules/finder/search';
import { EVENTS } from '@/data/events';

const keys = (q: string) => search(q).map((h) => h.key);

describe('检索', () => {
  beforeEach(() => useLocale.setState({ lang: 'zh' }));

  it('认得各种年份写法', () => {
    expect(parseYear('前221')).toBe(-221);
    expect(parseYear('公元前221年')).toBe(-221);
    expect(parseYear('221 BC')).toBe(-221);
    expect(parseYear('44 bce')).toBe(-44);
    expect(parseYear('AD 79')).toBe(79);
    expect(parseYear('1492')).toBe(1492);
    expect(parseYear('0')).toBeNull();
    expect(parseYear('9999')).toBeNull();
    expect(parseYear('秦始皇')).toBeNull();
  });

  it('中英文互相可搜，不计大小写与变音符号', () => {
    expect(fold(' Chavín ')).toBe('chavin');
    expect(keys('玄奘')).toContain('f:xuanzang');
    expect(keys('XUANZANG')).toContain('f:xuanzang');
    expect(keys('genghis')[0]).toBe('f:genghis-khan');
  });

  it('朝代名直达所属国家', () => {
    expect(keys('唐').some((k) => k.startsWith('l:china:'))).toBe(true);
    expect(keys('tang').some((k) => k.startsWith('l:china:'))).toBe(true);
  });

  it('地名能找到到过那里的人', () => {
    expect(keys('撒马尔罕').some((k) => k.startsWith('w:'))).toBe(true);
  });

  it('未输入时先列历史上的今天', () => {
    const e = EVENTS.find((x) => /-\d{2}-\d{2}$/.test(x.date ?? ''))!;
    const [m, d] = e.date!.match(/(\d{2})-(\d{2})$/)!.slice(1).map(Number);
    const hits = suggestions(new Date(2026, m - 1, d), () => 0.3);
    expect(hits[0].group).toBe('find_today');
    expect(new Set(hits.map((h) => h.key)).size).toBe(hits.length);
  });
});
