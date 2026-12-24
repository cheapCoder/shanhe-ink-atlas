// 世界图的居中方式：读者选过就依所选，否则中文界面以太平洋居中，英文界面以大西洋居中。
// 投影是全局共用的一份，因此先改投影、再通知界面，重绘时各处读到的坐标已是新的
import { create } from 'zustand';
import type { Lang } from '@/types';
import { useLocale } from '@/locale';
import { setCenter, type Center } from '@/modules/map_view/engine/projection';

const STORAGE_KEY = 'shanhe.center';

const isCenter = (v: unknown): v is Center => v === 'pacific' || v === 'atlantic';

function savedCenter(): Center | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return isCenter(v) ? v : null;
  } catch {
    return null;
  }
}

let chosen = savedCenter();
const centerFor = (lang: Lang): Center => chosen ?? (lang === 'zh' ? 'pacific' : 'atlantic');

interface CenterState {
  center: Center;
  choose: (center: Center) => void;
}

export const useCenter = create<CenterState>((set) => ({
  center: centerFor(useLocale.getState().lang),
  choose: (center) => {
    chosen = center;
    try {
      localStorage.setItem(STORAGE_KEY, center);
    } catch {
      // 无痕模式等场景下本地存储不可用
    }
    setCenter(center);
    set({ center });
  },
}));

setCenter(useCenter.getState().center);

useLocale.subscribe((s, prev) => {
  const center = centerFor(s.lang);
  if (s.lang === prev.lang || center === useCenter.getState().center) return;
  setCenter(center);
  useCenter.setState({ center });
});
