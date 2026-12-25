// 素材抓取：维基条目（规范网址、Wikidata 编号、主图）→ Commons 许可信息 → 本地 WebP
// 只采用 Wikimedia Commons 上的自由许可图片；结果写入 src/data/generated/media.json
// 覆盖三类条目：大事、人物，以及行迹站点、战役与战局阶段、名城、古道的 wiki 条目（topics，以英文条目名为键，多处引用同一条目时共用一张图）
// 条目与许可信息每 40—50 条合并为一次请求，图片只在缺少或来源文件变化时下载，因此可以反复运行、随时补图。
// 用法：node scripts/fetch_wiki.mjs [--new | --force] [--only=events,figures,topics]
//   --new 只补还没有记录的条目，已有的配图与链接不动
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { EVENTS } from '../src/data/events/index.ts';
import { FIGURES } from '../src/data/figures/index.ts';
import { BATTLES } from '../src/data/battles/index.ts';
import { CITIES } from '../src/data/cities/index.ts';
import { CORRIDORS } from '../src/data/corridors/index.ts';
import { CREDIT_OVERRIDES, IMAGE_OVERRIDES } from './media_overrides.mjs';
import { getBuffer, lookupFiles, lookupPages, sleep } from './lib/wiki_api.mjs';

const FORCE = process.argv.includes('--force');
const NEW = process.argv.includes('--new');
const ONLY = process.argv.find((a) => a.startsWith('--only='))?.slice(7).split(',') ?? ['events', 'figures', 'topics'];
const OUT_JSON = 'src/data/generated/media.json';
const IMG_DIR = 'public/images';
const FULL_W = 760;
// 站点配图显示得小，存小一些
const TOPIC_W = 560;
const DOWNLOADS = 3;

// 主图常是定位图、旗帜、徽记或示意图，作配图既看不出内容，其中的现代国界也未必合规：一律跳过，改用另一语言条目的主图
const UNFIT_NAME = /(\bmap\b|_map|map_|karte|mapa|carte|locat(or|ion)|\bflag\b|flag_of|coat_of_arms|_coa\b|wappen|emblem|\blogo\b|seal_of|blank|diagram|plan_of|_plan\b|route|topograph|satellite|landsat|orthographic|地图|位置|示意|旗帜|\.svg$|\.gif$|\.tiff?$|\.pdf$|\.ogv$|\.webm$)/i;

const slug = (title) => title.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 64);

const topicByTitle = new Map();
const addTopic = (wiki) => {
  if (wiki?.en && !topicByTitle.has(wiki.en)) topicByTitle.set(wiki.en, { id: wiki.en, file: slug(wiki.en), wiki });
};
for (const f of FIGURES) for (const p of f.route) addTopic(p.wiki);
// 战役：题图取战役条目，各阶段取阶段条目（战地纪事的条目只作延伸阅读，不抓图）
for (const b of BATTLES) for (const w of [b.wiki, ...b.phases.map((p) => p.wiki)]) addTopic(w);
for (const c of [...CITIES, ...CORRIDORS]) addTopic(c.wiki);

const ITEMS = { events: EVENTS, figures: FIGURES, topics: [...topicByTitle.values()] };

const previous = fs.existsSync(OUT_JSON) ? JSON.parse(fs.readFileSync(OUT_JSON, 'utf8')) : {};
const problems = [];
const zhCn = (url) => url?.replace('zh.wikipedia.org/wiki/', 'zh.wikipedia.org/zh-cn/') ?? null;

const all = ONLY.flatMap((kind) => ITEMS[kind].filter((item) => !NEW || !previous[kind]?.[item.id]).map((item) => ({ kind, item })));
console.log(`条目 ${all.length} 条，批量查询中…`);
const en = await lookupPages('en', all.map(({ item }) => item.wiki.en), { force: FORCE });
const zh = await lookupPages('zh', all.map(({ item }) => item.wiki.zh), { force: FORCE });

// 中文条目名不对时，经英文条目的跨语言链接找到对应中文条目
const alternates = all.filter(({ item }) => !zh.get(item.wiki.zh) && en.get(item.wiki.en)?.other).map(({ item }) => en.get(item.wiki.en).other);
const zhAlt = alternates.length ? await lookupPages('zh', alternates, { force: FORCE }) : new Map();

const jobs = all.map(({ kind, item }) => {
  const e = en.get(item.wiki.en) ?? null;
  let z = zh.get(item.wiki.zh) ?? null;
  if (!z && e?.other) {
    z = zhAlt.get(e.other) ?? null;
    if (z) problems.push(`${kind} ${item.id}: 中文条目「${item.wiki.zh}」不存在，实际为「${z.title}」`);
  }
  if (!e) problems.push(`${kind} ${item.id}: 英文条目「${item.wiki.en}」不存在`);
  if (!z) problems.push(`${kind} ${item.id}: 中文条目「${item.wiki.zh}」不存在`);
  if (e?.disambiguation) problems.push(`${kind} ${item.id}: 英文条目「${item.wiki.en}」是消歧义页`);
  if (z?.disambiguation) problems.push(`${kind} ${item.id}: 中文条目「${item.wiki.zh}」是消歧义页`);
  if (e && z && e.wikidata && z.wikidata && e.wikidata !== z.wikidata) problems.push(`${kind} ${item.id}: 中英条目不是同一主题（${z.title} / ${e.title}）`);
  const override = IMAGE_OVERRIDES[kind][item.id];
  const candidates =
    override === null
      ? []
      : override
        ? [override.replace(/^File:/, '').replace(/ /g, '_')]
        : [e, z].filter((p) => p?.image && p.commons && !p.disambiguation && !UNFIT_NAME.test(p.image)).map((p) => p.image);
  return { kind, item, e, z, candidates };
});

