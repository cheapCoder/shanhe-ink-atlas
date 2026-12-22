import { useEffect, useRef } from 'react';
import { revealWithin } from '@/utils/scrollWithin';

// 由链接、检索或地图选中某条时，左侧名单跟着滚到它
export function useReveal<T extends HTMLElement>(id: string | null) {
  const list = useRef<T>(null);
  useEffect(() => {
    if (id) revealWithin(list.current?.querySelector('.is-active'));
  }, [id]);
  return list;
}
