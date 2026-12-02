// 战役与战线变迁，一场战役一个文件；撰写约定见 docs/content-guide.md。
// 战线是依据所列资料绘出的示意线，只经过有据可查的城镇与河流，不代表精确的阵地位置
import type { Battle } from '../../types.ts';
import { CHU_HAN } from './chu_han.ts';
import { EASTERN_FRONT } from './eastern_front.ts';
import { KOREAN_WAR } from './korea.ts';
import { WESTERN_FRONT } from './western_front.ts';

export const BATTLES: Battle[] = [CHU_HAN, WESTERN_FRONT, EASTERN_FRONT, KOREAN_WAR].sort((a: Battle, b: Battle) => a.from - b.from);

export const BATTLE_BY_ID = new Map(BATTLES.map((b) => [b.id, b]));
