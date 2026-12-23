// 面板、对话框与时间轴的回归测试：每一条都对应一次真实出过的差错
import { expect, test, type Page } from '@playwright/test';

async function open(page: Page, hash: string) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`/?lang=zh#${hash}`);
  await page.locator('.intro__enter:not([disabled])').click();
  await expect(page.locator('.intro')).toHaveCount(0);
  return errors;
}

const year = (page: Page) => page.locator('.year-banner__num');

// 元素左右都在屏幕之内
async function insideScreen(page: Page, selector: string) {
  const box = (await page.locator(selector).first().boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  return box;
}

test('按需下载的界面取不到时，给出说明，其余照常', async ({ page }) => {
  const errors = await open(page, 'm=territory&l=rome&y=117');
  await page.route(/FilmSheet/, (r) => r.abort());
  await page.getByRole('button', { name: '录成短片' }).click();
  await expect(page.locator('.part-failed')).toBeVisible();
  await expect(page.locator('.map-view')).toBeVisible();
  await page.unroute(/FilmSheet/);
  await page.locator('.part-failed .ink-button--ghost').click();
  await expect(page.locator('.part-failed')).toHaveCount(0);
  await expect(year(page)).toHaveText('117');
  expect(errors).toEqual([]);
});

test('点过对话框里的空处，Esc 仍能合上', async ({ page }) => {
  const errors = await open(page, 'e=apollo-11');
  await page.keyboard.press('/');
  await page.locator('.finder input').fill('唐朝');
  await page.locator('.finder__group').first().click();
  // 焦点回到输入框，方向键与回车照旧可用
  await expect(page.locator('.finder input')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('.finder')).toHaveCount(0);
  await page.locator('.map-controls button[title*="分享"]').click();
  await page.locator('.share h2').click();
  await page.keyboard.press('Escape');
  await expect(page.locator('.share')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('时间轴：按在印记上拖动即拖年份，单击照样打开大事，右键不动', async ({ page }) => {
  const errors = await open(page, 'e=apollo-11');
  await expect(year(page)).toHaveText('1969');
  const mark = (await page.locator('.timeline__event[aria-label*="阿波罗11号"]').boundingBox())!;
  const [x, y] = [mark.x + mark.width / 2, mark.y + mark.height / 2];
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 200, y, { steps: 6 });
  await page.mouse.up();
  const dragged = Number(await year(page).textContent());
  expect(dragged).toBeLessThan(1960);

  const track = (await page.locator('.timeline__track').boundingBox())!;
  await page.mouse.click(track.x + track.width * 0.3, track.y + 4, { button: 'right' });
  await expect(year(page)).toHaveText(String(dragged));
  await page.keyboard.press('Escape');
  await page.mouse.click(x, y);
  await expect(page.locator('.event-card .panel-title')).toBeVisible();
  expect(errors).toEqual([]);
});

test('放大看图时导览停住，合上后接着走', async ({ page }) => {
  const errors = await open(page, 'r=t:silk-road');
  await page.getByRole('radio').last().click();
  const title = page.locator('.event-card .panel-title');
  const first = await title.textContent();
  await page.locator('.panel-figure__open').click();
  await expect(page.locator('.lightbox')).toBeVisible();
  await page.mouse.move(5, 5);
  await page.waitForTimeout(16_000);
  await expect(page.locator('.lightbox')).toBeVisible();
  await expect(title).toHaveText(first!);
  await page.keyboard.press('Escape');
  await page.mouse.move(5, 5);
  await expect(title).not.toHaveText(first!, { timeout: 25_000 });
  expect(errors).toEqual([]);
});

test('国别菜单在平板与小笔记本上不出屏幕', async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 1000 });
  await open(page, 'y=1405');
  for (const width of [820, 1024, 1240, 1300]) {
    await page.setViewportSize({ width, height: 800 });
    await page.locator('.year-banner .chrono__button').click();
    await insideScreen(page, '.year-banner .chrono__menu');
    await page.locator('.year-banner .chrono__button').click();
  }
});

test('手机上战地纪事的卡片不出屏幕', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  const errors = await open(page, 'm=battle&b=eastern-front-ww2&s=2');
  const seals = page.locator('.battle-site__seal');
  await expect(seals.first()).toBeVisible();
  // 等镜头停稳
  await page.waitForTimeout(3000);
  for (let i = 0; i < (await seals.count()); i++) {
    await seals.nth(i).dispatchEvent('click');
    await expect(async () => void (await insideScreen(page, '.battle-site__card'))).toPass({ timeout: 5000 });
  }
  expect(errors).toEqual([]);
});

test('横放的手机上，分享画片看得清', async ({ page }) => {
  await page.setViewportSize({ width: 740, height: 360 });
  await open(page, 'e=apollo-11');
  await page.locator('.map-controls button[title*="分享"]').click();
  expect((await insideScreen(page, '.share__card')).width).toBeGreaterThan(180);
});

test('不许写剪贴板时，嵌入代码放进框里选中', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: undefined });
    document.execCommand = () => false;
  });
  await open(page, 'e=apollo-11');
  await page.locator('.map-controls button[title*="分享"]').click();
  await page.getByRole('button', { name: '嵌入' }).click();
  await expect(page.locator('.share__link')).toHaveValue(/^<iframe /);
  await expect(page.locator('.share__link')).toBeFocused();
});

test('换语言后，标签页标题仍是眼前的条目', async ({ page }) => {
  await open(page, 'e=apollo-11');
  await expect(page).toHaveTitle(/阿波罗/);
  await page.locator('.lang-seal, [aria-label*="English"]').first().click();
  await expect(page).toHaveTitle(/^Apollo 11/);
});

