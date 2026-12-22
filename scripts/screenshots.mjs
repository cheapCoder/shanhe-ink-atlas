// 重拍 README 截图、演示动图与分享题图。先 npm run build，再运行：
//   node scripts/screenshots.mjs [demo|shots|og]      省略参数则全部重拍
// 演示动图用虚拟时钟逐帧推进，与机器快慢无关
import fs from 'node:fs';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { preview } from 'vite';

const want = new Set(process.argv.slice(2));
const on = (name) => !want.size || want.has(name);
const OUT = 'docs/screenshots';
const local = process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium';

const server = await preview({ preview: { port: 4188, host: '127.0.0.1' }, logLevel: 'error' });
const browser = await chromium.launch(fs.existsSync(local) ? { executablePath: local } : {});
const LOCAL = 'http://127.0.0.1:4188';
const url = (lang, hash, site = LOCAL) => `${site}/?lang=${lang}${hash ? `#${hash}` : ''}`;
// 画片上印着网址：以线上域名打开，内容仍取自本地构建
const LIVE = 'https://shanhe-ink-atlas.vercel.app';

async function open(lang, hash, { width = 1440, height = 810, scale = 1.25, enter = true, site = LOCAL, ...rest } = {}) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale, ...rest });
  if (site !== LOCAL) await page.route(`${site}/**`, async (route) => route.fulfill({ response: await route.fetch({ url: route.request().url().replace(site, LOCAL) }) }));
  await page.goto(url(lang, hash, site));
  await page.waitForSelector('.intro__enter:not([disabled])');
  if (enter) {
    await page.click('.intro__enter');
    await page.waitForTimeout(6500);
  }
  return page;
}

const save = async (page, name, quality = 82) => {
  await sharp(await page.screenshot()).webp({ quality, effort: 6 }).toFile(`${OUT}/${name}.webp`);
  console.log(name);
};

if (on('shots')) {
  // 中英文 README 各用本语言的界面，英文版文件名带 .en
  const shots = [
    ['overview', 'zh', 'e=fall-of-constantinople'],
    ['overview.en', 'en', 'e=fall-of-constantinople'],
    ['territory', 'zh', 'm=territory&l=rome&y=117'],
    ['territory.en', 'en', 'm=territory&l=rome&y=117'],
    ['figure', 'zh', 'm=figure&f=xuanzang&s=14'],
    ['figure.en', 'en', 'm=figure&f=zheng-he&s=9'],
    ['battle', 'zh', 'm=battle&b=eastern-front-ww2&s=2'],
    ['battle.en', 'en', 'm=battle&b=eastern-front-ww2&s=2'],
  ];
  for (const [name, lang, hash] of shots) {
    const page = await open(lang, hash);
    await save(page, name);
    await page.close();
  }
  const intro = await open('zh', '', { enter: false });
  await intro.waitForTimeout(3500);
  await save(intro, 'intro');
  await intro.close();

  for (const [name, lang, place] of [['search', 'zh', '撒马尔罕'], ['search.en', 'en', 'samarkand']]) {
    const finder = await open(lang, 'y=1271');
    await finder.keyboard.press('/');
    await finder.locator('.finder input').fill(place);
    await finder.waitForTimeout(900);
    await save(finder, name);
    await finder.close();
  }

  // 识年：日期固定，题目随之固定；第二题落笔后揭晓的样子
  for (const [name, lang] of [['quiz', 'zh'], ['quiz.en', 'en']]) {
    const quiz = await browser.newPage({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: 1.25 });
    await quiz.clock.setFixedTime('2026-12-22T09:00:00');
    await quiz.goto(url(lang, 'quiz'));
    await quiz.click('.intro__enter:not([disabled])');
    for (let i = 0; i < 2; i++) await quiz.click('.quiz__lock');
    await quiz.waitForTimeout(5000);
    for (let i = 0; i < 46; i++) await quiz.locator('.quiz-scale input').press('PageUp');
    await quiz.click('.quiz__lock');
    await quiz.mouse.move(720, 300);
    await quiz.waitForTimeout(1500);
    await save(quiz, name);
    await quiz.close();
  }

  for (const [name, lang, who] of [['card', 'zh', 'li-bai'], ['card.en', 'en', 'marco-polo']]) {
    const share = await open(lang, `m=figure&f=${who}`, { site: LIVE });
    await share.click('.map-controls button:last-child');
    const card = share.locator('.share__card img');
    await card.waitFor({ timeout: 30000 });
    const bytes = await card.evaluate(async (el) => Array.from(new Uint8Array(await (await fetch(el.src)).arrayBuffer())));
    await sharp(Buffer.from(bytes)).resize({ width: 900 }).webp({ quality: 84, effort: 6 }).toFile(`${OUT}/${name}.webp`);
    console.log(name);
    await share.close();
  }

  for (const [name, lang] of [['mobile', 'zh'], ['mobile.en', 'en']]) {
    const phone = await open(lang, 'm=figure&f=zhang-qian&s=6', { width: 390, height: 844, scale: 2, isMobile: true, hasTouch: true });
    await save(phone, name);
    await phone.close();
  }
}

