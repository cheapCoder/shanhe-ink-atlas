// 构建时按全站实际用到的字重新切分中文字体。
// fontsource 按通用字频把中文切成百余片，首屏用到的几百个字散落在四十多片里，要下载 2MB 以上；
// 这里先收集界面与内容里出现的每一个字，界面用字、名称用字、正文用字各自成片，首屏只需两三片。
// 题名与开篇按钮的几个字直接内嵌进 index.html，墨迹一开始就是书法体。
// 开发模式沿用 fontsource 原来的样式
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import type { Plugin } from 'vite';

// 两个库都没有可用的类型声明，在此写明用到的部分
const load = createRequire(import.meta.url);
const fontverter = load('fontverter') as { convert: (font: Buffer, to: 'truetype') => Promise<Buffer> };
const subsetFont = load('subset-font') as (font: Buffer, text: string, options: { targetFormat: 'woff2' }) => Promise<Buffer>;

const ROOT = resolve(import.meta.dirname, '../..');
const CACHE = join(ROOT, 'node_modules/.cache/ink-fonts');
// 正文用字按出现次数排列，每片这么多字
const SLICE = 420;
const INLINE = '山河墨史千秋展卷研中';
const isHan = (c: string) => c.codePointAt(0)! >= 0x2e80;

// 字体压缩库是单实例的 wasm，同时进行两次转换会互相踩坏内存：一律排队
let queue: Promise<unknown> = Promise.resolve();
const queued = <T,>(job: () => Promise<T>): Promise<T> => {
  const p = queue.then(job);
  queue = p.catch(() => undefined);
  return p;
};

// 字体里实际有的字：读 cmap 表（格式 4 与 12）
async function coverage(file: string): Promise<Set<number>> {
  const font = await queued(async () => Buffer.from(await fontverter.convert(readFileSync(file), 'truetype')));
  const view = new DataView(font.buffer, font.byteOffset, font.byteLength);
  const out = new Set<number>();
  for (let i = 0; i < view.getUint16(4); i++) {
    const rec = 12 + i * 16;
    if (view.getUint32(rec) !== 0x636d6170) continue;
    const cmap = view.getUint32(rec + 8);
    for (let j = 0; j < view.getUint16(cmap + 2); j++) {
      const t = cmap + view.getUint32(cmap + 4 + j * 8 + 4);
      const format = view.getUint16(t);
      if (format === 12) {
        for (let g = 0; g < view.getUint32(t + 12); g++) for (let c = view.getUint32(t + 16 + g * 12); c <= view.getUint32(t + 20 + g * 12); c++) out.add(c);
      } else if (format === 4) {
        const segs = view.getUint16(t + 6) / 2;
        for (let s = 0; s < segs; s++) {
          const end = view.getUint16(t + 14 + s * 2);
          const start = view.getUint16(t + 16 + (segs + s) * 2);
          const delta = view.getUint16(t + 16 + (segs * 2 + s) * 2);
          const at = t + 16 + (segs * 3 + s) * 2;
          const range = view.getUint16(at);
          for (let c = start; c <= end && c !== 0xffff; c++) {
            const gid = range ? view.getUint16(at + range + (c - start) * 2) : (c + delta) & 0xffff;
            if (gid) out.add(c);
          }
        }
      }
    }
  }
  return out;
}

