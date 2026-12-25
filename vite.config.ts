import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import contentSplit from './scripts/vite/content_split.ts';
import inkFonts from './scripts/vite/fonts.ts';
import entryPages from './scripts/vite/pages.ts';

// 预处理数据的内容版本：写进数据文件的网址，使它们可以长期缓存
function dataVersion(): string {
  const root = fileURLToPath(new URL('./public/data', import.meta.url));
  const hash = createHash('sha256');
  for (const file of (readdirSync(root, { recursive: true }) as string[]).sort()) {
    const path = join(root, file);
    if (statSync(path).isFile()) hash.update(file).update(readFileSync(path));
  }
  return hash.digest('hex').slice(0, 10);
}

export default defineConfig({
  define: { 'import.meta.env.VITE_DATA_VERSION': JSON.stringify(dataVersion()) },
  plugins: [react(), contentSplit(), inkFonts(), entryPages()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: { port: 5173, host: '127.0.0.1' },
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        // 内容数据单独成块：改代码不改内容时，浏览器里已缓存的内容块不必重新下载
        manualChunks: (id) => (/src\/data\/(events|figures|battles|cities|corridors)\//.test(id) ? 'content' : undefined),
      },
    },
  },
});
