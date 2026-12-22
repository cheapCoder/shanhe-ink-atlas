// 谱系查询：某切片年份的谱系成员、政权的高亮级别、家族色与疆域面积序列
import type { Lineage, LineageMember, Text } from '@/types';
import { DEPENDENT_PATTERNS, LINEAGES } from '@/data/lineages';
import { PIGMENTS } from '@/modules/map_view/engine/palette';

export type Level = 0 | 1 | 2;

export function memberAt(lineage: Lineage, snapshotYear: number): LineageMember | null {
  return lineage.members.find((m) => snapshotYear >= m.from && snapshotYear <= m.to) ?? null;
}

export function levelOf(lineage: Lineage, name: string, subj: string | undefined, snapshotYear: number): Level {
  const m = memberAt(lineage, snapshotYear);
  if (!m) return 0;
  if (m.names.includes(name)) return 1;
  if (m.related?.includes(name)) return 2;
  if (m.dependents) {
    if (subj && m.names.includes(subj)) return 2;
    if (DEPENDENT_PATTERNS[lineage.id]?.test(name)) return 2;
  }
  return 0;
}

const pigmentOf = (hex: string) => {
  const i = (PIGMENTS as readonly string[]).indexOf(hex);
  return i >= 0 ? i : null;
};

// 家族色：同一谱系的历代本体政权沿用同一颜料，便于在纵览中辨认延续
// 每张切片只把谱系过一遍，此后按名字查
const families = new Map<number, Map<string, number | null>>();

export function familyColor(name: string, snapshotYear: number): number | null {
  let colors = families.get(snapshotYear);
  if (!colors) {
    families.set(snapshotYear, (colors = new Map()));
    for (const l of LINEAGES) for (const n of memberAt(l, snapshotYear)?.names ?? []) if (!colors.has(n)) colors.set(n, pigmentOf(l.color));
  }
  return colors.get(name) ?? null;
}

export interface AreaPoint {
  year: number;
  core: number;
  related: number;
  label: Text;
}

export function areaSeries(lineage: Lineage, areas: Record<string, [number, number][]>, snapshotYears: number[]): AreaPoint[] {
  const at = (name: string, year: number) => areas[name]?.find(([y]) => y === year)?.[1] ?? 0;
  const points: AreaPoint[] = [];
  for (const year of snapshotYears) {
    const m = memberAt(lineage, year);
    if (!m) continue;
    const core = m.names.reduce((s, n) => s + at(n, year), 0);
    const related = (m.related ?? []).reduce((s, n) => s + at(n, year), 0);
    if (core > 0) points.push({ year, core, related, label: m.label });
  }
  return points;
}

// 选中一国时先看哪一年：另行指定的年代，否则为本体疆域最大的一年
export function bestYear(lineage: Lineage, areas: Record<string, [number, number][]>, snapshotYears: number[]): number | null {
  if (lineage.showcase !== undefined) return lineage.showcase;
  const peak = areaSeries(lineage, areas, snapshotYears).reduce<AreaPoint | null>((a, b) => (!a || b.core > a.core ? b : a), null);
  return peak ? peak.year : null;
}

export function lineageSpan(lineage: Lineage): [number, number] {
  return [lineage.members[0].from, lineage.members[lineage.members.length - 1].to];
}

// 谱系在现有切片中的全部时期（切片年份）
export function lineagePeriods(lineage: Lineage, snapshotYears: number[]): number[] {
  return snapshotYears.filter((y) => memberAt(lineage, y));
}

// 某一年处在第几个时期；早于第一个时期时为 -1
export const periodAt = (periods: number[], year: number): number => periods.filter((y) => y <= year).length - 1;
