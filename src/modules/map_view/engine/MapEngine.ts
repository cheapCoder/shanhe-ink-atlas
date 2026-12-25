// 地图引擎：宣纸层 + 画幅叠层 + 标注层 + 特效层。
//
// 主线程不画任何地图矢量。后台画师（studio / painter）产出两种位图：整幅世界一张，按当前视图精绘的清晰画一张。
// 静止时显示清晰画；镜头一动就换上整幅世界，每帧只改画布的 CSS 变换，由浏览器的合成器完成贴图，
// 因此飞行的流畅度与政权数量、海岸线复杂度、屏幕大小都无关。起飞的同时，后台已在精绘目的地那一屏，
// 镜头接近时淡入，落地的一刻不需要再画什么。换年代、换高亮也是两张画之间的淡入淡出。
// 后台线程不可用时由主线程作画：没有整幅世界，镜头移动中只平移缩放旧画，停稳后重画
import { zoom, zoomIdentity, type ZoomBehavior, type D3ZoomEvent } from 'd3-zoom';
import { select } from 'd3-selection';
import { interpolateZoom } from 'd3-interpolate';
import { easeCubicInOut } from 'd3-ease';
import type { Lang, LonLat, SnapshotMeta } from '@/types';
import { BASE_H, BASE_W, fitView, getCenter, project, toBase, unite, unproject, type Box, type Center, type View } from './projection';
import { SnapshotStore, type Polity, type Snapshot } from './snapshots';
import { Studio, type Picture, type Priority } from './studio';
import { LabelSheet, Sheet } from './sheets';
import { paintPaper } from './paper';
import { CHINA_SEA_CORNERS, CHINA_SEA_SINCE, PRC, drawHover } from './render';
import { labelFont, layoutLabels, layoutPlaces, resetLabels, writeScript, type LabelScript } from './labels';
import { Scribe } from './scribe';

export interface EnginePolicy {
  lang: Lang;
  nameOf: (name: string, snapshotYear: number, year: number) => string | null;
  // 河流、岛礁等底图地名（数据中为中文）在当前语言下的写法
  placeName: (zh: string) => string | null;
  labelEpoch: (snapshotYear: number, year: number) => string;
  highlight: ((name: string, subj: string | undefined, year: number) => 0 | 1 | 2) | null;
  // 高亮方案的标识（如国家谱系 id）：同一切片在不同高亮方案下各是一幅画
  highlightKey: string | null;
  highlightColor: string;
  // 标注层（政权名、河流与岛礁地名）合成时的浓淡，1 为原样；战役模式下退淡，让战线与战地纪事更醒目
  labelFade?: number;
}

export interface EngineEvents {
  onView?: (view: View) => void;
  onHover?: (p: Polity | null, snap: SnapshotMeta | null, screen: [number, number]) => void;
  onClick?: (p: Polity | null, lonlat: LonLat | null, screen: [number, number]) => void;
  // 指针所在之处有没有可点的标绘
  overMark?: (screen: [number, number]) => boolean;
  onSnapshot?: (meta: SnapshotMeta) => void;
  // 哪些滚轮、触摸归地图所有；不接受的留给所在网页滚动
  accepts?: (e: Event) => boolean;
}

export type FxPainter = (ctx: CanvasRenderingContext2D, view: View, now: number) => boolean;

