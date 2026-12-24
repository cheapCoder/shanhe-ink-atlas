// 画师：把“底图 + 某一年代切片的政权设色 + 水系（+ 所选国家的高亮）”画成一张位图。平时运行在后台线程，
// 浏览器不支持所需能力时直接在主线程运行。产出两种画：
//   world：整幅世界，镜头移动时贴图用；
//   crisp：按给定视图精绘的一屏，镜头停稳后显示。
import type { Topology } from 'topojson-specification';
import { BASE_H, BASE_W, type View } from './projection';
import { loadBasemap, type Basemap, type RiverLabel, type SeaLabel } from './basemap';
import { decodeTopology } from './decode';
import { politicalColors } from './colors';
import { drawBase, drawHighlight, drawPolities, drawWater, type Quality, type SnapshotShape } from './render';
import { ctxOf, makeCanvas, type AnyCanvas } from './surface';

// 高亮方案：各政权的高亮级别、高亮色，以及其余政权退淡到的不透明度
export interface Highlight {
  levels: [number, 1 | 2][];
  color: string;
  dim: number;
}

export interface PaintJob {
  year: number;
  url: string;
  highlight: Highlight | null;
  // 省略时画整幅世界
  view?: View;
}

// 底图上的河流名与南海地名：由主线程的标注层书写
export interface PlaceLabels {
  rivers: RiverLabel[];
  sea: SeaLabel[];
}

// 整幅世界的线宽按略小于实际的缩放比例计算：位图放大显示时线条不至于过粗，缩小时也不至于消失
const LINE_SCALE = 1.25;

// 留存最近几张切片的几何与整幅世界的政权设色层：换一个国家高亮、或回到刚看过的年代时不必重画
const SNAP_CACHE = 6;
const POLITY_CACHE = 3;

interface Sheet {
  view: View;
  quality: Quality;
  base: AnyCanvas;
  water: AnyCanvas;
}

const sameView = (a: View, b: View) => a.k === b.k && a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height && a.dpr === b.dpr;

export class Painter {
  private base: Basemap | null = null;
  private world!: Sheet;
  // 上一屏清晰画的底图与水系：只换年代或只换高亮时视图不变，两层都可沿用
  private crisp: Sheet | null = null;
  private snaps = new Map<number, Promise<SnapshotShape>>();
  private worldPolities = new Map<number, AnyCanvas>();
  private crispPolities: { year: number; view: View; canvas: AnyCanvas } | null = null;

  // worldWidth：整幅世界位图的宽度；为 0 时不备整幅世界
  async init(root: string, worldWidth: number, textureWidth: number): Promise<PlaceLabels> {
    this.base = await loadBasemap(root, Math.max(worldWidth, textureWidth));
    if (worldWidth > 0) {
      const k = worldWidth / BASE_W / LINE_SCALE;
      const height = Math.round((worldWidth * BASE_H) / BASE_W);
      this.world = this.sheet({ k, x: 0, y: 0, width: worldWidth / LINE_SCALE, height: height / LINE_SCALE, dpr: LINE_SCALE }, 'world');
    }
    return { rivers: this.base.riverLabels, sea: this.base.chinaSea?.labels ?? [] };
  }

  async paint(job: PaintJob): Promise<AnyCanvas> {
    const snap = await this.snapshot(job.year, job.url);
    const base = this.base!;
    let sheet: Sheet;
    let pol: AnyCanvas;
    if (job.view) {
      if (!this.crisp || !sameView(this.crisp.view, job.view)) this.crisp = this.sheet(job.view, 'full');
      sheet = this.crisp;
      const kept = this.crispPolities;
      if (kept && kept.year === job.year && sameView(kept.view, job.view)) pol = kept.canvas;
      else {
        pol = this.canvasFor(job.view);
        drawPolities(ctxOf(pol), job.view, base, snap, 'full');
        this.crispPolities = { year: job.year, view: job.view, canvas: pol };
      }
    } else {
      sheet = this.world;
      const kept = this.worldPolities.get(job.year);
      if (kept) pol = kept;
      else {
        pol = this.canvasFor(sheet.view);
        drawPolities(ctxOf(pol), sheet.view, base, snap, 'world');
        this.worldPolities.set(job.year, pol);
        while (this.worldPolities.size > POLITY_CACHE) this.worldPolities.delete(this.worldPolities.keys().next().value as number);
      }
    }

    const flat = this.canvasFor(sheet.view);
    const f = ctxOf(flat);
    f.drawImage(sheet.base, 0, 0);
    f.globalAlpha = job.highlight ? job.highlight.dim : 1;
    f.drawImage(pol, 0, 0);
    f.globalAlpha = 1;
    f.drawImage(sheet.water, 0, 0);
    if (job.highlight?.levels.length) {
      // 高亮像一层朱砂淡彩罩在画上：正片叠底，河流与海岸线仍透出来
      const lit = this.canvasFor(sheet.view);
      drawHighlight(ctxOf(lit), sheet.view, base, snap, new Map(job.highlight.levels), job.highlight.color, sheet.quality);
      f.globalCompositeOperation = 'multiply';
      f.drawImage(lit, 0, 0);
      f.globalCompositeOperation = 'source-over';
    }
    return flat;
  }

  private canvasFor(v: View): AnyCanvas {
    return makeCanvas(Math.round(v.width * v.dpr), Math.round(v.height * v.dpr));
  }

  private sheet(view: View, quality: Quality): Sheet {
    const base = this.canvasFor(view);
    drawBase(ctxOf(base), view, this.base!);
    const water = this.canvasFor(view);
    drawWater(ctxOf(water), view, this.base!);
    return { view, quality, base, water };
  }

  private snapshot(year: number, url: string): Promise<SnapshotShape> {
    const hit = this.snaps.get(year);
    if (hit) {
      this.snaps.delete(year);
      this.snaps.set(year, hit);
      return hit;
    }
    const job = fetch(url)
      .then((r) => r.json() as Promise<Topology>)
      .then((topo) => {
        const data = decodeTopology(topo);
        const colors = politicalColors(data.polities, data.neighbors, year);
        return {
          year,
          polities: data.polities.map((p, index) => ({ index, name: p.name, area: p.area, bbox: p.bbox, color: colors[index], path: new Path2D(p.d) })),
          borders: data.borders.map((b) => ({ path: new Path2D(b.d), box: b.box })),
        };
      });
    // 失败的请求不留在缓存里，下次可以重试
    job.catch(() => this.snaps.delete(year));
    this.snaps.set(year, job);
    while (this.snaps.size > SNAP_CACHE) this.snaps.delete(this.snaps.keys().next().value as number);
    return job;
  }
}
