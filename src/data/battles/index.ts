// 战役与战线变迁，一场战役一个文件；撰写约定见 docs/content-guide.md。
// 战线是依据所列资料绘出的示意线，只经过有据可查的城镇与河流，不代表精确的阵地位置
import type { Battle } from '../../types.ts';
import { CHU_HAN } from './chu_han.ts';
import { EASTERN_FRONT } from './eastern_front.ts';
import { KOREAN_WAR } from './korea.ts';
import { LIBERATION_WAR } from './liberation_war.ts';
import { RED_CLIFFS } from './red_cliffs.ts';
import { RUSSIA_1812 } from './russia_1812.ts';
import { SECOND_PUNIC_WAR } from './second_punic_war.ts';
import { WAR_OF_RESISTANCE } from './war_of_resistance.ts';
import { WESTERN_FRONT } from './western_front.ts';

export const BATTLES: Battle[] = [SECOND_PUNIC_WAR, CHU_HAN, RED_CLIFFS, RUSSIA_1812, WESTERN_FRONT, EASTERN_FRONT, WAR_OF_RESISTANCE, LIBERATION_WAR, KOREAN_WAR].sort((a: Battle, b: Battle) => a.from - b.from);

export const BATTLE_BY_ID = new Map(BATTLES.map((b) => [b.id, b]));

// 一则大事出现在哪些战役里：战役本身对应这则大事时从第一阶段看起，作为某处战地纪事时从那一阶段看起
export function battlesOfEvent(eventId: string): { battle: Battle; phase: number }[] {
  const out: { battle: Battle; phase: number }[] = [];
  for (const battle of BATTLES) {
    if (battle.event === eventId) out.push({ battle, phase: 0 });
    else {
      const phase = battle.phases.findIndex((p) => p.sites?.some((s) => s.event === eventId));
      if (phase >= 0) out.push({ battle, phase });
    }
  }
  return out;
}
