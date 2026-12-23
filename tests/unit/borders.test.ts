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
  { name: '阿克赛钦', at: [79.5, 35.2], since: 1912 },
  { name: '香港', at: [114.17, 22.4], since: 1912 },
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

  const holder = (year: number, at: [number, number]) => {
    const topo = read<Topology<{ polities: GeometryCollection<{ n: string }> }>>(`${year}.json`);
    const { features } = feature(topo, topo.objects.polities) as FeatureCollection<Geometry, { n: string }>;
    return features.find((f) => geoContains(f, at))?.properties.n;
  };

  it('中国历代疆域：关键地点归属', () => {
    for (const [year, name, at, whose] of [
      [-221, '番禺', [113.3, 23.2], 'Qin Empire'],
      [-200, '番禺', [113.3, 23.2], 'Nan-Yue'],
      [-200, '南宁', [108.3, 22.8], 'Nan-Yue'],
      [-100, '福州', [119.3, 26.05], 'Han Empire'],
      [-100, '敦煌', [94.66, 40.14], 'Han Empire'],
      [-1, '库车', [82.96, 41.7], 'Protectorate of the Western Regions'],
      [-1, '海口', [110.33, 19.9], 'Han'],
      [1530, '噶尔', [80.1, 32.5], 'Ming Chinese Empire'],
      [1600, '台南', [120.3, 23.1], 'Taiwanese Tribes'],
      [1783, '塔什库尔干', [75.23, 37.77], 'Qing Empire'],
      [700, '库车', [82.96, 41.7], 'Anxi Protectorate'],
      [700, '敦煌', [94.66, 40.14], 'Tang Empire'],
      [1700, '台南', [120.3, 23.1], 'Manchu Empire'],
      [1700, '库页岛', [142.7, 50], 'Manchu Empire'],
      [1715, '库页岛', [142.7, 50], 'Manchu Empire'],
      [1800, '库页岛', [142.7, 50], 'Qing Empire'],
      [1815, '海参崴', [131.9, 43.2], 'Manchu Empire'],
      [1815, '伯力', [135.1, 48.5], 'Manchu Empire'],
      [1815, '香港', [114.17, 22.4], 'Manchu Empire'],
      [1880, '海参崴', [131.9, 43.2], 'Russian Empire'],
    ] as [number, string, [number, number], string][]) expect(holder(year, at), `${year} ${name}`).toBe(whose);
  });

  it('台湾东侧断续线、曾母暗沙与日本侵占时期的注记', () => {
    const sea = JSON.parse(fs.readFileSync('public/data/base/china_sea.json', 'utf8')) as { dashes: [number, number][][]; islands: [number, number][]; labels: { n: string; from?: number; to?: number }[] };
    expect(sea.dashes).toHaveLength(10);
    expect(sea.dashes.some((d) => d.every(([x, y]) => x > 122 && x < 123.5 && y > 23 && y < 25))).toBe(true);
    expect(sea.islands.some(([x, y]) => Math.abs(x - 112.28) < 0.05 && Math.abs(y - 3.97) < 0.05)).toBe(true);
    for (const n of ['东沙群岛', '西沙群岛', '中沙群岛', '南沙群岛', '黄岩岛', '曾母暗沙', '钓鱼岛', '赤尾屿']) expect(sea.labels.some((l) => l.n === n), n).toBe(true);
    expect(sea.labels.find((l) => l.n.startsWith('台湾'))).toMatchObject({ n: '台湾（日本侵占）', from: 1895, to: 1944 });
  });

  it('克什米尔自 1949 年起作为争议地区单列', () => {
    for (const year of [1949, 1960, 1994, 2000, 2010])
      for (const at of [[74.8, 34.1], [74.3, 35.9], [73.47, 34.37], [77.58, 34.16]] as [number, number][]) expect(holder(year, at), `${year} ${at}`).toBe('Kashmir (disputed)');
  });

  it('唐以后海南岛始终在中国历代版图之内', () => {
    for (const [year, whose] of [[700, 'Tang Empire'], [900, 'Tang Empire'], [1000, 'Song Empire'], [1142, 'Southern Song'], [1234, 'Southern Song'], [1279, 'Great Khanate'], [1368, 'Ming Empire'], [1400, 'Ming Empire'], [1600, 'Ming Chinese Empire'], [1800, 'Qing Empire']] as [number, string][])
      expect(holder(year, [109.8, 19.2]), String(year)).toBe(whose);
  });

  it('各国历代疆域：已亡之国不再出现，后起之国各归其位', () => {
    for (const [year, name, at, whose] of [
      [-100, '巴比伦', [44.4, 32.5], 'Parthian Empire'],
      [-100, '华氏城', [85.1, 25.6], 'Sunga Empire'],
      [700, '伊斯法罕', [51.7, 32.65], 'Umayyad Caliphate'],
      [700, '托莱多', [-4, 39.86], 'Visigothic Kingdom'],
      [700, '塞维利亚', [-5.98, 37.5], 'Visigothic Kingdom'],
      [900, '敦煌', [94.66, 40.14], 'Guiyi Circuit'],
      [1200, '斯利那加', [74.8, 34.1], 'Kashmir'],
      [1234, '赫拉特', [62.2, 34.3], 'Mongol Empire'],
      [1300, '东爪哇', [112.4, -7.6], 'Majapahit'],
      [1400, '坦贾武尔', [79.1, 10.8], 'Vijayanagara'],
      [1600, '达卡', [90.4, 23.8], 'Mughal Empire'],
      [1600, '库斯科', [-71.97, -13.5], 'Viceroyalty of Peru'],
      [1644, '江户', [139.7, 35.75], 'Tokugawa shogunate'],
      [1700, '累西腓', [-35.2, -8.1], 'Portuguese Brazil'],
      [-200, '福冈', [130.5, 33.5], 'Yayoi'],
      [1100, '庆州', [129.2, 35.85], 'Korea'],
      [1783, '开罗', [31.2, 30], 'Egypt'],
      [1878, '萨洛尼卡', [23, 40.7], 'Ottoman Empire'],
      [1878, '克里特', [24.6, 35.25], 'Ottoman Empire'],
      [1914, '第比利斯', [44.8, 41.7], 'Russian Empire'],
    ] as [number, string, [number, number], string][]) expect(holder(year, at), `${year} ${name}`).toBe(whose);
  });

  it('西亚与南亚：国家不早于建立之年出现', () => {
    expect(holder(1938, [34.85, 31.9])).toBe('Mandatory Palestine (GB)');
    expect(holder(1945, [34.85, 31.9])).toBe('Mandatory Palestine (GB)');
    for (const year of [1949, 1960, 1994, 2000, 2010]) expect(holder(year, [35.2, 31.95]), `拉姆安拉 ${year}`).toBe('Palestine');
    expect(holder(1938, [41.27, 39.9]), '埃尔祖鲁').toBe('Turkey');
    expect(holder(1945, [77.2, 28.6]), '德里').toBe('British Raj');
    expect(holder(1949, [90.4, 23.8]), '达卡').toBe('Pakistan');
  });
});
