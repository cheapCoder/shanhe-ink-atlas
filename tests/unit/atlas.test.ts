import { describe, expect, it } from 'vitest';
import { FIGURES } from '@/data/figures';
import { LINEAGES } from '@/data/lineages';
import { CHRONOLOGIES, periodAt } from '@/data/chronology';
import { TOURS } from '@/data/tours';
import { routeLegs } from '@/modules/figure_route/geometry';
import { isRoute, nationRoutes, planMinutes, planOf } from '@/modules/playback/tour';
import { parse } from '@/modules/share/urlState';

describe('导览路线', () => {
  it('详略三档逐级变多', () => {
    const n = ([1, 2, 3] as const).map((d) => planOf('', d).stops.length);
    expect(n[0]).toBeLessThan(n[1]);
    expect(n[1]).toBeLessThan(n[2]);
  });

  it('每条专题都走得通，时长合理', () => {
    for (const r of TOURS) {
      const plan = planOf(`t:${r.id}`, 1);
      expect(plan.stops.length, r.id).toBe(r.events.length);
      expect(planMinutes(plan, 1), r.id).toBeLessThan(20);
    }
  });

  it('国别路线只含该国大事', () => {
    for (const { id, count } of nationRoutes()) {
      const plan = planOf(`l:${id}`, 1);
      expect(plan.stops).toHaveLength(count);
      expect(plan.stops.every((e) => e.lineage === id)).toBe(true);
    }
  });
});

describe('链接', () => {
  it('只接受存在的条目与范围内的年份', () => {
    expect(parse('#e=qin-unification')).toEqual({ event: 'qin-unification' });
    expect(parse('#e=no-such-event')).toEqual({});
    expect(parse('#y=99999')).toEqual({});
    expect(parse('#m=territory&l=rome&y=117')).toEqual({ mode: 'territory', lineage: 'rome', year: 117 });
    expect(isRoute('t:silk-road')).toBe(true);
    expect(isRoute('t:nowhere')).toBe(false);
  });
});

describe('年表', () => {
  it('每个谱系都有年表，时期首尾相续不倒退', () => {
    for (const l of LINEAGES) {
      const list = CHRONOLOGIES[l.id];
      expect(list?.length, l.id).toBeGreaterThan(0);
      for (let i = 1; i < list.length; i++) expect(list[i].from, `${l.id} ${list[i].name.zh}`).toBeGreaterThanOrEqual(list[i - 1].from);
    }
  });

  it('查得到某年的时期', () => {
    expect(periodAt('china', 750)?.name.zh).toBe('唐');
    expect(periodAt('no-such-nation', 750)).toBeNull();
  });
});

describe('行迹', () => {
  it('每段路线都有笔迹，且不是一条直线', () => {
    let straight = 0;
    let total = 0;
    for (const f of FIGURES) {
      const legs = routeLegs(f);
      expect(legs, f.id).toHaveLength(f.route.length - 1);
      for (const leg of legs) {
        const p = leg.parts[0];
        if (leg.parts.length !== 1 || p.length < 3) continue;
        const [a, b] = [p[0], p[p.length - 1]];
        const chord = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (chord < 1) continue;
        total++;
        const off = Math.max(...p.map((q) => Math.abs((b[0] - a[0]) * (a[1] - q[1]) - (a[0] - q[0]) * (b[1] - a[1])) / chord));
        if (off < chord * 0.02) straight++;
      }
    }
    expect(straight / total).toBeLessThan(0.05);
  });
});
