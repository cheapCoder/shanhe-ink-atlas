// 书手：主线程一侧的标注书写调度。排版在主线程，写字交给后台线程，写好的位图由地图引擎取走。
// 同一时刻只派出一件活；等候的只留最新一件，镜头改了去处，旧的那屏就不必写了
import { LABEL_FONT, LABEL_FONT_EN, type LabelScript } from './labels';
import type { FontFaceSource, ScribeRequest, ScribeResponse } from './labelWorker';
import { workerSupported } from './studio';
import type { View } from './projection';

interface Sheetful {
  key: string;
  view: View;
  script: () => LabelScript;
}

// 后台线程超过这么久没有回应，视为不可用
const WATCHDOG_MS = 6000;

// 标注用到的网页字体在样式表里的声明。后台线程看不到页面的样式表，由这里抄一份送去
function labelFaces(): FontFaceSource[] {
  const families = [LABEL_FONT, LABEL_FONT_EN].map((f) => f.split(',')[0].replaceAll('"', ''));
  const faces: FontFaceSource[] = [];
  for (const sheet of document.styleSheets) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue; // 别处来的样式表读不到规则
    }
    for (const rule of rules) {
      if (!(rule instanceof CSSFontFaceRule)) continue;
      const get = (name: string) => rule.style.getPropertyValue(name).trim();
      const family = get('font-family').replace(/["']/g, '');
      if (!families.includes(family)) continue;
      const src = get('src').replace(/url\(\s*["']?([^"')]+)["']?\s*\)/g, (_, url: string) => `url("${new URL(url, sheet.href ?? document.baseURI).href}")`);
      faces.push({ family, src, weight: get('font-weight') || 'normal', style: get('font-style') || 'normal', unicodeRange: get('unicode-range') || 'U+0-10FFFF' });
    }
  }
  return faces;
}

export class Scribe {
  private worker: Worker | null = null;
  private current: { id: number; key: string } | null = null;
  private next: Sheetful | null = null;
  private done: { key: string; image: ImageBitmap } | null = null;
  private seq = 0;
  private watchdog = 0;

  // onLate：先前用后备字体写的字，正式字体到了，该重写了
  constructor(private onLate: () => void) {}

  // 能否在后台书写；否则由调用方在主线程上逐帧写
  get able(): boolean {
    return this.worker !== null;
  }

  open(): Promise<void> {
    if (!workerSupported()) return Promise.resolve();
    return new Promise((resolve) => {
      let worker: Worker;
      try {
        worker = new Worker(new URL('./labelWorker.ts', import.meta.url), { type: 'module' });
      } catch {
        resolve();
        return;
      }
      const giveUp = () => {
        worker.terminate();
        this.close();
        resolve();
      };
      this.watchdog = window.setTimeout(giveUp, WATCHDOG_MS);
      worker.onerror = giveUp;
      worker.onmessage = ({ data }: MessageEvent<ScribeResponse>) => {
        if (data.type === 'late') this.onLate();
        else if (data.type === 'written') this.receive(data.id, data.image);
        else if (!data.able) giveUp();
        else {
          window.clearTimeout(this.watchdog);
          this.worker = worker;
          resolve();
        }
      };
      worker.postMessage({ type: 'init', faces: labelFaces() } satisfies ScribeRequest);
    });
  }

  // 请人写一屏标注；排版推迟到真要动笔时才做
  order(key: string, view: View, script: () => LabelScript) {
    if (this.current?.key === key || this.done?.key === key) return;
    this.next = { key, view, script };
    this.pump();
  }

  // 取走写好的一屏（所有权转给调用方）
  take(key: string): ImageBitmap | null {
    if (this.done?.key !== key) return null;
    const { image } = this.done;
    this.done = null;
    return image;
  }

  reset() {
    this.post({ type: 'reset' });
  }

  close() {
    window.clearTimeout(this.watchdog);
    this.worker?.terminate();
    this.worker = null;
    this.current = this.next = null;
    this.done?.image.close();
    this.done = null;
  }

  private pump() {
    if (this.current || !this.next || !this.worker) return;
    const { key, view, script } = this.next;
    this.next = null;
    this.current = { id: ++this.seq, key };
    this.post({ type: 'write', id: this.seq, width: Math.round(view.width * view.dpr), height: Math.round(view.height * view.dpr), dpr: view.dpr, script: script() });
    this.watchdog = window.setTimeout(() => this.close(), WATCHDOG_MS);
  }

  private receive(id: number, image: ImageBitmap) {
    if (this.current?.id !== id) {
      image.close();
      return;
    }
    window.clearTimeout(this.watchdog);
    this.done?.image.close();
    this.done = { key: this.current.key, image };
    this.current = null;
    this.pump();
  }

  private post(msg: ScribeRequest) {
    this.worker?.postMessage(msg);
  }
}
