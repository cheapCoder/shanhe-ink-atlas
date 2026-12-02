import type { LocaleKey } from '@/locale';
import type { BattleSiteKind } from '@/types';

// 战地纪事的印文与名称：印文在两种语言下都用汉字（与大事类别印一致）
export const SITE_KINDS: Record<BattleSiteKind, { glyph: string; key: LocaleKey }> = {
  battle: { glyph: '战', key: 'site_battle' },
  siege: { glyph: '围', key: 'site_siege' },
  landing: { glyph: '登', key: 'site_landing' },
  capture: { glyph: '克', key: 'site_capture' },
  crossing: { glyph: '渡', key: 'site_crossing' },
  junction: { glyph: '会', key: 'site_junction' },
  treaty: { glyph: '约', key: 'site_treaty' },
};

// 印色：甲方朱、乙方花青，双方之事用墨
export const sideClass = (side?: 0 | 1) => (side === 0 ? 'is-side0' : side === 1 ? 'is-side1' : 'is-both');
