// 检查人物行迹里的海路是否横穿陆地，并沿海岸找出绕行的途经点（via）。
// 用法：node scripts/sea_routes.mjs [人物 id …]      只列出横穿陆地的航段与建议的 via，不改文件；定稿前请对照史实取舍
//       加 --json 输出 [{ figure, step, year, km, via }]
// 弧线按应用里的同一套几何画出（src/modules/figure_route/geometry.ts），所查即所见
import fs from 'node:fs';
import { geoDistance } from 'd3-geo';
import { createServer } from 'vite';
import { landGrid } from './lib/land_mask.mjs';

const args = process.argv.slice(2);
const only = new Set(args.filter((a) => !a.startsWith('--')));
const asJson = args.includes('--json');
const R = 6371;
// 网格 0.125 度；沿陆不足这一长度的不报（窄水道、小岛与简化后的岸线误差）
const STEP = 0.125;
const [NX, NY] = [360 / STEP, 180 / STEP];
const MIN_KM = 45;
// 港口常在河口以内：两端这一距离之内不算
const PORT_KM = 60;

const { land } = landGrid(JSON.parse(fs.readFileSync('public/data/base/land.json', 'utf8')), STEP);
const cell = ([lon, lat]) => [((Math.floor((lon + 180) / STEP) % NX) + NX) % NX, Math.min(NY - 1, Math.max(0, Math.floor((90 - lat) / STEP)))];
const lonlat = (i, j) => [(i + 0.5) * STEP - 180, 90 - (j + 0.5) * STEP];
const isLand = (p) => { const [i, j] = cell(p); return land[j * NX + i] === 1; };
const unit = ([lon, lat]) => { const [l, p] = [(lon * Math.PI) / 180, (lat * Math.PI) / 180]; return [Math.cos(p) * Math.cos(l), Math.cos(p) * Math.sin(l), Math.sin(p)]; };
const km = (a, b) => geoDistance(a, b) * R;

// 离岸远近：贴着岸走的代价略高，航线自然离岸一段
const shore = new Uint8Array(NX * NY);
for (let j = 1; j < NY - 1; j++) for (let i = 0; i < NX; i++) {
  if (land[j * NX + i]) continue;
  for (let d = 1; d <= 3 && !shore[j * NX + i]; d++)
    for (let dy = -d; dy <= d && !shore[j * NX + i]; dy++)
      for (let dx = -d; dx <= d; dx++) {
        const y = j + dy;
        if (y >= 0 && y < NY && land[y * NX + ((i + dx + NX) % NX)]) { shore[j * NX + i] = 4 - d; break; }
      }
}

// 一段弧线在陆地上连续走过的最长距离
function overland(points, from, to) {
  let run = 0;
  let worst = 0;
  for (let i = 1; i < points.length; i++) {
    const [a, b] = [points[i - 1], points[i]];
    const n = Math.max(1, Math.ceil(km(a, b) / 8));
    for (let k = 0; k < n; k++) {
      const p = [a[0] + ((b[0] - a[0]) * (k + 0.5)) / n, a[1] + ((b[1] - a[1]) * (k + 0.5)) / n];
      if (Math.abs(b[0] - a[0]) < 20 && isLand(p) && km(p, from) > PORT_KM && km(p, to) > PORT_KM) worst = Math.max(worst, (run += km(a, b) / n));
      else run = 0;
    }
  }
  return worst;
}

