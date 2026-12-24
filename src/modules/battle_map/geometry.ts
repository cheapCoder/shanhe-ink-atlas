// 战役几何：战线与攻势在基准平面上的形状。
// 战线以样条顺滑穿过所记的点，再按弧长重采样为等距的定数点，段数相同的两条战线因此可以逐点插值、平滑推移；
// 攻势同样以样条画成弧线，并记下累计长度，供“兵锋渐进”时截取前一部分
import type { Battle, BattlePhase, BattleSite, LonLat } from '@/types';
import { getCenter, project } from '@/modules/map_view/engine/projection';
import { spline } from '@/modules/figure_route/geometry';

export type Pt = [number, number];
export type Box = [number, number, number, number];

// 每段战线重采样的点数
const SAMPLES = 72;

export interface ThrustGeo {
  side: 0 | 1;
  sea: boolean;
  strength?: [number, number];
  pts: Pt[];
  cum: number[];
  length: number;
}

export interface PhaseGeo {
  fronts: Pt[][];
  thrusts: ThrustGeo[];
  sites: Pt[];
  // 这一阶段全部要素（战线、攻势、纪事）的范围，供镜头取景
  box: Box | null;
}

function cumulative(pts: Pt[]): number[] {
  let run = 0;
  return pts.map((p, i) => (i === 0 ? 0 : (run += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]))));
}

// 按弧长取 n 个等距点
function resample(pts: Pt[], n: number): Pt[] {
  const cum = cumulative(pts);
  const total = cum[cum.length - 1];
  if (total <= 0) return Array.from({ length: n }, () => pts[0]);
  const out: Pt[] = [];
  let j = 1;
  for (let i = 0; i < n; i++) {
    const target = (total * i) / (n - 1);
    while (j < pts.length - 1 && cum[j] < target) j++;
    const t = (target - cum[j - 1]) / Math.max(1e-9, cum[j] - cum[j - 1]);
    const a = pts[j - 1];
    const b = pts[j];
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
  }
  return out;
}

const smooth = (line: LonLat[]): Pt[] => {
  const ctrl = line.map(project);
  return ctrl.length > 2 ? spline(ctrl) : ctrl;
};

function grow(box: Box | null, p: Pt): Box {
  return box ? [Math.min(box[0], p[0]), Math.min(box[1], p[1]), Math.max(box[2], p[0]), Math.max(box[3], p[1])] : [p[0], p[1], p[0], p[1]];
}

function phaseGeo(phase: BattlePhase): PhaseGeo {
  const fronts = (phase.front ?? []).map((line) => resample(smooth(line), SAMPLES));
  const thrusts = (phase.thrusts ?? []).map((t) => {
    const pts = smooth(t.path);
    const cum = cumulative(pts);
    return { side: t.side, sea: !!t.sea, strength: t.strength, pts, cum, length: cum[cum.length - 1] };
  });
  const sites = (phase.sites ?? []).map((s: BattleSite) => project(s.coord));
  let box: Box | null = null;
  for (const p of [...fronts.flat(), ...thrusts.flatMap((t) => t.pts), ...sites]) box = grow(box, p);
  return { fronts, thrusts, sites, box };
}

const cache = new Map<string, PhaseGeo[]>();

export function battleGeo(b: Battle): PhaseGeo[] {
  const key = `${getCenter()}|${b.id}`;
  let hit = cache.get(key);
  if (!hit) {
    hit = b.phases.map(phaseGeo);
    cache.set(key, hit);
  }
  return hit;
}

// 两个阶段之间的战线：段数相同则逐点插值；否则返回 null，由画笔淡出旧线、淡入新线
export function morphFronts(a: Pt[][], b: Pt[][], u: number): Pt[][] | null {
  if (!a.length || a.length !== b.length) return null;
  return a.map((line, i) => line.map((p, j) => [p[0] + (b[i][j][0] - p[0]) * u, p[1] + (b[i][j][1] - p[1]) * u] as Pt));
}

// 截取攻势的前 frac 比例
export function partialThrust(t: ThrustGeo, frac: number): Pt[] {
  if (frac >= 1) return t.pts;
  const limit = t.length * Math.max(0, frac);
  const out: Pt[] = [];
  for (let i = 0; i < t.pts.length; i++) {
    if (t.cum[i] <= limit) out.push(t.pts[i]);
    else {
      if (i > 0) {
        const k = (limit - t.cum[i - 1]) / Math.max(1e-9, t.cum[i] - t.cum[i - 1]);
        const a = t.pts[i - 1];
        const b = t.pts[i];
        out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
      }
      break;
    }
  }
  return out;
}

// 镜头取景：某一阶段连同前一阶段的战线（看得出推移了多少）
export function phaseFocus(b: Battle, index: number): Box | null {
  const geo = battleGeo(b);
  let box = geo[index]?.box ?? null;
  const prev = index > 0 ? geo[index - 1] : null;
  if (prev) for (const p of prev.fronts.flat()) box = grow(box, p);
  return box;
}

// 整场战役的范围
export function battleBox(b: Battle): Box | null {
  let box: Box | null = null;
  for (const g of battleGeo(b)) if (g.box) for (const p of [[g.box[0], g.box[1]], [g.box[2], g.box[3]]] as Pt[]) box = grow(box, p);
  return box;
}
