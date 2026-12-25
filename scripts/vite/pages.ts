// 构建时为每则大事、每位人物、每个国家、每场战役、每条专题、每座名城与每条古道各生成中英文两页（网址规则见 src/utils/permalink.ts）。
// 它们都是同一个应用，只是各带自己的标题、简介、题图与正文：转发时有预览，搜索引擎读得到内容，应用载入前读者也先有字可看。
// 一并生成 sitemap.xml、robots.txt。站点地址取环境变量 SITE_URL，在 Vercel 上自动取生产域名
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Plugin, ResolvedConfig } from 'vite';
import type { Lang, MediaInfo, Text } from '../../src/types.ts';
import type { EntryKind } from '../../src/utils/permalink.ts';
import { approxText, rangeText, yearText } from '../../src/utils/yearText.ts';
import { zh } from '../../src/locale/zh.ts';
import { en } from '../../src/locale/en.ts';

const LANGS: Lang[] = ['zh', 'en'];
const UI = { zh, en };
const HTML_LANG = { zh: 'zh-CN', en: 'en' };
const DEFAULT_SITE = 'https://shanhe-ink-atlas.vercel.app';

interface Entry {
  kind: EntryKind;
  id: string;
  title: Text;
  line: Text;
  body: Text;
  image?: string;
}

const both = (fn: (l: Lang) => string): Text => ({ zh: fn('zh'), en: fn('en') });

