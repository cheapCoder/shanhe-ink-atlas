// 构建时拆分内容数据：讲解长文按语言各成一包，展卷之后才需要，也只下载当前语言的那一份；
// 首屏只带标题、年代、坐标等短字段，并写成 JSON.parse 的形式，解析比等量的 JS 字面量快。
// 素材表只留推不出来的字段（见 src/data/media_pack.ts）。
// 开发模式不拆分，内容文件改动即时生效；文本包给空的，使对它的引用仍能解析
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Plugin } from 'vite';
import type { Battle, City, Corridor, Figure, HistoryEvent, Lang, Text } from '../../src/types.ts';
import type { Prose } from '../../src/data/prose.ts';
import { packMedia } from '../../src/data/media_pack.ts';

const LANGS: Lang[] = ['zh', 'en'];
const KINDS = ['events', 'figures', 'battles', 'cities', 'corridors'] as const;
const VIRTUAL = 'virtual:prose/';

const isEvent = (v: object): v is HistoryEvent => 'category' in v && 'importance' in v;
const isFigure = (v: object): v is Figure => 'route' in v && 'birth' in v;
const isBattle = (v: object): v is Battle => 'phases' in v && 'sides' in v;
const isCity = (v: object): v is City => 'names' in v && 'founded' in v;
const isCorridor = (v: object): v is Corridor => 'paths' in v && 'kind' in v;

export default function contentSplit(): Plugin {
  const root = resolve(import.meta.dirname, '../../src/data');
  const leaves = new Map<string, string>();
  let split = false;
  const empty = (): Prose => ({ events: {}, figures: {}, battles: {}, cities: {}, corridors: {} });
  const prose: Record<Lang, Prose> = { zh: empty(), en: empty() };

  // 取走一段长文，原处留下空的双语对象，待文本包到达后填回
  const take = (texts: (Text | undefined)[]): Record<Lang, string[]> => {
    const out = { zh: texts.map((x) => x?.zh ?? ''), en: texts.map((x) => x?.en ?? '') };
    texts.forEach((x) => x && Object.assign(x, { zh: '', en: '' }));
    return out;
  };

  const strip = (item: object) => {
    const put = (kind: (typeof KINDS)[number], id: string, texts: Record<Lang, string[]>) => LANGS.forEach((l) => (prose[l][kind][id] = texts[l]));
    if (isEvent(item)) put('events', item.id, take([item.summary]));
    else if (isFigure(item)) put('figures', item.id, take([item.summary, ...item.route.map((w) => w.detail)]));
    else if (isBattle(item)) put('battles', item.id, take([item.summary, item.basis, ...item.phases.map((p) => p.detail)]));
    else if (isCity(item)) put('cities', item.id, take([item.summary]));
    else if (isCorridor(item)) put('corridors', item.id, take([item.summary]));
  };

  return {
    name: 'content-split',
    enforce: 'pre',
    configResolved(c) {
      split = c.command === 'build';
    },
    async buildStart() {
      if (!split) return;
      for (const kind of KINDS) {
        for (const file of readdirSync(join(root, kind))) {
          const path = join(root, kind, file);
          if (file === 'index.ts' || !file.endsWith('.ts')) continue;
          const exports = Object.entries((await import(pathToFileURL(path).href)) as Record<string, unknown>);
          // 辅助函数一类的模块原样保留
          if (!exports.length || exports.some(([, v]) => typeof v !== 'object')) continue;
          const code = exports.map(([name, v]) => {
            const copy = structuredClone(v) as object;
            (Array.isArray(copy) ? copy : [copy]).forEach(strip);
            return `export const ${name} = /* @__PURE__ */ JSON.parse(${JSON.stringify(JSON.stringify(copy))});`;
          });
          leaves.set(path.replace(/\\/g, '/'), code.join('\n'));
        }
      }
    },
    resolveId: (id) => (id.startsWith(VIRTUAL) ? `\0${id}` : null),
    load(id) {
      if (id.startsWith(`\0${VIRTUAL}`)) {
        const lang = id.slice(VIRTUAL.length + 1) as Lang;
        return `export default JSON.parse(${JSON.stringify(JSON.stringify(prose[lang]))});`;
      }
      if (split && id.split('?')[0].replace(/\\/g, '/').endsWith('/data/generated/media.json')) {
        const packed = JSON.stringify(packMedia(JSON.parse(readFileSync(id.split('?')[0], 'utf8'))));
        return { code: `export default JSON.parse(${JSON.stringify(packed)});`, moduleType: 'js' };
      }
      const code = leaves.get(id.split('?')[0]);
      return code === undefined ? null : { code, moduleType: 'js' };
    },
  };
}
