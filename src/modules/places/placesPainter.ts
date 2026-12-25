// 名城与古道画笔：在特效画布上画出当年存在的名城（墨点与城名）和在用的古道、海路、长城、运河、铁路。
// 名城按等级随缩放逐级显露，城名互相避让；都城加一圈朱线，遗址画作空心淡墨
import type { City, Corridor, LonLat } from '@/types';
import { useAtlas } from '@/store/useAtlas';
import { getLang, tx } from '@/locale';
import { CITIES, cityNameAt, isCapital } from '@/data/cities';
import { CORRIDORS } from '@/data/corridors';
import type { FxPainter } from '@/modules/map_view/engine/MapEngine';
import { BASE_W, getCenter, project, toScreen, type Box, type Center } from '@/modules/map_view/engine/projection';
import { labelFont } from '@/modules/map_view/engine/labels';
import { textWidth, tracePath } from '@/modules/figure_route/routePainter';

type Pt = [number, number];

// 折线投影到基准平面；跨过地图左右边缘的线段断开，免得横贯全图
function projectPath(path: LonLat[]): Pt[][] {
  const parts: Pt[][] = [[]];
  for (const p of path.map(project)) {
    const cur = parts[parts.length - 1];
    if (cur.length && Math.abs(p[0] - cur[cur.length - 1][0]) > BASE_W / 2) parts.push([p]);
    else cur.push(p);
  }
  return parts.filter((x) => x.length > 1);
}

interface Placed {
  cities: Map<string, Pt>;
  corridors: Map<string, Pt[][]>;
}

// 基准平面上的位置只随世界图的居中方式变化
const bases = new Map<Center, Placed>();
function basePlaces(): Placed {
  const center = getCenter();
  let base = bases.get(center);
  if (!base) {
    base = { cities: new Map(CITIES.map((c) => [c.id, project(c.coord)])), corridors: new Map(CORRIDORS.map((c) => [c.id, c.paths.flatMap(projectPath)])) };
    bases.set(center, base);
  }
  return base;
}

// 画面只在这些年份有变化：城市兴废、改名、定都与迁都，线路开通与废弃
const TURNS = [
  ...new Set([
    ...CITIES.flatMap((c) => [c.founded, c.ruined ?? c.founded, ...c.names.map((n) => n.from), ...(c.capital ?? []).flatMap((s) => [s.from, s.to + 1])]),
    ...CORRIDORS.flatMap((c) => [c.from, (c.to ?? c.from) + 1]),
  ]),
].sort((a, b) => a - b);

export const turnsBefore = (year: number): number => TURNS.filter((y) => y <= Math.round(year)).length;

// 缩放越大显出的名城越多：纵览全图时只见当年的大都城，再近依次见世界名城、区域中心与其余各城
const shows = (c: City, year: number, zoom: number) => (zoom >= 4 ? true : zoom >= 2.4 ? c.rank >= 2 : c.rank === 3 && (zoom >= 1.6 || isCapital(c, year)));

// 大事的印章与题签所占的位置：以基准平面上的落点为原点，按像素计
let marks: { at: Pt; box: Box }[] = [];

export function avoidMarks(list: { at: Pt; box: Box }[]) {
  marks = list;
}

// 上一帧画出的名城与线路，供点选
let drawnCities: { id: string; at: Pt; label: Box | null }[] = [];
let drawnCorridors: { id: string; parts: Pt[][] }[] = [];

export function clearPlaces() {
  drawnCities = [];
  drawnCorridors = [];
}

const overlaps = (a: Box, boxes: Box[]) => boxes.some((b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1]);

