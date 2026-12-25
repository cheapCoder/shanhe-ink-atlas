// 逐条点开全部大事、国家、人物、战役、名城与古道：面板都出得来，没有露出 undefined，英文界面没有漏译
import { expect, test } from '@playwright/test';
import { CITIES } from '../../src/data/cities/index.ts';
import { CORRIDORS } from '../../src/data/corridors/index.ts';

const PLACES = [...CITIES.map((c) => `c=${c.id}`), ...CORRIDORS.map((c) => `w=${c.id}`)];

for (const lang of ['zh', 'en'] as const)
  test(`全部条目都打得开（${lang}）`, async ({ page }) => {
    test.setTimeout(240_000);
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(`/?lang=${lang}#y=1405`);
    await page.locator('.intro__enter:not([disabled])').click();
    await expect(page.locator('.intro')).toHaveCount(0);
    // 长文随后才到
    await page.waitForLoadState('networkidle');
    const { opened, bad } = await page.evaluate(async ([en, places]) => {
      const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const bad: string[] = [];
      let opened = 0;
      const check = (name: string, root: string) => {
        opened++;
        const panel = document.querySelector(root)?.cloneNode(true) as HTMLElement | undefined;
        if (!panel) return void bad.push(`${name}：没有面板`);
        // 另一种语言的副题、印文与图片作者的署名本来就可以有汉字
        panel.querySelectorAll('.panel-subtitle, .seal, .ink-sprite, figcaption, .figure-card__credit').forEach((x) => x.remove());
        const text = panel.textContent ?? '';
        const wrong = text.match(/.{0,20}(undefined|NaN|\[object).{0,10}/) ?? (en ? text.match(/.{0,20}[\u4e00-\u9fff，。、；：].{0,10}/) : null);
        if (wrong) bad.push(`${name}：${wrong[0]}`);
      };
      for (const mark of document.querySelectorAll<HTMLButtonElement>('.timeline__event')) {
        mark.click();
        await frame();
        check(mark.title, '.event-card');
      }
      for (const [tab, root] of [[1, '.country-card'], [2, '.figure-card'], [3, '.battle-card']] as const) {
        document.querySelectorAll<HTMLButtonElement>('.mode-tabs__tab')[tab].click();
        await frame();
        const items = () => document.querySelectorAll<HTMLButtonElement>('.scroll-panel--left li > button');
        for (let i = 0; i < items().length; i++) {
          const item = items()[i];
          item.click();
          await frame();
          await frame();
          check(item.textContent!.slice(0, 30), root);
        }
      }
      for (const hash of places) {
        window.location.hash = hash;
        await new Promise((r) => window.addEventListener('hashchange', r, { once: true }));
        await frame();
        check(hash, '.city-card');
      }
      return { opened, bad };
    }, [lang === 'en', PLACES] as const);
    expect(bad).toEqual([]);
    expect(opened).toBeGreaterThan(1000);
    expect(errors).toEqual([]);
  });
