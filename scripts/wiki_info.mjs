// 撰写内容时核对维基条目：是否存在、是否消歧义页、对应的另一语言条目名、坐标、主图与导言。
// 用法：node scripts/wiki_info.mjs [--zh] [--brief] "条目名|条目名|…"    （默认查英文条目，--zh 查中文条目，--brief 不带导言）
//       node scripts/wiki_info.mjs --search "关键词"                     按关键词找英文条目名（加 --zh 找中文条目名）
//       node scripts/wiki_info.mjs --full "条目名" [--grep "正则"]        读条目全文；带 --grep 时只列出命中的句子，用来逐条核实细节
//       node scripts/wiki_info.mjs --images "条目名"                      列出条目用到的 Commons 图片及许可，供 media_overrides.mjs 指定
//       node scripts/wiki_info.mjs --commons "关键词|关键词"               在 Commons 里按关键词找图，列出许可与尺寸
import { getJson, lookupFiles, lookupPages } from './lib/wiki_api.mjs';

const args = process.argv.slice(2);
const grepAt = args.indexOf('--grep');
const pattern = grepAt >= 0 ? new RegExp(args.splice(grepAt, 2)[1], 'i') : null;
const flags = new Set(args.filter((a) => a.startsWith('--')));
const lang = flags.has('--zh') ? 'zh' : 'en';
const terms = args.filter((a) => !a.startsWith('--')).flatMap((a) => a.split('|')).map((s) => s.trim()).filter(Boolean);
if (!terms.length) {
  console.error('用法：node scripts/wiki_info.mjs [--zh] [--brief] [--search] "条目名|条目名"');
  process.exit(1);
}

if (flags.has('--search')) {
  for (const q of terms) {
    const data = await getJson(`https://${lang}.wikipedia.org/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', list: 'search', srsearch: q, srlimit: '6', srprop: '' })}`);
    console.log(`${q} → ${(data.query?.search ?? []).map((s) => s.title).join(' | ') || '（无结果）'}`);
  }
} else if (flags.has('--full')) {
  for (const title of terms) {
    const data = await getJson(
      `https://${lang}.wikipedia.org/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', prop: 'extracts', explaintext: '1', redirects: '1', ...(lang === 'zh' ? { converttitles: '1', variant: 'zh-cn' } : {}), titles: title })}`,
    );
    const page = data.query?.pages?.[0];
    const text = page?.extract ?? '';
    console.log(`== ${title}${page?.title && page.title !== title ? ` → ${page.title}` : ''}（${text.length} 字）`);
    if (!pattern) {
      console.log(text.slice(0, 16000));
      continue;
    }
    const sentences = text.split(lang === 'zh' ? /(?<=[。！？\n])/ : /(?<=[.!?])\s+|\n+/).filter((x) => pattern.test(x));
    console.log(sentences.slice(0, 14).map((x) => `  · ${x.trim().slice(0, 600)}`).join('\n') || '  （未命中）');
  }
} else if (flags.has('--commons')) {
  for (const q of terms) {
    const data = await getJson(`https://commons.wikimedia.org/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', list: 'search', srnamespace: '6', srsearch: `${q} filetype:bitmap`, srlimit: '12', srprop: '' })}`);
    const names = (data.query?.search ?? []).map((x) => x.title.replace(/^File:/, ''));
    const files = await lookupFiles(names, 800);
    console.log(`== ${q}：${names.length} 张`);
    for (const n of names) {
      const f = files.get(n);
      if (f) console.log(`  ${f.free === false ? '✗' : '✓'} ${n} ｜ ${f.license ?? '-'} ｜ ${f.width ?? '?'}×${f.height ?? '?'}`);
    }
  }
} else if (flags.has('--images')) {
  for (const title of terms) {
    const data = await getJson(`https://${lang}.wikipedia.org/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', prop: 'images', imlimit: '100', redirects: '1', titles: title })}`);
    const names = (data.query?.pages?.[0]?.images ?? []).map((i) => i.title.replace(/^[^:]+:/, '')).filter((n) => /\.(jpe?g|png|tiff?|webp)$/i.test(n));
    const files = await lookupFiles(names, 800);
    console.log(`== ${title}：${names.length} 张`);
    for (const n of names) {
      const f = files.get(n);
      if (f) console.log(`  ${f.free === false ? '✗' : '✓'} ${n} ｜ ${f.license ?? '-'} ｜ ${f.width ?? '?'}×${f.height ?? '?'}`);
    }
  }
} else {
  const pages = await lookupPages(lang, terms, { extract: !flags.has('--brief') });
  for (const t of terms) {
    const p = pages.get(t);
    if (!p) {
      console.log(`✗ ${t}：条目不存在`);
      continue;
    }
    const other = lang === 'en' ? 'zh' : 'en';
    console.log(`✓ ${t}${p.title === t ? '' : ` → ${p.title}`}${p.disambiguation ? '  ⚠ 消歧义页' : ''}`);
    console.log(`  ${other}: ${p.other ?? '（无）'} ｜ ${p.wikidata ?? '-'} ｜ 坐标 ${p.coord ? p.coord.map((n) => n.toFixed(3)).join(', ') : '-'} ｜ 主图 ${p.image ? `${p.image}${p.commons ? '' : '（非 Commons）'}` : '-'}`);
    if (p.extract) console.log(`  ${p.extract.replace(/\s+/g, ' ').slice(0, 1100)}`);
  }
}