// 笔法：[线宽, 颜色, 不透明度, 虚线, 平头]。古道赭石虚线、海路花青点线、长城墨线加垛口、运河双线、铁路墨线加枕木
type Stroke = [width: number, rgb: string, alpha: number, dash?: number[], butt?: boolean];
const STROKES: Record<Corridor['kind'], Stroke[]> = {
  road: [[1.6, '122, 78, 44', 0.75, [7, 5]]],
  sea: [[2, '52, 82, 108', 0.85, [1.5, 5]]],
  wall: [[2, '48, 38, 30', 0.7], [5, '48, 38, 30', 0.7, [2, 4], true]],
  canal: [[3.4, '79, 123, 162', 0.7], [1.1, '247, 241, 228', 0.9]],
  rail: [[1.4, '31, 29, 26', 0.65], [5, '31, 29, 26', 0.65, [1, 5], true]],
};
const HALO: Stroke = [7, '178, 58, 43', 0.28];

function strokeCorridor(ctx: CanvasRenderingContext2D, kind: Corridor['kind'], parts: Pt[][], active: boolean) {
  ctx.lineJoin = 'round';
  for (const [width, rgb, alpha, dash = [], butt] of active ? [HALO, ...STROKES[kind]] : STROKES[kind]) {
    ctx.setLineDash(dash);
    ctx.lineCap = butt ? 'butt' : 'round';
    ctx.lineWidth = width;
    ctx.strokeStyle = `rgba(${rgb}, ${active ? alpha : alpha * 0.62})`;
    ctx.beginPath();
    for (const pts of parts) tracePath(ctx, pts);
    ctx.stroke();
  }
  ctx.setLineDash([]);
}

// 题字的浅色边：描边用不上字形缓存，逐帧重画很费，改把浅色的字向八方各错开一点叠出来
const HALO_AT = Array.from({ length: 8 }, (_, i): Pt => [1.5 * Math.cos((i * Math.PI) / 4), 1.5 * Math.sin((i * Math.PI) / 4)]);

function haloText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, font: string, fill: string) {
  ctx.font = font;
  ctx.fillStyle = 'rgba(244, 236, 219, 0.7)';
  for (const [dx, dy] of HALO_AT) ctx.fillText(text, x + dx, y + dy);
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
}

