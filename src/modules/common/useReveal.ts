import { useEffect, useRef } from 'react';
import { revealWithin } from '@/utils/scrollWithin';

// 由链接、检索或地图选中某条时，左侧名单跟着滚到它
export function useReveal<T extends HTMLElement>(id: string | null) {
  const list = useRef<T>(null);
  useEffect(() => {
    if (!id) return;
    // 等到下一帧再量位置：此刻界面刚改完，当场去量会迫使浏览器在点击的那一下里额外排版一次
    const frame = requestAnimationFrame(() => revealWithin(list.current?.querySelector('.is-active')));
    return () => cancelAnimationFrame(frame);
  }, [id]);
  return list;
}