export interface Padding {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

// “全图适配”时上方让出纪年、下方让出时间轴
const FRAME = { top: 70, bottom: 150 };

// 窄屏上同样的倍数看到的范围太广，飞往一地时再凑近一些
const NARROW_PX = 760;
const NARROW_ZOOM = 1.45;

// 竖屏装不下整个世界时居中的地点
const HOME_CENTER: Record<Center, LonLat> = { pacific: [85, 8], atlantic: [22, 14] };
const HOME_MAX_ZOOM = 3.2;

// 选中某国时其余政权退淡到的不透明度
const DIM = 0.42;

// 两幅画交替的时长：换年代慢慢晕开，换高亮次之，同一画面的清晰图与世界图之间最快
const FADE_YEAR_MS = 900;
const FADE_SCHEME_MS = 360;
const FADE_FOCUS_MS = 180;
const FADE_LABEL_MS = 200;

// 清晰画四周多画出的余量（视口宽高的比例）：小幅拖动时不必换图
const OVERSCAN = 0.12;

const MAX_SHEETS = 6;

// 每帧用于书写标注的时间上限
const WRITE_MS = 4;

// 疆域切片没取到时，隔多久再取一次
const RETRY_MS = 4000;

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

type Level = NonNullable<EnginePolicy['highlight']>;

interface Scheme {
  key: string;
  level: Level;
}

interface Flight {
  start: number;
  duration: number;
  interp: (t: number) => [number, number, number];
  dest: View;
}

const lookOf = (year: number, scheme: Scheme | null) => `${year}|${scheme?.key ?? ''}`;
const yearOfLook = (look: string) => look.split('|')[0];
const viewKey = (v: View) => `${v.k}|${v.x}|${v.y}|${v.width}|${v.height}|${v.dpr}`;

// 视图向四周扩出余量：画布更大，画面上同一地点的屏幕位置不变
function overscan(v: View): View {
  const mx = Math.round(v.width * OVERSCAN);
  const my = Math.round(v.height * OVERSCAN);
  return { ...v, x: v.x + mx, y: v.y + my, width: v.width + mx * 2, height: v.height + my * 2 };
}

export class MapEngine {
  readonly store = new SnapshotStore();
  view: View = { k: 1, x: 0, y: 0, width: 1, height: 1, dpr: 1 };
  // 取景时要避开的四边（被面板遮住的部分），由界面按当下的布局给出
  private insets: () => Padding = () => ({ left: 0, right: 0, ...FRAME });
  private studio: Studio;
  private scribe: Scribe;
  private paper = document.createElement('canvas');
  private stack = document.createElement('div');
  private fx = document.createElement('canvas');
  private fxCtx: CanvasRenderingContext2D;
  private fxDirty = false;
  private sheets: Sheet[] = [];
  // 正在（或即将）完全显示的画幅
  private front: Sheet | null = null;
  private fadeMs = FADE_FOCUS_MS;
  // 是否有两张以上画幅同时可见：只在这时启用相加混合，平时省去一次离屏合成
  private mixing = false;
  private labels: [LabelSheet, LabelSheet];
  private labelBox: HTMLDivElement;
  private snap: Snapshot | null = null;
  private levels: Map<number, 1 | 2> | null = null;
  private levelsKey = '';
  private boxes: { key: string; at: View; list: Box[] } | null = null;
  private year = 0;
  private hover: Polity | null = null;
  private zoomer: ZoomBehavior<HTMLCanvasElement, unknown>;
  private raf = 0;
  private lastFrame = 0;
  private interacting = false;
  private idleTimer = 0;
  private flight: Flight | null = null;
  private painters = new Set<FxPainter>();
  private viewListeners = new Set<(v: View) => void>();
  private snapshotListeners = new Set<(meta: SnapshotMeta) => void>();
  private loadToken = 0;
  private labelEpoch = '';
  // 语言、译名或字体变化后加一，标注据此重写
  private labelRevision = 0;
  private resizeObserver: ResizeObserver;
  private destroyed = false;
  private firstPicture: (() => void) | null = null;

  constructor(private container: HTMLElement, private policy: EnginePolicy, private events: EngineEvents = {}) {
    this.paper.className = 'map-canvas map-canvas--paper';
    this.stack.className = 'map-stack';
    this.fx.className = 'map-canvas map-canvas--fx';
    const labelBox = document.createElement('div');
    labelBox.className = 'map-labels';
    this.labelBox = labelBox;
    container.append(this.paper, this.stack, labelBox, this.fx);
    this.labels = [new LabelSheet(labelBox), new LabelSheet(labelBox)];
    this.fxCtx = this.fx.getContext('2d')!;
    this.zoomer = zoom<HTMLCanvasElement, unknown>()
      .scaleExtent([0.2, 40])
      .filter((e: MouseEvent) => (!e.ctrlKey || e.type === 'wheel') && !e.button && (this.events.accepts?.(e) ?? true))
      .on('start', (e: D3ZoomEvent<HTMLCanvasElement, unknown>) => {
        if (e.sourceEvent) this.flight = null;
        this.interacting = true;
      })
      .on('zoom', (e: D3ZoomEvent<HTMLCanvasElement, unknown>) => {
        this.view = { ...this.view, k: e.transform.k, x: e.transform.x, y: e.transform.y };
        this.events.onView?.(this.view);
        this.viewListeners.forEach((l) => l(this.view));
        this.kick();
      })
      .on('end', () => {
        window.clearTimeout(this.idleTimer);
        this.idleTimer = window.setTimeout(() => {
          this.interacting = this.flight !== null;
          this.kick();
        }, 140);
      });
    select(this.fx).call(this.zoomer).on('dblclick.zoom', null);
    this.fx.addEventListener('pointermove', this.handleMove);
    this.fx.addEventListener('pointerleave', () => this.setHover(null, [0, 0]));
    this.fx.addEventListener('click', this.handleClick);
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resize(true);
    this.resizeObserver.observe(container);
    this.studio = new Studio(this.view.width, this.view.dpr);
    this.studio.subscribe(this.kick);
    this.scribe = new Scribe(() => this.rewriteLabels());
  }