const files = {
  full: await lookupFiles(jobs.filter((j) => j.kind !== 'topics').flatMap((j) => j.candidates), FULL_W),
  topic: await lookupFiles(jobs.filter((j) => j.kind === 'topics').flatMap((j) => j.candidates), TOPIC_W),
};

const out = Object.fromEntries(['events', 'figures', 'topics'].map((k) => [k, ONLY.includes(k) && !NEW ? {} : { ...previous[k] }]));
const save = () => {
  // 按内容的先后次序写出，结果与抓取完成的次序无关
  const ordered = Object.fromEntries(
    Object.entries(out).map(([kind, map]) => [kind, Object.fromEntries((ONLY.includes(kind) ? ITEMS[kind].map((i) => i.id) : Object.keys(map)).filter((id) => map[id]).map((id) => [id, map[id]]))]),
  );
  fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
  fs.writeFileSync(OUT_JSON, JSON.stringify({ generatedAt: new Date().toISOString(), ...ordered }, null, 1));
};

let fetched = 0;
async function run({ kind, item, e, z, candidates }) {
  const topic = kind === 'topics';
  const prev = previous[kind]?.[item.id];
  const media = { zhUrl: zhCn(z?.url), enUrl: e?.url ?? null, wikidata: e?.wikidata ?? z?.wikidata ?? null, zhTitle: z?.title ?? null, enTitle: e?.title ?? null };
  for (const name of candidates) {
    const info = files[topic ? 'topic' : 'full'].get(name);
    if (!info?.free || Math.min(info.width, info.height) < 160) continue;
    const rel = topic ? `images/places/${item.file}.webp` : `images/${kind}/${item.id}.webp`;
    const abs = path.join('public', rel);
    const width = topic ? TOPIC_W : FULL_W;
    const changed = FORCE || !fs.existsSync(abs) || prev?.sourceFile !== name;
    if (changed) {
      const buf = await getBuffer(info.thumb);
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      // 竖长的图按高度限制，免得一张画像占去过多体积
      await sharp(buf, { density: 144 })
        .flatten({ background: '#f4ecdb' })
        .resize({ width, height: Math.round(width * 1.25), fit: 'inside', withoutEnlargement: true })
        .webp({ quality: topic ? 70 : 74, effort: 6 })
        .toFile(abs);
      fetched++;
      await sleep(250);
    }
    const meta = await sharp(abs).metadata();
    Object.assign(media, { image: rel, width: meta.width, height: meta.height, credit: CREDIT_OVERRIDES[name.replace(/_/g, ' ')] ?? info.credit, license: info.license, filePage: info.filePage, sourceFile: name });
    if (!topic) {
      const thumbRel = rel.replace('.webp', '.thumb.webp');
      const thumbAbs = path.join('public', thumbRel);
      if (changed || !fs.existsSync(thumbAbs)) await sharp(abs).resize({ width: 128, height: 128, fit: 'cover', position: 'attention' }).webp({ quality: 72 }).toFile(thumbAbs);
      media.thumb = thumbRel;
    }
    break;
  }
  if (!media.image) problems.push(`${kind} ${item.id}: 没有合适的自由许可图片（候选 ${candidates.join('、') || '无'}）`);
  out[kind][item.id] = media;
}

let next = 0;
let done = 0;
await Promise.all(
  Array.from({ length: DOWNLOADS }, async () => {
    while (next < jobs.length) {
      const job = jobs[next++];
      try {
        await run(job);
      } catch (err) {
        problems.push(`${job.kind} ${job.item.id}: ${err.message}`);
        const prev = previous[job.kind]?.[job.item.id];
        if (prev) out[job.kind][job.item.id] = prev;
      }
      if (++done % 40 === 0) {
        console.log(`  ${done}/${jobs.length}（新下载 ${fetched}）`);
        save();
      }
    }
  }),
);
save();

// 清理不再被引用的图片
const used = new Set(['events', 'figures', 'topics'].flatMap((k) => Object.values(out[k]).flatMap((m) => [m.image, m.thumb])).filter(Boolean));
for (const dir of fs.existsSync(IMG_DIR) ? fs.readdirSync(IMG_DIR) : []) {
  for (const f of fs.readdirSync(path.join(IMG_DIR, dir))) if (!used.has(`images/${dir}/${f}`)) fs.rmSync(path.join(IMG_DIR, dir, f));
}

const count = (k) => `${Object.values(out[k]).filter((m) => m.image).length}/${ITEMS[k].length}`;
console.log(`写入 ${OUT_JSON}：大事配图 ${count('events')}，人物 ${count('figures')}，站点、战役、名城与古道 ${count('topics')}；新下载 ${fetched} 张`);
for (const p of problems) console.log('  ⚠', p);
