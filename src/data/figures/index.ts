// 历史人物及其生平行迹，按时代分文件存放；撰写约定见 docs/content-guide.md
import type { Figure } from '../../types.ts';
import { FIGURES_ANTIQUITY } from './f1_antiquity.ts';
import { FIGURES_CLASSICAL } from './f2_classical.ts';
import { FIGURES_MEDIEVAL } from './f3_medieval.ts';
import { FIGURES_RENAISSANCE } from './f4_renaissance.ts';
import { FIGURES_ENLIGHTENMENT } from './f5_enlightenment.ts';
import { FIGURES_MODERN_ERA } from './f6_modern.ts';
import { FIGURES_TRAVELLERS } from './f7_travellers.ts';
import { FIGURES_MODERNS } from './f8_moderns.ts';
import { FIGURES_ASIA } from './f9_asia.ts';
import { FIGURES_WORLD } from './f10_world.ts';

export const FIGURES: Figure[] = [
  ...FIGURES_ANTIQUITY,
  ...FIGURES_CLASSICAL,
  ...FIGURES_MEDIEVAL,
  ...FIGURES_RENAISSANCE,
  ...FIGURES_ENLIGHTENMENT,
  ...FIGURES_MODERN_ERA,
  ...FIGURES_TRAVELLERS,
  ...FIGURES_MODERNS,
  ...FIGURES_ASIA,
  ...FIGURES_WORLD,
].sort((a, b) => a.birth - b.birth);

export const FIGURE_BY_ID = new Map(FIGURES.map((f) => [f.id, f]));
