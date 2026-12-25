// 维基媒体接口的公用取数层：批量查询、磁盘缓存、跨进程限速与 429 退避。
// 多个脚本（或同一脚本的多个进程）同时运行时共用一把文件锁，合起来仍只以一个请求接一个请求的节奏访问。
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { tidyCredit } from './credit.ts';

const UA = process.env.WIKI_USER_AGENT || 'history-atlas-build/2.0 (static content build script)';
const CACHE_DIR = 'data_raw/wiki_cache';
const LOCK = 'data_raw/wiki.lock';
const GAP_MS = Number(process.env.WIKI_GAP_MS ?? 900);
const STALE_LOCK_MS = 180000;

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

fs.mkdirSync(CACHE_DIR, { recursive: true });

async function withLock(fn) {
  for (;;) {
    try {
      fs.mkdirSync(LOCK);
      break;
    } catch {
      try {
        if (Date.now() - fs.statSync(LOCK).mtimeMs > STALE_LOCK_MS) fs.rmSync(LOCK, { recursive: true, force: true });
      } catch {
        // 锁恰好被释放，下一轮再抢
      }
      await sleep(120 + Math.random() * 200);
    }
  }
  try {
    return await fn();
  } finally {
    fs.rmSync(LOCK, { recursive: true, force: true });
  }
}

const cacheFile = (url) => path.join(CACHE_DIR, `${crypto.createHash('sha1').update(url).digest('hex')}.json`);

export async function getJson(url, { force = false } = {}) {
  const file = cacheFile(url);
  if (!force && fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, 'utf8'));
  for (let attempt = 0; attempt < 9; attempt++) {
    const result = await withLock(async () => {
      if (!force && fs.existsSync(file)) return { data: JSON.parse(fs.readFileSync(file, 'utf8')) };
      let res;
      try {
        res = await fetch(url, { headers: { 'User-Agent': UA } });
      } catch {
        return { wait: 3000 };
      }
      if (res.status === 429 || res.status >= 500) return { wait: Number(res.headers.get('retry-after')) * 1000 || 4000 * 1.6 ** attempt };
      if (!res.ok) throw new Error(`${res.status} ${url.slice(0, 200)}`);
      const data = await res.json();
      if (['maxlag', 'ratelimited', 'cirrussearch-too-busy-error'].includes(data.error?.code)) return { wait: 6000 };
      if (data.error) throw new Error(`${data.error.code}: ${data.error.info}`);
      fs.writeFileSync(file, JSON.stringify(data));
      await sleep(GAP_MS);
      return { data };
    });
    if (result.data !== undefined) return result.data;
    await sleep(result.wait + Math.random() * 1500);
  }
  throw new Error(`多次重试仍被限流：${url.slice(0, 160)}`);
}

export async function getBuffer(url) {
  for (let attempt = 0; attempt < 8; attempt++) {
    let res;
    try {
      res = await fetch(url, { headers: { 'User-Agent': UA } });
    } catch {
      await sleep(2500 * (attempt + 1));
      continue;
    }
    if (res.status === 429 || res.status >= 500) {
      await sleep((Number(res.headers.get('retry-after')) * 1000 || 3000 * (attempt + 1)) + Math.random() * 1000);
      continue;
    }
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    return Buffer.from(await res.arrayBuffer());
  }
  throw new Error(`下载失败 ${url}`);
}

const chunk = (list, n) => Array.from({ length: Math.ceil(list.length / n) }, (_, i) => list.slice(i * n, i * n + n));

const query = (host, params) => `https://${host}/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', ...params })}`;

// 接口会对条目名作规范化、简繁转换与重定向；把结果对回请求时的写法
function resolver(data) {
  const step = new Map();
  for (const list of [data.query?.normalized, data.query?.converted, data.query?.redirects]) for (const { from, to } of list ?? []) if (!step.has(from)) step.set(from, to);
  const pages = new Map((data.query?.pages ?? []).map((p) => [p.title, p]));
  return (title) => {
    let cur = title.replace(/_/g, ' ');
    for (let i = 0; i < 6 && !pages.has(cur) && step.has(cur); i++) cur = step.get(cur);
    // 重定向的目标可能同时是另一条请求的写法，沿链走到底
    for (let i = 0; i < 6 && step.has(cur); i++) cur = step.get(cur);
    return pages.get(cur);
  };
}

