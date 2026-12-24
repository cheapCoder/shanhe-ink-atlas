import { expect, test, type Page } from '@playwright/test';

// 展卷进入；途中任何未捕获的错误都算失败
async function open(page: Page, lang: 'zh' | 'en', hash = '', site = '') {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${site}/?lang=${lang}${hash && `#${hash}`}`);
  await page.locator('.intro__enter:not([disabled])').click();
  await expect(page.locator('.intro')).toHaveCount(0);
  return errors;
}

test('中文：导览自动开播，停在第一则大事上讲解', async ({ page }) => {
  const errors = await open(page, 'zh');
  await expect(page.locator('.event-card .panel-title')).toBeVisible({ timeout: 20_000 });
  // 长文按语言分包，此处确认已填回
  await expect(page.locator('.event-card .panel-text')).toContainText(/[一-鿿]{12,}/);
  await expect(page.locator('.timeline')).toBeVisible();
  expect(errors).toEqual([]);
});

test('英文链接：打开指定的大事，时间轴换成该国年表', async ({ page }) => {
  const errors = await open(page, 'en', 'e=qin-unification');
  await expect(page.locator('.event-card .panel-title')).toContainText('Qin');
  await expect(page.locator('.event-card .panel-text')).toContainText(/\w+ \w+ \w+/);
  await expect(page.locator('.timeline__whose')).toContainText('China');
  expect(errors).toEqual([]);
});

test('切换国家：朝代行、地址栏随之变化', async ({ page }) => {
  const errors = await open(page, 'zh', 'm=territory&l=rome&y=117');
  await expect(page.locator('.timeline__whose')).toContainText('罗马');
  await page.locator('.country-list__item', { hasText: '日本' }).click();
  await expect(page.locator('.timeline__whose')).toContainText('日本');
  await expect(page).toHaveURL(/l=japan/);
  expect(errors).toEqual([]);
});

test('人物行迹：逐站前行', async ({ page }) => {
  const errors = await open(page, 'zh', 'f=xuanzang&s=3');
  await expect(page.locator('.figure-card .panel-title')).toHaveText('玄奘');
  await page.keyboard.press('ArrowRight');
  await expect(page).toHaveURL(/f=xuanzang&s=4/);
  await expect(page.locator('.figure-card__route .is-current .station__text')).toBeVisible();
  expect(errors).toEqual([]);
});

test('检索：输入年份与人名都能直达', async ({ page }) => {
  const errors = await open(page, 'en', 'y=1000');
  await page.keyboard.press('/');
  await page.keyboard.type('genghis');
  await page.keyboard.press('Enter');
  await expect(page.locator('.figure-card .panel-title')).toHaveText('Genghis Khan');
  await page.keyboard.press('Control+k');
  await page.keyboard.type('44 BC');
  await page.keyboard.press('Enter');
  await expect(page.locator('.year-banner__num')).toHaveText('44');
  expect(errors).toEqual([]);
});

test('切换语言：内容与界面一起换', async ({ page }) => {
  const errors = await open(page, 'zh', 'e=apollo-11');
  await expect(page.locator('.event-card .panel-title')).toContainText('登月');
  await page.getByRole('button', { name: /English/i }).click();
  await expect(page.locator('.event-card .panel-title')).toContainText('Apollo');
  await expect(page.locator('.event-card .panel-text')).toContainText('Armstrong');
  expect(errors).toEqual([]);
});

test('世界图居中：英文默认大西洋，可改为太平洋并记住选择', async ({ page }) => {
  const errors = await open(page, 'en', 'm=figure&f=columbus&s=13');
  await page.getByRole('button', { name: 'Centre the map on the Pacific' }).click();
  await expect(page.getByRole('button', { name: 'Centre the map on the Atlantic' })).toBeVisible();
  await expect.poll(() => page.locator('.map-stack canvas').count()).toBeGreaterThan(0);
  expect(await page.evaluate(() => localStorage.getItem('shanhe.center'))).toBe('pacific');
  await expect(page.locator('.figure-card__route .is-current')).toContainText('Isabela');
  expect(errors).toEqual([]);
});

test('配图：点开放大，按 Esc 只合上图片', async ({ page }) => {
  const errors = await open(page, 'zh', 'e=qin-unification');
  await page.locator('.event-card .panel-figure__open').click();
  await expect(page.locator('.lightbox')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.lightbox')).toHaveCount(0);
  await expect(page.locator('.event-card')).toBeVisible();
  expect(errors).toEqual([]);
});

test('手机：标签、挂轴与导览选单都在屏内', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const errors = await open(page, 'zh', 'e=qin-unification');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  await page.locator('.tour-menu__button').click();
  const menu = await page.locator('.tour-menu__sheet').boundingBox();
  expect(menu!.x).toBeGreaterThanOrEqual(0);
  expect(menu!.x + menu!.width).toBeLessThanOrEqual(390);
  expect(errors).toEqual([]);
});

test('分享：画出画片，链接指向当前画面', async ({ page }) => {
  const errors = await open(page, 'zh', 'f=xuanzang&s=3');
  await expect(page.locator('.figure-card .panel-title')).toHaveText('玄奘');
  await page.getByRole('button', { name: '分享此刻的画面' }).click();
  await expect(page.locator('.share__link')).toHaveValue(/\/zh\/figure\/xuanzang\/#m=figure&f=xuanzang&s=3$/);
  const card = page.locator('.share__card img');
  await expect(card).toBeVisible({ timeout: 30_000 });
  expect(await card.evaluate((el: HTMLImageElement) => [el.naturalWidth, el.naturalHeight])).toEqual([2160, 2880]);
  await page.keyboard.press('Escape');
  await expect(page.locator('.share')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('固定网址：条目页自带标题与正文，打开即到所指条目', async ({ page, request }) => {
  const html = await (await request.get('/en/event/apollo-11/')).text();
  expect(html).toMatch(/<html lang="en">/);
  expect(html).toMatch(/<title>[^<]*Apollo[^<]*<\/title>/);
  expect(html).toContain('hreflang="zh-CN"');
  expect(html).toMatch(/<article class="boot">[\s\S]*Armstrong/);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/zh/nation/japan/');
  await expect(page.locator('.intro__entry h2')).toContainText('日本');
  await page.locator('.intro__enter:not([disabled])').click();
  await expect(page.locator('.timeline__whose')).toContainText('日本');
  await expect(page.locator('.year-banner__num')).toHaveText('1650');
  expect(errors).toEqual([]);
});

test('开发服务器：打得开，讲解与配图都在', async ({ page }) => {
  const errors = await open(page, 'zh', 'e=qin-unification', 'http://127.0.0.1:4198');
  await expect(page.locator('.event-card .panel-text')).toContainText(/[一-鿿]{12,}/);
  await expect(page.locator('.event-card figure img')).toBeVisible();
  expect(errors).toEqual([]);
});

test('识年：答题时不露年份，五题之后给出成绩，可去看某一年', async ({ page }) => {
  const errors = await open(page, 'en', 'quiz');
  await expect(page.locator('.quiz')).toBeVisible();
  await expect(page.locator('.timeline, .year-banner')).toHaveCount(0);
  await expect(page).toHaveURL(/#quiz$/);
  for (let i = 0; i < 5; i++) {
    await page.locator('.quiz-scale input').press('PageUp');
    await page.locator('.quiz__lock').click();
    await expect(page.locator('.quiz__score')).toHaveText(/^\+\d+$/);
    await page.locator('.quiz__lock').click();
  }
  await expect(page.locator('.quiz__total b')).toHaveText(/^\d+$/);
  await page.locator('.quiz__list button').first().click();
  await expect(page.locator('.year-banner__num')).toBeVisible();
  await expect(page).toHaveURL(/y=-?\d+/);
  expect(errors).toEqual([]);
});

test('嵌入模式：不经开篇，滚轮留给所在网页，点题名去往完整地图', async ({ page, context }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.setViewportSize({ width: 1000, height: 560 });
  await page.goto('/?lang=en&embed=1#m=territory&l=rome&y=117');
  await expect(page.locator('.timeline__whose')).toContainText('Rome', { timeout: 20_000 });
  await expect(page.locator('.intro, .mode-tabs, .scroll-panel--left')).toHaveCount(0);
  await expect(page.locator('.year-banner__num')).toHaveText('117');
  await page.mouse.move(300, 300);
  await page.mouse.wheel(0, 200);
  await expect(page.locator('.embed-hint')).toHaveClass(/is-on/);
  const [full] = await Promise.all([context.waitForEvent('page'), page.locator('.embed-bar').click()]);
  await expect(full).toHaveURL(/\/en\/nation\/rome\/#.*y=117/);
  expect(errors).toEqual([]);
});

test('疆域短片：能录起来，中途关掉不留痕迹', async ({ page }) => {
  const errors = await open(page, 'zh', 'm=territory&l=china&y=2010');
  await page.locator('.country-card__actions button').last().click();
  await expect(page.locator('.film__screen canvas.is-rolling')).toBeVisible({ timeout: 45000 });
  await page.keyboard.press('Escape');
  await expect(page.locator('.share')).toHaveCount(0);
  await expect(page.locator('.country-card__actions button').last()).toBeFocused();
  expect(errors).toEqual([]);
});