// 全站用字，按“多早会用到”分成几组，前面的组优先
async function collect(): Promise<string[][]> {
  const data = async (path: string) => ({ ...((await import(pathToFileURL(join(ROOT, 'src', path)).href)) as Record<string, unknown>) });
  const count = new Map<string, number>();
  const walk = (v: unknown, into: Set<string>) => {
    if (typeof v === 'string') {
      for (const c of v) {
        if (!isHan(c)) continue;
        into.add(c);
        count.set(c, (count.get(c) ?? 0) + 1);
      }
    } else if (v && typeof v === 'object' && !(v instanceof Map)) Object.values(v).forEach((x) => walk(x, into));
  };
  const group = (...vs: unknown[]) => {
    const s = new Set<string>();
    walk(vs, s);
    return s;
  };
  // 组件里写死的印章字、标点：只取字符串与标签文字，不取注释
  const literals: string[] = [];
  for (const f of readdirSync(join(ROOT, 'src/modules'), { recursive: true, encoding: 'utf8' })) {
    if (!/\.tsx?$/.test(f)) continue;
    const code = readFileSync(join(ROOT, 'src/modules', f), 'utf8').replace(/\/\*[\s\S]*?\*\/|(^|\s)\/\/.*$/gm, '');
    literals.push(...(code.match(/'[^'\n]*'|"[^"\n]*"|`[^`]*`|>[^<>{}\n]+</g) ?? []));
  }
  const [zh, lineages, chronology, polities, geo, sources, tours, figures, events, battles, cities, corridors, rulers] = await Promise.all(
    ['locale/zh.ts', 'data/lineages.ts', 'data/chronology.ts', 'data/polityNames.ts', 'data/geoNames.ts', 'data/sources.ts', 'data/tours.ts', 'data/figures/index.ts', 'data/events/index.ts', 'data/battles/index.ts', 'data/cities/index.ts', 'data/corridors/index.ts', 'data/rulers/index.ts'].map(data),
  );
  const F = figures.FIGURES as { name: unknown; title: unknown }[];
  const E = events.EVENTS as { title: unknown; place: unknown }[];
  const B = battles.BATTLES as { name: unknown; sides: unknown; phases: { title: unknown }[] }[];
  const P = [...(cities.CITIES as { names: unknown; capital: unknown }[]).map((c) => [c.names, c.capital]), ...(corridors.CORRIDORS as { name: unknown }[]).map((c) => c.name)];
  const json = ['index', 'corrections'].map((f) => JSON.parse(readFileSync(join(ROOT, `public/data/borders/${f}.json`), 'utf8')) as unknown);
  const tiers = [
    group(zh, literals, (lineages.LINEAGES as { name: unknown }[]).map((l) => l.name)),
    group(chronology, lineages, tours, F.map((f) => [f.name, f.title])),
    group(polities, geo),
    group(E.map((e) => [e.title, e.place]), B.map((b) => [b.name, b.sides, b.phases.map((p) => p.title)]), P, rulers),
    group(sources, figures, events, battles, cities, corridors, json),
  ];
  const seen = new Set<string>();
  return tiers.map((s) => {
    const fresh = [...s].filter((c) => !seen.has(c));
    fresh.forEach((c) => seen.add(c));
    return fresh.sort((a, b) => count.get(b)! - count.get(a)! || (a < b ? -1 : 1));
  });
}

const rangeOf = (chars: number[]): string => {
  const cs = [...chars].sort((a, b) => a - b);
  const out: string[] = [];
  for (let i = 0; i < cs.length; ) {
    let j = i;
    while (cs[j + 1] === cs[j] + 1) j++;
    out.push(`U+${cs[i].toString(16)}${j > i ? `-${cs[j].toString(16)}` : ''}`);
    i = j + 1;
  }
  return out.join(',');
};

// 切片结果按“字体 + 用字”缓存，内容不变时重复构建无须再切
async function slice(source: string, chars: string): Promise<string> {
  const key = createHash('sha1').update(source.slice(ROOT.length)).update(chars).digest('hex').slice(0, 12);
  const file = join(CACHE, `${source.match(/files\/([\w-]+)-chinese/)![1]}-${source.match(/-(\d+)-normal/)![1]}-${key}.woff2`);
  if (!existsSync(file)) {
    mkdirSync(CACHE, { recursive: true });
    writeFileSync(file, await queued(() => subsetFont(readFileSync(source), chars, { targetFormat: 'woff2' })));
  }
  return file;
}

const face = (family: string, weight: string, url: string, range: string) =>
  `@font-face{font-family:'${family}';font-style:normal;font-display:swap;font-weight:${weight};src:url(${url}) format('woff2');unicode-range:${range}}`;

export default function inkFonts(): Plugin {
  let tiers: Promise<string[][]> | undefined;
  let build = false;
  const brush = join(ROOT, 'node_modules/@fontsource/ma-shan-zheng/files/ma-shan-zheng-chinese-simplified-400-normal.woff2');

  return {
    name: 'ink-fonts',
    enforce: 'pre',
    configResolved(config) {
      build = config.command === 'build';
    },
    async transform(code, id) {
      const css = id.match(/@fontsource\/([\w-]+)\/([\w-]+)\.css/);
      if (!css || !build) return null;
      // 能运行本站的浏览器都支持 woff2，不必带 woff 回退
      const slim = code.replace(/,\s*url\([^)]+\.woff\)\s*format\(['"]?woff['"]?\)/g, '').replace(/\/\*[^*]*\*\//g, '');
      const full = join(dirname(id.split('?')[0]), `files/${css[1]}-chinese-simplified-${css[2]}-normal.woff2`);
      if (!existsSync(full)) return { code: slim, map: null };

      const faces = slim.match(/@font-face\s*\{[^}]+\}/g) ?? [];
      const family = slim.match(/font-family:\s*'([^']+)'/)![1];
      const has = await coverage(full);
      const groups = await (tiers ??= collect());
      // 前几组各成一片，正文用字再按字频分片
      const parts = groups.flatMap((g, i) => (i < groups.length - 1 ? [g] : Array.from({ length: Math.ceil(g.length / SLICE) }, (_, k) => g.slice(k * SLICE, (k + 1) * SLICE))));
      const out: string[] = [];
      for (const part of parts) {
        // 已内嵌进页面的几个书法字不必再下载一遍
        const chars = part.filter((c) => has.has(c.codePointAt(0)!) && !(full === brush && INLINE.includes(c)));
        if (!chars.length) continue;
        const file = await slice(full, chars.join(''));
        const url = relative(dirname(id.split('?')[0]), file).replace(/\\/g, '/');
        out.push(face(family, css[2], url, rangeOf(chars.map((c) => c.codePointAt(0)!))));
      }
      // 完整包里没有的生僻字，留用收有它的原切片，但只在遇到这些字时才下载
      const missing = new Set(groups.flat().map((c) => c.codePointAt(0)!).filter((c) => !has.has(c)));
      for (const f of faces) {
        const url = f.match(/url\(\.\/([^)]+)\)/)![1];
        if (!/-\d+-\d+-normal\.woff2$/.test(url)) {
          out.push(f);
          continue;
        }
        const inRange = [...missing].filter((c) =>
          f
            .match(/unicode-range:([^;}]+)/)![1]
            .split(',')
            .some((r) => {
              const [a, b] = r.trim().slice(2).split('-');
              return c >= parseInt(a, 16) && c <= parseInt(b ?? a, 16);
            }),
        );
        if (!inRange.length) continue;
        const real = await coverage(join(dirname(id.split('?')[0]), url));
        const usable = inRange.filter((c) => real.has(c));
        usable.forEach((c) => missing.delete(c));
        if (usable.length) out.push(face(family, css[2], `./${url}`, rangeOf(usable)));
      }
      return { code: out.join('\n'), map: null };
    },
    async transformIndexHtml() {
      if (!build) return [];
      const file = await slice(brush, INLINE);
      const url = `data:font/woff2;base64,${readFileSync(file).toString('base64')}`;
      return [{ tag: 'style', children: face('Ma Shan Zheng', '400', url, rangeOf([...INLINE].map((c) => c.codePointAt(0)!))), injectTo: 'head-prepend' as const }];
    },
  };
}
