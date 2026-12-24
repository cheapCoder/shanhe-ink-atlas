// 画幅：地图画面由若干张画布叠成，镜头移动时只改各画布的 CSS 变换，不重画任何像素，合成由浏览器的合成器完成。
// 多张画幅交替时按权重相加（plus-lighter，权重之和恒为 1），因此淡入淡出中画面不会忽明忽暗
import { BASE_H, BASE_W, type View } from './projection';
import type { Picture } from './studio';

// 一张画布在基准平面上的位置：世界图铺满整个平面，清晰图只占作画时视口的那一块
function place(el: HTMLElement, v: View, at: View | null) {
  const s = at ? v.k / at.k : v.k;
  const x = at ? v.x - at.x * s : v.x;
  const y = at ? v.y - at.y * s : v.y;
  el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})`;
}

export class Sheet {
  readonly canvas = document.createElement('canvas');
  // 画的是哪一年代、哪种高亮
  look = '';
  // 按视图精绘时记下当时的视图；整幅世界为 null
  view: View | null = null;
  filled = false;
  weight = 0;
  // 首次收到画时才定下画布的用法：位图直接移交，不复制像素
  private bitmap: ImageBitmapRenderingContext | null = null;
  private context: CanvasRenderingContext2D | null = null;

  constructor(parent: HTMLElement) {
    this.canvas.className = 'map-sheet';
    this.canvas.style.visibility = 'hidden';
    parent.appendChild(this.canvas);
  }

  show(picture: Picture, look: string, view: View | null) {
    if (this.canvas.width !== picture.width || this.canvas.height !== picture.height) {
      this.canvas.width = picture.width;
      this.canvas.height = picture.height;
    }
    if (picture instanceof ImageBitmap && !this.context) {
      this.bitmap ??= this.canvas.getContext('bitmaprenderer');
      this.bitmap?.transferFromImageBitmap(picture);
    } else {
      this.context ??= this.canvas.getContext('2d');
      this.context?.clearRect(0, 0, picture.width, picture.height);
      this.context?.drawImage(picture, 0, 0);
    }
    this.canvas.style.width = `${view ? view.width : BASE_W}px`;
    this.canvas.style.height = `${view ? view.height : BASE_H}px`;
    this.look = look;
    this.view = view;
    this.filled = true;
  }

  // 是否盖得住当前视口：缩放相差不大，四边至少还余 margin（视口宽高的比例）
  covers(v: View, margin = 0): boolean {
    if (!this.filled) return false;
    const c = this.view;
    if (!c) return true;
    if (c.dpr !== v.dpr) return false;
    const r = v.k / c.k;
    if (r < 0.7 || r > 1.5) return false;
    const x = v.x - c.x * r;
    const y = v.y - c.y * r;
    // 需要盖住的是视口与世界的交集；世界边缘落在视口之内的那一侧，之外本就是空白纸面，不必留余量
    const right = v.x + BASE_W * v.k;
    const bottom = v.y + BASE_H * v.k;
    const mx = v.width * margin;
    const my = v.height * margin;
    const slack = 0.5;
    return (
      x <= (v.x >= 0 ? v.x : -mx) + slack &&
      y <= (v.y >= 0 ? v.y : -my) + slack &&
      x + c.width * r >= (right <= v.width ? right : v.width + mx) - slack &&
      y + c.height * r >= (bottom <= v.height ? bottom : v.height + my) - slack
    );
  }

  // 是否就是为这一视图精绘的（同样的缩放，且周边仍有富余）
  exact(v: View): boolean {
    return this.view !== null && Math.abs(v.k / this.view.k - 1) < 1e-6 && this.covers(v, 0.03);
  }

  // added：叠在别的画幅之上，须与下面相加；最底下那张画在空白上，照常叠放结果相同，省去一次混合
  apply(v: View, added: boolean) {
    const visible = this.weight > 0;
    this.canvas.style.visibility = visible ? 'visible' : 'hidden';
    if (!visible) return;
    this.canvas.style.opacity = String(this.weight);
    this.canvas.style.mixBlendMode = added ? 'plus-lighter' : '';
    place(this.canvas, v, this.view);
  }

  remove() {
    this.canvas.remove();
  }
}

// 标注画幅：随镜头平移缩放，偏离作画时的视图较多时淡出
export class LabelSheet {
  private canvas = document.createElement('canvas');
  // 画布的用法首次用到时定下，此后不能更改：后台写好的位图直接移交，主线程上写的用二维画布
  private bitmap: ImageBitmapRenderingContext | null = null;
  private context: CanvasRenderingContext2D | null = null;
  key = '';
  view: View | null = null;
  alpha = 0;
  private draft: { key: string; steps: Generator<void> } | null = null;

  constructor(private parent: HTMLElement) {
    this.mount();
  }

  private mount() {
    this.canvas.className = 'map-sheet map-sheet--labels';
    this.canvas.style.visibility = 'hidden';
    this.parent.appendChild(this.canvas);
  }

  // 换一张空白画布，以便改变用法（后台线程中途失效时）
  private renew() {
    this.canvas.remove();
    this.canvas = document.createElement('canvas');
    this.bitmap = this.context = null;
    this.mount();
  }

  private fit(v: View) {
    const w = Math.round(v.width * v.dpr);
    const h = Math.round(v.height * v.dpr);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.canvas.style.width = `${v.width}px`;
    this.canvas.style.height = `${v.height}px`;
  }

  // 挂上后台写好的一屏
  show(key: string, v: View, image: ImageBitmap) {
    if (this.context) this.renew();
    this.fit(v);
    this.bitmap ??= this.canvas.getContext('bitmaprenderer');
    this.bitmap?.transferFromImageBitmap(image);
    this.draft = null;
    this.key = key;
    this.view = { ...v };
  }

  get writing(): string | null {
    return this.draft?.key ?? null;
  }

  // 在主线程上分几帧书写（后台不可用时）：每次至多占用 budget 毫秒，写完才算数；要写的内容变了就从头来过
  write(key: string, v: View, budget: number, script: (ctx: CanvasRenderingContext2D) => Generator<void>) {
    const until = performance.now() + budget;
    if (this.draft?.key !== key) {
      if (this.bitmap) this.renew();
      this.fit(v);
      const ctx = (this.context ??= this.canvas.getContext('2d')!);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.key = '';
      this.view = null;
      this.draft = { key, steps: script(ctx) };
    }
    while (performance.now() < until) {
      if (!this.draft.steps.next().done) continue;
      this.draft = null;
      this.key = key;
      this.view = { ...v };
      return;
    }
  }

  // 标注离开作画时的位置多远仍可读
  near(v: View): boolean {
    const c = this.view;
    if (!c || c.width !== v.width || c.height !== v.height) return false;
    const r = v.k / c.k;
    if (r < 0.8 || r > 1.25) return false;
    const x = v.x - c.x * r;
    const y = v.y - c.y * r;
    const w = Math.min(v.width, x + c.width * r) - Math.max(0, x);
    const h = Math.min(v.height, y + c.height * r) - Math.max(0, y);
    return w > 0 && h > 0 && (w * h) / (v.width * v.height) >= 0.8;
  }

  apply(v: View) {
    const visible = this.alpha > 0 && this.view !== null;
    this.canvas.style.visibility = visible ? 'visible' : 'hidden';
    if (!visible) return;
    this.canvas.style.opacity = String(this.alpha);
    place(this.canvas, v, this.view);
  }
}