if (on('og')) {
  // 分享题图：地图铺底，左侧题名。社交平台多不认 WebP，存成 JPEG
  const page = await open('en', 'm=figure&f=marco-polo&s=24', { width: 1500, height: 788, scale: 1.6 });
  await page.addStyleTag({
    content: `.title-seal,.year-banner,.mode-tabs,.scroll-panel,.map-controls,.timeline,.route-head__caption,[class^="timeline"]{visibility:hidden!important}
    .og{position:fixed;inset:0;z-index:200;display:flex;flex-direction:column;justify-content:center;padding:0 0 0 76px;background:linear-gradient(90deg,rgba(244,236,219,.97) 0,rgba(244,236,219,.93) 34%,rgba(244,236,219,0) 62%)}
    .og b{font:400 138px/1 var(--font-brush);color:#151412;letter-spacing:.06em}
    .og i{font:600 54px/1.3 var(--font-latin);color:#2b2925;margin-top:14px}
    .og p{font:500 30px/1.45 var(--font-latin);color:#4a4640;margin:20px 0 0;width:560px}
    .og i span{display:inline-grid;vertical-align:-10px;margin-left:22px;width:50px;height:50px;font:400 20px/1 var(--font-brush);writing-mode:vertical-rl}`,
  });
  await page.evaluate(() => {
    const el = document.createElement('div');
    el.className = 'og';
    el.innerHTML = '<b>山河墨史</b><i>Shanhe Ink Atlas<span class="seal">千秋</span></i><p>5,000 years of empires, turning points and great journeys, painted in ink.</p>';
    document.body.append(el);
  });
  await page.waitForTimeout(800);
  await sharp(await page.screenshot()).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 84, mozjpeg: true }).toFile('public/og.jpg');
  console.log('og');
  await page.close();
}

if (on('demo')) {
  const [W, H, FPS, OUT_W] = [1440, 810, 12, 960];
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.clock.install();
  await page.goto(url('en', ''));
  await page.waitForSelector('.intro__enter:not([disabled])');
  // 此后时钟只由脚本推进；CSS 动效不受它管，按截图的大致耗时放慢
  await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 200);
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Animation.enable');
  await cdp.send('Animation.setPlaybackRate', { playbackRate: 0.35 });
  const frames = [];
  const roll = async (seconds) => {
    for (let i = 0; i < seconds * FPS; i++) {
      await page.clock.runFor(Math.round(1000 / FPS));
      frames.push(await sharp(await page.screenshot({ type: 'png' })).resize({ width: OUT_W }).png({ compressionLevel: 1 }).toBuffer());
    }
  };
  // 后台线程按真实时间作画：时钟几乎停住，等画稿备好再起拍
  const ready = async (ms = 1500) => {
    for (let i = 0; i < ms / 100; i++) {
      await page.clock.runFor(4);
      await new Promise((r) => setTimeout(r, 100));
    }
  };
  await roll(0.8);
  await page.click('.intro__enter');
  await ready();
  await roll(4);
  await page.locator('.mode-tabs__tab').nth(1).click();
  await roll(0.6);
  for (const name of ['Rome', 'Mongol', 'Ottoman']) {
    await page.locator('.country-list__item', { hasText: name }).first().click();
    await ready();
    await roll(2.8);
  }
  await page.evaluate(() => (location.hash = 'm=figure&f=zheng-he&s=4'));
  await ready();
  await roll(1.8);
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press('ArrowRight');
    await roll(2);
  }
  const anim = await sharp(frames, { join: { animated: true } }).webp({ quality: 60, effort: 5, delay: frames.map(() => Math.round(1000 / FPS)), loop: 0 }).toBuffer();
  fs.writeFileSync(`${OUT}/demo.webp`, anim);
  console.log(`demo ${frames.length} 帧 ${(anim.length / 1e6).toFixed(1)} MB`);
  await page.close();
}

await browser.close();
await server.close();
