// 数据来源与许可（数据说明弹窗展示）
import type { Text } from '../types.ts';

export interface SourceEntry {
  group: 'borders' | 'basemap' | 'content' | 'images';
  name: Text;
  detail: Text;
  license: Text;
  url: string;
}

// 本项目的仓库：报错、补条目都从这里进
export const REPO_URL = 'https://github.com/cheapCoder/shanhe-ink-atlas';

export const SOURCES: SourceEntry[] = [
  {
    group: 'borders',
    name: { zh: 'historical-basemaps（André Ourednik）', en: 'historical-basemaps (André Ourednik)' },
    detail: {
      zh: '公元前123000年至2010年共54幅世界政区复原底图，含边界精度字段；本项目据此简化为5公里精度，并做了逐条注明依据的校勘，另补绘秦统一、绍兴和议、蒙古兴起、金亡、明初、明清易代、民国、新中国等关键年份。',
      en: 'Fifty-four reconstructed world political maps from 123,000 BCE to 2010, with a border-precision field. This project simplifies them to 5 km precision, applies corrections that each cite their source, and redraws key years the dataset lacks: the Qin unification, the Treaty of Shaoxing, the rise of the Mongols, the fall of the Jin, the early Ming, the Ming-Qing transition, the Republic and the People\'s Republic.',
    },
    license: { zh: 'GPL-3.0', en: 'GPL-3.0' },
    url: 'https://github.com/aourednik/historical-basemaps',
  },
  {
    group: 'basemap',
    name: { zh: 'Natural Earth 1:50m 陆地、河流、湖泊', en: 'Natural Earth 1:50m land, rivers and lakes' },
    detail: {
      zh: '海岸线、主要河流与湖泊；咸海、乍得湖、罗布泊、特斯科科湖采用其1:10m历史水域图层，并剔除现代水库。',
      en: 'Coastlines, major rivers and lakes. The Aral Sea, Lake Chad, Lop Nur and Lake Texcoco use the 1:10m historic-lakes layer, and modern reservoirs are removed.',
    },
    license: { zh: '公有领域', en: 'Public domain' },
    url: 'https://www.naturalearthdata.com/',
  },
  {
    group: 'basemap',
    name: { zh: 'Natural Earth 1:50m 晕渲地形（SR_50M）', en: 'Natural Earth 1:50m shaded relief (SR_50M)' },
    detail: {
      zh: '重投影至自然地球投影，并按阴坡与起伏度映射为墨色，作为山体水墨层。',
      en: 'Reprojected to the Natural Earth projection and mapped to ink tones by shade and ruggedness to form the ink-wash mountain layer.',
    },
    license: { zh: '公有领域', en: 'Public domain' },
    url: 'https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/',
  },
  {
    group: 'content',
    name: { zh: '维基百科（中文、英文）与 Wikidata', en: 'Wikipedia (Chinese and English) and Wikidata' },
    detail: {
      zh: '每则大事、每位人物、每座名城与每条古道均列出所依据的条目；大事与人物的年代与地点由校验脚本与 Wikidata 的时间、坐标属性逐条比对。',
      en: 'Every event, figure, city and route lists the articles it draws on; the dates and places of events and figures are cross-checked against Wikidata time and coordinate properties by a verification script.',
    },
    license: { zh: 'CC BY-SA 4.0 / CC0', en: 'CC BY-SA 4.0 / CC0' },
    url: 'https://www.wikidata.org/',
  },
  {
    group: 'content',
    name: { zh: '君主年表与年号', en: 'Rulers and era names' },
    detail: {
      zh: '中国历代帝王与年号依中文维基百科“中国年号列表”及各朝帝王条目，商周年代依夏商周断代工程年表；其余各国依中英文维基百科的君主列表。',
      en: 'Chinese emperors and era names follow the "List of Chinese era names" on Chinese Wikipedia and the articles on each dynasty, with Shang and Zhou dates from the Xia-Shang-Zhou Chronology Project; other nations follow the lists of rulers on Chinese and English Wikipedia.',
    },
    license: { zh: 'CC BY-SA 4.0', en: 'CC BY-SA 4.0' },
    url: 'https://zh.wikipedia.org/wiki/中国年号列表',
  },
  {
    group: 'content',
    name: { zh: '战役战线（示意）', en: 'Front lines of wars (schematic)' },
    detail: {
      zh: '战线依据维基百科各战役条目的正文与所附地图绘出：只取资料中写明的城镇、河流与关隘，再以弧线顺滑连接，表示某一阶段双方接触线的大致走向，不代表精确的阵地位置。每场战役的“战线依据”写明所据资料。',
      en: 'Front lines are drawn from the text and maps of the Wikipedia articles on each war. Only towns, rivers and passes named in those sources are used, joined by smooth curves, so each line shows the rough course of the contact line in one phase rather than exact positions. Each war lists its sources under "About the front lines".',
    },
    license: { zh: 'CC BY-SA 4.0', en: 'CC BY-SA 4.0' },
    url: 'https://github.com/cheapCoder/shanhe-ink-atlas/blob/main/docs/content-guide.md',
  },
  {
    group: 'images',
    name: { zh: 'Wikimedia Commons', en: 'Wikimedia Commons' },
    detail: {
      zh: '配图仅采用自由许可或公有领域文件，作者与许可协议在每张图下方注明。',
      en: 'Only freely licensed or public-domain files are used; the author and licence are given under each image.',
    },
    license: { zh: '逐图标注', en: 'Credited per image' },
    url: 'https://commons.wikimedia.org/',
  },
];