  // 首屏的清晰画画好即可开卷
  async init(year: number) {
    const drawn = new Promise<void>((resolve) => (this.firstPicture = resolve));
    await Promise.all([this.studio.open(), this.scribe.open(), this.store.init()]);
    await this.setYear(year);
    await drawn;
  }

  destroy() {
    this.destroyed = true;
    cancelAnimationFrame(this.raf);
    window.clearTimeout(this.idleTimer);
    this.resizeObserver.disconnect();
    this.studio.close();
    this.scribe.close();
    this.store.destroy();
    this.container.replaceChildren();
  }

  setPolicy(policy: Partial<EnginePolicy>) {
    const langChanged = policy.lang !== undefined && policy.lang !== this.policy.lang;
    this.policy = { ...this.policy, ...policy };
    this.levelsKey = '';
    // 标注层整体退淡（战役模式），过渡见 mapView.css
    this.labelBox.style.opacity = String(this.policy.labelFade ?? 1);
    if (langChanged) {
      this.rewriteLabels();
      void this.loadFonts(this.snap ? this.labelText(this.snap) : 'Abc').then(this.rewriteLabels);
    }
    this.kick();
  }

  setInsets(insets: () => Padding) {
    this.insets = insets;
  }

  subscribeView(cb: (v: View) => void) {
    this.viewListeners.add(cb);
    cb(this.view);
    return () => {
      this.viewListeners.delete(cb);
    };
  }

  // 一张切片（省略时为当前的）中高亮政权（一级）的范围，基准平面坐标；中华人民共和国连同南海诸岛
  highlightBounds(snap = this.snap): Box | null {
    const h = this.policy.highlight;
    if (!snap || !h) return null;
    let box: Box | null = null;
    for (const p of snap.polities) {
      if (h(p.name, p.subj, snap.meta.year) !== 1) continue;
      box = unite(box, p.frame);
      if (p.name !== PRC || snap.year < CHINA_SEA_SINCE) continue;
      for (const [x, y] of CHINA_SEA_CORNERS.map(project)) box = unite(box, [x, y, x, y]);
    }
    return box;
  }

  // 高亮政权在若干年代里到过的总范围（短片固定取景用）；逐张读切片，每读一张报一次进度
  async highlightSpan(years: number[], onStep: () => void): Promise<Box | null> {
    let box: Box | null = null;
    for (const year of years) {
      const b = this.highlightBounds(await this.store.load(this.store.metaFor(year)));
      if (b) box = unite(box, b);
      onStep();
    }
    return box;
  }

  flyToBox(box: [number, number, number, number], maxZoom = 6, duration = 1600) {
    const { width, height } = this.focusSize();
    const k = Math.min((width * 0.8) / Math.max(1, box[2] - box[0]), (height * 0.78) / Math.max(1, box[3] - box[1]));
    this.flyToBase((box[0] + box[2]) / 2, (box[1] + box[3]) / 2, Math.min(maxZoom, Math.max(1, k / this.fitK())), duration);
  }

  // 另画一幅静止的画（画片用）：年代、高亮、标注与眼前相同，尺寸与取景自定。
  // focus 为要框住的范围或居中的一点（基准平面坐标），省略时沿用眼前的取景；year 省略时为眼前的年代
  async still(size: { width: number; height: number; dpr: number }, focus: { box?: [number, number, number, number] | null; at?: [number, number] }, painters: FxPainter[] = [], year = this.year): Promise<{ canvas: HTMLCanvasElement; view: View } | null> {
    if (!this.snap) return null;
    let snap = this.snap;
    if (year !== this.year) {
      snap = await this.store.load(this.store.metaFor(year));
      await this.loadFonts(this.labelText(snap));
    }
    const { left, top } = this.insets();
    const seen = this.focusSize();
    // 纵览全图时竖幅装不下整个世界，以欧亚非为中心
    let [cx, cy] = focus.at ?? (this.zoomLevel < 1.4 ? project(HOME_CENTER[getCenter()]) : toBase(this.view, [left + seen.width / 2, top + seen.height / 2]));
    // 画片与屏幕的宽高比不同：取两个方向缩放比的几何平均，既不过于空旷也不裁得太紧
    let k = this.view.k * Math.sqrt((size.width * size.height) / (seen.width * seen.height));
    const box = focus.box;
    if (box) {
      [cx, cy] = [(box[0] + box[2]) / 2, (box[1] + box[3]) / 2];
      k = Math.min((size.width * 0.84) / Math.max(1, box[2] - box[0]), (size.height * 0.8) / Math.max(1, box[3] - box[1]), fitView(size.width, size.height, 0, 0).k * 28);
    }
    // 世界的高度至少铺满画面，免得上下露出大片白纸
    k = Math.max(k, size.height / BASE_H);
    const y = Math.min(0, Math.max(size.height - BASE_H * k, size.height / 2 - cy * k));
    const view: View = { ...size, k, x: Math.round(size.width / 2 - cx * k), y: Math.round(y) };
    const scheme = this.scheme();
    const key = `${lookOf(snap.year, scheme)}|${viewKey(view)}`;
    const picture = await new Promise<Picture | null>((resolve) => {
      const look = () => {
        const done = this.studio.take(key);
        if (done) finish(done);
        else this.order(snap, scheme, 'now', view);
      };
      const finish = (p: Picture | null) => {
        window.clearTimeout(timer);
        off();
        resolve(p);
      };
      const timer = window.setTimeout(() => finish(null), 15000);
      const off = this.studio.subscribe(look);
      look();
    });
    if (!picture) return null;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(size.width * size.dpr);
    canvas.height = Math.round(size.height * size.dpr);
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(picture, 0, 0);
    if ('close' in picture) picture.close();
    for (const step of writeScript(ctx, this.labelScript(snap, view, year), view.dpr)) void step;
    const now = performance.now();
    for (const p of painters) p(ctx, view, now);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    return { canvas, view };
  }

