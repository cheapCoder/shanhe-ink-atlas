// 名城、古道与顶部年号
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
const title = (page: Page) => page.locator('.city-card .panel-title');

test('名城：城名随年代而变，可去往都城时段、此地大事与到过此地的人物', async ({ page }) => {
  const errors = await open(page, 'c=istanbul&y=750');
  await expect(title(page)).toHaveText('君士坦丁堡');
  await expect(page.locator('.city-card .panel-text')).toContainText('博斯普鲁斯');
  await page.locator('.city-card__rows button', { hasText: '拜占庭' }).first().click();
  await expect(year(page)).toHaveText('667');
  await expect(title(page)).toHaveText('拜占庭');
  expect(page.url()).toContain('c=istanbul');
  await page.locator('.city-card__rows button', { hasText: '君士坦丁堡陷落' }).click();
  await expect(page.locator('.event-card .panel-title')).toHaveText('君士坦丁堡陷落');
  await expect(year(page)).toHaveText('1453');
  await page.locator('.event-card__city').click();
  await expect(title(page)).toHaveText('君士坦丁堡');
  await page.keyboard.press('Escape');
  await expect(page.locator('.city-card')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('名城：今名写在古名旁，两者相同就不写', async ({ page }) => {
  await open(page, 'c=xian&y=750');
  await expect(page.locator('.city-card .panel-subtitle')).toContainText('今 西安');
  await page.goto('/?lang=zh#c=beijing&y=1420');
  await expect(title(page)).toHaveText('北京');
  await expect(page.locator('.city-card .panel-subtitle')).toHaveText('Beijing');
});

test('古道：点开看开通之年，检索得到', async ({ page }) => {
  const errors = await open(page, 'w=silk-road');
  await expect(title(page)).toHaveText('丝绸之路');
  await expect(year(page)).toHaveText('130');
  await page.keyboard.press('/');
  await page.locator('.finder input').fill('西伯利亚大铁路');
  await page.locator('.finder__hit').first().click();
  await expect(title(page)).toHaveText('西伯利亚大铁路');
  expect(errors).toEqual([]);
});

test('地图上点得中名城；图层关掉后点不中，刷新仍关着', async ({ page }) => {
  await open(page, 'c=xian&y=750');
  await page.locator('.scroll-panel__close').click();
  await expect(page.locator('.city-card')).toHaveCount(0);
  await page.waitForTimeout(2500);
  // 从城名到都城朱圈，光标在可点处变成手形
  const size = page.viewportSize()!;
  const spot = async () => {
    for (let y = size.height * 0.3; y < size.height * 0.7; y += 7) {
      for (let x = size.width * 0.25; x < size.width * 0.6; x += 24) {
        await page.mouse.move(x, y);
        if (await page.locator('.map-canvas--fx').evaluate((e) => (e as HTMLElement).style.cursor === 'pointer')) return [x, y] as const;
      }
    }
    return null;
  };
  const at = (await spot())!;
  expect(at).not.toBeNull();
  await page.mouse.click(...at);
  await expect(page.locator('.city-card')).toBeVisible();
  await page.locator('.scroll-panel__close').click();
  for (const name of ['隐去名城', '隐去古道、长城与运河']) await page.getByRole('button', { name }).click();
  await page.waitForTimeout(500);
  await page.mouse.click(...at);
  await expect(page.locator('.city-card')).toHaveCount(0);
  await page.reload();
  await page.locator('.intro__enter:not([disabled])').click();
  await expect(page.getByRole('button', { name: '标出名城' })).toHaveAttribute('aria-pressed', 'false');
});

test('顶部写明在位者与年号；答题时不露城名', async ({ page }) => {
  await open(page, 'y=750');
  await expect(page.locator('.year-banner__reign')).toHaveText('唐玄宗 · 天宝九年');
  await page.goto('about:blank');
  await open(page, 'quiz');
  await expect(page.locator('.year-banner__reign')).toHaveCount(0);
  await expect(page.locator('.map-controls__layer')).toHaveCount(0);
});

test('名城与古道各有网页', async ({ request }) => {
  expect(await (await request.get('/zh/city/xian/')).text()).toContain('长安');
  expect(await (await request.get('/en/corridor/silk-road/')).text()).toContain('Silk Road');
});
