// 战役画笔：在特效画布上绘制战线变迁。
// 往期战线以淡墨虚线留作残影并题注年月；当前战线是一道浓墨，两侧各晕一层淡彩（甲方朱色、乙方花青）；
// 攻势画成由细渐粗的箭头，随阶段推进由出发地伸向兵锋所及；往期的战地纪事缩成淡墨小点
import type { Battle } from '@/types';
import { useAtlas } from '@/store/useAtlas';
import { getLang, tx } from '@/locale';
import type { FxPainter } from '@/modules/map_view/engine/MapEngine';
import type { View } from '@/modules/map_view/engine/projection';
import { labelFont } from '@/modules/map_view/engine/labels';
import { rgba } from '@/modules/map_view/engine/palette';
import { textWidth, tracePath } from '@/modules/figure_route/routePainter';
import { formatMonth } from '@/utils/year';
import { battleGeo, morphFronts, partialThrust, type Pt, type ThrustGeo } from './geometry';

// 甲方朱色、乙方花青；深色用于描边
export const SIDE_COLORS = ['#b23a2b', '#3e5c76'] as const;
export const SIDE_DEEP = ['#7a1e14', '#24394d'] as const;

type Box = [number, number, number, number];

const toScreen = (v: View, p: Pt): Pt => [p[0] * v.k + v.x, p[1] * v.k + v.y];
const overlaps = (a: Box, b: Box) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];

// 折线向左（d > 0）或向右平移 d 像素。屏幕坐标 y 轴向下，行进方向的左侧法线为 (dy, -dx)
function offsetLine(pts: Pt[], d: number): Pt[] {
  const n = pts.length;
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [p[0] + ((b[1] - a[1]) / len) * d, p[1] - ((b[0] - a[0]) / len) * d];
  });
}

// 战线两侧的淡彩：外宽内窄两层叠出由浓到淡的晕染
function sideWash(ctx: CanvasRenderingContext2D, pts: Pt[], alpha: number) {
  ctx.lineCap = 'butt';
  for (const side of [0, 1] as const) {
    const sign = side === 0 ? 1 : -1;
    for (const [d, w, a] of [
      [10, 20, 0.09],
      [5, 10, 0.15],
    ] as const) {
      // 花青比朱色显淡，着色时略加浓些，两边看上去才相当
      ctx.strokeStyle = rgba(SIDE_COLORS[side], a * alpha * (side ? 1.45 : 1));
      ctx.lineWidth = w;
      ctx.beginPath();
      tracePath(ctx, offsetLine(pts, sign * d));
      ctx.stroke();
    }
  }
  ctx.lineCap = 'round';
}

// 战线本身：一道浓墨，叠一层略偏的淡墨，像笔锋带出的飞白
// 笔触粗细的起伏：两个不同频率的正弦叠加，按沿线长度变化，战线移动时笔意跟着走而不闪烁
const wobble = (s: number) => 0.5 + 0.3 * Math.sin(s * 0.09 + 1.3) + 0.2 * Math.sin(s * 0.037 + 0.4);

