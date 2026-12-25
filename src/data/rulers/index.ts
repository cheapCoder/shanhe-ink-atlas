// 在位君主与国家元首，按国家谱系分组；查询某年的在位者见 ../reigns.ts
import type { Reign } from '../../types.ts';
import { RULERS_CHINA } from './china.ts';
import { RULERS_ASIA } from './asia.ts';
import { RULERS_WEST_ASIA_AFRICA } from './west_asia_africa.ts';
import { RULERS_EUROPE_WEST } from './europe_west.ts';
import { RULERS_EUROPE_CENTRAL_EAST } from './europe_central_east.ts';
import { RULERS_AMERICAS } from './americas.ts';

export const RULERS: Record<string, Reign[]> = { ...RULERS_CHINA, ...RULERS_ASIA, ...RULERS_WEST_ASIA_AFRICA, ...RULERS_EUROPE_WEST, ...RULERS_EUROPE_CENTRAL_EAST, ...RULERS_AMERICAS };
