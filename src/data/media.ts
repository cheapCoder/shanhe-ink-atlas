// 维基素材（由 scripts/fetch_wiki.mjs 生成）：配图、署名、许可与条目链接。
// 素材表在展卷前后另行载入（见 prose.ts），到达之前各处按没有配图显示
import type { Battle, BattlePhase, HistoryEvent, MediaInfo, Waypoint, WikiRef } from '@/types';
import { EVENT_BY_ID } from './events';
import { unpackMedia, type MediaTables, type PackedMedia } from './media_pack';

// topics：行迹站点的配图，以英文维基条目名为键，多位人物到过同一处时共用
let data: MediaTables = { events: {}, figures: {}, topics: {} };

export const installMedia = (raw: unknown) => {
  data = (raw as Partial<PackedMedia>).packed ? unpackMedia(raw as PackedMedia) : (raw as MediaTables);
};

export const eventMedia = (id: string): MediaInfo | undefined => data.events[id];

export const figureMedia = (id: string): MediaInfo | undefined => data.figures[id];

export const topicMedia = (wiki?: WikiRef): MediaInfo | undefined => (wiki ? data.topics[wiki.en] : undefined);

export const imageUrl = (m?: MediaInfo): string | null => (m?.image ? `${import.meta.env.BASE_URL}${m.image}` : null);

export const thumbUrl = (m?: MediaInfo): string | null => (m?.thumb ? `${import.meta.env.BASE_URL}${m.thumb}` : imageUrl(m));

const article = (lang: 'zh' | 'en', title: string) =>
  lang === 'zh' ? `https://zh.wikipedia.org/zh-cn/${encodeURIComponent(title.replace(/ /g, '_'))}` : `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`;

// 条目链接：优先用抓取脚本核验过的地址；新增条目尚未抓取时，按条目名直接拼出地址
export function wikiLinks(wiki: WikiRef | undefined, media?: MediaInfo): { zh: string | null; en: string | null; wikidata: string | null } {
  return {
    zh: media?.zhUrl ?? (wiki?.zh ? article('zh', wiki.zh) : null),
    en: media?.enUrl ?? (wiki?.en ? article('en', wiki.en) : null),
    wikidata: media?.wikidata ?? null,
  };
}

// 行迹站点的配图：关联大事时沿用大事的配图，否则取站点条目的配图
export function waypointMedia(w: Waypoint): { media?: MediaInfo; event?: HistoryEvent } {
  const event = w.event ? EVENT_BY_ID.get(w.event) : undefined;
  const own = topicMedia(w.wiki);
  if (own?.image) return { media: own, event };
  return { media: event ? eventMedia(event.id) : undefined, event };
}

// 战役的题图：取战役条目的配图，没有时沿用所关联大事的配图
export function battleMedia(b: Battle): MediaInfo | undefined {
  const own = topicMedia(b.wiki);
  if (own?.image) return own;
  return (b.event ? eventMedia(b.event) : undefined) ?? own;
}

// 战局阶段的配图：阶段条目的配图，否则取这一阶段纪事所关联大事的配图
export function phaseMedia(p: BattlePhase): MediaInfo | undefined {
  const own = topicMedia(p.wiki);
  if (own?.image) return own;
  for (const s of p.sites ?? []) {
    const m = s.event ? eventMedia(s.event) : undefined;
    if (m?.image) return m;
  }
  return undefined;
}
