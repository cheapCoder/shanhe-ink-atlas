// 陆地栅格：把底图陆地按经纬网格填成 0 / 1，供查海路是否上岸，也作为前端判断海陆的掩膜（landmask.png）
import { feature } from 'topojson-client';
import sharp from 'sharp';

const polygonsOf = (topo) =>
  Object.values(topo.objects)
    .flatMap((o) => { const f = feature(topo, o); return f.features ?? [f]; })
    .flatMap((f) => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : []));

// step：网格边长（度）。首行为北极，首列为西经 180 度
export function landGrid(topo, step) {
  const [nx, ny] = [Math.round(360 / step), Math.round(180 / step)];
  const land = new Uint8Array(nx * ny);
  for (const poly of polygonsOf(topo)) {
    for (let j = 0; j < ny; j++) {
      const lat = 90 - (j + 0.5) * step;
      const xs = [];
      for (const ring of poly) {
        for (let i = 1; i < ring.length; i++) {
          const [x1, y1] = ring[i - 1];
          const [x2, y2] = ring[i];
          if (y1 > lat !== y2 > lat) xs.push(x1 + ((lat - y1) / (y2 - y1)) * (x2 - x1));
        }
      }
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) {
        const a = Math.max(0, Math.ceil((xs[k] + 180) / step - 0.5));
        const b = Math.min(nx - 1, Math.floor((xs[k + 1] + 180) / step - 0.5));
        for (let i = a; i <= b; i++) land[j * nx + i] = 1;
      }
    }
  }
  return { land, nx, ny };
}

// 前端用的掩膜：0.2 度一格，陆地白、海洋黑
export async function writeLandMask(topo, file) {
  const { land, nx, ny } = landGrid(topo, 0.2);
  const info = await sharp(land.map((v) => v * 255), { raw: { width: nx, height: ny, channels: 1 } }).png({ palette: true, colours: 2, compressionLevel: 9 }).toFile(file);
  console.log('landmask.png', nx, '×', ny, (info.size / 1024).toFixed(0), 'KB');
}