async function collect(): Promise<Entry[]> {
  const [{ EVENTS, EVENT_BY_ID }, { FIGURES }, { BATTLES }, { LINEAGES }, { TOURS }, { CITIES }, { CORRIDORS }] = await Promise.all([
    import('../../src/data/events/index.ts'),
    import('../../src/data/figures/index.ts'),
    import('../../src/data/battles/index.ts'),
    import('../../src/data/lineages.ts'),
    import('../../src/data/tours.ts'),
    import('../../src/data/cities/index.ts'),
    import('../../src/data/corridors/index.ts'),
  ]);
  const media = JSON.parse(readFileSync(resolve(import.meta.dirname, '../../src/data/generated/media.json'), 'utf8')) as Record<'events' | 'figures' | 'topics', Record<string, MediaInfo>>;
  return [
    ...EVENTS.map((e): Entry => ({ kind: 'event', id: e.id, title: e.title, line: both((l) => `${approxText(e.approx, l)}${rangeText(e.year, e.endYear, l)} · ${e.place[l]}`), body: e.summary, image: media.events[e.id]?.image })),
    ...FIGURES.map((f): Entry => ({ kind: 'figure', id: f.id, title: f.name, line: both((l) => `${approxText(f.approx, l)}${rangeText(f.birth, f.death, l)} · ${f.title[l]}`), body: f.summary, image: media.figures[f.id]?.image })),
    ...BATTLES.map((b): Entry => ({ kind: 'battle', id: b.id, title: b.name, line: both((l) => `${rangeText(b.from, b.to, l)} · ${b.place[l]}`), body: b.summary, image: media.topics[b.wiki.en]?.image })),
    ...LINEAGES.map((n): Entry => ({
      kind: 'nation',
      id: n.id,
      title: both((l) => (l === 'zh' ? `${n.name.zh}：历代疆域` : `${n.name.en}: borders through the ages`)),
      line: both((l) => `${yearText(n.members[0].from, l)} — ${n.members[n.members.length - 1].to >= 2000 ? UI[l].country_now : yearText(n.members[n.members.length - 1].to, l)}`),
      body: both((l) => [...new Set(n.members.map((m) => m.label[l]))].join(l === 'zh' ? '、' : ', ') + (n.note ? `${l === 'zh' ? '。' : '. '}${n.note[l]}` : '')),
    })),
    ...TOURS.map((r): Entry => ({ kind: 'tour', id: r.id, title: r.name, line: r.note, body: both((l) => r.events.map((id) => EVENT_BY_ID.get(id)?.title[l]).filter(Boolean).join(l === 'zh' ? '、' : ', ')), image: media.events[r.events[0]]?.image })),
    ...CITIES.map((c): Entry => ({
      kind: 'city',
      id: c.id,
      title: c.names[c.names.length - 1].name,
      line: both((l) => `${UI[l].city_founded} ${approxText(c.approx, l)}${yearText(c.founded, l)} · ${[...new Set(c.names.map((n) => n.name[l]))].join(l === 'zh' ? '、' : ', ')}`),
      body: c.summary,
      image: media.topics[c.wiki.en]?.image,
    })),
    ...CORRIDORS.map((c): Entry => ({
      kind: 'corridor',
      id: c.id,
      title: c.name,
      line: both((l) => `${UI[l][`corridor_${c.kind}`]} · ${approxText(c.approx, l)}${c.to === undefined ? `${yearText(c.from, l)}${UI[l].year_since}` : rangeText(c.from, c.to, l)}`),
      body: c.summary,
      image: media.topics[c.wiki.en]?.image,
    })),
  ];
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).replace(/[\s，。、,.;]+$/, '')}…` : s);

export default function entryPages(): Plugin {
  let config: ResolvedConfig;
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const site = (process.env.SITE_URL ?? (host ? `https://${host}` : DEFAULT_SITE)).replace(/\/$/, '');
  const pathOf = (lang: Lang, e?: Entry) => `${config.base}${lang}/${e ? `${e.kind}/${e.id}/` : ''}`;

  const head = (lang: Lang, title: string, desc: string, image: string, canonical: string, e?: Entry) => {
    const ld = e
      ? { '@context': 'https://schema.org', '@type': 'Article', headline: title, description: desc, image, inLanguage: HTML_LANG[lang], mainEntityOfPage: canonical, isPartOf: { '@type': 'WebSite', name: UI[lang].app_latin, url: site + config.base } }
      : { '@context': 'https://schema.org', '@type': 'WebSite', name: UI[lang].app_latin, alternateName: UI.zh.app_title, description: desc, url: canonical, inLanguage: LANGS.map((l) => HTML_LANG[l]) };
    return [
      `<title>${esc(title)}</title>`,
      `<meta name="description" content="${esc(desc)}" />`,
      `<link rel="canonical" href="${canonical}" />`,
      ...LANGS.map((l) => `<link rel="alternate" hreflang="${HTML_LANG[l]}" href="${site}${pathOf(l, e)}" />`),
      `<link rel="alternate" hreflang="x-default" href="${site}${e ? pathOf('en', e) : config.base}" />`,
      `<meta property="og:type" content="${e ? 'article' : 'website'}" />`,
      `<meta property="og:site_name" content="${UI.zh.app_title} · ${UI.zh.app_latin}" />`,
      `<meta property="og:locale" content="${lang === 'zh' ? 'zh_CN' : 'en_US'}" />`,
      `<meta property="og:title" content="${esc(title)}" />`,
      `<meta property="og:description" content="${esc(desc)}" />`,
      `<meta property="og:url" content="${canonical}" />`,
      `<meta property="og:image" content="${image}" />`,
      '<meta name="twitter:card" content="summary_large_image" />',
      `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
    ].join('\n    ');
  };

  // 应用载入前的画面；前后两篇的链接供读者与搜索引擎逐篇前往
  const boot = (lang: Lang, e: Entry, prev?: Entry, next?: Entry) =>
    `<article class="boot"><b>${UI.zh.app_title}</b><h1>${esc(e.title[lang])}</h1><p>${esc(e.line[lang])}</p><div>${esc(e.body[lang])}</div>` +
    `<nav>${[prev, next].map((x) => (x ? `<a href="${pathOf(lang, x)}">${esc(x.title[lang])}</a>` : '')).join('')}</nav><span>${UI[lang].app_loading}…</span></article>`;

  const swap = (html: string, mark: string, content: string) => html.replace(new RegExp(`<!--${mark}-->[\\s\\S]*?<!--/${mark}-->`), () => content);

  return {
    name: 'entry-pages',
    apply: 'build',
    configResolved(c) {
      config = c;
    },
    async writeBundle() {
      const out = resolve(config.root, config.build.outDir);
      const template = readFileSync(join(out, 'index.html'), 'utf8');
      if (!template.includes('<!--head-->') || !template.includes('<!--boot-->')) throw new Error('index.html 缺少 <!--head--> 或 <!--boot--> 标记，无法生成条目网页');
      const cover = `${site}${config.base}og.jpg`;
      const page = (path: string, lang: Lang, headHtml: string, bootHtml?: string) => {
        let html = swap(template, 'head', headHtml).replace(/<html lang="[^"]*">/, `<html lang="${HTML_LANG[lang]}">`);
        if (bootHtml) html = swap(html, 'boot', bootHtml);
        mkdirSync(join(out, path), { recursive: true });
        writeFileSync(join(out, path, 'index.html'), html);
      };

      const entries = await collect();
      const urls: string[] = [];
      const listed = (e?: Entry) => {
        const links = LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${site}${pathOf(l, e)}"/>`).join('');
        for (const l of LANGS) urls.push(`<url><loc>${site}${pathOf(l, e)}</loc>${links}</url>`);
      };

      writeFileSync(join(out, 'index.html'), swap(template, 'head', head('zh', `${UI.zh.app_title} · ${UI.zh.app_latin}`, `${UI.zh.app_doc_desc}。${UI.en.app_doc_desc}`, cover, site + config.base)));
      for (const lang of LANGS) page(lang, lang, head(lang, UI[lang].app_doc_title, UI[lang].app_doc_desc, cover, `${site}${pathOf(lang)}`));
      listed();
      entries.forEach((e, i) => {
        const near = (d: number) => (entries[i + d]?.kind === e.kind ? entries[i + d] : undefined);
        for (const lang of LANGS) {
          const title = `${e.title[lang]} · ${lang === 'zh' ? UI.zh.app_title : UI.en.app_latin}`;
          const desc = clip(`${e.line[lang]}${lang === 'zh' ? '。' : '. '}${e.body[lang]}`, lang === 'zh' ? 110 : 200);
          const image = e.image ? `${site}${config.base}${e.image}` : cover;
          page(`${lang}/${e.kind}/${e.id}`, lang, head(lang, title, desc, image, `${site}${pathOf(lang, e)}`, e), boot(lang, e, near(-1), near(1)));
        }
        listed(e);
      });
      writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
      writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site}${config.base}sitemap.xml\n`);
      config.logger.info(`条目网页 ${urls.length} 个（${site}）`);
    },
  };
}
