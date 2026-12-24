// 订阅地图引擎的 React hooks：引擎实例、当前疆域切片、停稳后的视图
import { useEffect, useState } from 'react';
import type { SnapshotMeta } from '@/types';
import type { MapEngine } from './engine/MapEngine';
import type { View } from './engine/projection';
import { onMapEngine } from './mapBus';

export function useEngine(): MapEngine | null {
  const [engine, setEngine] = useState<MapEngine | null>(null);
  useEffect(() => onMapEngine(setEngine), []);
  return engine;
}

export function useSnapshotMeta(): SnapshotMeta | null {
  const engine = useEngine();
  const [meta, setMeta] = useState<SnapshotMeta | null>(null);
  useEffect(() => engine?.subscribeSnapshot(setMeta), [engine]);
  return meta;
}

// 镜头停稳后的视图：移动途中不更新，供题签择位一类只需在静止时计算的排布使用
export function useRestView(): View | null {
  const engine = useEngine();
  const [view, setView] = useState<View | null>(null);
  useEffect(() => {
    if (!engine) return;
    let timer = 0;
    let first = true;
    const unsub = engine.subscribeView((v) => {
      if (first) {
        first = false;
        setView(v);
        return;
      }
      clearTimeout(timer);
      timer = window.setTimeout(() => setView(v), 90);
    });
    return () => {
      unsub();
      clearTimeout(timer);
    };
  }, [engine]);
  return view;
}
