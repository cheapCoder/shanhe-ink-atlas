import { useEffect } from 'react';
import { useAtlas } from '@/store/useAtlas';
import { getMapEngine } from '@/modules/map_view/mapBus';
import type { EventCategory } from '@/types';
import { Ambience, regionAt, type Accent } from './ambience';
import { Track, trackUrl } from './track';

let ambience: Ambience | null = null;
let context: AudioContext | null = null;
let track: Track | null = null;

// 配置了外部音轨时只放这段音频，不再合成散板，大事停驻时也没有点缀
const TRACK_URL = trackUrl(import.meta.env.VITE_BGM_URL);
const TRACK_VOLUME = 0.6;

// 浏览器只允许在用户操作之后发声：首次点击或按键时创建音频上下文
function ensure(): Ambience | null {
  if (ambience) return ambience;
  const Ctor = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  try {
    context = new Ctor();
    ambience = new Ambience(context);
  } catch {
    ambience = null;
  }
  return ambience;
}

const ACCENTS: Partial<Record<EventCategory, Accent>> = { war: 'drum', religion: 'bell', disaster: 'rumble' };

// 大事停驻时按类别点缀一声（配乐开着时）
export function playAccent(category: EventCategory) {
  if (ambience?.audible && context?.state === 'running') ambience.accent(ACCENTS[category] ?? 'chime');
}

// 正在演奏的配乐另引一路声音，供录短片用；没有开配乐、或放的是外部音轨时为 null
export function tapAmbience(): { stream: MediaStream; release: () => void } | null {
  if (!ambience?.audible || !context || context.state !== 'running') return null;
  const tap = context.createMediaStreamDestination();
  const { out } = ambience;
  out.connect(tap);
  return { stream: tap.stream, release: () => out.disconnect(tap) };
}

const VOLUME = 0.7;
const TICK_MS = 400;
const AHEAD_SECONDS = 1.6;

// 配乐的开关与调度：开着且页面可见时每隔一小会儿往后排一段乐句，并让调式跟随镜头所在的地域
export function useAmbience() {
  const sound = useAtlas((s) => s.sound);
  const started = useAtlas((s) => s.started);

  useEffect(() => {
    if (TRACK_URL) return trackEffect(TRACK_URL, sound, started);
    if (!sound) {
      ambience?.fade(0, 0.6);
      return;
    }
    let timer = 0;
    const tick = () => {
      const a = ambience;
      if (!a || !context || context.state !== 'running' || document.hidden) return;
      const engine = getMapEngine();
      const view = engine?.view;
      const center = view ? engine.lonlatAt([view.width / 2, view.height / 2]) : null;
      if (engine && center) a.setRegion(regionAt(center[0], center[1], engine.zoomLevel));
      a.schedule(context.currentTime + AHEAD_SECONDS);
      // 趁空闲每次备一根弦
      (window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 60)))(() => a.warm());
    };
    const wake = () => {
      const a = ensure();
      if (!a || !context) return;
      void context.resume().then(() => {
        a.fade(VOLUME);
        tick();
      });
    };
    const onVisibility = () => {
      if (document.hidden) ambience?.fade(0, 0.4);
      else if (context?.state === 'running') ambience?.fade(VOLUME);
    };
    // 展卷的那次点击已经算一次用户操作；从分享链接直接进来等情况则等到下一次点击或按键
    if (started) wake();
    window.addEventListener('pointerdown', wake);
    window.addEventListener('keydown', wake);
    document.addEventListener('visibilitychange', onVisibility);
    timer = window.setInterval(tick, TICK_MS);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('pointerdown', wake);
      window.removeEventListener('keydown', wake);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [sound, started]);
}

// 外部音轨的开关：与合成配乐一样，等到用户操作之后才发声，页面隐藏时渐弱暂停
function trackEffect(url: string, sound: boolean, started: boolean): (() => void) | undefined {
  if (!sound) {
    track?.fade(0, 0.6);
    return;
  }
  const wake = () => {
    track ??= new Track(url);
    if (!document.hidden) track.fade(TRACK_VOLUME);
  };
  const onVisibility = () => {
    if (!track) return;
    if (document.hidden) track.fade(0, 0.4);
    else track.fade(TRACK_VOLUME);
  };
  if (started) wake();
  window.addEventListener('pointerdown', wake);
  window.addEventListener('keydown', wake);
  document.addEventListener('visibilitychange', onVisibility);
  return () => {
    window.removeEventListener('pointerdown', wake);
    window.removeEventListener('keydown', wake);
    document.removeEventListener('visibilitychange', onVisibility);
  };
}
