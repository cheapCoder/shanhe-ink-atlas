// 交通与工程线，按水陆分文件存放
import type { Corridor } from '../../types.ts';
import { CORRIDORS_LAND } from './land.ts';
import { CORRIDORS_WATER } from './water.ts';

export const CORRIDORS: Corridor[] = [...CORRIDORS_LAND, ...CORRIDORS_WATER];

export const CORRIDOR_BY_ID = new Map(CORRIDORS.map((c) => [c.id, c]));
