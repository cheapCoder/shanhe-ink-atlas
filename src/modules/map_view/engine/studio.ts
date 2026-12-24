// 画室：主线程一侧的作画调度。把要画的画排队交给后台画师，画好后暂存，由地图引擎取走。
// 同一时刻只派出一件活，其余在主线程排队，因此后来的急件可以插队，过时的清晰画可以直接撤下
import type { SnapshotMeta } from '@/types';
import { dataRoot } from './basemap';
import { snapshotUrl } from './snapshots';
import { Painter, type Highlight, type PaintJob, type PlaceLabels } from './painter';
import type { PaintRequest, PaintResponse } from './paintWorker';
import type { AnyCanvas } from './surface';
import { getCenter, type View } from './projection';

export type Picture = ImageBitmap | AnyCanvas;

// 先后次序：now 为眼前就要用的画，next 为紧接着要用的，later 为预先备下的
export type Priority = 'now' | 'next' | 'later';
const RANK: Record<Priority, number> = { now: 0, next: 1, later: 2 };

interface Order {
  id: number;
  key: string;
  priority: Priority;
  job: PaintJob;
}

// 预先备下的整幅世界最多留这么多张
const READY_LIMIT = 4;

// 后台线程超过这么久没有回应，视为不可用
const WATCHDOG_MS = 12000;

// 整幅世界位图的宽度：屏幕越大越精细；内存较小的设备与小屏用较小的位图
function worldWidth(viewportWidth: number, dpr: number): number {
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const px = viewportWidth * dpr;
  if (memory <= 4 || px < 1300) return 2048;
  return px >= 2300 ? 3072 : 2560;
}

export function workerSupported(): boolean {
  if (new URLSearchParams(location.search).get('worker') === '0') return false;
  return typeof Worker !== 'undefined' && typeof OffscreenCanvas !== 'undefined' && typeof ImageBitmap !== 'undefined' && 'transferToImageBitmap' in OffscreenCanvas.prototype;
}

export class Studio {
  labels: PlaceLabels = { rivers: [], sea: [] };
  private worker: Worker | null = null;
  // 后台线程不可用时，由主线程上的画师代劳
  private inline: Painter | null = null;
  private queue: Order[] = [];
  private current: Order | null = null;
  private ready = new Map<string, Picture>();
  // 其中按视图精绘的清晰画
  private crispReady = new Set<string>();
  private listeners = new Set<() => void>();
  private seq = 0;
  private watchdog = 0;
  private opened = false;
  private closed = false;
  private failures = 0;

  constructor(private viewportWidth: number, private dpr: number) {}

  // 能否备下整幅世界：只有后台线程可用时才画，主线程画一次要停顿数百毫秒
  get panoramic(): boolean {
    return this.worker !== null;
  }

  open(): Promise<void> {
    if (!workerSupported()) return this.openInline();
    return new Promise((resolve, reject) => {
      const fallback = () => {
        this.worker?.terminate();
        this.worker = null;
        this.openInline().then(resolve, reject);
      };
      try {
        this.worker = new Worker(new URL('./paintWorker.ts', import.meta.url), { type: 'module' });
      } catch {
        fallback();
        return;
      }
      this.worker.onerror = () => (this.opened ? this.giveUpWorker() : fallback());
      this.worker.onmessage = ({ data }: MessageEvent<PaintResponse>) => {
        window.clearTimeout(this.watchdog);
        if (data.type === 'ready') {
          this.labels = data.labels;
          this.opened = true;
          resolve();
          this.pump();
        } else if (data.type === 'painted') this.deliver(data.image);
        else if (data.id === null) fallback();
        else if (++this.failures >= 3) this.giveUpWorker();
        else this.skip();
      };
      const width = worldWidth(this.viewportWidth, this.dpr);
      this.post({ type: 'init', root: dataRoot(), center: getCenter(), worldWidth: width, textureWidth: this.viewportWidth > 1000 ? 4096 : 2048 });
    });
  }

  // 有新画送达时通知
  subscribe(cb: () => void) {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }

  // 预订一幅画。view 省略为整幅世界；清晰画只有最新的一张有用，尚未动笔的旧订单一并撤下
  order(key: string, meta: SnapshotMeta, highlight: Highlight | null, priority: Priority, view?: View) {
    if (this.closed || (!view && !this.panoramic) || this.ready.has(key) || this.current?.key === key) return;
    if (view) {
      this.queue = this.queue.filter((o) => !o.job.view || o.key === key);
      for (const k of [...this.crispReady]) if (k !== key) this.discard(k);
    } else if (priority !== 'later') {
      // 年代连续推移时，途经年代的整幅世界已经用不上
      this.queue = this.queue.filter((o) => o.job.view || o.priority === 'later' || o.key === key);
    }
    const queued = this.queue.find((o) => o.key === key);
    if (queued) {
      if (RANK[priority] < RANK[queued.priority]) queued.priority = priority;
      return;
    }
    this.queue.push({ id: ++this.seq, key, priority, job: { year: meta.year, url: snapshotUrl(meta), highlight, view } });
    this.pump();
  }

  // 取走一幅画好的画（所有权转给调用方）
  take(key: string): Picture | null {
    const picture = this.ready.get(key) ?? null;
    this.ready.delete(key);
    this.crispReady.delete(key);
    return picture;
  }

  close() {
    this.closed = true;
    window.clearTimeout(this.watchdog);
    this.worker?.terminate();
    this.worker = null;
    this.queue = [];
    this.listeners.clear();
  }

  private async openInline() {
    this.inline = new Painter();
    this.labels = await this.inline.init(dataRoot(), 0, 2048);
    this.opened = true;
    this.pump();
  }

  // 后台线程中途失效：清空它手上的活，改由主线程作画，引擎会重新下订单
  private giveUpWorker() {
    window.clearTimeout(this.watchdog);
    this.worker?.terminate();
    this.worker = null;
    this.current = null;
    this.queue = [];
    void this.openInline().then(() => this.listeners.forEach((l) => l()));
  }

  private pump() {
    if (!this.opened || this.current || !this.queue.length) return;
    // 同级的订单里后来的更贴近读者当前所看，先画
    let at = this.queue.length - 1;
    for (let i = at; i >= 0; i--) if (RANK[this.queue[i].priority] < RANK[this.queue[at].priority]) at = i;
    const [order] = this.queue.splice(at, 1);
    this.current = order;
    if (this.worker) {
      this.post({ type: 'paint', id: order.id, job: order.job });
      this.watchdog = window.setTimeout(() => this.giveUpWorker(), WATCHDOG_MS);
    } else if (this.inline) {
      this.inline.paint(order.job).then(
        (canvas) => this.deliver('transferToImageBitmap' in canvas ? canvas.transferToImageBitmap() : canvas),
        () => this.skip(),
      );
    }
  }

  private deliver(picture: Picture) {
    const order = this.current;
    if (!order) return;
    this.failures = 0;
    this.current = null;
    this.ready.set(order.key, picture);
    if (order.job.view) this.crispReady.add(order.key);
    while (this.ready.size > READY_LIMIT) this.discard(this.ready.keys().next().value as string);
    this.pump();
    this.listeners.forEach((l) => l());
  }

  private discard(key: string) {
    const picture = this.ready.get(key);
    if (picture && 'close' in picture) picture.close();
    this.ready.delete(key);
    this.crispReady.delete(key);
  }

  private skip() {
    this.current = null;
    this.pump();
    this.listeners.forEach((l) => l());
  }

  private post(msg: PaintRequest) {
    this.worker?.postMessage(msg);
  }
}
