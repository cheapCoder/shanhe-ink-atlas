// 素材表的紧凑写法：条目与文件页的网址都可由名称推出，打包时只留名称，体积约为原表的三分之一。
// 构建时由 scripts/vite/content_split.ts 压缩，页面载入后在此还原；开发模式直接使用原表
import type { MediaInfo } from '../types.ts';

export type MediaTable = Record<string, MediaInfo>;
export type MediaTables = { events: MediaTable; figures: MediaTable; topics: MediaTable };

type Source = MediaInfo & { zhTitle?: string; enTitle?: string; sourceFile?: string };
// 图片文件名、宽、高、作者、许可序号、Commons 文件名、中文条目、英文条目、Wikidata 编号；末尾的空项略去
type Row = (string | number)[];
export interface PackedMedia {
  packed: true;
  licenses: string[];
  tables: Record<keyof MediaTables, Record<string, Row>>;
}

const DIR = { events: 'images/events/', figures: 'images/figures/', topics: 'images/places/' };
const KINDS = Object.keys(DIR) as (keyof MediaTables)[];

const slug = (title: string) => encodeURIComponent(title.replace(/ /g, '_'));
// 与 MediaWiki 自己拼网址时的转义规则一致
const wikiSlug = (title: string) =>
  slug(title)
    .replace(/%(3B|3A|40|24|2C|2F)/g, (m) => decodeURIComponent(m))
    .replace(/'/g, '%27');

const zhUrl = (title: string) => `https://zh.wikipedia.org/zh-cn/${slug(title)}`;
const enUrl = (title: string) => `https://en.wikipedia.org/wiki/${wikiSlug(title)}`;
const filePage = (name: string) => `https://commons.wikimedia.org/wiki/File:${wikiSlug(name)}`;

export function packMedia(raw: Record<keyof MediaTables, Record<string, Source>>): PackedMedia {
  const licenses: string[] = [];
  const licenseNo = (name = '') => {
    if (!licenses.includes(name)) licenses.push(name);
    return licenses.indexOf(name);
  };
  const tables = { events: {}, figures: {}, topics: {} } as PackedMedia['tables'];
  for (const kind of KINDS) {
    for (const [key, m] of Object.entries(raw[kind])) {
      const row: Row = m.image
        ? [m.image.slice(DIR[kind].length, -'.webp'.length), m.width ?? 0, m.height ?? 0, m.credit ?? '', licenseNo(m.license), m.sourceFile ?? '']
        : ['', 0, 0, '', 0, ''];
      row.push(m.zhUrl ? (m.zhTitle ?? '') : '', m.enUrl ? (m.enTitle ?? '') : '', m.wikidata ?? '');
      while (row.length && !row[row.length - 1]) row.pop();
      tables[kind][key] = row;
    }
  }
  return { packed: true, licenses, tables };
}

export function unpackMedia({ licenses, tables }: PackedMedia): MediaTables {
  const out: MediaTables = { events: {}, figures: {}, topics: {} };
  for (const kind of KINDS) {
    for (const [key, row] of Object.entries(tables[kind])) {
      const [file, width, height, credit, license, source, zh, en, wikidata] = row as [string, number, number, string, number, string, string, string, string];
      const m: MediaInfo = {};
      if (file) {
        Object.assign(m, { image: `${DIR[kind]}${file}.webp`, width, height, credit, license: licenses[license], filePage: filePage(source) });
        if (kind !== 'topics') m.thumb = `${DIR[kind]}${file}.thumb.webp`;
      }
      if (zh) m.zhUrl = zhUrl(zh);
      if (en) m.enUrl = enUrl(en);
      if (wikidata) m.wikidata = wikidata;
      out[kind][key] = m;
    }
  }
  return out;
}