// 线路题名放在最长一段的中点；线路太短时不题
function corridorAnchor(parts: Pt[][]): Pt | null {
  const length = (pts: Pt[]) => pts.slice(1).reduce((n, p, i) => n + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
  const [best] = parts.map((pts) => ({ pts, len: length(pts) })).sort((a, b) => b.len - a.len);
  return best && best.len > 60 ? best.pts[Math.floor(best.pts.length / 2)] : null;
}

// names：政权名所占的位置，城名与线路名都让开它
export function makePlacesPainter(opts: { cities: boolean; corridors: boolean; zoom: () => number; names?: () => Box[] }): FxPainter {
  return (ctx, view) => {
    const { year: at, cityId, corridorId } = useAtlas.getState();
    const year = Math.round(at);
    const base = basePlaces();
    const lang = getLang();
    const family = labelFont(lang);
    const zoom = opts.zoom();
    const boxes: Box[] = [
      ...(opts.names?.() ?? []),
      ...marks.map(({ at: p, box }): Box => {
        const [x, y] = toScreen(view, p);
        return [x + box[0], y + box[1], x + box[2], y + box[3]];
      }),
    ];
    clearPlaces();
    ctx.save();
    ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
    ctx.textBaseline = 'middle';

    // 选中的一条即使图层关着、年代不合也画出来
    ctx.textAlign = 'center';
    for (const c of CORRIDORS) {
      const active = c.id === corridorId;
      if (!active && !(opts.corridors && year >= c.from && year <= (c.to ?? Infinity))) continue;
      const parts = base.corridors.get(c.id)!.map((pts) => pts.map((p) => toScreen(view, p)));
      strokeCorridor(ctx, c.kind, parts, active);
      drawnCorridors.push({ id: c.id, parts });
      const mid = zoom >= 1.6 || active ? corridorAnchor(parts) : null;
      if (!mid) continue;
      const text = tx(c.name);
      const font = `${lang === 'en' ? 'italic ' : ''}${active ? 15 : 13}px ${family}`;
      const half = textWidth(ctx, text, font) / 2 + 2;
      const box: Box = [mid[0] - half, mid[1] - 18, mid[0] + half, mid[1] - 2];
      if (!active && overlaps(box, boxes)) continue;
      boxes.push(box);
      haloText(ctx, text, mid[0], mid[1] - 10, font, active ? '#7a1e14' : 'rgba(92, 62, 40, 0.9)');
    }

    ctx.textAlign = 'left';
    // 题名的先后：选中的一座最先，其余按等级，当年的都城升一级、遗址降一级
    const weight = (c: City) => (c.id === cityId ? 9 : c.ruined !== undefined && year >= c.ruined ? c.rank - 1 : isCapital(c, year) ? c.rank + 1 : c.rank);
    const list = CITIES.filter((c) => c.id === cityId || (opts.cities && year >= c.founded && shows(c, year, zoom))).sort((a, b) => weight(b) - weight(a));
    for (const c of list) {
      const [x, y] = toScreen(view, base.cities.get(c.id)!);
      if (x < -40 || y < -20 || x > view.width + 40 || y > view.height + 20) continue;
      const active = c.id === cityId;
      const ruined = c.ruined !== undefined && year >= c.ruined;
      const capital = !ruined && isCapital(c, year);
      const size = active ? 17 : 11 + c.rank * 1.2;
      const font = `${lang === 'en' && (active || capital) ? '600 ' : ''}${size}px ${family}`;
      const text = tx(cityNameAt(c, year));
      const w = textWidth(ctx, text, font);
      const r = capital || active ? 3.6 : 2.6;
      // 城名先放右侧，挤不下再放左侧；都放不下的只点墨不题名，三级小城干脆不画
      const right: Box = [x + r + 2, y - size / 2 - 1, x + r + 4 + w, y + size / 2 + 1];
      const left: Box = [x - r - 4 - w, right[1], x - r - 2, right[3]];
      const label = active || !overlaps(right, boxes) ? right : !overlaps(left, boxes) ? left : null;
      if (!label && c.rank === 1) continue;
      const dot = capital ? r + 3 : r;
      boxes.push([x - dot, y - dot, x + dot, y + dot]);
      if (label) boxes.push(label);

      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.lineWidth = 1.2;
      if (ruined) {
        ctx.strokeStyle = 'rgba(31, 29, 26, 0.5)';
        ctx.stroke();
      } else {
        ctx.fillStyle = active ? '#b23a2b' : 'rgba(31, 29, 26, 0.82)';
        ctx.fill();
      }
      if (capital) {
        ctx.beginPath();
        ctx.arc(x, y, r + 2.4, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(178, 58, 43, 0.85)';
        ctx.stroke();
      }
      if (label) haloText(ctx, text, label[0] + 1, y, font, active ? '#7a1e14' : ruined ? 'rgba(31, 29, 26, 0.5)' : capital ? 'rgba(122, 30, 20, 0.92)' : 'rgba(31, 29, 26, 0.8)');
      drawnCities.push({ id: c.id, at: [x, y], label });
    }
    ctx.restore();
    return false;
  };
}

// 点与线段的距离
function distance([px, py]: Pt, [ax, ay]: Pt, [bx, by]: Pt): number {
  const [dx, dy] = [bx - ax, by - ay];
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(ax + dx * t - px, ay + dy * t - py);
}

// 点选：先找名城（墨点 9 像素以内或城名上），再找线路（6 像素以内）
export function placeAt(p: Pt): { city: string } | { corridor: string } | null {
  const city = drawnCities.findLast(({ at, label: b }) => Math.hypot(at[0] - p[0], at[1] - p[1]) <= 9 || (b && p[0] >= b[0] && p[0] <= b[2] && p[1] >= b[1] && p[1] <= b[3]));
  if (city) return { city: city.id };
  const corridor = drawnCorridors.find(({ parts }) => parts.some((pts) => pts.some((q, i) => i > 0 && distance(p, pts[i - 1], q) <= 6)));
  return corridor ? { corridor: corridor.id } : null;
}
