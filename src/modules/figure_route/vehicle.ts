// 行进中的小像：陆上用人物自己的形象，渡海换成当时当地的船，乘飞机则换成飞艇或飞机
import type { Figure, SpriteKind } from '@/types';
import { atSea } from './geometry';

const EAST_ASIA = new Set(['china', 'korea', 'japan']);

// 走向第 i 站时所乘的船：东亚用中式帆船，别处依年代用桨帆船、三桅帆船、轮船；规律对不上的人物用 vessel 指定
export function vesselOf(f: Figure, i: number): SpriteKind {
  if (f.vessel) return f.vessel;
  const { year, coord } = f.route[i];
  const from = f.route[Math.max(0, i - 1)].coord;
  if (year >= 1855) return 'steamer';
  const east = EAST_ASIA.has(f.lineage ?? '') || (year < 1500 && Math.max(coord[0], from[0]) > 100);
  if (east) return 'ship';
  return year < 1400 ? 'galley' : 'galleon';
}

const aircraft = (year: number): SpriteKind => (year < 1937 ? 'airship' : 'plane');

// 行程走到第 step 站（可为小数）时的小像；停在站点上时，以船、飞机到达的仍画船与飞机
export function vehicleAt(f: Figure, step: number): SpriteKind {
  const at = Math.round(step);
  const resting = Math.abs(step - at) < 1e-3;
  const i = resting ? at : Math.min(f.route.length - 1, Math.ceil(step));
  if (f.route[i].air) return aircraft(f.route[i].year);
  if (resting) return f.sprite === 'ship' ? vesselOf(f, i) : f.sprite;
  if (atSea(f, step)) return vesselOf(f, i);
  return f.sprite === 'ship' ? 'walker' : f.sprite;
}
