// 播放、停驻与跳转的回归测试：每一条都对应一次真实出过的差错
import { expect, test, type Page } from '@playwright/test';

async function open(page: Page, hash: string, setup?: () => Promise<unknown>) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await setup?.();
  await page.goto(`/?lang=zh#${hash}`);
  await page.locator('.intro__enter:not([disabled])').click();
  await expect(page.locator('.intro')).toHaveCount(0);
  return errors;
}

const year = (page: Page) => page.locator('.year-banner__num');
const title = (page: Page) => page.locator('.event-card .panel-title');

test('鼠标停在卡片上时，“继续前行”照样往前走', async ({ page }) => {
  const errors = await open(page, 'r=t:silk-road');
  await expect(title(page)).toBeVisible();
  const first = await title(page).textContent();
  await page.locator('.event-card').hover();
  await expect(page.locator('.tour-hold')).toHaveClass(/is-paused/);
  await page.locator('.tour-hold .ink-button').click();
  await expect(title(page)).not.toHaveText(first!, { timeout: 12_000 });
  expect(errors).toEqual([]);
});

test('疆域：播放与方向键从眼前的年代接着走，到头后从第一代重来', async ({ page }) => {
  const errors = await open(page, 'm=territory&l=rome&y=117');
  await expect(year(page)).toHaveText('117');
  await page.keyboard.press('ArrowRight');
  await expect(year(page)).toHaveText('200');
  await page.keyboard.press('ArrowLeft');
  await expect(year(page)).toHaveText('100');
  await page.locator('.country-card__periods button').last().click();
  await expect(year(page)).toHaveText('1400');
  await page.locator('.country-card__play').click();
  await expect(year(page)).toHaveText('500');
  expect(errors).toEqual([]);
});

test('走过一条路线之后，分享与刷新的是眼前的画面', async ({ page }) => {
  const errors = await open(page, 'r=t:silk-road');
  await expect(title(page)).toBeVisible();
  await page.keyboard.press('Space');
  await page.keyboard.press('Escape');
  await expect(page.locator('.event-card')).toHaveCount(0);
  await expect(page).toHaveURL(/#y=-?\d+$/);
  expect(errors).toEqual([]);
});

test('手动翻页时合上卡片，导览继续往前走', async ({ page }) => {
  const errors = await open(page, 'r=t:silk-road', () => page.addInitScript(() => localStorage.setItem('shanhe.prefs', JSON.stringify({ tourManual: true }))));
  await expect(title(page)).toBeVisible();
  const first = await title(page).textContent();
  await page.keyboard.press('Escape');
  await expect(title(page)).toBeVisible({ timeout: 12_000 });
  await expect(title(page)).not.toHaveText(first!);
  expect(errors).toEqual([]);
});

test('疆域模式下点时间轴上的大事，卡片随即展开', async ({ page }) => {
  const errors = await open(page, 'm=territory&l=rome&y=117');
  await page.locator('.timeline__event[aria-label*="君士坦丁堡陷落"]').dispatchEvent('click');
  await expect(title(page)).toHaveText('君士坦丁堡陷落');
  await expect(year(page)).toHaveText('1453');
  expect(errors).toEqual([]);
});

test('大事卡上的人物：年份与行迹一起切过去', async ({ page }) => {
  const errors = await open(page, 'e=yuan-founding');
  await page.locator('.event-card__figures .chip').first().click();
  await expect(page.locator('.figure-card .panel-title')).toBeVisible();
  const first = (await page.locator('.figure-card__route li .figure-card__year').first().textContent())!;
  await expect(year(page)).toHaveText(first);
  expect(errors).toEqual([]);
});

test('疆域切片一时取不到：网络恢复后自己补上', async ({ page }) => {
  let block = false;
  await page.route(/borders\/.*1279/, (r) => (block ? r.abort() : r.continue()));
  const errors = await open(page, 'm=territory&l=china&y=800');
  await expect(page.locator('.country-card__now')).toContainText('唐');
  block = true;
  await page.evaluate(() => (location.hash = 'm=territory&l=china&y=1279'));
  await expect(year(page)).toHaveText('1279');
  await page.waitForTimeout(1500);
  await expect(page.locator('.country-card__now')).toContainText('唐');
  block = false;
  await expect(page.locator('.country-card__now')).toContainText('元', { timeout: 15_000 });
  expect(errors).toEqual([]);
});

test('开篇时底图取不到：说明缘由，给出重试', async ({ page }) => {
  await page.route(/borders\/index\.json/, (r) => r.abort());
  await page.goto('/?lang=en');
  await expect(page.locator('.intro__stats')).toContainText('could not be loaded', { timeout: 20_000 });
  await page.unroute(/borders\/index\.json/);
  await page.getByRole('button', { name: 'Retry' }).click();
  await expect(page.locator('.intro__enter:not([disabled])')).toHaveText('Enter', { timeout: 20_000 });
});
