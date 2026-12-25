import { useAtlas } from '@/store/useAtlas';
import type { Padding } from './engine/MapEngine';
import { useQuiz } from '@/modules/quiz/useQuiz';
import { EMBED } from '@/modules/embed/embed';

// 与样式表里的断点、挂轴尺寸一致（见 panels.css、timeline.css）
export const NARROW = 760;
const SHEET_RATIO = 0.42;
const SHORT = 520;
const EMBED_SHEET_RATIO = 0.56;

// 镜头取景避开被挂轴遮住的区域：宽屏让出左右两侧，窄屏让出底部。
// 引擎在每次起飞时询问，因此点开条目的同时起飞，落点也算得准
export function insets(): Padding {
  if (useQuiz.getState().on) {
    // “识年”的答卷在下方，矮屏在右侧
    return window.innerHeight <= SHORT ? { left: 0, right: 380, top: 10, bottom: 10 } : { left: 0, right: 0, top: 30, bottom: 290 };
  }
  const { mode, panelOpen, eventId, cityId, corridorId, sheetFolded } = useAtlas.getState();
  const list = mode !== 'overview' && panelOpen;
  const detail = mode === 'figure' || mode === 'territory' || mode === 'battle' || (eventId ?? cityId ?? corridorId) !== null;
  if (EMBED) {
    if (window.innerWidth <= NARROW) return { left: 0, right: 0, top: 56, bottom: 72 + (detail ? (sheetFolded ? 60 : window.innerHeight * EMBED_SHEET_RATIO) : 0) };
    return { left: 0, right: detail ? (window.innerHeight <= SHORT ? 370 : 430) : 0, top: 60, bottom: 80 };
  }
  if (window.innerWidth <= NARROW) {
    // 小屏手机横放时挂轴在右半幅
    if (window.innerHeight <= SHORT && window.innerWidth > window.innerHeight) return { left: 0, right: (list || detail) && !sheetFolded ? window.innerWidth * 0.56 : 0, top: 90, bottom: 124 };
    const sheet = list || detail ? (sheetFolded ? 60 : window.innerHeight * SHEET_RATIO) : 0;
    return { left: 0, right: 0, top: 118, bottom: 138 + sheet };
  }
  if (window.innerHeight <= SHORT) return { left: list ? 320 : 0, right: detail ? 370 : 0, top: 50, bottom: 80 };
  return { left: list ? 430 : 0, right: detail ? 430 : 0, top: 70, bottom: 150 };
}
