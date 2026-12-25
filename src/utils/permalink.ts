// 固定网址：每则大事、每位人物、每个国家、每场战役、每条专题、每座名城与每条古道各有中英文两个网址，如 /en/event/qin-unification/。
// 构建时为它们各生成一页（见 scripts/vite/pages.ts），带自己的标题、简介与题图，便于搜索引擎收录、也让转发出去的链接有预览
import type { Lang } from '@/types';

export type EntryKind = 'event' | 'figure' | 'nation' | 'battle' | 'tour' | 'city' | 'corridor';

export interface Permalink {
  lang: Lang;
  kind?: EntryKind;
  id?: string;
}

const BASE = import.meta.env.BASE_URL;
const PATTERN = /^(zh|en)(?:\/(event|figure|nation|battle|tour|city|corridor)\/([a-z0-9-]+))?\/?(?:index\.html)?$/;

export function parsePath(pathname: string): Permalink | null {
  const m = pathname.startsWith(BASE) ? pathname.slice(BASE.length).match(PATTERN) : null;
  return m && { lang: m[1] as Lang, kind: m[2] as EntryKind | undefined, id: m[3] };
}

export const pathOf = (lang: Lang, kind?: EntryKind, id?: string): string => `${BASE}${lang}/${kind && id ? `${kind}/${id}/` : ''}`;
