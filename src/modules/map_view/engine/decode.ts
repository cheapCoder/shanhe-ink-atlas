// 切片解码：TopoJSON → 投影后的 SVG 路径串、包围盒、标注锚点、国界分块与邻接关系（在后台线程执行）
import { feature, mesh, neighbors } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { Feature, MultiLineString, MultiPolygon, Polygon } from 'geojson';
import { geoPath } from 'd3-geo';
import { BASE_H, BASE_W, project, projection, type Box } from './projection';
import type { DecodedPolity, DecodedSnapshot, PolityProps } from './snapshots';

const path = geoPath(projection);

// 国界分块的网格：按弧段包围盒中心归入 32×16 格
const GRID_X = 32;
const GRID_Y = 16;

// 跨在地图左右边缘上的疆土（如阿留申群岛之于美国），包围盒横贯全图，取景会退到看世界。
// 这时只取其中的大块：逐块算范围，舍去本身就跨边的和零星小岛
function frameOf(f: Feature<Polygon | MultiPolygon, PolityProps>, bbox: Box): Box {
  if (bbox[2] - bbox[0] < BASE_W * 0.8) return bbox;
  const g = f.geometry;
  const parts = (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).map((coordinates) => {
    const part = { type: 'Polygon', coordinates } as const;
    const [[x0, y0], [x1, y1]] = path.bounds(part);
    return { area: path.area(part), box: [x0, y0, x1, y1] as Box };
  });
  const whole = parts.filter((p) => p.box[2] - p.box[0] < BASE_W * 0.6);
  const most = Math.max(0, ...whole.map((p) => p.area));
  const main = whole.filter((p) => p.area > most * 0.08).map((p) => p.box);
  if (!main.length) return bbox;
  return main.reduce((a, b) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]);
}

function toPolity(f: Feature<Polygon | MultiPolygon, PolityProps>): DecodedPolity {
  const p = f.properties;
  const [[x0, y0], [x1, y1]] = path.bounds(f);
  return {
    name: p.n,
    subj: p.s,
    prec: p.p ?? 1,
    fixed: p.x === 1,
    area: p.a,
    anchor: p.l ? project(p.l) : null,
    r: p.r ?? 0,
    d: path(f) ?? '',
    bbox: [x0, y0, x1, y1],
    frame: frameOf(f, [x0, y0, x1, y1]),
  };
}

function borderPieces(lines: MultiLineString): DecodedSnapshot['borders'] {
  const cells = new Map<number, { d: string[]; box: Box }>();
  for (const coordinates of lines.coordinates) {
    const line = { type: 'LineString', coordinates } as const;
    const [[x0, y0], [x1, y1]] = path.bounds(line);
    const gx = Math.min(GRID_X - 1, Math.max(0, Math.floor(((x0 + x1) / 2 / BASE_W) * GRID_X)));
    const gy = Math.min(GRID_Y - 1, Math.max(0, Math.floor(((y0 + y1) / 2 / BASE_H) * GRID_Y)));
    const key = gy * GRID_X + gx;
    let cell = cells.get(key);
    if (!cell) cells.set(key, (cell = { d: [], box: [x0, y0, x1, y1] }));
    cell.d.push(path(line) ?? '');
    cell.box = [Math.min(cell.box[0], x0), Math.min(cell.box[1], y0), Math.max(cell.box[2], x1), Math.max(cell.box[3], y1)];
  }
  return [...cells.values()].map(({ d, box }) => ({ d: d.join(''), box }));
}

export function decodeTopology(topo: Topology): DecodedSnapshot {
  const object = topo.objects.polities as GeometryCollection<PolityProps>;
  const polities = feature(topo, object).features.map((f) => toPolity(f as Feature<Polygon | MultiPolygon, PolityProps>));
  return {
    polities,
    borders: borderPieces(mesh(topo, object, (a, b) => a !== b)),
    neighbors: neighbors(object.geometries),
  };
}
