// 疆域切片的底线：上游底图更新、重跑流水线之后，中国领土的归属不能退回原数据的画法
import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { geoContains } from 'd3-geo';
import { feature } from 'topojson-client';
import type { FeatureCollection, Geometry } from 'geojson';
import type { GeometryCollection, Topology } from 'topojson-specification';

const DIR = 'public/data/borders';
const read = <T>(file: string): T => JSON.parse(fs.readFileSync(`${DIR}/${file}`, 'utf8')) as T;

const MODERN = read<{ snapshots: { year: number; file: string }[] }>('index.json').snapshots.filter((s) => s.year >= 1912);

const PLACES: { name: string; at: [number, number]; since: number }[] = [
  { name: '北京', at: [116.4, 39.9], since: 1912 },
  { name: '沈阳', at: [123.43, 41.8], since: 1912 },
  { name: '哈尔滨', at: [126.64, 45.76], since: 1912 },
  { name: '乌鲁木齐', at: [87.6, 43.8], since: 1912 },
  { name: '拉萨', at: [91.13, 29.65], since: 1912 },
  { name: '达旺', at: [91.87, 27.59], since: 1912 },
  { name: '台北', at: [121.52, 25.04], since: 1945 },
];

describe('近现代切片', () => {
  it.each(MODERN)('$year 年：中国领土完整', ({ year, file }) => {
    const topo = read<Topology<{ polities: GeometryCollection<{ n: string }> }>>(file);
    const { features } = feature(topo, topo.objects.polities) as FeatureCollection<Geometry, { n: string }>;
    const china = features.filter((f) => f.properties.n === (year < 1949 ? 'Republic of China' : "People's Republic of China"));
    expect(china).toHaveLength(1);
    for (const p of PLACES) if (year >= p.since) expect(geoContains(china[0], p.at), `${p.name} ${year}`).toBe(true);
    if (year >= 1945) expect(features.some((f) => /Taiwan|Manchuria|Tibet|Xinjiang/.test(f.properties.n))).toBe(false);
  });
});