// 批量查询条目：是否存在、规范名、网址、Wikidata 编号、消歧义、主图文件名、坐标、跨语言链接，可选导言
// 返回 Map：请求时的条目名 → 条目信息（不存在时为 null）
export async function lookupPages(lang, titles, { extract = false, force = false } = {}) {
  const out = new Map();
  const other = lang === 'en' ? 'zh' : 'en';
  // 带导言时接口每次至多给 20 条
  for (const group of chunk([...new Set(titles)], extract ? 20 : 50)) {
    const data = await getJson(
      query(`${lang}.wikipedia.org`, {
        redirects: '1',
        ...(lang === 'zh' ? { converttitles: '1' } : {}),
        prop: `pageimages|pageprops|info|coordinates|langlinks${extract ? '|extracts' : ''}`,
        piprop: 'name|original',
        pilimit: '50',
        ppprop: 'wikibase_item|disambiguation',
        inprop: 'url',
        colimit: '50',
        lllang: other,
        lllimit: '500',
        ...(extract ? { exintro: '1', explaintext: '1', exlimit: '20', exchars: '1200' } : {}),
        titles: group.join('|'),
      }),
      { force },
    );
    const find = resolver(data);
    for (const title of group) {
      const p = find(title);
      if (!p || p.missing || p.invalid) {
        out.set(title, null);
        continue;
      }
      out.set(title, {
        title: p.title,
        url: p.fullurl,
        wikidata: p.pageprops?.wikibase_item ?? null,
        disambiguation: p.pageprops?.disambiguation !== undefined,
        image: p.pageimage ?? null,
        // 主图地址含 /commons/ 才是共享资源库的文件；各语言版本地上传的多为合理使用，不能用
        commons: /\/wikipedia\/commons\//.test(p.original?.source ?? ''),
        coord: p.coordinates?.[0] ? [p.coordinates[0].lon, p.coordinates[0].lat] : null,
        other: p.langlinks?.[0]?.title ?? null,
        extract: p.extract ?? null,
      });
    }
  }
  return out;
}

const strip = (s = '') =>
  s
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// 维基媒体的标准缩略图宽度。直接下载原图会被限流（https://w.wiki/GHai）
const THUMB_STEPS = [250, 330, 500, 960];

const FREE = /(public domain|^pd|cc0|cc[- ]by|cc[- ]by-sa|gfdl|attribution|no restrictions|free art|ogl|kogl|gpl)/i;
const NOT_FREE = /(fair use|non-free|nc\b|nd\b|noncommercial)/i;

// 批量查询 Commons 文件：缩略图地址、作者、许可、是否可自由使用。返回 Map：文件名 → 信息（不存在时为 null）
export async function lookupFiles(names, width) {
  const out = new Map();
  for (const group of chunk([...new Set(names)], 40)) {
    const data = await getJson(
      query('commons.wikimedia.org', {
        prop: 'imageinfo',
        iiprop: 'url|size|mime|extmetadata',
        iiurlwidth: String(width),
        iiextmetadatafilter: 'LicenseShortName|UsageTerms|Artist|Credit|Copyrighted',
        redirects: '1',
        titles: group.map((n) => `File:${n}`).join('|'),
      }),
    );
    const find = resolver(data);
    for (const name of group) {
      const info = find(`File:${name}`)?.imageinfo?.[0];
      if (!info) {
        out.set(name, null);
        continue;
      }
      const meta = info.extmetadata ?? {};
      const license = strip(meta.LicenseShortName?.value || meta.UsageTerms?.value || '');
      out.set(name, {
        thumb: info.thumburl || info.url,
        filePage: info.descriptionurl,
        width: info.width,
        height: info.height,
        mime: info.mime,
        license,
        credit: tidyCredit(strip(meta.Artist?.value || meta.Credit?.value || '')),
        free: !NOT_FREE.test(license) && (FREE.test(license) || meta.Copyrighted?.value === 'False'),
      });
    }
  }
  // 原图不比所求的宽时，接口给出的是原图地址：改要小一号的缩略图
  const step = THUMB_STEPS.findLast((s) => s < width);
  const unscaled = [...out].filter(([, info]) => info && !info.thumb.includes('/thumb/')).map(([name]) => name);
  if (step && unscaled.length) for (const [name, info] of await lookupFiles(unscaled, step)) out.set(name, info);
  return out;
}