// 网格上的最短航路（A*）。陆地不是绝对不可走，只是代价极高，这样内河港口也能出海
// 每行格子向东、向斜、向南走一步的公里数
const STEP_KM = Float64Array.from({ length: NY }, (_, j) => STEP * 111.19 * Math.cos((lonlat(0, j)[1] * Math.PI) / 180));
const cost = new Float64Array(NX * NY);
const came = new Int32Array(NX * NY);
function route(a, b) {
  const [si, sj] = cell(a);
  const [ti, tj] = cell(b);
  const start = sj * NX + si;
  const goal = tj * NX + ti;
  const [gx, gy, gz] = unit(lonlat(ti, tj));
  cost.fill(Infinity);
  cost[start] = 0;
  came[start] = -1;
  const heap = [[0, start, 0]];
  const push = (x) => { heap.push(x); let c = heap.length - 1; while (c) { const p = (c - 1) >> 1; if (heap[p][0] <= heap[c][0]) break; [heap[p], heap[c]] = [heap[c], heap[p]]; c = p; } };
  const pop = () => { const top = heap[0]; const last = heap.pop(); if (heap.length) { heap[0] = last; let p = 0; for (;;) { let c = 2 * p + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[p][0] <= heap[c][0]) break; [heap[p], heap[c]] = [heap[c], heap[p]]; p = c; } } return top; };
  while (heap.length) {
    const [, at, g] = pop();
    if (at === goal) break;
    if (g > cost[at]) continue;
    const i = at % NX;
    const j = (at - i) / NX;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const y = j + dy;
      if ((!dx && !dy) || y < 0 || y >= NY) continue;
      const x = (i + dx + NX) % NX;
      const next = y * NX + x;
      const d = Math.hypot(dx * STEP_KM[j], dy * STEP * 111.19) * (land[next] ? 25 : 1 + shore[next] * 0.35);
      if (g + d >= cost[next]) continue;
      cost[next] = g + d;
      came[next] = at;
      const [ux, uy, uz] = unit(lonlat(x, y));
      push([g + d + 0.98 * R * Math.acos(Math.min(1, ux * gx + uy * gy + uz * gz)), next, g + d]);
    }
  }
  const path = [];
  for (let at = goal; at >= 0; at = came[at]) path.push(lonlat(at % NX, Math.floor(at / NX)));
  return path.reverse();
}

const server = await createServer({ server: { middlewareMode: true, watch: null, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
const { routeLegs } = await server.ssrLoadModule('/src/modules/figure_route/geometry.ts');
const { unproject } = await server.ssrLoadModule('/src/modules/map_view/engine/projection.ts');
const { FIGURES } = await server.ssrLoadModule('/src/data/figures/index.ts');
const drawn = (figure) => routeLegs(figure).map((l) => l.parts.map((p) => p.map(unproject)));
const worstOf = (parts, a, b) => Math.max(...parts.map((p) => overland(p, a, b)));

const found = [];
for (const f of FIGURES) {
  if (only.size && !only.has(f.id)) continue;
  drawn(f).forEach((parts, i) => {
    const [from, to] = [f.route[i], f.route[i + 1]];
    if (!to.sea) return;
    const before = worstOf(parts, from.coord, to.coord);
    if (before < MIN_KM) return;
    // 原有的途经点代表史实上的走向：逐个经过，两点之间才另找航路
    const knots = [from.coord, ...(to.via ?? []).filter((p) => !isLand(p)), to.coord];
    const path = knots.slice(1).flatMap((p, k) => route(knots[k], p));
    const test = (via) => worstOf(drawn({ ...f, id: `${f.id}~${Math.random()}`, route: [from, { ...to, via }] })[0], from.coord, to.coord);
    // 从首尾两点起，反复在偏离最大处添一个途经点，直到画出来的弧线不再上岸
    const keep = new Set([0, path.length - 1]);
    let via = [];
    let after = before;
    while (keep.size < 16) {
      const ks = [...keep].sort((x, y) => x - y);
      let far = [0, -1];
      for (let k = 1; k < ks.length; k++) for (let m = ks[k - 1] + 1; m < ks[k]; m++) {
        const [A, B, P] = [path[ks[k - 1]], path[ks[k]], path[m]];
        const c = Math.cos((P[1] * Math.PI) / 180);
        const [ux, uy] = [(B[0] - A[0]) * c, B[1] - A[1]];
        const t = Math.max(0, Math.min(1, ((P[0] - A[0]) * c * ux + (P[1] - A[1]) * uy) / (ux * ux + uy * uy || 1)));
        const d = Math.hypot((P[0] - A[0]) * c - t * ux, P[1] - A[1] - t * uy);
        if (d > far[0]) far = [d, m];
      }
      if (far[1] < 0) break;
      keep.add(far[1]);
      via = [...keep].sort((x, y) => x - y).slice(1, -1).map((k) => path[k].map((v) => Math.round(v * 10) / 10));
      after = test(via);
      if (after < MIN_KM) break;
    }
    found.push({ figure: f.id, step: i + 1, year: to.year, from: from.place.zh, to: to.place.zh, km: Math.round(before), left: Math.round(after), old: to.via ?? [], via });
  });
}
await server.close();
if (asJson) console.log(JSON.stringify(found));
else {
  for (const x of found) console.log(`${x.figure} #${x.step} ${x.year} ${x.from} → ${x.to}：上岸 ${x.km} 公里${x.left ? `，改后仍有 ${x.left}` : ''}\n    via: ${JSON.stringify(x.via)}`);
  console.log(found.length ? `共 ${found.length} 段海路横穿陆地` : '海路均不横穿陆地');
}
