// 外部音轨：构建时配置了 VITE_BGM_URL，就用这段音频循环播放，代替实时合成的散板。
// 不经过 Web Audio：放在别的域名下、没有 CORS 头的音频也能播放。
// iOS Safari 不允许脚本改音量，那里没有淡入淡出，只是直接播放与暂停
export class Track {
  private el: HTMLAudioElement;
  private level = 0;
  private timer = 0;

  constructor(url: string) {
    this.el = new Audio(url);
    this.el.loop = true;
    this.el.preload = 'auto';
    this.el.volume = 0;
  }

  // 音量渐变（0 为静音，渐弱到 0 后暂停）。按经过的时间计算音量，后台标签页里计时器被放慢也能如期结束
  fade(level: number, seconds = 1.2) {
    this.level = level;
    window.clearInterval(this.timer);
    // 浏览器拒绝自动播放时不报错，等下一次点击或按键再试
    if (level > 0 && this.el.paused) void this.el.play().catch(() => undefined);
    const from = this.el.volume;
    const start = performance.now();
    const step = () => {
      const k = Math.min(1, (performance.now() - start) / (seconds * 1000));
      this.el.volume = from + (level - from) * k;
      if (k < 1) return;
      window.clearInterval(this.timer);
      if (this.level === 0) this.el.pause();
    };
    this.timer = window.setInterval(step, 40);
    step();
  }

  get audible(): boolean {
    return this.level > 0;
  }
}

// 相对路径按站点根目录（BASE_URL）解析，绝对地址原样使用；未配置时为 null
export function trackUrl(value: string | undefined): string | null {
  const v = value?.trim();
  if (!v) return null;
  return new URL(v, new URL(import.meta.env.BASE_URL, window.location.href)).href;
}
