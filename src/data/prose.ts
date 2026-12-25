// 讲解长文、配图信息与君主年表：生产构建里它们不在首屏代码之内（见 scripts/vite/content_split.ts），
// 按当前语言取来后填回内容数据，界面随之更新。开发模式下长文本就在数据里，只需取配图信息与年表
import { create } from 'zustand';
import type { Lang, Text } from '@/types';
import { EVENTS } from './events';
import { FIGURES } from './figures';
import { BATTLES } from './battles';
import { CITIES } from './cities';
import { CORRIDORS } from './corridors';
import { installMedia } from './media';
import { installRulers } from './reigns';

// 每个条目的长文依次为：大事 [简介]；人物 [简介, 各站讲解…]；战役 [简介, 战线依据, 各阶段讲解…]；名城、古道 [简介]
export type Prose = Record<'events' | 'figures' | 'battles' | 'cities' | 'corridors', Record<string, string[]>>;

const PACKS: Record<Lang, () => Promise<{ default: Prose }>> = {
  zh: () => import('virtual:prose/zh'),
  en: () => import('virtual:prose/en'),
};

const useVersion = create(() => ({ version: 0 }));
const pending = new Map<string, Promise<void>>();

function fill(lang: Lang, pack: Prose) {
  const put = (texts: (Text | undefined)[], from: string[] | undefined) => texts.forEach((x, i) => x && from && (x[lang] = from[i]));
  for (const e of EVENTS) put([e.summary], pack.events[e.id]);
  for (const f of FIGURES) put([f.summary, ...f.route.map((w) => w.detail)], pack.figures[f.id]);
  for (const b of BATTLES) put([b.summary, b.basis, ...b.phases.map((p) => p.detail)], pack.battles[b.id]);
  for (const c of CITIES) put([c.summary], pack.cities[c.id]);
  for (const c of CORRIDORS) put([c.summary], pack.corridors[c.id]);
}

const RETRY_MS = 6000;

// 每样只取一次；失败（断网等）时过一会儿再取
function once(key: string, job: () => Promise<void>): Promise<void> {
  const running = pending.get(key);
  if (running) return running;
  const p = job()
    .then(() => useVersion.setState((s) => ({ version: s.version + 1 })))
    .catch((err: unknown) => {
      pending.delete(key);
      console.warn(`[内容] ${key} 载入失败`, err);
      window.setTimeout(() => void once(key, job), RETRY_MS);
    });
  pending.set(key, p);
  return p;
}

export function loadProse(lang: Lang): Promise<unknown> {
  return Promise.all([
    import.meta.env.DEV ? undefined : once(`长文 ${lang}`, async () => fill(lang, (await PACKS[lang]()).default)),
    once('配图', async () => installMedia((await import('./generated/media.json')).default)),
    once('年表', async () => installRulers((await import('./rulers')).RULERS)),
  ]);
}

// 订阅长文、配图与年表的到达
export const useProseVersion = () => useVersion((s) => s.version);
