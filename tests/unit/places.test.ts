import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useLocale } from '@/locale';
import { CITIES, CITY_BY_ID, cityNameAt, cityAt, isCapital } from '@/data/cities';
import { CORRIDOR_BY_ID } from '@/data/corridors';
import { RULERS } from '@/data/rulers';
import { installRulers, reignAt } from '@/data/reigns';
import { search } from '@/modules/finder/search';
import { entryHash, parse } from '@/modules/share/urlState';
import { insets } from '@/modules/map_view/panelInsets';
import { captionOf } from '@/modules/share/caption';
import { cityYear } from '@/modules/places/goPlace';
import { formatReign } from '@/utils/year';
import { useAtlas } from '@/store/useAtlas';

const xian = CITY_BY_ID.get('xian')!;
const keys = (q: string) => search(q).map((h) => h.key);

describe('名城', () => {
  it('城名随年份变化，建城之前取第一个名称', () => {
    expect(cityNameAt(xian, 750).zh).toBe('长安');
    expect(cityNameAt(xian, 600).zh).toBe('大兴');
    expect(cityNameAt(xian, 1400).zh).toBe('西安');
    expect(cityNameAt(xian, -3000).zh).toBe('镐京');
  });

  it('认得某年是不是都城', () => {
    expect(isCapital(xian, 750)).toBe(true);
    expect(isCapital(xian, 1000)).toBe(false);
  });

  it('按距离找最近的名城，太远的不算', () => {
    expect(cityAt([108.95, 34.3], 750)?.id).toBe('xian');
    expect(cityAt([-150, 0], 750)).toBeNull();
    // 东汉洛阳城离二里头遗址更近，但那时二里头早已湮没
    const erlitou = CITY_BY_ID.get('erlitou')!;
    expect(cityAt(erlitou.coord, 132)?.id).toBe('luoyang');
    expect(cityAt(erlitou.coord, -1700)?.id).toBe('erlitou');
    // 附近没有还在的城时归遗址：1911 年马丘比丘重见天日
    expect(cityAt(CITY_BY_ID.get('machu-picchu')!.coord, 1911)?.id).toBe('machu-picchu');
  });

  it('打开时落在城市存在的年份：正看着的年份可用就不动，否则取最近的可用年份', () => {
    expect(cityYear(xian, 750)).toBe(750);
    expect(cityYear(xian, -3200)).toBe(xian.founded);
    const ruined = CITIES.find((c) => c.ruined !== undefined)!;
    expect(cityYear(ruined, 2025)).toBeLessThanOrEqual(ruined.ruined!);
  });
});

describe('在位者与年号', () => {
  beforeEach(() => {
    installRulers(RULERS);
    useLocale.setState({ lang: 'zh' });
  });

  const zh = (id: string, year: number) => {
    const at = reignAt(id, year);
    return at && formatReign(at);
  };

  it('中国以年号纪年，没有年号的按在位年数', () => {
    expect(zh('china', 630)).toBe('唐太宗 · 贞观四年');
    expect(zh('china', 1700)).toBe('清圣祖 · 康熙三十九年');
    expect(zh('china', -722)).toBe('周平王四十九年');
    expect(zh('china', -221)).toBe('秦始皇二十六年');
    expect(zh('china', 1912)).toBe('民国元年');
  });

  it('跨过公元前后时没有公元 0 年', () => {
    expect(zh('china', -2)).toBe('汉哀帝 · 元寿元年');
    expect(zh('china', 1)).toBe('汉平帝 · 元始元年');
  });

  it('别国只写在位者；没有数据的国家与年份不显示', () => {
    expect(zh('usa', 1863)).toBe('亚伯拉罕·林肯');
    expect(zh('china', 1950)).toBeNull();
    expect(zh('no-such-nation', 1000)).toBeNull();
  });

  it('英文写法', () => {
    useLocale.setState({ lang: 'en' });
    expect(zh('china', 630)).toBe('Emperor Taizong of Tang · Zhenguan 4');
    expect(zh('china', -722)).toBe('King Ping of Zhou, year 49');
  });
});

describe('名城与古道的检索、链接', () => {
  beforeEach(() => useLocale.setState({ lang: 'zh' }));

  it('古今城名都找得到', () => {
    expect(keys('长安')).toContain('c:xian');
    expect(keys('constantinople')).toContain('c:istanbul');
    expect(keys('大运河')).toContain('way:sui-tang-grand-canal');
  });

  it('以古城名找到的，去往用这个名称的年份；眼前正用这个名称就不动', () => {
    const go = (q: string, id: string) => search(q).find((h) => h.key === id)!.go();
    useAtlas.setState({ year: 2025 });
    go('君士坦丁堡', 'c:istanbul');
    expect(useAtlas.getState()).toMatchObject({ cityId: 'istanbul', year: 330 });
    useAtlas.setState({ year: 750 });
    go('长安', 'c:xian');
    expect(useAtlas.getState().year).toBe(750);
  });

  it('链接只认存在的条目，并带出题记', () => {
    expect(parse(entryHash('city', 'xian'))).toEqual({ city: 'xian' });
    expect(parse(entryHash('corridor', 'silk-road'))).toEqual({ corridor: 'silk-road' });
    expect(parse('#c=no-such-city')).toEqual({});
    expect(captionOf({ city: 'xian' })?.title).toBe('西安');
    expect(captionOf({ corridor: 'silk-road' })?.title).toBe('丝绸之路');
    expect(CORRIDOR_BY_ID.has('qinghai-xizang-railway')).toBe(true);
  });
});

describe('详情卡一次只开一张', () => {
  it('打开名城收起大事，打开大事收起名城，切换模式都收起', () => {
    const s = () => useAtlas.getState();
    s().openEvent('qin-unification');
    s().openCity('xian');
    expect([s().eventId, s().cityId, s().corridorId]).toEqual([null, 'xian', null]);
    s().openCorridor('silk-road');
    expect([s().cityId, s().corridorId]).toEqual([null, 'silk-road']);
    s().openEvent('qin-unification');
    expect([s().eventId, s().cityId, s().corridorId]).toEqual(['qin-unification', null, null]);
    s().openCity('xian');
    s().setMode('figure');
    expect(s().cityId).toBeNull();
  });
});

describe('取景', () => {
  it('点开名城或古道时，镜头让开详情卡遮住的地方', () => {
    vi.stubGlobal('window', { innerWidth: 390, innerHeight: 844 });
    const s = useAtlas.getState();
    s.setMode('overview');
    s.openEvent(null);
    const bare = insets().bottom;
    s.openEvent('invention-of-cuneiform');
    const covered = insets().bottom;
    expect(covered).toBeGreaterThan(bare);
    s.openCity('beijing');
    expect(insets().bottom).toBe(covered);
    s.openCorridor('silk-road');
    expect(insets().bottom).toBe(covered);
    vi.unstubAllGlobals();
  });
});