  get zoomLevel(): number {
    return this.view.k / this.fitK();
  }

  addPainter(p: FxPainter) {
    this.painters.add(p);
    this.kick();
    return () => {
      this.painters.delete(p);
      this.kick();
    };
  }

  // 提前备好某一年生效的切片及其整幅世界（如鼠标移到某国条目上时），可指定届时要用的高亮方案
  prefetchYear(year: number, scheme?: { key: string; level: Level }) {
    if (this.store.index) this.prefetch(this.store.metaFor(year), scheme ?? this.scheme());
  }

  // 切换年份：若生效的切片变化则加载，画好后淡入
  async setYear(year: number) {
    this.year = year;
    if (!this.store.index || this.destroyed) return;
    const meta = this.store.metaFor(year);
    const epoch = this.policy.labelEpoch(meta.year, year);
    if (this.snap?.meta.year === meta.year) {
      if (epoch !== this.labelEpoch) {
        this.labelEpoch = epoch;
        this.kick();
      }
      return;
    }
    const token = ++this.loadToken;
    let snap: Snapshot;
    try {
      snap = await this.store.load(meta);
    } catch {
      // 断网等原因没取到：过一会儿若还停在这一年，再取一次
      window.setTimeout(() => token === this.loadToken && void this.setYear(this.year), RETRY_MS);
      return;
    }
    if (token !== this.loadToken || this.destroyed) return;
    await this.loadFonts(this.labelText(snap));
    if (token !== this.loadToken || this.destroyed) return;
    this.setHover(null, [0, 0]);
    this.snap = snap;
    this.levelsKey = '';
    this.labelEpoch = this.policy.labelEpoch(meta.year, this.year);
    this.events.onSnapshot?.(meta);
    this.snapshotListeners.forEach((l) => l(meta));
    this.kick();
    this.prefetch(this.store.nextMeta(meta), this.scheme());
  }

  subscribeSnapshot(cb: (meta: SnapshotMeta) => void) {
    this.snapshotListeners.add(cb);
    if (this.snap) cb(this.snap.meta);
    return () => {
      this.snapshotListeners.delete(cb);
    };
  }

  get snapshot(): Snapshot | null {
    return this.snap;
  }

  // 飞行到经纬度：zoom 为相对“全图适配”的倍数
  flyTo(center: LonLat, zoomLevel: number, duration = 1600) {
    const [cx, cy] = project(center);
    this.flyToBase(cx, cy, this.view.width < NARROW_PX ? zoomLevel * NARROW_ZOOM : zoomLevel, duration);
  }

  flyToBounds(lonlats: LonLat[], maxZoom = 6, duration = 1600) {
    const pts = lonlats.map(project);
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const { width, height } = this.focusSize();
    const fit = this.fitK();
    const k = Math.min((width * 0.78) / Math.max(1, x1 - x0), (height * 0.74) / Math.max(1, y1 - y0));
    this.flyToBase((x0 + x1) / 2, (y0 + y1) / 2, Math.min(maxZoom, k / fit), duration);
  }

  resetView(duration = 1400) {
    this.flyToBase(...this.home(this.view.width, this.view.height), duration);
  }

  zoomBy(factor: number) {
    const { width, height } = this.view;
    this.flyToBase(...toBase(this.view, [width / 2, height / 2]), (this.view.k * factor) / this.fitK(), 450);
  }

  // 未被面板遮住的画面中央与缩放倍数：重建地图后据此回到原处
  get focus(): { at: LonLat | null; zoom: number } {
    const { left, top } = this.insets();
    const { width, height } = this.focusSize();
    // 正在飞行时以目的地为准
    const view = this.flight?.dest ?? this.view;
    return { at: unproject(toBase(view, [left + width / 2, top + height / 2])), zoom: view.k / this.fitK() };
  }