function frontInk(ctx: CanvasRenderingContext2D, pts: Pt[], alpha: number) {
  // 主笔：带状多边形，粗细在 2—3.4 像素间起伏，两端收锋
  const n = pts.length;
  let total = 0;
  for (let i = 1; i < n; i++) total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const left: Pt[] = [];
  const right: Pt[] = [];
  let run = 0;
  for (let i = 0; i < n; i++) {
    if (i > 0) run += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (b[1] - a[1]) / len;
    const ny = -(b[0] - a[0]) / len;
    const tip = Math.min(1, 0.35 + Math.min(run, total - run) / 14);
    const h = (1.0 + 0.7 * wobble(run)) * tip;
    left.push([pts[i][0] + nx * h, pts[i][1] + ny * h]);
    right.push([pts[i][0] - nx * h, pts[i][1] - ny * h]);
  }
  ctx.fillStyle = `rgba(26, 22, 18, ${0.9 * alpha})`;
  ctx.beginPath();
  tracePath(ctx, left);
  for (let i = n - 1; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = `rgba(26, 22, 18, ${0.22 * alpha})`;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  tracePath(ctx, offsetLine(pts, 1.8));
  ctx.stroke();
}

// 按兵力定宽的箭杆半宽（像素）：每万人约 0.32 像素，42 万人的大军约 15 像素
const bandHalf = (men: number) => 1.2 + (men / 10000) * 0.32;

// 攻势箭头：箭杆由细渐粗，箭头张开；渡海、登陆的攻势只淡淡着色、描虚线。
// 给出兵力的攻势按兵力定宽（仿米纳德流图），grow 为这一笔已伸出的比例，用来求箭杆各处对应的兵力
function thrustArrow(ctx: CanvasRenderingContext2D, pts: Pt[], t: ThrustGeo, alpha: number, grow = 1) {
  const n = pts.length;
  if (n < 2) return;
  const cum = [0];
  for (let i = 1; i < n; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = cum[n - 1];
  if (total < 6) return;
  const s = t.strength;
  const menAt = (f: number) => (s ? s[0] + (s[1] - s[0]) * f * grow : 0);
  const tipHalf = s ? bandHalf(menAt(1)) : 0;
  const head = Math.min(17 + tipHalf * 0.6, total * 0.5);
  const wing = s ? Math.max(9.5, tipHalf * 1.7) : 9.5;
  const [w0, w1] = [1.6, 4.6];
  const shaft = total - head;
  // 箭头根部
  let bi = 1;
  while (bi < n - 1 && cum[bi] < shaft) bi++;
  const k = (shaft - cum[bi - 1]) / Math.max(1e-9, cum[bi] - cum[bi - 1]);
  const base: Pt = [pts[bi - 1][0] + (pts[bi][0] - pts[bi - 1][0]) * k, pts[bi - 1][1] + (pts[bi][1] - pts[bi - 1][1]) * k];
  const tip = pts[n - 1];
  const hl = Math.hypot(tip[0] - base[0], tip[1] - base[1]) || 1;
  const hn: Pt = [(tip[1] - base[1]) / hl, -(tip[0] - base[0]) / hl];
  const body: Pt[] = [...pts.slice(0, bi), base];
  const bodyCum = [...cum.slice(0, bi), shaft];
  const left: Pt[] = [];
  const right: Pt[] = [];
  body.forEach((p, i) => {
    const last = i === body.length - 1;
    const a = body[Math.max(0, i - 1)];
    const b = body[Math.min(body.length - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nrm: Pt = last ? hn : [(b[1] - a[1]) / len, -(b[0] - a[0]) / len];
    const h = s ? bandHalf(menAt(bodyCum[i] / total)) : w0 + ((w1 - w0) * bodyCum[i]) / Math.max(1e-9, shaft);
    left.push([p[0] + nrm[0] * h, p[1] + nrm[1] * h]);
    right.push([p[0] - nrm[0] * h, p[1] - nrm[1] * h]);
  });
  ctx.beginPath();
  tracePath(ctx, left);
  ctx.lineTo(base[0] + hn[0] * wing, base[1] + hn[1] * wing);
  ctx.lineTo(tip[0], tip[1]);
  ctx.lineTo(base[0] - hn[0] * wing, base[1] - hn[1] * wing);
  for (let i = right.length - 1; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]);
  ctx.closePath();
  const color = SIDE_COLORS[t.side];
  ctx.lineJoin = 'round';
  ctx.strokeStyle = rgba(color, 0.1 * alpha);
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.fillStyle = rgba(color, (t.sea ? 0.2 : 0.5) * alpha);
  ctx.fill();
  if (t.sea) ctx.setLineDash([4, 3]);
  ctx.strokeStyle = rgba(SIDE_DEEP[t.side], 0.8 * alpha);
  ctx.lineWidth = 1.1;
  ctx.stroke();
  ctx.setLineDash([]);
}

// 题注的候选位置：战线上离参照战线越远（即这一阶段推移越多）越靠前；没有参照时从线的中段向两端排开。
// 题注依次试放，被纪事印或别的题注占了就换下一处
function labelSpots(lines: Pt[][], ref: Pt[][]): Pt[] {
  const spots: { p: Pt; d: number }[] = [];
  for (const line of lines) {
    for (let i = 4; i < line.length - 4; i += 3) {
      let d = -Math.abs(i - line.length / 2);
      if (ref.length) {
        d = Infinity;
        for (const r of ref) for (let j = 0; j < r.length; j += 2) d = Math.min(d, Math.hypot(line[i][0] - r[j][0], line[i][1] - r[j][1]));
      }
      spots.push({ p: line[i], d });
    }
  }
  return spots.sort((a, b) => b.d - a.d).slice(0, 14).map((x) => x.p);
}

export function makeBattlePainter(battle: Battle): FxPainter {
  const geo = battleGeo(battle);
  const last = battle.phases.length - 1;
  return (ctx, view) => {
    const step = Math.min(last, Math.max(0, useAtlas.getState().battleStep));
    const cur = Math.floor(step + 1e-6);
    // 阶段之间的推移缓入缓出：战线与箭头起步、收尾都放慢，中段走得快
    const raw = step - cur;
    const u = raw > 1e-6 ? Math.max(1e-6, raw < 0.5 ? 2 * raw * raw : 1 - (-2 * raw + 2) ** 2 / 2) : 0;
    const target = u ? cur + 1 : cur;
    const family = labelFont(getLang());
    ctx.save();
    ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const screen = (line: Pt[]) => line.map((p) => toScreen(view, p));

    // 当前显示的战线：推移中逐点插值；段数不同则旧线淡出、新线淡入

    const from = geo[cur].fronts.map(screen);
    const to = u ? geo[target].fronts.map(screen) : from;
    const morphed = u ? morphFronts(from, to, u) : from;
    const shown: { line: Pt[]; alpha: number }[] = morphed
      ? morphed.map((line) => ({ line, alpha: 1 }))
      : [...from.map((line) => ({ line, alpha: 1 - u })), ...to.map((line) => ({ line, alpha: u }))];
    const current = morphed ?? (u < 0.5 ? from : to);

    // 往期战线的残影：越早越淡，在推移最多之处题注年月

    // 题注先择位、最后统一写上，免得被箭头盖住
    const placed: Box[] = [];
    const writes: (() => void)[] = [];
    const label = (text: string, spots: Pt[], size: number, color: string, halo = 3.2) => {
      const font = `${size}px ${family}`;
      const w = textWidth(ctx, text, font);
      const boxAt = (p: Pt): Box => [p[0] - w / 2 - 3, p[1] - size * 0.7, p[0] + w / 2 + 3, p[1] + size * 0.7];
      const fits = (p: Pt) => p[0] - w / 2 > 4 && p[1] > 12 && p[0] + w / 2 < view.width - 4 && p[1] < view.height - 12 && !placed.some((b) => overlaps(b, boxAt(p)));
      const at = spots.find(fits);
      if (!at) return;
      const box = boxAt(at);
      placed.push(box);
      writes.push(() => {
        ctx.font = font;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = halo;
        ctx.strokeStyle = 'rgba(247, 241, 228, 0.92)';
        ctx.strokeText(text, at[0], at[1]);
        ctx.fillStyle = color;
        ctx.fillText(text, at[0], at[1]);
      });
    };

    // 地图上标着的战地纪事（印与地名）先占位，题注避开它们
    if (!u) {
      for (const p of geo[cur].sites) {
        const [x, y] = toScreen(view, p);
        placed.push([x - 14, y - 14, x + 90, y + 14]);
      }
    }

    const stamp = formatMonth(battle.phases[target].year, battle.phases[target].date);
    if (!u && current.length) label(stamp, labelSpots(current, cur > 0 ? geo[cur - 1].fronts.map(screen) : []), 15, SIDE_DEEP[0], 3.6);

    ctx.setLineDash([2, 4]);
    for (let j = target - 1; j >= 0; j--) {
      const lines = geo[j].fronts;
      if (!lines.length) continue;
      const age = target - j;
      const alpha = Math.max(0.2, 0.62 - 0.1 * (age - 1)) * (j === cur && u ? u : 1);
      const pts = lines.map(screen);
      ctx.strokeStyle = `rgba(40, 34, 28, ${alpha})`;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      pts.forEach((line) => tracePath(ctx, line));
      ctx.stroke();
      if (!u) label(formatMonth(battle.phases[j].year, battle.phases[j].date), labelSpots(pts, current), 12, `rgba(40, 34, 28, ${Math.min(0.9, alpha + 0.25)})`);
    }
    ctx.setLineDash([]);

    // 往期的战地纪事：淡墨小点

    for (let j = 0; j < target; j++) {
      for (const p of geo[j].sites) {
        const [x, y] = toScreen(view, p);
        ctx.beginPath();
        ctx.arc(x, y, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(247, 241, 228, 0.85)';
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(40, 34, 28, 0.45)';
        ctx.stroke();
      }
    }

    // 当前战线

    for (const { line, alpha } of shown) if (alpha > 0.01) sideWash(ctx, line, alpha);
    for (const { line, alpha } of shown) if (alpha > 0.01) frontInk(ctx, line, alpha);

    // 攻势：上一阶段的箭头随推移淡去，这一阶段的箭头随推移伸出

    // 按兵力定宽的进退（仿米纳德流图）不随阶段消失，淡淡留作底影，历次进退连成一幅流图
    const GHOST = 0.3;
    for (let j = 0; j < cur; j++) for (const t of geo[j].thrusts) if (t.strength) thrustArrow(ctx, screen(t.pts), t, GHOST);
    if (u) for (const t of geo[cur].thrusts) thrustArrow(ctx, screen(t.pts), t, Math.max(t.strength ? GHOST : 0, 1 - u * 3));
    for (const t of geo[target].thrusts) thrustArrow(ctx, screen(partialThrust(t, u || 1)), t, 1, u || 1);

    writes.forEach((w) => w());
    ctx.restore();
    return false;
  };
}


// 纵览、纪事中讲到与战役有关的大事时，淡淡画出那一阶段的战线与攻势，并在线旁题写“战役名 · 年月”，
// 让大事讲解带上战局的背景；不画往期残影与纪事印，免得喧宾夺主
export function makeAmbientPainter(battle: Battle, index: number, avoid?: Pt): FxPainter {
  const geo = battleGeo(battle)[index];
  const phase = battle.phases[index];
  const caption = `${tx(battle.name)} · ${formatMonth(phase.year, phase.date)}`;
  return (ctx, view) => {
    ctx.save();
    ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const screen = (line: Pt[]) => line.map((p) => toScreen(view, p));
    const fronts = geo.fronts.map(screen);
    for (const line of fronts) sideWash(ctx, line, 0.6);
    for (const line of fronts) frontInk(ctx, line, 0.55);
    for (const t of geo.thrusts) thrustArrow(ctx, screen(t.pts), t, 0.45);
    // 题注避开大事印记与其上方的动画精灵（约 150 像素见方）
    const busy = avoid ? toScreen(view, avoid) : null;
    const clear = (p: Pt) => !busy || Math.abs(p[0] - busy[0]) > 150 || p[1] - busy[1] > 40 || busy[1] - p[1] > 150;
    const spot = fronts.length ? labelSpots(fronts, []).find((p) => p[0] > 60 && p[0] < view.width - 60 && p[1] > 40 && p[1] < view.height - 40 && clear(p)) : null;
    if (spot) {
      ctx.font = `13px ${labelFont(getLang())}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3.2;
      ctx.strokeStyle = 'rgba(247, 241, 228, 0.9)';
      ctx.strokeText(caption, spot[0], spot[1] - 14);
      ctx.fillStyle = 'rgba(122, 30, 20, 0.85)';
      ctx.fillText(caption, spot[0], spot[1] - 14);
    }
    ctx.restore();
    return false;
  };
}
