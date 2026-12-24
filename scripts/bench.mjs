// 性能测量：连续切换 10 个国家，量主线程的停顿与帧率。README“性能”一节的数字由此得出。
// 用法：npm run build && npm run preview，另开终端 npm run bench -- [网址] [处理器减速倍数，默认 4] [遍数，默认 3]
// 拿旧版本对比时，把旧版本构建好另起一个端口，换个网址再跑一次
import { chromium } from '@playwright/test';

const [url = 'http://localhost:4173/', slowdown = '4', rounds = '3'] = process.argv.slice(2);
const NATIONS = ['罗马', '中国', '波斯', '俄罗斯', '英国', '日本', '蒙古', '埃及', '美国', '印度'];
// 每次切换观察这么久：飞行、换画、标注淡入都在其中
const WATCH_MS = 3500;

async function round(browser) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 860 } });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Performance.enable');
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: Number(slowdown) });
  const busy = async () => (await cdp.send('Performance.getMetrics')).metrics.find((m) => m.name === 'TaskDuration').value * 1000;
  await page.addInitScript(() => {
    window.__long = [];
    new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__long.push(e.duration))).observe({ type: 'longtask', buffered: true });
  });
  await page.goto(`${url}?lang=zh`);
  await page.locator('.intro__enter:not([disabled])').click({ timeout: 60000 });
  await page.waitForTimeout(1500);
  await page.keyboard.press('Space');
  await page.locator('.mode-tabs button', { hasText: '疆域' }).click();
  await page.waitForTimeout(4000);
  const total = { 长任务: 0, 阻塞: 0, 占用: 0, 帧: 0 };
  for (const name of NATIONS) {
    const before = await busy();
    const seen = await page.evaluate(
      async ([name, watch]) => {
        const button = [...document.querySelectorAll('button')].find((b) => b.innerText.trim().startsWith(name));
        window.__long.length = 0;
        const start = performance.now();
        button.click();
        let frames = 0;
        await new Promise((resolve) => {
          const step = () => (frames++, performance.now() - start < watch ? requestAnimationFrame(step) : resolve());
          requestAnimationFrame(step);
        });
        await new Promise((r) => setTimeout(r, 100));
        return { frames, long: [...window.__long] };
      },
      [name, WATCH_MS],
    );
    total.占用 += (await busy()) - before;
    total.帧 += seen.frames;
    total.长任务 += seen.long.length;
    // 阻塞时间：每个长任务超出 50 毫秒的部分，与 Lighthouse 的 Total Blocking Time 同一算法
    total.阻塞 += seen.long.reduce((a, d) => a + d - 50, 0);
  }
  await page.close();
  const n = NATIONS.length;
  return { 长任务: total.长任务 / n, 阻塞毫秒: total.阻塞 / n, 主线程毫秒: total.占用 / n, 帧率: total.帧 / n / (WATCH_MS / 1000) };
}

const browser = await chromium.launch();
const results = [];
for (let i = 0; i < Number(rounds); i++) results.push(await round(browser));
await browser.close();
const mean = Object.fromEntries(Object.keys(results[0]).map((k) => [k, results.reduce((a, r) => a + r[k], 0) / results.length]));
const show = (r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, Number(v.toFixed(1))]));
console.log(`${url} 处理器减速 ${slowdown} 倍，每次切换：`);
console.table({ ...results.map(show), 平均: show(mean) });
