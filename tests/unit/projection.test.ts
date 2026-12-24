import { afterEach, describe, expect, it } from 'vitest';
import { BASE_W, project, setCenter, unproject } from '@/modules/map_view/engine/projection';
import { FIGURE_BY_ID } from '@/data/figures';
import { routeLegs } from '@/modules/figure_route/geometry';

afterEach(() => setCenter('pacific'));

describe('世界图的居中方式', () => {
  it('中央经线落在图的正中', () => {
    expect(project([150, 0])[0]).toBeCloseTo(BASE_W / 2);
    setCenter('atlantic');
    expect(project([11, 0])[0]).toBeCloseTo(BASE_W / 2);
  });

  it('投影与反算互逆', () => {
    setCenter('atlantic');
    const [lon, lat] = unproject(project([116.4, 39.9]))!;
    expect(lon).toBeCloseTo(116.4, 3);
    expect(lat).toBeCloseTo(39.9, 3);
  });

  it('横渡大西洋的行迹只在太平洋居中时被图边切开', () => {
    const cut = () => routeLegs(FIGURE_BY_ID.get('columbus')!).filter((l) => l.parts.length > 1).length;
    expect(cut()).toBeGreaterThan(0);
    setCenter('atlantic');
    expect(cut()).toBe(0);
  });
});
