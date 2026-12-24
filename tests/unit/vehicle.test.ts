import { describe, expect, it } from 'vitest';
import { FIGURE_BY_ID } from '@/data/figures';
import { vehicleAt, vesselOf } from '@/modules/figure_route/vehicle';

const stop = (id: string, year: number, pick = 0) => {
  const f = FIGURE_BY_ID.get(id)!;
  const hits = f.route.flatMap((w, i) => (w.year === year ? [i] : []));
  return { f, i: hits.at(pick)! };
};

describe('行进小像', () => {
  it('船随年代与地域而换', () => {
    const vessel = (id: string, year: number) => {
      const { f, i } = stop(id, year);
      return vesselOf(f, i);
    };
    expect(vessel('zheng-he', 1405)).toBe('ship');
    expect(vessel('cleopatra', -31)).toBe('galley');
    expect(vessel('columbus', 1492)).toBe('galleon');
    expect(vessel('sun-yat-sen', 1911)).toBe('steamer');
    // 马可·波罗自泉州搭中国海船西归；利玛窦自里斯本乘葡萄牙船东来
    expect(vessel('marco-polo', 1292)).toBe('ship');
    expect(vessel('matteo-ricci', 1578)).toBe('galleon');
  });

  it('乘飞机、飞艇到达的站点画飞机与飞艇', () => {
    const { f, i } = stop('amundsen', 1926, -1);
    expect(vehicleAt(f, i)).toBe('airship');
    expect(vehicleAt(f, i - 0.5)).toBe('airship');
    const mao = stop('mao-zedong', 1945);
    expect(vehicleAt(mao.f, mao.i)).toBe('plane');
  });

  it('陆上仍用人物自己的形象', () => {
    const f = FIGURE_BY_ID.get('xuanzang')!;
    expect(vehicleAt(f, 3.5)).toBe(f.sprite);
  });
});
