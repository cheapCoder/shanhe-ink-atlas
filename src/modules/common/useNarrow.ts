import { useSyncExternalStore } from 'react';

// 窄屏（手机竖屏）：两侧挂轴都改为底部的同一块面板，界面需要据此取舍
export const NARROW_QUERY = '(max-width: 760px)';

const media = () => window.matchMedia(NARROW_QUERY);

export const isNarrow = () => media().matches;

function subscribe(cb: () => void) {
  const m = media();
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
}

export function useNarrow(): boolean {
  return useSyncExternalStore(subscribe, isNarrow);
}
