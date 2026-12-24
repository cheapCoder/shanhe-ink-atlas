import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { packMedia, unpackMedia } from '../../src/data/media_pack';

const raw = JSON.parse(readFileSync('src/data/generated/media.json', 'utf8'));
// 逗号等字符转义与否指向同一页，按解码后的地址比较
const same = (url?: string | null) => (url ? decodeURIComponent(url) : undefined);

describe('素材表压缩与还原', () => {
  const back = unpackMedia(packMedia(raw));

  it('还原后的配图、署名、许可与链接与原表一致', () => {
    for (const kind of ['events', 'figures', 'topics'] as const) {
      expect(Object.keys(back[kind])).toEqual(Object.keys(raw[kind]));
      for (const [key, m] of Object.entries(raw[kind] as Record<string, Record<string, string>>)) {
        const got = back[kind][key];
        expect([got.image, got.thumb, got.width, got.height, got.license, got.wikidata], key).toEqual([m.image, m.thumb, m.width, m.height, m.license, m.wikidata || undefined]);
        expect([got.credit ?? '', same(got.filePage), same(got.zhUrl), same(got.enUrl)], key).toEqual([m.credit ?? '', same(m.filePage), same(m.zhUrl), same(m.enUrl)]);
      }
    }
  });

  it('体积不到原表的一半', () => {
    expect(JSON.stringify(packMedia(raw)).length).toBeLessThan(JSON.stringify(raw).length / 2);
  });
});
