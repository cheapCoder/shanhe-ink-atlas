import { existsSync } from 'node:fs';
import { defineConfig } from '@playwright/test';

// 本地若已有现成的 Chromium 就直接用，否则用 `npx playwright install chromium` 装的那一份
const local = process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium';

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 60_000,
  fullyParallel: true,
  workers: process.env.CI ? 2 : undefined,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://127.0.0.1:4199',
    trace: 'on-first-retry',
    launchOptions: existsSync(local) ? { executablePath: local } : {},
  },
  // 主要测生产构建：长文分包、字体切片都只在构建时发生；另起开发服务器，确认 npm run dev 也打得开
  webServer: [
    { command: 'npx vite preview --port 4199 --host 127.0.0.1', url: 'http://127.0.0.1:4199', reuseExistingServer: !process.env.CI },
    { command: 'npx vite --port 4198 --strictPort --host 127.0.0.1', url: 'http://127.0.0.1:4198', reuseExistingServer: !process.env.CI },
  ],
});