  lonlatAt(screen: [number, number]): LonLat | null {
    return unproject(toBase(this.view, screen));
  }

  // 当前的高亮方案
  private scheme(): Scheme | null {
    const { highlight, highlightKey } = this.policy;
    return highlight && highlightKey ? { key: highlightKey, level: highlight } : null;
  }

  // 向画室预订一幅画；view 省略为整幅世界
  private order(snap: Snapshot, scheme: Scheme | null, priority: Priority, view?: View): string {
    const look = lookOf(snap.year, scheme);
    const key = view ? `${look}|${viewKey(view)}` : look;
    let highlight = null;
    if (scheme) {
      const levels: [number, 1 | 2][] = [];
      for (const p of snap.polities) {
        const level = scheme.level(p.name, p.subj, snap.meta.year);
        if (level) levels.push([p.index, level]);
      }
      highlight = { levels, color: this.policy.highlightColor, dim: DIM };
    }
    this.studio.order(key, snap.meta, highlight, priority, view);
    return key;
  }

  private prefetch(meta: SnapshotMeta | null, scheme: Scheme | null) {
    if (!meta) return;
    const go = () =>
      void this.store.load(meta).then((snap) => {
        const look = lookOf(snap.year, scheme);
        if (!this.destroyed && !this.sheets.some((s) => s.filled && !s.view && s.look === look)) this.order(snap, scheme, 'later');
      }, () => undefined);
    if (this.store.has(meta)) go();
    else (window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200)))(go);
  }

  private loadFonts(text: string) {
    const lang = this.policy.lang;
    const loading = document.fonts.load(`${lang === 'zh' ? '' : '500 '}20px ${labelFont(lang)}`, text).catch(() => undefined);
    // 字体迟迟不到时不耽误换图，标注先用后备字体，等字体到了再重写
    let late = false;
    const waited = new Promise<void>((resolve) =>
      window.setTimeout(() => {
        late = true;
        resolve();
      }, 1200),
    );
    return Promise.race([loading.then(() => late && this.rewriteLabels()), waited]);
  }

  // 作废已写好的标注，按当前语言与字体重写
  private rewriteLabels = () => {
    resetLabels();
    this.scribe.reset();
    this.labelRevision++;
    this.kick();
  };

  // 起始视图：竖屏时全图按宽度适配会过小，改为放大到填满可用高度，横向以欧亚大陆为中心
  private home(width: number, height: number): [number, number, number] {
    const { top, bottom } = FRAME;
    const fill = (height - top - bottom) / BASE_H / fitView(width, height, top, bottom).k;
    if (fill < 1.3) return [BASE_W / 2, BASE_H / 2, 1];
    const [cx, cy] = project(HOME_CENTER[getCenter()]);
    return [cx, cy, Math.min(HOME_MAX_ZOOM, fill * 0.97)];
  }

  private fitK() {
    return fitView(this.view.width, this.view.height, FRAME.top, FRAME.bottom).k;
  }

  private focusSize() {
    const { left, right, top, bottom } = this.insets();
    return { width: Math.max(80, this.view.width - left - right), height: Math.max(80, this.view.height - top - bottom) };
  }

  private flyToBase(cx: number, cy: number, zoomLevel: number, duration: number) {
    const { left, top } = this.insets();
    const { width, height } = this.focusSize();
    const k1 = this.fitK() * zoomLevel;
    const cur = this.view;
    const cx0 = (left + width / 2 - cur.x) / cur.k;
    const cy0 = (top + height / 2 - cur.y) / cur.k;
    const interp = interpolateZoom([cx0, cy0, width / cur.k], [cx, cy, width / k1]);
    const d = reducedMotion() ? 0 : Math.max(300, Math.min(duration * 1.4, Math.max(duration, interp.duration * 0.9)));
    const toView = (t: number): [number, number, number] => {
      const [x, y, w] = interp(t);
      const k = width / w;
      return [k, left + width / 2 - x * k, top + height / 2 - y * k];
    };
    const [k, x, y] = toView(1);
    // 落点取整到设备像素，停稳后清晰画与屏幕像素一一对应
    const snapTo = (n: number) => Math.round(n * cur.dpr) / cur.dpr;
    this.flight = { start: performance.now(), duration: d, interp: toView, dest: { ...cur, k, x: snapTo(x), y: snapTo(y) } };
    this.interacting = true;
    this.setHover(null, [0, 0]);
    this.kick();
  }

  // 窗口变化时保持相对“全图适配”的缩放倍数与焦点中心
  private resize(first = false) {
    const rect = this.container.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    const prev = this.view;
    if (!first && prev.width === width && prev.height === height && prev.dpr === dpr) return;
    this.fx.width = Math.round(width * dpr);
    this.fx.height = Math.round(height * dpr);
    paintPaper(this.paper, width, height, dpr);
    const { top, bottom } = FRAME;
    const fit = fitView(width, height, top, bottom);
    let next = { k: fit.k, x: fit.x, y: fit.y };
    if (first) {
      const [cx, cy, zoomLevel] = this.home(width, height);
      const k = fit.k * zoomLevel;
      next = { k, x: width / 2 - cx * k, y: (top + height - bottom) / 2 - cy * k };
    } else if (prev.width > 1) {
      const prevFit = fitView(prev.width, prev.height, top, bottom);
      const center = toBase(prev, [prev.width / 2, (top + prev.height - bottom) / 2]);
      const k = fit.k * (prev.k / prevFit.k);
      next = { k, x: width / 2 - center[0] * k, y: (top + height - bottom) / 2 - center[1] * k };
    }
    this.flight = null;
    this.view = { ...prev, width, height, dpr, ...next };
    // 显式给出视口范围：默认的 extent 每次变换都读 clientWidth，飞行中逐帧触发强制同步布局
    this.zoomer
      .extent([[0, 0], [width, height]])
      .scaleExtent([fit.k * 0.8, fit.k * 30])
      .translateExtent([[-BASE_W * 0.3, -BASE_H * 0.4], [BASE_W * 1.3, BASE_H * 1.4]]);
    select(this.fx).call(this.zoomer.transform, zoomIdentity.translate(next.x, next.y).scale(next.k));
    this.kick();
  }

  private labelText(snap: Snapshot) {
    if (this.policy.lang !== 'zh') return 'Abc';
    const { rivers, sea } = this.studio.labels;
    const places = [...rivers, ...sea].map((l) => this.policy.placeName(l.name) ?? '');
    return [...new Set(snap.polities.map((p) => this.policy.nameOf(p.name, snap.meta.year, snap.meta.year) ?? '').concat(places).join(''))].join('') + '楚汉三国魏蜀吴新东西晋南朝宋齐梁陈北周隋唐五代十国辽金蒙古夏藩俄德';
  }

  kick = () => {
    if (!this.raf && !this.destroyed) this.raf = requestAnimationFrame(this.frame);
  };

  private frame = (now: number) => {
    this.raf = 0;
    const dt = Math.min(80, now - (this.lastFrame || now));
    this.lastFrame = now;
    let busy = false;

    if (this.flight) {
      const { start, duration, interp, dest } = this.flight;
      const t = duration ? Math.min(1, Math.max(0, (now - start) / duration)) : 1;
      const [k, x, y] = t >= 1 ? [dest.k, dest.x, dest.y] : interp(easeCubicInOut(t));
      select(this.fx).call(this.zoomer.transform, zoomIdentity.translate(x, y).scale(k));
      if (t >= 1) {
        this.flight = null;
        this.interacting = false;
      }
      busy = true;
    }

    this.arrange(now);
    if (this.crossfade(dt)) busy = true;
    if (this.tendLabels(dt)) busy = true;
    const mixing = this.sheets.filter((s) => s.weight > 0).length > 1;
    if (mixing !== this.mixing) {
      this.mixing = mixing;
      this.stack.classList.toggle('is-mixing', mixing);
    }
    let below = false;
    for (const s of this.sheets) {
      s.apply(this.view, below);
      if (s.weight > 0) below = true;
    }
    for (const l of this.labels) l.apply(this.view);
    if (this.drawFx(now)) busy = true;
    if (busy || this.interacting) this.kick();
    else this.lastFrame = 0;
  };

  // 收画、订画，并选定当前该显示哪一幅
  private arrange(now: number) {
    const snap = this.snap;
    if (!snap) return;
    const scheme = this.scheme();
    const look = lookOf(snap.year, scheme);
    const flight = this.flight;
    const v = this.view;

    // 整幅世界：飞行与拖动全靠它，眼下静止时也要备着
    if (this.studio.panoramic && !this.sheets.some((s) => s.look === look && s.filled && !s.view)) {
      const key = this.order(snap, scheme, flight || this.interacting ? 'now' : 'next');
      const picture = this.studio.take(key);
      if (picture) this.hang(picture, look, null);
    }

    // 清晰画：飞行时画目的地那一屏，静止时画眼前这一屏；手动拖动、缩放途中不画
    const target = flight ? flight.dest : this.interacting ? null : v;
    if (target && !this.sheets.some((s) => s.look === look && s.exact(target))) {
      const wide = overscan(target);
      const key = this.order(snap, scheme, flight ? 'next' : 'now', wide);
      const picture = this.studio.take(key);
      if (picture) {
        this.hang(picture, look, wide);
        this.firstPicture?.();
        this.firstPicture = null;
      }
    }

    // 起飞后尽早换成整幅世界，趁镜头还没怎么动时完成交替；接近落点时换回清晰画
    const leaving = flight !== null && now - flight.start < flight.duration * 0.5;
    const usable = (s: Sheet) => s.filled && s.covers(v, this.interacting && !flight ? 0.02 : 0) && !(leaving && !s.covers(flight.dest));
    const world = (l: string) => this.sheets.find((s) => s.filled && !s.view && s.look === l);
    const crisp = (l: string) => this.sheets.filter((s) => s.look === l && s.view && usable(s)).sort((a, b) => Math.abs(Math.log(a.view!.k / v.k)) - Math.abs(Math.log(b.view!.k / v.k)))[0];
    const shown = this.front?.look ?? look;
    const pick = crisp(look) ?? world(look) ?? crisp(shown) ?? world(shown) ?? this.front ?? this.sheets.find((s) => s.filled) ?? null;
    if (pick && pick !== this.front) {
      const from = this.front;
      this.fadeMs = !from ? 0 : from.look === pick.look ? FADE_FOCUS_MS : yearOfLook(from.look) === yearOfLook(pick.look) ? FADE_SCHEME_MS : FADE_YEAR_MS;
      this.front = pick;
    }
  }

  // 把画好的画挂上一张空闲的画布：先用空的，再用旧年代、旧高亮的，最后才动用当前画面的旧视图
  private hang(picture: Parameters<Sheet['show']>[0], look: string, view: View | null) {
    const idle = this.sheets.filter((s) => s !== this.front && s.weight === 0);
    const stale = idle.filter((s) => s.look !== look);
    let sheet = idle.find((s) => !s.filled) ?? stale.find((s) => s.view) ?? (view ? idle.find((s) => s.view) : undefined);
    if (!sheet && this.sheets.length < MAX_SHEETS) {
      sheet = new Sheet(this.stack);
      this.sheets.push(sheet);
    }
    // 实在没有空闲的画布：占用权重最低的一张
    sheet ??= stale[0] ?? idle.find((s) => s.view) ?? this.sheets.filter((s) => s !== this.front).sort((a, b) => a.weight - b.weight)[0];
    sheet.weight = 0;
    sheet.show(picture, look, view);
  }

  // 各画幅的权重：当前画幅渐增至 1，其余按比例让出，权重之和恒为 1
  private crossfade(dt: number): boolean {
    const front = this.front;
    if (!front || front.weight >= 1) return false;
    const before = front.weight;
    front.weight = this.fadeMs ? Math.min(1, before + dt / this.fadeMs) : 1;
    const rest = this.sheets.filter((s) => s !== front && s.weight > 0);
    if (!rest.length) front.weight = 1;
    const sum = rest.reduce((a, s) => a + s.weight, 0);
    for (const s of rest) s.weight = front.weight >= 1 ? 0 : (s.weight / sum) * (1 - front.weight);
    return front.weight < 1;
  }

  private highlightLevels(snap: Snapshot): Map<number, 1 | 2> | null {
    const scheme = this.scheme();
    if (!scheme) return null;
    const key = lookOf(snap.year, scheme);
    if (this.levelsKey !== key) {
      this.levels = new Map();
      for (const p of snap.polities) {
        const level = scheme.level(p.name, p.subj, snap.meta.year);
        if (level) this.levels.set(p.index, level);
      }
      this.levelsKey = key;
    }
    return this.levels;
  }

  // 标注：为目的地（或眼前）的视图写好一张，靠近时淡入；旧的一张随镜头远去而淡出。
  // 换年代、换高亮时等新画开始显现再换字，免得字先于图
  private tendLabels(dt: number): boolean {
    const snap = this.snap;
    if (!snap) return false;
    const look = lookOf(snap.year, this.scheme());
    const text = this.textKey(snap);
    const target = this.flight ? this.flight.dest : this.interacting ? null : this.view;
    const wanted = target && text + viewKey(target);
    const [a, b] = this.labels;
    const written = () => !wanted || a.key === wanted || b.key === wanted;
    if (target && wanted && !written()) {
      const back = this.labels.find((l) => l.writing === wanted) ?? (a.alpha <= b.alpha ? a : b);
      const script = () => this.labelScript(snap, target);
      if (back.alpha === 0 && this.scribe.able) {
        const image = this.scribe.take(wanted);
        if (image) back.show(wanted, target, image);
        else this.scribe.order(wanted, target, script);
      } else if (back.alpha === 0) back.write(wanted, target, this.flight ? WRITE_MS : WRITE_MS * 2, (ctx) => writeScript(ctx, script(), target.dpr));
    }
    const settled = !this.front || this.front.look === look;
    const off = (l: LabelSheet) => Math.abs(Math.log((l.view?.k ?? 1) / this.view.k));
    const best = this.labels.filter((l) => l.near(this.view) && (settled ? l.key.startsWith(text) : l.alpha > 0)).sort((x, y) => off(x) - off(y))[0];
    let busy = !written();
    for (const l of this.labels) {
      const want = l === best ? 1 : 0;
      if (l.alpha === want) continue;
      l.alpha = want ? Math.min(1, l.alpha + dt / FADE_LABEL_MS) : Math.max(0, l.alpha - dt / FADE_LABEL_MS);
      busy = true;
    }
    return busy;
  }

  // 标注的文字与字体随这些而变
  private textKey(snap: Snapshot): string {
    return `${lookOf(snap.year, this.scheme())}|${this.labelEpoch}|${this.policy.lang}|${this.labelRevision}|`;
  }

  // 眼前这一屏政权名所占的位置，供其他标注避让。飞行与拖动途中标注只随画面缩放、不重新排版，所占的位置也一样
  nameBoxes(): Box[] {
    const snap = this.snap;
    if (!snap) return [];
    const view = this.view;
    const at = this.flight?.dest ?? (this.interacting && this.boxes ? this.boxes.at : view);
    const key = this.textKey(snap) + viewKey(at);
    if (this.boxes?.key !== key) {
      const list = layoutLabels(snap, at, this.policy.lang, (n) => this.policy.nameOf(n, snap.meta.year, this.year), this.highlightLevels(snap));
      this.boxes = { key, at, list: list.map((l) => [l.x - l.width / 2, l.y - l.height / 2, l.x + l.width / 2, l.y + l.height / 2]) };
    }
    const scale = view.k / at.k;
    const [dx, dy] = [view.x - at.x * scale, view.y - at.y * scale];
    return this.boxes.list.map(([l, t, r, b]) => [l * scale + dx, t * scale + dy, r * scale + dx, b * scale + dy]);
  }

  // 一屏标注的排版：河流、岛礁名在下，政权名在上
  private labelScript(snap: Snapshot, at: View, year = this.year): LabelScript {
    const { lang, placeName, nameOf } = this.policy;
    const { rivers, sea } = this.studio.labels;
    return {
      places: layoutPlaces(rivers, sea.filter((l) => snap.year >= (l.from ?? CHINA_SEA_SINCE) && snap.year <= (l.to ?? Infinity)), at, lang, placeName),
      polities: layoutLabels(snap, at, lang, (n) => nameOf(n, snap.meta.year, year), this.highlightLevels(snap)),
    };
  }

  // 特效层：悬停勾边、人物路线与战线。没有东西可画时不碰画布，免得每帧上传一整屏空像素
  private drawFx(now: number): boolean {
    const active = this.hover !== null || this.painters.size > 0;
    if (!active && !this.fxDirty) return false;
    const ctx = this.fxCtx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.fx.width, this.fx.height);
    this.fxDirty = active;
    drawHover(ctx, this.view, this.hover?.path ?? null);
    let more = false;
    for (const p of this.painters) if (p(ctx, this.view, now)) more = true;
    return more;
  }

  private pick(screen: [number, number]): Polity | null {
    if (!this.snap) return null;
    const [bx, by] = toBase(this.view, screen);
    this.fxCtx.setTransform(1, 0, 0, 1, 0, 0);
    let best: Polity | null = null;
    for (const p of this.snap.polities) {
      if (bx < p.bbox[0] || bx > p.bbox[2] || by < p.bbox[1] || by > p.bbox[3]) continue;
      if ((!best || p.area < best.area) && this.fxCtx.isPointInPath(p.path, bx, by)) best = p;
    }
    return best;
  }

  private setHover(p: Polity | null, screen: [number, number]) {
    if (p === this.hover) {
      if (p) this.events.onHover?.(p, this.snap?.meta ?? null, screen);
      return;
    }
    this.hover = p;
    this.events.onHover?.(p, this.snap?.meta ?? null, screen);
    this.kick();
  }

  private handleMove = (e: PointerEvent) => {
    if (e.buttons || this.flight) return;
    const r = this.fx.getBoundingClientRect();
    const screen: [number, number] = [e.clientX - r.left, e.clientY - r.top];
    this.fx.style.cursor = this.events.overMark?.(screen) ? 'pointer' : '';
    this.setHover(this.pick(screen), screen);
  };

  private handleClick = (e: MouseEvent) => {
    const r = this.fx.getBoundingClientRect();
    const screen: [number, number] = [e.clientX - r.left, e.clientY - r.top];
    this.events.onClick?.(this.pick(screen), this.lonlatAt(screen), screen);
  };
}