test('条目网页：跨公元前后的生卒年写明公元', async ({ request }) => {
  const html = await (await request.get('/zh/figure/augustus/')).text();
  expect(html).toContain('公元前63—公元14年');
});

test('数据说明中英文都打得开，校勘逐条列出，不露代码', async ({ page }) => {
  for (const [lang, name] of [['en', 'Palestine'], ['zh', '岭南']]) {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('about:blank');
    await page.goto(`/?lang=${lang}#y=1405`);
    await page.locator('.intro__enter:not([disabled])').click();
    await expect(page.locator('.intro')).toHaveCount(0);
    await page.locator('.mode-tabs__tools button').last().click();
    const rows = page.locator('table tbody tr');
    await expect(rows.filter({ hasText: name }).first()).toBeVisible();
    const text = (await rows.allInnerTexts()).join('\n');
    expect(text).not.toContain('undefined');
    // 窄屏里理由也看得到，且不横向越界
    await page.setViewportSize({ width: 360, height: 740 });
    await expect(rows.first().locator('td').nth(3)).toBeVisible();
    expect(await page.locator('.notes__sheet').evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);
    await page.setViewportSize({ width: 1280, height: 800 });
    // 处理方式一栏都有译名，不露 draw、splitByLine 之类的代码
    const ops = new Set(await rows.locator('td:nth-child(2)').allInnerTexts());
    for (const op of ops) expect(op).toMatch(lang === 'en' ? /^[A-Z][a-z]+$/ : /^[\u4e00-\u9fff]+$/);
    if (lang === 'en') expect(text).not.toMatch(/[\u4e00-\u9fff]/);
    expect(errors).toEqual([]);
  }
});

test('界面某处出错时有说明与重新载入，不是一张白纸', async ({ page }) => {
  await page.route(/corrections\.json/, (r) => r.fulfill({ json: [{ year: 100, op: 'merge', target: null, result: 'Han', note: '', noteEn: '', source: '' }] }));
  await page.goto('/?lang=en#e=apollo-11');
  await page.locator('.intro__enter:not([disabled])').click();
  await expect(page.locator('.intro')).toHaveCount(0);
  await page.locator('.mode-tabs__tools button').last().click();
  await expect(page.locator('.part-failed')).toBeVisible();
  await page.unroute(/corrections\.json/);
  await page.locator('.part-failed button').click();
  await expect(page.locator('.intro__enter')).toBeVisible();
  await expect(page).toHaveURL(/apollo-11/);
});

test('标注：后台线程写的字与主线程写的逐像素相同', async ({ browser }) => {
  // 依次走过几个年代：后台线程里，先用过的字号要能接上后到的字体分片
  const YEARS = [-5000, -200, 750, 1405, 1914, 2010];
  const read = async (query: string) => {
    const page = await browser.newPage({ viewport: { width: 1200, height: 760 } });
    await page.goto(`/?lang=zh${query}#y=${YEARS[0]}`);
    await page.locator('.intro__enter:not([disabled])').click();
    await expect(page.locator('.intro')).toHaveCount(0);
    const marks: string[] = [];
    for (const y of YEARS) {
      await page.evaluate((y) => void (location.hash = `y=${y}`), y);
      await page.waitForTimeout(1800);
      marks.push(
        await page.evaluate(() => {
          const sheet = [...document.querySelectorAll<HTMLCanvasElement>('.map-sheet--labels')].find((c) => c.style.visibility === 'visible' && c.style.opacity === '1');
          if (!sheet) return '没有标注';
          const copy = document.createElement('canvas');
          copy.width = sheet.width;
          copy.height = sheet.height;
          copy.getContext('2d')!.drawImage(sheet, 0, 0);
          return copy.toDataURL();
        }),
      );
    }
    await page.close();
    return marks;
  };
  const [behind, inline] = [await read(''), await read('&worker=0')];
  expect(new Set(behind).size).toBe(YEARS.length);
  behind.forEach((mark, i) => expect(mark === inline[i], `${YEARS[i]} 年的标注应当一致`).toBe(true));
});

test('直接打开某一站：排版稳定后，这一站仍在挂轴上方；读者动手后不再跟', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const errors = await open(page, 'f=xuanzang&s=13');
  const offset = () =>
    page.evaluate(() => {
      const el = document.querySelector('.figure-card__route .is-current')!;
      return el.getBoundingClientRect().top - el.closest('.scroll-panel__paper')!.getBoundingClientRect().top;
    });
  const handle = page.locator('.scroll-panel--right .scroll-panel__handle');
  await expect.poll(offset).toBeLessThan(70);
  // 收拢再展开，上文重新排版，这一站不被推走
  await handle.click();
  await handle.click();
  await page.waitForTimeout(800);
  expect(await offset()).toBeLessThan(70);
  expect(await offset()).toBeGreaterThan(40);
  // 读者自己翻到开头之后，再有排版变化也不拉回去
  await page.locator('.scroll-panel--right .scroll-panel__paper').evaluate((box) => {
    box.dispatchEvent(new Event('touchmove'));
    box.scrollTop = 0;
  });
  await page.setViewportSize({ width: 412, height: 844 });
  await page.waitForTimeout(800);
  expect(await page.locator('.scroll-panel--right .scroll-panel__paper').evaluate((box) => box.scrollTop)).toBe(0);
  expect(errors).toEqual([]);
});
