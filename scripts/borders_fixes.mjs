// 历史疆域校勘配置
// 底图数据 historical-basemaps 在东亚等地区存在年代标注滞后、政权缺失等问题，
// 这里以“可追溯”的方式逐条修正：每条修正写明理由与参考来源，构建时写入 corrections.json 供前端“校勘记”展示。
// note 为中文说明，noteEn 为与之对应的英文译文（纯 ASCII），供英文界面使用；改动 note 时须同步改 noteEn。
// 坐标一律为 [经度, 纬度]；拆分线均为示意性近似，前端会标注“示意”。

// 宋金界线（1142 年绍兴和议：东以淮水中流为界，西以大散关为界；唐、邓二州及商、秦二州大半割金）
// 自东向西：淮河口 → 楚州北 → 盱眙/泗州之间 → 寿州北 → 淮河上游 → 桐柏 → 襄阳北 → 均州北 → 商州南 → 秦岭 → 大散关 → 秦州南 → 岷州北
const SONG_JIN_LINE = [
  [121.2, 34.3], [119.9, 34.05], [119.15, 33.65], [118.5, 33.1], [117.4, 32.95], [116.5, 32.5],
  [115.6, 32.5], [114.6, 32.4], [113.7, 32.42], [113.3, 32.35], [112.3, 32.3], [111.6, 32.75],
  [110.3, 33.4], [109.0, 33.75], [107.6, 33.95], [106.95, 34.27], [105.7, 34.45], [104.5, 34.75],
  [103.0, 34.9], [96.0, 35.0],
];

// 大兴安岭一线（蒙古高原与东北的大致分界），自北向南
const KHINGAN_LINE = [[119.6, 63.0], [121.0, 53.3], [122.0, 50.5], [121.7, 47.5], [121.0, 45.0], [119.8, 43.0], [118.3, 41.0], [117.0, 37.0]];

// 阿尔泰山—哈密一线（漠北蒙古与西域/准噶尔的大致分界），自北向南
const ALTAI_LINE = [[90.0, 63.0], [90.0, 56.0], [90.5, 50.5], [93.0, 46.5], [95.5, 43.5], [97.5, 40.5], [98.5, 38.0], [99.0, 34.0]];

// 天山一线（北为准噶尔盆地与伊犁河谷，南为塔里木盆地与吐鲁番），自西向东
const TIANSHAN_LINE = [
  [70.0, 41.2], [73.0, 41.3], [76.0, 41.6], [78.5, 42.0], [80.5, 42.4], [83.0, 42.9], [85.5, 43.2],
  [87.5, 43.4], [89.0, 43.5], [91.0, 43.4], [93.0, 43.3], [95.0, 43.0], [97.0, 42.6], [100.0, 42.0],
];

// 西伯利亚森林带与哈萨克草原、蒙古高原、黑龙江流域的大致分界（萨彦岭—贝加尔湖南—额尔古纳河—黑龙江），自西向东
const SIBERIA_LINE = [
  [55.0, 56.5], [65.0, 56.0], [73.0, 55.0], [78.0, 54.2], [83.0, 53.0], [86.0, 51.5], [88.5, 50.2],
  [92.0, 50.5], [97.0, 50.4], [99.5, 51.6], [102.5, 51.5], [106.0, 50.4], [108.5, 49.6], [112.0, 49.6],
  [116.0, 49.9], [119.5, 52.2], [121.5, 53.3], [126.0, 53.2], [130.0, 52.0], [135.0, 51.0], [141.0, 52.0],
];

// 补绘岛屿的取地范围：台湾岛与澎湖（避开福建沿海岛屿），海南岛（避开雷州半岛）
const TAIWAN_AREA = [[119.25, 23.0], [119.9, 22.2], [120.6, 21.7], [121.2, 21.7], [122.3, 24.2], [122.3, 25.5], [121.4, 25.6], [120.6, 25.2], [119.9, 24.0], [119.25, 23.9], [119.25, 23.0]];
const HAINAN_AREA = [[108.4, 18.0], [111.2, 18.0], [111.2, 20.17], [108.4, 20.17], [108.4, 18.0]];

// 南越国的岭南部分：北以五岭为界，西到今广西西部，东到闽粤之间，南临海（示意）
const NANYUE_AREA = [
  [106.2, 22.0], [105.9, 23.9], [107.2, 25.0], [108.8, 25.7], [110.3, 25.9], [111.1, 25.3], [111.9, 24.9], [112.8, 25.2], [114.2, 25.2], [115.3, 24.8], [116.4, 24.7], [117.2, 23.9], [117.6, 23.5],
  [117.6, 22.5], [114.5, 21.4], [111.2, 20.8], [110.9, 20.1], [108.0, 20.5], [107.5, 21.3], [106.2, 22.0],
];

// 中国主张而为他国实际管辖的地区：原数据中与 Natural Earth 争议地区（admin 管辖、中国视角不承认，即 FCLASS_CN = Unrecognized）
// 相交的政权，把其落在中国视角中国轮廓内、且位于 box [西, 南, 东, 北] 内的部分划归中国
const SOUTH_TIBET = { admin: 'India', box: [91, 26, 98, 30] };
const WEST_SECTOR = { admin: 'India', box: [76, 29, 81.5, 34] };

// 原数据中上述地区被划出中国的年份，及该年份（校勘更名后）中国政权的要素名；1912、1949 两幅合成切片从 1914、1960 移植，随之修正
const CHINA_YEARS = [
  ...[1650, 1700, 1715].map((year) => [year, 'Manchu Empire']),
  ...[1783, 1800].map((year) => [year, 'Qing Empire']),
  ...[1815, 1878, 1880, 1900].map((year) => [year, 'Manchu Empire']),
  ...[1914, 1920, 1930, 1938].map((year) => [year, 'Republic of China']),
  ...[1945, 1960, 1994, 2000, 2010].map((year) => [year, 'China']),
];

// 中国政府权威发布，数条校勘共用
const OFFICIAL = {
  // 《西藏和平解放与繁荣发展》白皮书（国务院新闻办公室，2021 年 5 月）
  xizang: 'https://www.chinanews.com/gn/2021/05-21/9482246.shtml',
  // 《新疆的若干历史问题》白皮书（国务院新闻办公室，2019 年 7 月）
  xinjiang: 'https://www.gov.cn/zhengce/2019-07/21/content_5412300.htm',
  // 《台湾问题与新时代中国统一事业》白皮书（2022 年 8 月）
  taiwan: 'https://www.gov.cn/zhengce/2022-08/10/content_5704839.htm',
  // 外交部发言人就藏南地区地名答问（2021 年 12 月 31 日）
  zangnan: 'https://us.china-embassy.gov.cn/lcbt/wjbfyrbt/202112/t20211231_10478030.htm',
  // 自然资源部《公开地图内容表示规范》（自然资规〔2023〕2 号）
  mapRules: 'https://www.gov.cn/zhengce/zhengceku/2023-02/17/content_5741977.htm',
  // 海口市琼山区人民政府《琼山概况》建置沿革
  hainan: 'https://qsqzf.haikou.gov.cn/hksqsqzf/qsgk/202509/303e9f50599348009ce96d136c590b43.shtml',
};

const zhwiki = (title) => `https://zh.wikipedia.org/wiki/${encodeURIComponent(title)}`;

// 国务院新闻办公室《新疆的若干历史问题》白皮书（2019 年 7 月）
const XINJIANG_PAPER = 'https://www.gov.cn/zhengce/2019-07/21/content_5412300.htm';

// 库页岛（避开黑龙江口的大陆一侧）
const SAKHALIN_AREA = [[141.55, 45.7], [143.9, 45.7], [145.2, 49.0], [143.6, 54.7], [142.0, 54.7], [141.6, 53.4], [141.62, 51.9], [141.3, 50.0], [141.55, 45.7]];

// 敦煌：东接酒泉，西至玉门关、阳关，南抵阿尔金山与祁连山
const DUNHUANG_AREA = [[93.0, 39.3], [93.0, 40.9], [95.5, 41.4], [98.6, 41.1], [99.6, 39.6], [98.6, 38.9], [96.0, 39.1], [93.0, 39.3]];

// 天山以南至昆仑山，兼及吐鲁番、哈密与天山北麓东段（车师、庭州），西至葱岭；自西向东再折回
const WESTERN_REGIONS_AREA = [
  [73.6, 39.6], [74.9, 40.5], [76.5, 40.9], [78.2, 41.4], [80.2, 42.1], [82.5, 42.5], [84.5, 43.0], [86.0, 43.5], [87.0, 44.4], [90.5, 44.6], [93.5, 44.2],
  [95.6, 43.3], [96.4, 42.2], [95.5, 41.4], [93.0, 40.9], [93.0, 39.3], [90.5, 38.6], [87.5, 37.6], [85.0, 36.9], [82.0, 36.2], [79.5, 35.9], [77.8, 36.2], [76.0, 36.9],
  [75.0, 37.3], [73.8, 38.3], [73.6, 39.6],
];

// 1815 年仍属清而原数据划归俄国、中亚的两处（黑龙江以北与乌苏里江以东、巴尔喀什湖以东以南）之间，两年边界的描绘略有出入，不借
const SIBERIAN_BORDER = [85, 47, 119, 57];

// 哈塔伊（伊斯肯德伦地区）的大致范围
const HATAY = [35.6, 35.75, 36.75, 37.0];

// 年份内的单条修正。op 取值：
// rename：更名；merge：并入另一政权；splitByLine：按线拆分（side 为线的“北/东”侧取名 a，另一侧取名 b）；
// borrow：借用其他年代的同一地域几何（clip 到 within 指定的现有要素范围内）；
// claimLand：在无人认领处按陆地轮廓补绘岛屿或一地（area 为大致范围，subject 注明所属）；draw：同上，但不论原先属谁；transfer：把 claim 范围从现有政权中划出，并入 into；
// view：把中国视角数据中 country 国（ADM0_A3）落在 within 境内的部分改归 into。
// borrow 可用 skip（[西, 南, 东, 北]）留出不借的范围
export const fixes = [
  {
    year: -200, op: 'draw', land: '岭南', area: NANYUE_AREA, into: 'Nan-Yue',
    note: '前 203 年赵佗据南海、桂林、象三郡建南越国，都番禺（今广州），有今广东、广西大部与越南北部、中部；原数据把两广画入西汉、闽越与台语诸部，此处改正（北界依五岭示意）。',
    noteEn: "In 203 BC Zhao Tuo united the commanderies of Nanhai, Guilin and Xiang into the kingdom of Nanyue, with its capital at Panyu (now Guangzhou), covering most of today's Guangdong and Guangxi and northern and central Vietnam; the source data draws Guangdong and Guangxi into the Western Han, Minyue and Tai-speaking peoples, corrected here (the northern limit along the Nanling Mountains is schematic).",
    source: zhwiki('南越国'),
  },
  {
    year: -100, op: 'merge', from: 'Nan-Yue', into: 'Han Empire',
    note: '汉武帝于公元前 111 年灭南越，在其地设郡；原数据在公元前 100 年仍将南越单列。',
    noteEn: 'Emperor Wu of Han conquered Nanyue in 111 BC and set up commanderies there; the source data still lists Nanyue separately in 100 BC.',
    source: zhwiki('南越国'),
  },
  {
    year: -100, op: 'merge', from: 'Min-Yue', into: 'Han Empire',
    note: '闽越于公元前 110 年为汉所灭；原数据在公元前 100 年仍将其单列。',
    noteEn: 'Minyue was conquered by the Han in 110 BC; the source data still lists it separately in 100 BC.',
    source: zhwiki('闽越'),
  },
  {
    year: -100, op: 'borrow', from: -1, source_name: 'Han', within: 'Xiongnu', name: 'Han Empire',
    note: '公元前 127 年至前 119 年汉三次出兵重创匈奴，并先后设武威、张掖、酒泉、敦煌四郡。原数据将河西与边塞以南划入匈奴，借用公元前 1 年汉的范围改正（示意）。',
    noteEn: 'Between 127 and 119 BC the Han struck the Xiongnu in three great campaigns and went on to set up the commanderies of Wuwei, Zhangye, Jiuquan and Dunhuang. The source data gives the Hexi Corridor and land south of the frontier to the Xiongnu; the Han extent of 1 BC is borrowed to correct it (schematic).',
    source: XINJIANG_PAPER,
  },
  {
    year: -100, op: 'borrow', from: -1, source_name: 'Han', name: 'Han Empire',
    note: '汉于公元前 109 年在滇地置益州郡，次年灭卫满朝鲜、在其旧地设乐浪等郡，原数据均留白。借用公元前 1 年汉的范围补足（示意）。',
    noteEn: "In 109 BC the Han set up Yizhou Commandery in the land of Dian (Yunnan), and the next year conquered Wiman Joseon and set up Lelang and other commanderies in its place; the source data leaves these areas blank. The Han extent of 1 BC is borrowed to fill them (schematic).",
    source: zhwiki('汉四郡'),
  },
  {
    year: -1, op: 'borrow', from: 100, source_name: 'Han', within: 'Koguryo', name: 'Han',
    note: '公元前 108 年至公元 313 年，朝鲜半岛西北部为汉所置乐浪郡（郡治在今平壤）；原数据将其划入高句丽。借用公元 100 年汉的范围改正（示意）。',
    noteEn: 'From 108 BC to AD 313 the northwest of the Korean Peninsula was Lelang Commandery, set up by the Han with its seat at present-day Pyongyang; the source data assigns it to Goguryeo. The Han extent of AD 100 is borrowed to correct it (schematic).',
    source: zhwiki('乐浪郡'),
  },
  ...[[-1, 'Han'], [100, 'Han'], [200, 'Han'], [300, 'Jin'], [400, 'Sixteen Kingdoms'], [500, 'Toba Wei'], [600, 'Sui Empire']].map(([year, into]) => ({
    year, op: 'claimLand', land: '敦煌', area: DUNHUANG_AREA, into,
    note: '敦煌为西汉所置河西四郡之一，此后历代沿置郡、镇或州，原数据于此留白。补绘范围为示意。',
    noteEn: 'Dunhuang was one of the four Hexi commanderies set up by the Western Han and was kept as a commandery, garrison or prefecture by later dynasties; the source data leaves it blank. The extent drawn here is schematic.',
    source: zhwiki('敦煌郡'),
  })),
  ...[-1, 100].map((year) => ({
    year, op: 'claimLand', land: '西域', area: WESTERN_REGIONS_AREA, into: 'Protectorate of the Western Regions', subject: 'Han',
    note: '公元前 60 年西汉统一西域，设西域都护府管理其地，东汉沿置，公元 123 年改为西域长史府；原数据于此留白。只绘天山以南与天山北麓东段，范围为示意。',
    noteEn: 'In 60 BC the Western Han unified the Western Regions and set up the Protectorate of the Western Regions to govern them; the Eastern Han restored it and in AD 123 replaced it with the office of the Chief Official. The source data leaves the area blank. Only the lands south of the Tianshan and the eastern part of its northern foothills are drawn, schematically.',
    source: XINJIANG_PAPER,
  })),
  {
    year: 700, op: 'draw', land: '西域', area: WESTERN_REGIONS_AREA, into: 'Anxi Protectorate', subject: 'Tang Empire',
    note: '唐先后设安西大都护府和北庭大都护府，统辖天山南北；692 年收复安西四镇后，安西的治所在龟兹。原数据将此地标为回鹘、葛逻禄与吐蕃，而回鹘西迁在 9 世纪中叶。范围为示意。',
    noteEn: 'The Tang set up the Anxi and Beiting protectorates to govern the lands north and south of the Tianshan; after the Four Garrisons of Anxi were retaken in 692 the seat of Anxi was at Kucha. The source data marks the area as Uyghur, Karluk and Tubo, but the westward migration of the Uyghurs dates from the mid-9th century. The extent is schematic.',
    source: XINJIANG_PAPER,
  },
  {
    year: 700, op: 'draw', land: '敦煌', area: DUNHUANG_AREA, into: 'Tang Empire',
    note: '唐于 633 年改敦煌所在的西沙州为沙州；原数据将其划入葛逻禄。范围为示意。',
    noteEn: 'In 633 the Tang renamed the prefecture at Dunhuang Shazhou; the source data assigns it to the Karluks. The extent is schematic.',
    source: zhwiki('敦煌郡'),
  },
  {
    year: 400, op: 'borrow', from: 500, source_name: 'Koguryo', within: 'Sixteen Kingdoms', name: 'Koguryo',
    note: '乐浪、带方二郡于 313 年为高句丽所据，公元 400 年平壤一带属高句丽；原数据将其划入十六国。借用公元 500 年高句丽的范围改正（示意）。',
    noteEn: 'Goguryeo took over the Lelang and Daifang commanderies in 313, so in AD 400 the area around Pyongyang belonged to Goguryeo; the source data assigns it to the Sixteen Kingdoms. The Goguryeo extent of AD 500 is borrowed to correct it (schematic).',
    source: zhwiki('汉四郡'),
  },
  {
    year: 700, op: 'merge', from: 'Paekche', into: 'Silla',
    note: '百济于 660 年灭亡，676 年后新罗据有朝鲜半岛中南部；原数据在 700 年仍绘三国并立。',
    noteEn: 'Baekje fell in 660, and after 676 Silla held the centre and south of the Korean Peninsula; the source data still draws the three kingdoms in 700.',
    source: zhwiki('统一新罗'),
  },
  {
    year: 700, op: 'borrow', from: 800, source_name: 'Silia', within: 'Koguryo', name: 'Silla',
    note: '高句丽于 668 年灭亡，大同江以南后为新罗所有；原数据在 700 年仍绘高句丽。借用公元 800 年新罗的范围改正（示意）。',
    noteEn: 'Goguryeo fell in 668, and the land south of the Taedong River later became part of Silla; the source data still draws Goguryeo in 700. The Silla extent of AD 800 is borrowed to correct it (schematic).',
    source: zhwiki('统一新罗'),
  },
  {
    year: 700, op: 'rename', from: 'Koguryo', to: 'Parhae',
    note: '大祚荣于 698 年建立渤海国；原数据在 700 年仍将其地标为高句丽。范围为示意。',
    noteEn: 'Dae Jo-yeong founded Balhae in 698; the source data still labels the area Goguryeo in 700. The extent is schematic.',
    source: zhwiki('渤海国'),
  },
  {
    year: 700, op: 'merge', from: 'Uyghurs', into: 'Tufan Empire',
    note: '祁连山以南、柴达木一带为吐谷浑故地，663 年为吐蕃所并；原数据标为回鹘，而回鹘西迁在 9 世纪中叶。',
    noteEn: 'The area south of the Qilian Mountains and around the Qaidam Basin was the former land of Tuyuhun, conquered by Tubo in 663; the source data labels it Uyghur, but the westward migration of the Uyghurs dates from the mid-9th century.',
    source: zhwiki('吐谷浑'),
  },
  ...[1492, 1500].map((year) => ({
    year, op: 'rename', from: 'Taiwan', to: 'Taiwanese Tribes',
    note: '原数据此处的“Taiwan”指岛上的少数民族诸部，与 1200 年的切片统一称谓。宋元以后，中国历代中央政府开始在澎湖、台湾设治，实施行政管辖。',
    noteEn: 'Here "Taiwan" in the source data refers to the ethnic minority tribes on the island; the name is brought into line with the 1200 slice. From the Song and Yuan dynasties onward the central governments of China began to set up administrative bodies in Penghu and Taiwan.',
    source: OFFICIAL.taiwan,
  })),
  {
    year: 1700, op: 'merge', from: 'Dutch Formosa', into: 'Manchu Empire',
    note: '1662 年郑成功驱逐荷兰殖民者，收复台湾；1683 年清统一台湾，次年设台湾府，隶属福建省。原数据在 1700 年仍标荷属。',
    noteEn: 'Zheng Chenggong drove out the Dutch colonialists and recovered Taiwan in 1662; the Qing reunified Taiwan with the mainland in 1683 and the next year set up Taiwan Prefecture under Fujian Province. The source data still shows it as Dutch in 1700.',
    source: OFFICIAL.taiwan,
  },
  ...[[1700, 'draw', 'Manchu Empire'], [1715, 'claimLand', 'Manchu Empire'], [1783, 'claimLand', 'Qing Empire'], [1800, 'claimLand', 'Qing Empire'], [1815, 'claimLand', 'Manchu Empire']].map(([year, op, into]) => ({
    year, op, land: '库页岛', area: SAKHALIN_AREA, into,
    note: '清代库页岛先后归宁古塔副都统、三姓副都统管理，岛上居民岁贡貂皮；1860 年沙俄强迫清政府签订不平等的《中俄北京条约》，割占该岛。原数据未画入清朝。',
    noteEn: 'Under the Qing, Kuye Island (Sakhalin) was administered from Ninguta and later by the vice-commander at Sanxing, and its people paid an annual tribute of sable pelts; Tsarist Russia took it under the unequal Convention of Peking of 1860. The source data does not show the island as part of the Qing.',
    source: zhwiki('库页岛'),
  })),
  ...['Russian Empire', 'central Asian khanates', 'Turan'].map((within) => ({
    year: 1815, op: 'borrow', from: 1800, source_name: 'Qing Empire', within, name: 'Manchu Empire', skip: SIBERIAN_BORDER,
    note: within === 'Russian Empire'
      ? '黑龙江以北、乌苏里江以东约 100 万平方千米的土地，由 1858 年《瑷珲条约》与 1860 年《中俄北京条约》割予俄国，1815 年仍属清。原数据误用了割让之后的边界，借用 1800 年清的范围改正。'
      : '巴尔喀什湖以东以南约 44 万平方千米的土地，由 1864 年《中俄勘分西北界约记》割予俄国，1815 年仍属清。原数据误用了割让之后的边界，借用 1800 年清的范围改正。',
    noteEn: within === 'Russian Empire'
      ? 'About 1 million square km north of the Heilongjiang (Amur) and east of the Ussuri were ceded to Russia under the Treaty of Aigun (1858) and the Convention of Peking (1860), and were still Qing territory in 1815. The source data uses the borders after the cession; the Qing extent of 1800 is borrowed to correct it.'
      : 'About 440,000 square km east and south of Lake Balkhash were ceded to Russia under the Protocol of Chuguchak (1864) and were still Qing territory in 1815. The source data uses the borders after the cession; the Qing extent of 1800 is borrowed to correct it.',
    source: zhwiki(within === 'Russian Empire' ? '瑷珲条约' : '中俄勘分西北界约记'),
  })),
  {
    year: -100, op: 'rename', from: 'Kushan Empire', to: 'Yuezhi',
    note: '贵霜帝国建立于公元 1 世纪；公元前 100 年大夏故地为西迁而来的大月氏所据。原数据的范围兼及印度河流域，示意。',
    noteEn: 'The Kushan Empire was founded in the 1st century AD; in 100 BC the former land of Bactria was held by the Yuezhi, who had migrated from the east. The source extent also takes in the Indus basin and is schematic.',
    source: zhwiki('大月氏'),
  },
  {
    year: -100, op: 'rename', from: 'Mauryan Empire', to: 'Sunga Empire',
    note: '孔雀王朝亡于公元前 185 年，继起的巽伽王朝统治至公元前 73 年。范围沿用原数据，示意。',
    noteEn: 'The Maurya dynasty ended in 185 BC; its successor, the Shunga dynasty, ruled until 73 BC. The extent follows the source data and is schematic.',
    source: zhwiki('巽伽王朝'),
  },
  {
    year: -100, op: 'borrow', from: -1, source_name: 'Parthian Empire', within: 'Seleucid Kingdom', name: 'Parthian Empire',
    note: '安息于公元前 2 世纪中叶取得米底，公元前 141 年攻占巴比伦尼亚，塞琉古王国退守叙利亚；原数据在公元前 100 年仍将伊朗与两河流域划归塞琉古。借用公元前 1 年安息的范围改正（示意）。',
    noteEn: 'Parthia took Media in the mid-2nd century BC and Babylonia in 141 BC, leaving the Seleucids with Syria; the source data still gives Iran and Mesopotamia to the Seleucids in 100 BC. The Parthian extent of 1 BC is borrowed to correct it (schematic).',
    source: zhwiki('安息帝国'),
  },
  {
    year: -100, op: 'merge', from: 'Parthia', into: 'Parthian Empire',
    note: '与上条并为安息帝国。',
    noteEn: 'Merged with the area above into the Parthian Empire.',
    source: zhwiki('安息帝国'),
  },
  ...['Sasanian Empire', 'Sasanian dependencies', 'Hejaz', 'Mazun'].map((from) => ({
    year: 700, op: 'merge', from, into: 'Umayyad Caliphate',
    note: '萨珊王朝亡于 651 年，伊朗与阿拉伯半岛其后属哈里发国，700 年为倭马亚王朝；原数据仍将其分列。',
    noteEn: 'The Sasanian Empire fell in 651, and Iran and the Arabian Peninsula became part of the caliphate, ruled in 700 by the Umayyads; the source data still lists them separately.',
    source: zhwiki('倭马亚王朝'),
  })),
  {
    year: 700, op: 'splitByLine', target: 'Umayyad Caliphate', a: 'Visigothic Kingdom', b: 'Umayyad Caliphate',
    box: [-10, 35.95, 4.5, 44],
    note: '倭马亚军队于 711 年渡海进入伊比利亚半岛，700 年当地仍为西哥特王国；原数据已将半岛大部划归倭马亚。',
    noteEn: 'Umayyad forces crossed to the Iberian Peninsula in 711; in 700 it was still the Visigothic Kingdom. The source data already gives most of the peninsula to the Umayyads.',
    source: zhwiki('西哥特王国'),
  },
  {
    year: 700, op: 'rename', from: 'Western Gokturk Khaganate', to: 'Turgesh',
    note: '西突厥于 657 年为唐所灭，700 年前后其故地由突骑施据有。',
    noteEn: 'The Western Turkic Khaganate was conquered by the Tang in 657; around 700 its former lands were held by the Turgesh.',
    source: zhwiki('突骑施'),
  },
  {
    year: 900, op: 'rename', from: 'Uyghurs', to: 'Yenisei Kirghiz',
    note: '回鹘汗国于 840 年为黠戛斯所破，部众西迁；原数据在 900 年仍标回鹘。',
    noteEn: 'The Uyghur Khaganate was broken by the Yenisei Kirghiz in 840 and its people moved west; the source data still labels the area Uyghur in 900.',
    source: zhwiki('黠戛斯'),
  },
  {
    year: 900, op: 'rename', from: 'Tibetan Empire', to: 'Tibet',
    note: '吐蕃于 9 世纪中叶分裂，此后各部不相统属；与公元 1000 年的切片统一称谓。',
    noteEn: 'Tubo broke up in the mid-9th century and was not reunited; the name is brought into line with the slice for 1000.',
    source: zhwiki('吐蕃'),
  },
  {
    year: 900, op: 'draw', land: '敦煌', area: DUNHUANG_AREA, into: 'Guiyi Circuit', subject: 'Tang Empire',
    note: '851 年唐以张议潮为归义军节度使，据有瓜、沙等州，至 1036 年；原数据将敦煌划入吐蕃。只绘瓜、沙一带，范围为示意。',
    noteEn: 'In 851 the Tang made Zhang Yichao military governor of the Guiyi Circuit, which held Guazhou, Shazhou and neighbouring prefectures until 1036; the source data assigns Dunhuang to Tubo. Only the area of Guazhou and Shazhou is drawn, schematically.',
    source: zhwiki('归义军'),
  },
  {
    year: 1100, op: 'rename', from: 'Kingdom of Sukhotai', to: 'Thai',
    note: '素可泰王国建于 1238 年；1100 年当地为泰人诸部，尚未立国。',
    noteEn: 'The Sukhothai Kingdom was founded in 1238; in 1100 the area was home to Tai peoples who had yet to found that state.',
    source: zhwiki('素可泰王国'),
  },
  {
    year: 1200, op: 'rename', from: 'Huari Empire', to: 'Andean states and chiefdoms',
    note: '瓦里帝国约于 1100 年覆灭，其后安第斯中部诸邦并立。',
    noteEn: 'The Wari Empire collapsed in about 1100, after which the central Andes were divided among separate states.',
    source: zhwiki('瓦里帝国'),
  },
  {
    year: 1200, op: 'rename', from: 'Tiahuanaco Empire', to: 'Aymara kingdoms',
    note: '蒂瓦纳库此时已经衰亡，的的喀喀湖一带为艾马拉诸国；与 1279 年的切片统一称谓。',
    noteEn: 'Tiwanaku had declined by this time and the area around Lake Titicaca was held by Aymara kingdoms; the name is brought into line with the 1279 slice.',
    source: zhwiki('蒂亚瓦纳科'),
  },
  {
    year: 1279, op: 'rename', from: 'Kediri', to: 'Singhasari',
    note: '东爪哇的信诃沙里王国于 1222 年取代谏义里，至 1292 年。',
    noteEn: 'In East Java the kingdom of Singhasari replaced Kediri in 1222 and lasted until 1292.',
    source: zhwiki('信诃沙里'),
  },
  ...[1300, 1400].map((year) => ({
    year, op: 'rename', from: 'Kediri', to: 'Majapahit',
    note: '爪哇的满者伯夷建于 1293 年，至 1527 年；谏义里早在 1222 年已亡。',
    noteEn: 'Majapahit was founded on Java in 1293 and lasted until 1527; Kediri had fallen in 1222.',
    source: zhwiki('满者伯夷'),
  })),
  {
    year: 1400, op: 'merge', from: 'Srivijaya Empire', into: 'Majapahit',
    note: '据 1365 年的《爪哇史颂》，苏门答腊诸邦此时向满者伯夷朝贡，室利佛逝已不复存在；并入显示。',
    noteEn: 'According to the Nagarakretagama of 1365 the states of Sumatra were by then tributaries of Majapahit, and Srivijaya no longer existed; the area is shown merged.',
    source: zhwiki('满者伯夷'),
  },
  ...[1300, 1400].map((year) => ({
    year, op: 'rename', from: 'Pagan', to: 'Burmese kingdoms',
    note: '1287 年元军攻占蒲甘，蒲甘王朝瓦解，缅甸陷入分立。',
    noteEn: 'Yuan forces took Pagan in 1287; the Pagan dynasty collapsed and Burma was divided.',
    source: zhwiki('蒲甘王国'),
  })),
  {
    year: 1300, op: 'merge', from: 'Chola Empire', into: 'Pandya state',
    note: '朱罗王朝亡于 13 世纪，其地为潘地亚王朝所并。',
    noteEn: 'The Chola dynasty ended in the 13th century and its lands passed to the Pandyas.',
    source: zhwiki('朱罗王朝'),
  },
  ...['Chola Empire', 'Pandya state'].map((from) => ({
    year: 1400, op: 'merge', from, into: 'Vijayanagara',
    note: '毗奢耶那伽罗帝国建于 1336 年，14 世纪后期据有南印度；朱罗、潘地亚此时已亡。',
    noteEn: 'The Vijayanagara Empire was founded in 1336 and by the late 14th century held South India; the Cholas and Pandyas were gone by this time.',
    source: zhwiki('毗奢耶那伽罗帝国'),
  })),
  {
    year: 1400, op: 'rename', from: 'Seljuk Caliphate', to: 'Anatolian beyliks',
    note: '罗姆苏丹国于 14 世纪初解体，安纳托利亚分属诸贝伊国。',
    noteEn: 'The Sultanate of Rum broke up in the early 14th century and Anatolia was divided among beyliks.',
    source: zhwiki('安纳托利亚诸贝伊国'),
  },
  {
    year: 1600, op: 'rename', from: 'Inca Empire', to: 'Viceroyalty of Peru',
    note: '1533 年西班牙征服印加，1542 年设秘鲁总督辖区。范围沿用原数据。',
    noteEn: 'Spain conquered the Inca Empire in 1533 and set up the Viceroyalty of Peru in 1542. The extent follows the source data.',
    source: zhwiki('秘鲁总督辖区'),
  },
  {
    year: 1600, op: 'rename', from: 'Watassid Morocco', to: 'Morocco',
    note: '萨阿德王朝于 1554 年取代瓦塔斯王朝统治摩洛哥。',
    noteEn: 'The Saadi dynasty replaced the Wattasids in Morocco in 1554.',
    source: zhwiki('萨阿德王朝'),
  },
  ...['Islamic and Hindu states', 'Bengal', 'Rajputana'].map((within) => ({
    year: 1600, op: 'borrow', from: 1650, source_name: 'Mughal Empire', within, name: 'Mughal Empire',
    note: '阿克巴在位期间（1556—1605）莫卧儿先后并入古吉拉特、孟加拉、克什米尔与信德等地；原数据 1600 年的范围仍同 1530 年。借用 1650 年的范围改正（示意）。',
    noteEn: 'In the reign of Akbar (1556-1605) the Mughals annexed Gujarat, Bengal, Kashmir, Sindh and other lands; the source data for 1600 still shows the extent of 1530. The extent of 1650 is borrowed to correct it (schematic).',
    source: zhwiki('阿克巴'),
  })),
  {
    year: 1700, op: 'merge', from: 'Dutch Brazil', into: 'Portuguese Brazil',
    note: '荷属巴西存续于 1630 年至 1654 年间，其后归葡萄牙。',
    noteEn: 'Dutch Brazil lasted from 1630 to 1654 and then returned to Portugal.',
    source: zhwiki('荷属巴西'),
  },
  {
    year: 1783, op: 'rename', from: 'Golconda', to: 'Nizam\'s Dominions',
    note: '戈尔康达于 1687 年为莫卧儿所并；1724 年起其地为海得拉巴（尼扎姆）所据。',
    noteEn: 'Golconda was annexed by the Mughals in 1687; from 1724 its lands were held by the Nizam\'s state of Hyderabad.',
    source: zhwiki('海得拉巴土邦'),
  },
  ...['Azerbaijan', 'Armenia', 'Georgia'].map((from) => ({
    year: 1914, op: 'merge', from, into: 'Russian Empire',
    note: '1914 年外高加索属俄罗斯帝国，格鲁吉亚、亚美尼亚、阿塞拜疆至 1918 年方宣布独立；原数据已将三国单列。',
    noteEn: 'In 1914 the South Caucasus belonged to the Russian Empire; Georgia, Armenia and Azerbaijan did not declare independence until 1918. The source data already lists the three separately.',
    source: zhwiki('外高加索民主联邦共和国'),
  })),
  {
    year: 1100, op: 'borrow', from: 1200, source_name: 'Goryeo', name: 'Korea',
    note: '高丽于 936 年统一朝鲜半岛；原数据 1100 年只绘半岛北部，南部留白。空白处借用 1200 年的高丽范围补足。',
    noteEn: 'Goryeo unified the Korean Peninsula in 936; the source data for 1100 draws only the north and leaves the south blank. The blank part is filled from the 1200 extent of Goryeo.',
    source: zhwiki('高丽'),
  },
  ...[-323, -300, -200, -100, -1].map((year) => ({
    year, op: 'borrow', from: -400, source_name: 'Yayoi', name: 'Yayoi',
    note: '日本的弥生时代延续到公元 3 世纪中叶；原数据在公元前 400 年与公元 100 年之间缺日本列岛，沿用公元前 400 年的范围。',
    noteEn: 'The Yayoi period in Japan lasted until the mid-3rd century AD; the source data leaves the Japanese islands blank between 400 BC and AD 100, so the 400 BC extent is carried forward.',
    source: zhwiki('弥生时代'),
  })),
  {
    year: 200, op: 'borrow', from: 100, source_name: 'Yayoi', name: 'Yayoi',
    note: '弥生时代延续到公元 3 世纪中叶；原数据公元 200 年缺日本列岛，沿用公元 100 年的范围。',
    noteEn: 'The Yayoi period lasted until the mid-3rd century AD; the source data leaves the Japanese islands blank in 200, so the AD 100 extent is carried forward.',
    source: zhwiki('弥生时代'),
  },
  ...[300, 400].map((year) => ({
    year, op: 'borrow', from: 500, source_name: 'Yamato', name: 'Yamato',
    note: '古坟时代始于公元 3 世纪，大和一带的王权在此期间形成；原数据缺日本列岛，近似取公元 500 年的范围。',
    noteEn: 'The Kofun period began in the 3rd century AD, and the Yamato kingship took shape during it; the source data leaves the Japanese islands blank, so the AD 500 extent is used as an approximation.',
    source: zhwiki('古坟时代'),
  })),
  ...[1878, 1880].flatMap((year) => [
    ...['Greece', 'Bulgaria'].map((from) => ({
      year, op: 'merge', from, into: 'Ottoman Empire',
      note: '原数据把马其顿、色雷斯、阿尔巴尼亚乃至克里特岛分归希腊与保加利亚；依 1878 年《柏林条约》，这些地方仍属奥斯曼帝国。先并回奥斯曼，再按下面两条划出两国。',
      noteEn: 'The source data divides Macedonia, Thrace, Albania and even Crete between Greece and Bulgaria; under the 1878 Treaty of Berlin they remained Ottoman. The two countries are first merged back into the Ottoman Empire and then separated by the entries below.',
      source: zhwiki('1878年柏林條約'),
    })),
    {
      year, op: 'borrow', from: 1900, source_name: 'Bulgaria', within: 'Ottoman Empire', name: 'Bulgaria', subject: 'Ottoman Empire',
      note: '1878 年《柏林条约》设立保加利亚公国，名义上臣属奥斯曼帝国。借用 1900 年的范围（示意）。',
      noteEn: 'The 1878 Treaty of Berlin created the Principality of Bulgaria under nominal Ottoman suzerainty. The 1900 extent is borrowed (schematic).',
      source: zhwiki('1878年柏林條約'),
    },
    {
      year, op: 'borrow', from: 1900, source_name: 'Greece', within: 'Ottoman Empire', name: 'Greece', skip: [20, 39.1, 23.3, 41],
      note: '希腊的范围取 1900 年轮廓，扣除 1881 年才由奥斯曼割让的色萨利（示意）。',
      noteEn: 'The extent of Greece follows the 1900 outline without Thessaly, which the Ottomans ceded only in 1881 (schematic).',
      source: 'https://en.wikipedia.org/wiki/Convention_of_Constantinople_(1881)',
    },
    {
      year, op: 'borrow', from: 1900, source_name: 'Greece', name: 'Greece',
      note: '原数据缺伯罗奔尼撒半岛南部与爱琴海诸岛，空白处以 1900 年的希腊范围补足。',
      noteEn: 'The source data omits the southern Peloponnese and the Aegean islands; the blank parts are filled from the 1900 extent of Greece.',
      source: zhwiki('1878年柏林條約'),
    },
  ]),
  ...[1783, 1800].map((year) => ({
    year, op: 'borrow', from: 1715, source_name: 'Egypt', within: 'Ottoman Empire', name: 'Egypt', subject: 'Ottoman Empire',
    note: '1517 年起埃及为奥斯曼帝国行省，实权多在马穆鲁克手中。原数据 1715、1815 年单列埃及而这两幅并入奥斯曼，现统一单列并注明所属。',
    noteEn: 'Egypt was an Ottoman province from 1517, with real power largely in the hands of the Mamluks. The source data lists Egypt separately in 1715 and 1815 but not in these two slices; it is now listed throughout, with its suzerain noted.',
    source: zhwiki('埃及省'),
  })),
  {
    year: 300, op: 'rename', from: 'Parthian Empire', to: 'Sasanian Empire',
    note: '萨珊王朝于 224 年推翻安息，公元 300 年波斯为萨珊王朝统治。',
    noteEn: 'The Sasanian dynasty overthrew the Parthian Empire in 224; in AD 300 Persia was under Sasanian rule.',
    source: zhwiki('萨珊王朝'),
  },
  {
    year: 400, op: 'rename', from: 'Persia', to: 'Sasanian Empire',
    note: '公元 400 年波斯为萨珊王朝统治。',
    noteEn: 'In AD 400 Persia was under Sasanian rule.',
    source: zhwiki('萨珊王朝'),
  },
  {
    year: 500, op: 'rename', from: 'Jin Empire', to: 'Southern Qi',
    note: '东晋已于 420 年灭亡，公元 500 年江南为南齐（479–502）。',
    noteEn: 'The Eastern Jin had fallen in 420; in AD 500 the lands south of the Yangtze were under the Southern Qi (479-502).',
    source: zhwiki('南齐'),
  },
  {
    year: 700, op: 'rename', from: 'Sui Empire', to: 'Tang Empire',
    note: '隋于 618 年灭亡，公元 700 年为唐（武周，690–705）。',
    noteEn: 'The Sui fell in 618; in AD 700 the dynasty was the Tang (Wu Zhou, 690-705).',
    source: zhwiki('武周'),
  },
  {
    year: 1000, op: 'rename', from: 'Nan Chao', to: 'Dali Kingdom',
    note: '南诏于 902 年灭亡，937 年起云南为大理国。',
    noteEn: 'Nanzhao fell in 902; from 937 Yunnan was the Dali Kingdom.',
    source: zhwiki('大理国'),
  },
  {
    year: 1100, op: 'rename', from: 'Nan Chao', to: 'Dali Kingdom',
    note: '同上，1100 年云南为大理国。',
    noteEn: 'As above; in 1100 Yunnan was the Dali Kingdom.',
    source: zhwiki('大理国'),
  },
  {
    year: 1200, op: 'rename', from: 'Nan Chao', to: 'Dali Kingdom',
    note: '同上，1200 年云南为大理国。',
    noteEn: 'As above; in 1200 Yunnan was the Dali Kingdom.',
    source: zhwiki('大理国'),
  },
  {
    year: 1200, op: 'rename', from: 'Mongol Empire', to: 'Mongol tribes',
    note: '大蒙古国于 1206 年建立，1200 年蒙古高原尚为诸部并立。',
    noteEn: 'The Mongol Empire was founded in 1206; in 1200 the Mongolian Plateau was still divided among separate tribes.',
    source: zhwiki('大蒙古国'),
  },
  {
    year: 1200, op: 'rename', from: 'Liao', to: 'Jin (Jurchen)',
    note: '辽已于 1125 年为金所灭，1200 年东北与华北属金。',
    noteEn: 'The Liao had been destroyed by the Jin (Jurchen) in 1125; in 1200 Northeast China and North China belonged to the Jin.',
    source: zhwiki('金朝'),
  },
  {
    year: 1200, op: 'splitByLine', target: 'Song Empire', line: SONG_JIN_LINE, side: 'north',
    a: 'Jin (Jurchen)', b: 'Southern Song',
    note: '原数据 1200 年宋的范围仍及华北。按 1142 年绍兴和议“东以淮水中流为界，西以大散关为界”拆分：线北并入金，线南为南宋（界线示意）。',
    noteEn: 'In the source data the Song in 1200 still extends over North China. It is split according to the 1142 Treaty of Shaoxing ("in the east the border is the midstream of the Huai River; in the west it is Dasan Pass"): the part north of the line is merged into the Jin (Jurchen) and the part south of it is the Southern Song (the boundary line is schematic).',
    source: zhwiki('绍兴和议'),
  },
  ...[1279, 1300].map((year) => ({
    year, op: 'merge', from: 'Tibet', into: 'Great Khanate',
    note: '元朝中央政府设总制院（后称宣政院）直接管理西藏地方事务，在西藏清查户口、设置驿站、征收赋税、驻扎军队、任命官员，实现了对西藏地方的有效管辖和治理。',
    noteEn: 'The central government of the Yuan dynasty set up the Supreme Control Commission of Buddhism (later the Commission for Buddhist and Tibetan Affairs) to manage local affairs in Xizang directly: it took censuses, set up courier stations, collected taxes, stationed troops and appointed officials there, exercising effective jurisdiction and governance.',
    source: OFFICIAL.xizang,
  })),
  ...[1878, 1880].map((year) => ({
    year, op: 'merge', from: 'Taiwan', into: 'Manchu Empire',
    note: '清于 1684 年设台湾府，隶属福建省，1885 年改设台湾为行省；原数据将台湾单列。',
    noteEn: 'The Qing set up Taiwan Prefecture under Fujian Province in 1684 and made Taiwan a province in 1885; the source data lists Taiwan separately.',
    source: OFFICIAL.taiwan,
  })),
  {
    year: 1920, op: 'rename', from: 'USSR', to: 'Soviet Russia',
    note: '苏联于 1922 年 12 月成立，1920 年为苏维埃俄国。',
    noteEn: 'The Soviet Union was founded in December 1922; in 1920 it was Soviet Russia.',
    source: zhwiki('俄罗斯苏维埃联邦社会主义共和国'),
  },
  {
    year: 1930, op: 'rename', from: 'White Russia', to: 'USSR',
    note: '原数据把 1930 年的苏联主体误标为“白俄罗斯”。',
    noteEn: 'The source data mislabels the main body of the Soviet Union in 1930 as "White Russia".',
    source: zhwiki('苏联'),
  },
  {
    year: 1930, op: 'merge', from: 'Far Eastern SSR', into: 'USSR',
    note: '远东共和国已于 1922 年并入苏俄。',
    noteEn: 'The Far Eastern Republic had been merged into Soviet Russia in 1922.',
    source: zhwiki('远东共和国'),
  },
  {
    year: 1200, op: 'rename', from: 'Fatimid Caliphate', to: 'Ayyubid Sultanate',
    note: '法蒂玛王朝已于 1171 年为萨拉丁所灭，1200 年埃及为阿尤布王朝。',
    noteEn: 'The Fatimid Caliphate had been destroyed by Saladin in 1171; in 1200 Egypt was under the Ayyubid dynasty.',
    source: zhwiki('阿尤布王朝'),
  },
  {
    year: 1200, op: 'merge', from: 'Buwayhid Emirates', into: 'Khwarazmian dynasty',
    note: '布韦希王朝已于 1062 年灭亡；1194 年花剌子模击灭塞尔柱残余后据有伊朗大部（西部边界示意）。',
    noteEn: 'The Buyid dynasty had fallen in 1062; after destroying the remnants of the Seljuks in 1194, the Khwarazmian Empire held most of Iran (the western boundary is schematic).',
    source: zhwiki('花剌子模王朝'),
  },
  {
    year: 1200, op: 'rename', from: 'Ghaznavid Emirate', to: 'Ghurid dynasty',
    note: '伽色尼王朝已于 1186 年为古尔王朝所灭。',
    noteEn: 'The Ghaznavid dynasty had been destroyed by the Ghurid dynasty in 1186.',
    source: zhwiki('古尔王朝'),
  },
  {
    year: 1200, op: 'rename', from: 'Buyid dynasty', to: 'Kashmir',
    note: '原数据把克什米尔谷地与印度河上游一带误标为布韦希王朝；当地在洛哈拉王朝（1003—约 1171 年）之后由武帕提婆家族统治。',
    noteEn: 'The source data mislabels the Vale of Kashmir and the upper Indus as the Buyid dynasty; after the Lohara dynasty (1003-c. 1171) Kashmir was ruled by the house of Vuppadeva.',
    source: 'https://en.wikipedia.org/wiki/Lohara_dynasty',
  },
  {
    year: 1200, op: 'rename', from: 'Imperial Japan (Fujiwara)', to: 'Kamakura Shogunate',
    note: '1185 年起日本进入镰仓幕府时代。',
    noteEn: 'From 1185 Japan entered the era of the Kamakura shogunate.',
    source: zhwiki('镰仓幕府'),
  },
  {
    year: 1400, op: 'rename', from: 'Shogun Japan (Kamakura)', to: 'Muromachi Shogunate',
    note: '镰仓幕府于 1333 年灭亡，1400 年为室町幕府。',
    noteEn: 'The Kamakura shogunate fell in 1333; in 1400 it was the Muromachi shogunate.',
    source: zhwiki('室町幕府'),
  },
  {
    year: 1400, op: 'rename', from: 'Chagatai Khanate', to: 'Moghulistan',
    note: '1400 年察合台汗国西部已归帖木儿，东部为东察合台汗国（蒙兀儿斯坦）。',
    noteEn: 'By 1400 the western part of the Chagatai Khanate had passed to Timur, and the eastern part was the Eastern Chagatai Khanate (Moghulistan).',
    source: zhwiki('东察合台汗国'),
  },
  {
    year: 1400, op: 'borrow', from: 1492, source_name: 'Ming Empire', name: 'Ming Empire', within: 'Great Khanate',
    note: '原数据 1400 年仍为元朝（大汗国）全境。明朝已于 1368 年建立，此处借用 1492 年明朝范围（与原元朝范围求交）作为近似。',
    noteEn: 'In the source data 1400 still shows the full extent of the Yuan dynasty (the Great Khanate). The Ming dynasty had been founded in 1368; here the 1492 extent of the Ming (intersected with the original Yuan extent) is borrowed as an approximation.',
    source: zhwiki('明朝'),
  },
  {
    year: 1400, op: 'borrow', from: 1492, source_name: 'Korea', name: 'Joseon', within: 'Great Khanate',
    note: '1392 年李成桂建立朝鲜王朝，此处借用 1492 年朝鲜范围。',
    noteEn: 'Yi Seong-gye founded the Joseon dynasty in 1392; here the 1492 extent of Joseon is borrowed.',
    source: zhwiki('朝鲜王朝'),
  },
  {
    year: 1400, op: 'splitByLine', target: 'Great Khanate', line: KHINGAN_LINE, side: 'east',
    a: 'Jurchen tribes', b: 'Great Khanate',
    note: '扣除明、朝鲜后的原元朝范围中，大兴安岭以东为女真诸部（界线示意）。',
    noteEn: 'Within the original Yuan extent that remains after the Ming and Joseon are removed, east of the Greater Khingan Range are the Jurchen tribes (the boundary line is schematic).',
    source: zhwiki('女真'),
  },
  {
    year: 1400, op: 'splitByLine', target: 'Great Khanate', line: ALTAI_LINE, side: 'west',
    a: 'Oirats', b: 'Northern Yuan',
    note: '其余漠南漠北为北元，阿尔泰山以西为瓦剌（界线示意）。',
    noteEn: 'The remaining lands south and north of the Gobi are the Northern Yuan, and west of the Altai Mountains are the Oirats (the boundary line is schematic).',
    source: zhwiki('北元'),
  },
  {
    year: 1492, op: 'splitByLine', target: 'Chagatai Khanate', line: KHINGAN_LINE, side: 'east',
    a: 'Jurchen tribes', b: 'Chagatai Khanate',
    note: '原数据把蒙古高原与东北一并标为察合台汗国。大兴安岭以东为女真诸部（界线示意）。',
    noteEn: 'The source data labels the Mongolian Plateau and Northeast China together as the Chagatai Khanate. East of the Greater Khingan Range are the Jurchen tribes (the boundary line is schematic).',
    source: zhwiki('女真'),
  },
  {
    year: 1492, op: 'splitByLine', target: 'Chagatai Khanate', line: ALTAI_LINE, side: 'east',
    a: 'Northern Yuan', b: 'Moghulistan',
    note: '阿尔泰山—哈密以东为北元（达延汗时期），以西为东察合台汗国（界线示意）。',
    noteEn: 'East of the line from the Altai Mountains to Hami is the Northern Yuan (in the time of Dayan Khan), and west of it is the Eastern Chagatai Khanate (the boundary line is schematic).',
    source: zhwiki('北元'),
  },
  {
    year: 1500, op: 'splitByLine', target: 'Chagatai Khanate', line: KHINGAN_LINE, side: 'east',
    a: 'Jurchen tribes', b: 'Chagatai Khanate',
    note: '同 1492 年：大兴安岭以东为女真诸部（界线示意）。',
    noteEn: 'As in 1492: east of the Greater Khingan Range are the Jurchen tribes (the boundary line is schematic).',
    source: zhwiki('女真'),
  },
  {
    year: 1500, op: 'splitByLine', target: 'Chagatai Khanate', line: ALTAI_LINE, side: 'east',
    a: 'Northern Yuan', b: 'Moghulistan',
    note: '同 1492 年：以东为北元，以西为东察合台汗国（界线示意）。',
    noteEn: 'As in 1492: to the east is the Northern Yuan and to the west the Eastern Chagatai Khanate (the boundary line is schematic).',
    source: zhwiki('北元'),
  },
  {
    year: 1700, op: 'merge', from: 'Post-Ming Warlords', into: 'Manchu Empire',
    note: '三藩之乱于 1681 年平定，1683 年清统一台湾，1700 年华南、西南均属清。',
    noteEn: 'The Revolt of the Three Feudatories was put down in 1681 and the Qing reunified Taiwan with the mainland in 1683; in 1700 South China and Southwest China both belonged to the Qing.',
    source: zhwiki('三藩之乱'),
  },
  {
    year: 1914, op: 'rename', from: 'Manchu Empire', to: 'Republic of China',
    note: '清朝于 1912 年结束，1914 年为中华民国北洋政府时期。',
    noteEn: 'The Qing dynasty ended in 1912; 1914 falls in the Beiyang government period of the Republic of China.',
    source: zhwiki('中华民国_(1912年—1949年)'),
  },
  ...[1920, 1930, 1938].map((year) => ({
    year, op: 'rename', from: year === 1938 ? 'Chinese warlords' : 'Chinese Warlords', to: 'Republic of China',
    note: '北洋政府与国民政府时期虽有地方军阀割据，国家名义上为中华民国。',
    noteEn: 'Although regional warlords held separate territories during the Beiyang government and Nationalist government periods, the state was in name the Republic of China.',
    source: zhwiki('中华民国_(1912年—1949年)'),
  })),
  ...[1914, 1920, 1930, 1938, 1945].map((year) => ({
    year, op: 'merge', from: 'Xinjiang', into: year === 1945 ? 'China' : 'Republic of China',
    note: '新疆为中华民国一省，杨增新、金树仁、盛世才等相继主政。',
    noteEn: 'Xinjiang was a province of the Republic of China, governed in succession by Yang Zengxin, Jin Shuren, Sheng Shicai and others.',
    source: zhwiki('新疆省_(中华民国)'),
  })),
  ...[1920, 1930].map((year) => ({
    year, op: 'merge', from: 'Manchuria', into: 'Republic of China',
    note: '东北为奉系主政，1928 年东北易帜归附国民政府。',
    noteEn: 'Northeast China was governed by the Fengtian clique, which gave its allegiance to the Nationalist government in the Northeast Flag Replacement of 1928.',
    source: zhwiki('东北易帜'),
  })),
  {
    year: 1938, op: 'borrow', from: 1930, source_name: 'Manchuria', within: 'Empire of Japan', name: 'Republic of China',
    note: '1931 年九一八事变后日本侵占中国东北，1932 年扶植伪满洲国，中国政府从未承认；1943 年《开罗宣言》规定，日本所窃取于中国之领土，例如东北、台湾、澎湖群岛等，归还中国。原数据把东北画入日本，此处仍作中国领土显示（范围借用 1930 年）。',
    noteEn: 'After the September 18 Incident of 1931 Japan occupied Northeast China and in 1932 set up the puppet state of Manchukuo, which the Chinese government never recognized; the Cairo Declaration of 1943 stated that all the territories Japan had stolen from China, such as Northeast China, Taiwan and the Penghu Islands, should be restored to China. The source data draws the Northeast as part of Japan; here it is shown as Chinese territory (extent borrowed from 1930).',
    // 《台湾问题与新时代中国统一事业》白皮书（2022 年 8 月）
    source: 'http://ws.china-embassy.gov.cn/sgxw/202208/t20220811_10740813.htm',
  },
  // 近现代西亚与南亚：原数据沿用别的年代的国界
  ...[1930, 1938].flatMap((year) => ['Armenia', 'Syria (France)'].map((within) => ({
    year, op: 'borrow', from: 1945, source_name: 'Turkey', within, name: year === 1930 ? 'Republic of Turkey' : 'Turkey', skip: HATAY,
    note: '1923 年《洛桑条约》已大体划定土耳其共和国的疆界，原数据仍按 1920 年《塞夫尔条约》把安纳托利亚东部与东南部划归亚美尼亚、叙利亚等；此处借用 1945 年范围改正，哈塔伊 1939 年才并入土耳其，仍留在叙利亚。',
    noteEn: 'The Treaty of Lausanne of 1923 had largely settled the borders of the Republic of Turkey, but the source data still follows the Treaty of Sevres of 1920 and gives eastern and southeastern Anatolia to Armenia, Syria and others; here this is corrected with the 1945 extent. Hatay joined Turkey only in 1939 and stays with Syria.',
    source: zhwiki('洛桑条约'),
  }))),
  ...[[1930, 'Armenia'], [1930, 'Azerbaijan'], [1930, 'Georgia'], [1938, 'Armenia']].map(([year, from]) => ({
    year, op: 'merge', from, into: 'USSR',
    note: '1922 年外高加索三国组成的联邦加入苏联，1936 年分为三个加盟共和国；原数据把它们单列，此处并入苏联显示。',
    noteEn: 'In 1922 the federation of the three Transcaucasian republics joined the Soviet Union, and in 1936 it was split into three union republics; the source data lists them separately, and here they are shown merged into the Soviet Union.',
    source: zhwiki('外高加索社会主义联邦苏维埃共和国'),
  })),
  ...['India', 'Pakistan', 'Bangladesh'].map((from) => ({
    year: 1945, op: 'merge', from, into: 'British Raj',
    note: '印度与巴基斯坦 1947 年 8 月才分别独立，孟加拉国 1971 年独立；1945 年仍为英属印度，原数据却画成分治之后的样子。',
    noteEn: 'India and Pakistan became independent only in August 1947 and Bangladesh in 1971; in 1945 this was still British India, though the source data draws it as after partition.',
    source: zhwiki('印巴分治'),
  })),
  ...[1938, 1945].map((year) => ({
    year, op: 'rename', from: 'Israel', to: 'Mandatory Palestine (GB)',
    note: '以色列 1948 年 5 月才建国，此前为英国委任统治下的巴勒斯坦。',
    noteEn: 'Israel was founded only in May 1948; before that the area was Palestine under British mandate.',
    source: zhwiki('巴勒斯坦託管地'),
  })),
  ...[1960, 1994, 2000, 2010].map((year) => ({
    year, op: 'view', country: 'PSX', within: 'Israel', into: 'Palestine',
    note: '约旦河西岸与加沙地带为巴勒斯坦被占领土，1967 年前分别由约旦、埃及控制；1988 年 11 月巴勒斯坦国宣告成立，中国随即承认。原数据把两地画入以色列，此处单列（范围取 Natural Earth 中国视角的国界数据）。',
    noteEn: 'The West Bank and the Gaza Strip are occupied Palestinian territory, controlled before 1967 by Jordan and Egypt respectively. In November 1988 the State of Palestine was proclaimed and China recognized it at once. The source data draws both as part of Israel; here they are shown separately (extent taken from the China point-of-view national-boundary data of Natural Earth).',
    source: 'https://www.mfa.gov.cn/gjhdq_676201/gj_676203/yz_676205/1206_676332/sbgx_676336/',
  })),
  ...[1994, 2000, 2010].map((year) => ({
    year, op: 'merge', from: 'Turkish Cypriot-administered area', into: 'Cyprus',
    note: '塞浦路斯北部的“北塞浦路斯土耳其共和国”只有土耳其承认，联合国安理会第 541 号决议认定其成立在法律上无效；此处并入塞浦路斯显示。',
    noteEn: 'The "Turkish Republic of Northern Cyprus" in the north of the island is recognized only by Turkey, and UN Security Council Resolution 541 considers its declaration legally invalid; here it is shown merged into Cyprus.',
    source: zhwiki('北塞浦路斯'),
  })),
  {
    year: 1945, op: 'merge', from: 'Manchuria', into: 'China',
    note: '1945 年日本投降，伪满洲国覆灭，东北依《开罗宣言》《波茨坦公告》归还中国。',
    noteEn: 'With the surrender of Japan in 1945 the puppet state of Manchukuo collapsed, and Northeast China was restored to China under the Cairo Declaration and the Potsdam Proclamation.',
    source: OFFICIAL.taiwan,
  },
  {
    year: 1945, op: 'merge', from: 'Taiwan', into: 'China',
    note: '1945 年 10 月 25 日，中国政府宣告“恢复对台湾行使主权”，中国从法律和事实上收复了台湾。',
    noteEn: 'On 25 October 1945 the Chinese government announced that it was resuming the exercise of sovereignty over Taiwan; China had recovered Taiwan both de jure and de facto.',
    source: OFFICIAL.taiwan,
  },
  {
    year: 1960, op: 'merge', from: 'Tibet', into: 'China',
    note: '1951 年 5 月 23 日《十七条协议》签订，西藏和平解放；原数据 1960 年仍将西藏单列，此处并入。',
    noteEn: 'Xizang was peacefully liberated with the signing of the 17-Article Agreement on 23 May 1951; the source data still lists it separately in 1960, and it is merged here.',
    source: OFFICIAL.xizang,
  },
  ...[1960, 1994, 2000, 2010].map((year) => ({
    year, op: 'merge', from: 'Taiwan', into: 'China',
    note: '世界上只有一个中国，台湾是中国的一部分；原数据将台湾单列，此处并入。',
    noteEn: 'There is only one China in the world, and Taiwan is part of China; the source data lists Taiwan separately, and it is merged here.',
    source: OFFICIAL.taiwan,
  })),

  // 香港：原数据自 1650 年起一律单列
  ...[
    [1650, 'Manchu Empire'], [1700, 'Manchu Empire'], [1715, 'Manchu Empire'], [1783, 'Qing Empire'], [1800, 'Qing Empire'], [1815, 'Manchu Empire'],
    [1878, 'Manchu Empire'], [1880, 'Manchu Empire'], [1900, 'Manchu Empire'], [1914, 'Republic of China'], [1920, 'Republic of China'], [1930, 'Republic of China'],
    [1938, 'Republic of China'], [1945, 'China'], [1960, 'China'], [1994, 'China'], [2000, 'China'], [2010, 'China'],
  ].map(([year, into]) => ({
    year, op: 'merge', from: 'Hong Kong', into,
    note: '香港是中国领土，曾受英国殖民统治，1997 年 7 月 1 日中国对香港恢复行使主权；原数据各年份均把香港单列，依中国政府立场并入中国显示。',
    noteEn: 'Hong Kong is Chinese territory; it was for a time under British colonial rule, and on 1 July 1997 China resumed the exercise of sovereignty over it. The source data lists Hong Kong separately in every year; in line with the position of the Chinese government it is shown merged into China.',
    // 《“一国两制”在香港特别行政区的实践》白皮书（2014 年 6 月）
    source: 'https://ec.china-embassy.gov.cn/chn/sgxw/201406/t20140612_4230375.htm',
  })),

  // 元以后西藏属历代中央政府版图；原数据在明、清初与民国时期将西藏单列，须在上面的明朝借用与民国更名之后合并
  ...[[1400, 'Ming Empire'], [1492, 'Ming Empire'], [1500, 'Ming Chinese Empire'], [1530, 'Ming Chinese Empire'], [1600, 'Ming Chinese Empire']].map(([year, into]) => ({
    year, op: 'merge', from: 'Tibet', into,
    note: '明朝中央政府在西藏实施多封众建，封各地政教首领以“法王”“王”“灌顶国师”等名号，设乌思藏、朵甘两个卫指挥使司和俄力思军民元帅府，分别管理卫藏、昌都等地和阿里地区的军政事务；原数据将西藏单列，此处并入。',
    noteEn: 'The central government of the Ming dynasty enfeoffed religious and political leaders across Xizang with titles such as Prince of Dharma, Prince and National Master in Tantrism, and set up the U-Tsang and Do-kham regional military commissions and the Ngari Commanding Tribal Office to manage military and political affairs in U-Tsang, Qamdo and Ngari. The source data lists Xizang separately, and it is merged here.',
    source: OFFICIAL.xizang,
  })),
  ...[1650, 1700, 1715].map((year) => ({
    year, op: 'merge', from: 'Tibet', into: 'Manchu Empire',
    note: '清朝中央政府先后册封五世达赖（1653 年）和五世班禅（1713 年），此后历世达赖、班禅均须中央政府册封；又设驻藏大臣，代表中央监督、共管西藏军政事务。原数据将西藏单列，此处并入。',
    noteEn: 'The Qing central government granted honorific titles to the Fifth Dalai Lama (1653) and the Fifth Panchen Lama (1713), after which every Dalai Lama and Panchen Lama had to be confirmed by the central government, and it posted grand ministers resident in Xizang to supervise and share in military and political affairs there. The source data lists Xizang separately, and it is merged here.',
    source: OFFICIAL.xizang,
  })),
  ...[1914, 1920, 1930, 1938, 1945].map((year) => ({
    year, op: 'merge', from: 'Tibet', into: year === 1945 ? 'China' : 'Republic of China',
    note: '清朝灭亡后，中华民国继续对西藏实施主权管辖：1912 年《中华民国临时约法》规定西藏是中华民国领土的一部分，1929 年设蒙藏委员会，1940 年在拉萨设驻藏办事处。国际上没有一个国家和政府承认过“西藏独立”。原数据将西藏单列，此处并入。',
    noteEn: 'After the fall of the Qing the Republic of China continued to exercise sovereignty over Xizang: the Provisional Constitution of 1912 stipulated that Xizang was part of its territory, the Commission for Mongolian and Tibetan Affairs was set up in 1929, and the commission opened an office in Lhasa in 1940. No country or government in the world has ever recognized an "independence" of Xizang. The source data lists Xizang separately, and it is merged here.',
    source: OFFICIAL.xizang,
  })),
  ...[1914, 1920, 1930, 1938].map((year) => ({
    year, op: 'merge', from: 'Mongolia', into: 'Republic of China',
    note: '外蒙古 1911 年底宣布独立，1915 年《中俄蒙协约》确认外蒙古为中国领土的一部分，改行自治，1921 年后在苏俄支持下另立政府；中华民国至 1946 年 1 月方承认其独立，此处按当时的法理地位并入中华民国显示。',
    noteEn: 'Outer Mongolia declared independence at the end of 1911; the 1915 tripartite Treaty of Kyakhta between China, Russia and Mongolia recognized it as part of Chinese territory with autonomy; after 1921 it set up a separate government with the support of Soviet Russia. The Republic of China did not recognize its independence until January 1946, and here it is shown merged into the Republic of China according to its legal status at the time.',
    source: zhwiki('外蒙古独立'),
  })),

  // 元代高丽为藩属而非直辖
  ...[1279, 1300].map((year) => ({
    year, op: 'borrow', from: 1200, source_name: 'Goryeo', name: 'Goryeo', within: 'Great Khanate',
    note: '高丽为元朝藩属：元设征东行省而以高丽国王兼领，高丽仍保有王室与国号。原数据把朝鲜半岛并入元朝，此处借用 1200 年高丽范围单列。',
    noteEn: 'Goryeo was a vassal of the Yuan dynasty: the Yuan set up the Branch Secretariat for Conquering the East (Zhengdong Xingsheng) but had the King of Goryeo head it concurrently, and Goryeo kept its royal house and its state name. The source data merges the Korean Peninsula into the Yuan; here the 1200 extent of Goryeo is borrowed and shown separately.',
    source: zhwiki('征东行省'),
  })),

  // 1530：原数据蒙古高原、新疆东部、西伯利亚与朝鲜半岛南部空缺，以校勘后的 1500 年同一政权补足空白
  {
    year: 1530, op: 'rename', from: 'Bukara Khanate', to: 'Yarkent Khanate',
    note: '1514 年赛义德汗建立叶尔羌汗国，据有塔里木盆地；原数据把这一范围误标为布哈拉汗国。',
    noteEn: 'Sultan Said Khan founded the Yarkent Khanate in 1514 and held the Tarim Basin; the source data mislabels this area as the Khanate of Bukhara.',
    source: zhwiki('叶尔羌汗国'),
  },
  {
    year: 1530, op: 'rename', from: 'central Asian khanates', to: 'Siberians',
    note: '原数据把北冰洋沿岸的一块标为“中亚诸汗国”，实为西伯利亚诸部。',
    noteEn: 'The source data labels an area on the Arctic coast as "central Asian khanates"; these were in fact the Siberian tribes.',
    source: zhwiki('俄国征服西伯利亚'),
  },
  {
    year: 1530, op: 'borrow', from: 1500, source_name: 'Northern Yuan', name: 'Northern Yuan',
    note: '原数据 1530 年蒙古高原空缺；此时为达延汗统一漠南漠北后的北元，借用 1500 年范围补足。',
    noteEn: 'In the source data the Mongolian Plateau is blank in 1530; at this time it was the Northern Yuan after Dayan Khan had unified the lands south and north of the Gobi, and the 1500 extent is borrowed to fill the gap.',
    source: zhwiki('北元'),
  },
  {
    year: 1530, op: 'borrow', from: 1500, source_name: 'Oirat Confederation', name: 'Oirat Confederation',
    note: '同上，阿尔泰山一带为瓦剌，借用 1500 年范围补足。',
    noteEn: 'As above; the Oirats were in the Altai Mountains area, and the 1500 extent is borrowed to fill the gap.',
    source: zhwiki('瓦剌'),
  },
  {
    year: 1530, op: 'borrow', from: 1500, source_name: 'Moghulistan', name: 'Moghulistan',
    note: '原数据 1530 年吐鲁番、哈密一带空缺；此地为察合台后裔的吐鲁番汗国所据，借用 1500 年东察合台汗国范围补足。',
    noteEn: 'In the source data the Turpan and Hami area is blank in 1530; it was held by the Turpan Khanate of the descendants of Chagatai, and the 1500 extent of the Eastern Chagatai Khanate is borrowed to fill the gap.',
    source: zhwiki('叶尔羌汗国'),
  },
  {
    year: 1530, op: 'borrow', from: 1500, source_name: 'Siberians', name: 'Siberians',
    note: '原数据 1530 年西伯利亚大部空缺，借用 1500 年西伯利亚诸部范围补足。',
    noteEn: 'In the source data most of Siberia is blank in 1530; the 1500 extent of the Siberian tribes is borrowed to fill the gap.',
    source: zhwiki('俄国征服西伯利亚'),
  },
  {
    year: 1530, op: 'borrow', from: 1500, source_name: 'Korea', name: 'Korea',
    note: '原数据 1530 年朝鲜王朝缺汉城以南，借用 1500 年范围补足。',
    noteEn: 'In the source data the Joseon dynasty in 1530 lacks the area south of Hanseong (Seoul); the 1500 extent is borrowed to fill the gap.',
    source: zhwiki('朝鲜王朝'),
  },

  // 1600—1800：原数据把蒙古高原、新疆乃至西伯利亚合标为一块“中亚诸汗国”，按各时期的实际政权拆分
  {
    year: 1600, op: 'splitByLine', target: 'central Asian khanates', line: SIBERIA_LINE, side: 'north', a: 'Siberians', b: 'central Asian khanates',
    note: '原数据把蒙古高原、新疆与西伯利亚合标为一块“中亚诸汗国”。萨彦岭—贝加尔湖—黑龙江一线以北为西伯利亚诸部，俄国此时方越过乌拉尔山（界线示意）。',
    noteEn: 'The source data labels the Mongolian Plateau, Xinjiang and Siberia together as a single "central Asian khanates". North of the line from the Sayan Mountains through Lake Baikal to the Amur River are the Siberian tribes; Russia was only just crossing the Ural Mountains at this time (the boundary line is schematic).',
    source: zhwiki('俄国征服西伯利亚'),
  },
  {
    year: 1600, op: 'splitByLine', target: 'central Asian khanates', line: ALTAI_LINE, side: 'east', a: 'Northern Yuan', b: 'central Asian khanates',
    note: '阿尔泰山以东的漠南漠北为北元（察哈尔、土默特、喀尔喀诸部，界线示意）。',
    noteEn: 'The lands south and north of the Gobi east of the Altai Mountains are the Northern Yuan (the Chahar, Tumed and Khalkha tribes; the boundary line is schematic).',
    source: zhwiki('北元'),
  },
  {
    year: 1600, op: 'splitByLine', target: 'central Asian khanates', line: TIANSHAN_LINE, side: 'north', a: 'Oirats', b: 'Yarkent Khanate',
    note: '天山以北为瓦剌（卫拉特诸部），以南的塔里木盆地与吐鲁番为叶尔羌汗国（界线示意）。',
    noteEn: 'North of the Tian Shan are the Oirats (the Oirat tribes); the Tarim Basin and Turpan to the south are the Yarkent Khanate (the boundary line is schematic).',
    source: zhwiki('叶尔羌汗国'),
  },
  {
    year: 1650, op: 'splitByLine', target: 'central Asian khanates', line: SIBERIA_LINE, side: 'north', a: 'Siberians', b: 'central Asian khanates',
    note: '原数据把蒙古高原、新疆与贝加尔湖一带合标为“中亚诸汗国”。贝加尔湖与外贝加尔俄国尚未设堡（尼布楚 1658 年、伊尔库茨克 1661 年），为布里亚特等西伯利亚诸部（界线示意）。',
    noteEn: 'The source data labels the Mongolian Plateau, Xinjiang and the Lake Baikal area together as "central Asian khanates". Russia had not yet built forts around Lake Baikal or in Transbaikalia (Nerchinsk in 1658, Irkutsk in 1661); the area was that of the Buryats and other Siberian tribes (the boundary line is schematic).',
    source: zhwiki('俄国征服西伯利亚'),
  },
  {
    year: 1650, op: 'splitByLine', target: 'central Asian khanates', line: ALTAI_LINE, side: 'east', a: 'Khalkha', b: 'central Asian khanates',
    note: '1635 年漠南蒙古归附后金（清），漠北为喀尔喀三部（界线示意）。',
    noteEn: 'In 1635 the Mongols south of the Gobi submitted to the Later Jin (Qing); north of the Gobi were the three Khalkha divisions (the boundary line is schematic).',
    source: zhwiki('喀尔喀蒙古'),
  },
  {
    year: 1650, op: 'splitByLine', target: 'central Asian khanates', line: TIANSHAN_LINE, side: 'north', a: 'Dzungar Khanate', b: 'Yarkent Khanate',
    note: '天山以北为准噶尔汗国（17 世纪 30 年代立国），以南为叶尔羌汗国（界线示意）。',
    noteEn: 'North of the Tian Shan is the Dzungar Khanate (founded in the 1630s) and south of it is the Yarkent Khanate (the boundary line is schematic).',
    source: zhwiki('准噶尔汗国'),
  },
  {
    year: 1700, op: 'splitByLine', target: 'central Asian khanates', line: SIBERIA_LINE, side: 'north', a: 'Tsardom of Muscovy', b: 'central Asian khanates',
    note: '1689 年《尼布楚条约》划定中俄东段边界，外贝加尔属俄国（界线示意）。',
    noteEn: 'The 1689 Treaty of Nerchinsk delimited the eastern section of the Sino-Russian border; Transbaikalia belonged to Russia (the boundary line is schematic).',
    source: zhwiki('尼布楚条约'),
  },
  {
    year: 1700, op: 'splitByLine', target: 'central Asian khanates', line: ALTAI_LINE, side: 'east', a: 'Manchu Empire', b: 'central Asian khanates',
    note: '1691 年喀尔喀蒙古在多伦会盟归附清朝，1696 年清军于昭莫多大败噶尔丹，漠北属清（界线示意）。',
    noteEn: 'In 1691 the Khalkha Mongols submitted to the Qing dynasty at the Dolon Nor Assembly, and in 1696 Qing forces routed Galdan at Jao Modo; the lands north of the Gobi belonged to the Qing (the boundary line is schematic).',
    source: zhwiki('喀尔喀蒙古'),
  },
  {
    year: 1700, op: 'rename', from: 'central Asian khanates', to: 'Dzungar Khanate',
    note: '其余新疆与阿尔泰山以西为准噶尔汗国，1680 年已吞并叶尔羌汗国。',
    noteEn: 'The remainder, Xinjiang and the area west of the Altai Mountains, is the Dzungar Khanate, which had annexed the Yarkent Khanate in 1680.',
    source: zhwiki('准噶尔汗国'),
  },
  {
    year: 1715, op: 'splitByLine', target: 'central Asian khanates', line: ALTAI_LINE, side: 'east', a: 'Manchu Empire', b: 'Dzungar Khanate',
    note: '1715 年清与准噶尔沿阿尔泰山对峙：以东喀尔喀属清，以西为准噶尔汗国（界线示意）。',
    noteEn: 'In 1715 the Qing and the Dzungars faced each other along the Altai Mountains: Khalkha to the east belonged to the Qing, and to the west was the Dzungar Khanate (the boundary line is schematic).',
    source: zhwiki('准噶尔汗国'),
  },
  ...[1783, 1800].map((year) => ({
    year, op: 'splitByLine', target: 'central Asian khanates', box: [73.4, 35.5, 80.5, 41.4], a: 'Qing Empire', b: 'central Asian khanates',
    note: '1759 年清朝平定大小和卓之乱，统一天山南路；原数据仍把喀什噶尔一带划在“中亚诸汗国”。',
    noteEn: 'In 1759 the Qing dynasty put down the Revolt of the Altishahr Khojas (the Elder and Younger Khojas) and unified the region south of the Tian Shan; the source data still places the Kashgar area in "central Asian khanates".',
    source: zhwiki('大小和卓之乱'),
  })),

  // 原数据缺失的岛屿：以 Natural Earth 陆地轮廓补给当时的所属政权（只填空白，不覆盖已有政权）
  ...[[1700, 'Manchu Empire'], [1715, 'Manchu Empire'], [1783, 'Qing Empire'], [1800, 'Qing Empire'], [1815, 'Manchu Empire']].map(([year, into]) => ({
    year, op: 'claimLand', land: '台湾岛', area: TAIWAN_AREA, into,
    note: '1683 年清统一台湾，次年设台湾府，隶属福建省；原数据缺台湾岛。',
    noteEn: 'The Qing reunified Taiwan with the mainland in 1683, and the following year Taiwan Prefecture was established under Fujian Province; the source data lacks the island of Taiwan.',
    source: OFFICIAL.taiwan,
  })),
  {
    year: 1900, op: 'claimLand', land: '台湾岛', area: TAIWAN_AREA, into: 'Imperial Japan',
    note: '1895 年 4 月，日本迫使战败的清政府签订不平等的《马关条约》，割让台湾及澎湖列岛，台湾被日本侵占达半个世纪，1945 年由中国收复。原数据缺台湾岛；历史疆界按当时实际情形绘制，图上另注“日本侵占”。',
    noteEn: 'In April 1895 Japan forced the defeated Qing government to sign the unequal Treaty of Shimonoseki and cede Taiwan and the Penghu Islands. Japan occupied Taiwan for half a century, until China recovered it in 1945. The source data lacks the island; historical boundaries are drawn as they actually stood at the time, and the map labels the island as occupied by Japan.',
    source: OFFICIAL.taiwan,
  },
  ...[[1492, 'Ming Empire'], [1500, 'Ming Chinese Empire'], [1530, 'Ming Chinese Empire'], [1600, 'Ming Chinese Empire'], [1783, 'Qing Empire']].map(([year, into]) => ({
    year, op: 'claimLand', land: '海南岛', area: HAINAN_AREA, into,
    note: '海南岛自西汉设珠崖、儋耳二郡，明清为琼州府；原数据缺海南岛。',
    noteEn: "The two commanderies of Zhuya and Dan'er were established on Hainan Island under the Western Han, and under the Ming and Qing it was Qiongzhou Prefecture; the source data lacks Hainan Island.",
    source: zhwiki('琼州府'),
  })),

  // 原数据把海南岛单列为一个政权
  ...[[-1, 'Han'], [100, 'Han'], [200, 'Han'], [300, 'Jin'], [400, 'Jin']].map(([year, into]) => ({
    year, op: 'merge', from: 'Hainan', into,
    note: '西汉元封元年（前 110 年）在海南岛设珠崖等郡，初元三年（前 46 年）罢郡后属合浦郡朱庐县，东汉建武十九年（43 年）改珠崖县，历三国至晋仍属合浦、珠崖等郡。原数据将海南岛单列，此处并入。',
    noteEn: 'In 110 BC the Western Han set up Zhuya and other commanderies on Hainan Island; when they were abolished in 46 BC the island came under Zhulu County of Hepu Commandery, renamed Zhuya County in 43 under the Eastern Han, and through the Three Kingdoms and the Jin it remained under commanderies such as Hepu and Zhuya. The source data shows the island on its own, and it is merged here.',
    source: OFFICIAL.hainan,
  })),
  ...[[700, 'Tang Empire'], [800, 'Tang Empire'], [900, 'Tang Empire']].map(([year, into]) => ({
    year, op: 'merge', from: 'Hainan', into,
    note: '南朝梁在海南岛设崖州，唐设琼、崖、振、儋、万安五州；原数据将海南岛单列，此处并入。',
    noteEn: "The Liang dynasty set up Yazhou on Hainan Island, and the Tang had five prefectures there: Qiong, Ya, Zhen, Dan and Wan'an; the source data shows the island on its own, and it is merged here.",
    source: zhwiki('琼州'),
  })),
  ...[[1000, 'Song Empire'], [1100, 'Song Empire'], [1200, 'Southern Song'], [1279, 'Great Khanate'], [1300, 'Great Khanate'], [1400, 'Ming Empire']].map(([year, into]) => ({
    year, op: 'merge', from: 'Hainan', into,
    note: '海南岛的琼州宋属广南西路，元属湖广行省，明为琼州府；原数据将海南岛单列，此处并入。',
    noteEn: 'Qiongzhou on Hainan Island belonged to the Guangnan West Circuit under the Song and to the Huguang province under the Yuan, and was Qiongzhou Prefecture under the Ming; the source data shows the island on its own, and it is merged here.',
    source: zhwiki('琼州'),
  })),

  // 中印边界：原数据把藏南与西段、中段的争议地区划给阿萨姆、英属印度或印度，按中国政府立场并入中国；须在上面的更名之后执行
  ...CHINA_YEARS.map(([year, into]) => ({
    year, op: 'transfer', land: '藏南地区', claim: SOUTH_TIBET, into,
    note: year < 1815
      ? '藏南地区（门隅、珞瑜、下察隅）属西藏地方；原数据将其划出中国，此处并入（范围取 Natural Earth 中国视角的争议地区与国界数据）。'
      : year < 1914
      ? '藏南地区（门隅、珞瑜、下察隅）属西藏地方，英属印度的行政管辖此时止于山麓的“外线”；原数据将其划出中国，此处并入（范围取 Natural Earth 中国视角的争议地区与国界数据）。'
      : '1914 年英印单方面划出“麦克马洪线”，中国历届政府均不承认，印度自 1951 年起逐步占据藏南地区。藏南地区位于西藏自治区，有史以来就是中国领土，此处并入中国显示（范围取 Natural Earth 中国视角的争议地区与国界数据）。',
    noteEn: year < 1815
      ? 'Zangnan (Monyul, Loyul and Lower Zayul) belonged to Xizang; the source data places it outside China, and here it is merged in (extent taken from the China point-of-view disputed-area and national-boundary data of Natural Earth).'
      : year < 1914
      ? 'Zangnan (Monyul, Loyul and Lower Zayul) belonged to Xizang, and at this time the administrative jurisdiction of British India stopped at the "Outer Line" along the foothills; the source data places it outside China, and here it is merged in (extent taken from the China point-of-view disputed-area and national-boundary data of Natural Earth).'
      : 'In 1914 British India unilaterally drew the "McMahon Line", which successive Chinese governments have all refused to recognize, and from 1951 India gradually occupied Zangnan. Zangnan is Chinese territory, and it is shown merged into China (extent taken from the China point-of-view disputed-area and national-boundary data of Natural Earth).',
    source: OFFICIAL.zangnan,
  })),
  ...CHINA_YEARS.map(([year, into]) => ({
    year, op: 'transfer', land: '中印边界西段、中段', claim: WEST_SECTOR, into,
    note: '中印边界西段、中段另有数处中国主张属西藏阿里地区的争议地区，原数据划出中国；依中国政府立场并入中国显示（范围取 Natural Earth 中国视角的争议地区与国界数据）。',
    noteEn: 'In the western and middle sectors of the China-India boundary there are several further disputed areas that China claims as part of the Ngari area of Xizang, which the source data places outside China; in line with the position of the Chinese government they are shown merged into China (extent taken from the China point-of-view disputed-area and national-boundary data of Natural Earth).',
    source: zhwiki('中印边界问题'),
  })),

  // 宋元以后中央政府开始在澎湖、台湾设治；原数据自 1279 年起多缺台湾岛，补绘岛上诸部
  ...[1279, 1300, 1400, 1530, 1600, 1650].map((year) => ({
    year, op: 'claimLand', land: '台湾岛', area: TAIWAN_AREA, into: 'Taiwanese Tribes',
    note: year < 1650
      ? '宋元以后，中国历代中央政府开始在澎湖、台湾设治，实施行政管辖。原数据缺台湾岛，此处补绘岛上诸部，与 1200 年、1492 年的切片一致（示意）。'
      : '1624 年荷兰殖民者侵占台湾南部，1662 年民族英雄郑成功驱逐荷兰殖民者，收复台湾。原数据缺台湾岛，此处补绘岛上诸部（示意）。',
    noteEn: year < 1650
      ? 'From the Song and Yuan dynasties onward the central governments of China began to set up administrative bodies in Penghu and Taiwan. The source data lacks the island of Taiwan; the tribes on the island are drawn in here, as in the slices for 1200 and 1492 (schematic).'
      : 'Dutch colonialists invaded southern Taiwan in 1624; in 1662 the national hero Zheng Chenggong drove them out and recovered Taiwan. The source data lacks the island of Taiwan; the tribes on the island are drawn in here (schematic).',
    source: OFFICIAL.taiwan,
  })),

  // 原数据把今中国境内一些地方画给境外或无关的政权：境内部分按当时的归属改正（范围取 Natural Earth 中国视角的国界数据）
  {
    year: -200, op: 'view', country: 'CHN', within: 'Thai', box: [83, 26, 98.9, 34.5], into: 'Proto-Tibetan cultures', prec: 1,
    note: '考古与学术研究表明，早在远古时期藏族先民就居住在西藏高原；原数据把青藏高原误标为台语诸部，此处改正（示意）。',
    noteEn: 'Archaeological and academic research shows that the ancestors of the Tibetan people had lived on the plateau of Xizang since remote antiquity; the source data mislabels the plateau as belonging to Tai-speaking peoples, which is corrected here (schematic).',
    source: OFFICIAL.xizang,
  },
  {
    year: -200, op: 'view', country: 'CHN', within: 'Thai', into: 'Southwestern Yi', prec: 1,
    note: '今云南、贵州与川西一带秦汉时统称“西南夷”，见《史记·西南夷列传》；原数据标为台语诸部，境内部分改正（示意）。',
    noteEn: 'In Qin and Han times the peoples of present-day Yunnan, Guizhou and western Sichuan were known collectively as the Southwestern Yi, as in the chapter on them in the Records of the Grand Historian; the source data labels the area as Tai-speaking peoples, and the part within China is corrected here (schematic).',
    source: zhwiki('西南夷'),
  },
  ...[[-200, 'Bactria'], [-100, 'Yuezhi']].map(([year, within]) => ({
    year, op: 'view', country: 'CHN', within, into: 'Western Regions city-states', prec: 1,
    note: '今喀什、塔什库尔干一带当时为疏勒等西域城郭诸国，公元前 60 年起归西域都护府管辖；原数据画入中亚政权，境内部分改正（示意）。',
    noteEn: 'The area of present-day Kashgar and Taxkorgan then held Shule and other city-states of the Western Regions, which came under the Protectorate of the Western Regions in 60 BC; the source data assigns it to a Central Asian state, and the part within China is corrected here (schematic).',
    source: OFFICIAL.xinjiang,
  })),
  {
    year: 600, op: 'view', country: 'CHN', within: 'Thai Kingdoms', into: 'Cuan', prec: 1,
    note: '南北朝至唐初，今云南东部、中部由受中原王朝册封的爨氏主政；原数据标为泰人诸国，境内部分改正（示意）。',
    noteEn: 'From the Northern and Southern dynasties to the early Tang, eastern and central Yunnan was governed by the Cuan clan, who held titles from the dynasties of the Central Plains; the source data labels the area as Tai kingdoms, and the part within China is corrected here (schematic).',
    source: zhwiki('爨氏'),
  },
  {
    year: 700, op: 'drop', target: 'Nan-Zhao',
    note: '南诏 738 年方统一六诏立国，以洱海地区为中心；原数据在 700 年即标出南诏，且画在今缅甸东部，删去。',
    noteEn: 'Nanzhao was founded only in 738, when the six zhao were united, with its centre around Erhai Lake; the source data already shows it in 700, and in present-day eastern Myanmar, so it is removed.',
    source: zhwiki('南诏'),
  },
  {
    year: 700, op: 'view', country: 'CHN', within: 'Thai Kingdoms', into: 'Tang Empire', prec: 1,
    note: '唐于 664 年设姚州都督府，统辖今云南一带的羁縻州；原数据标为泰人诸国，境内部分改正（示意）。',
    noteEn: 'In 664 the Tang set up the Yaozhou Area Command over the prefectures of present-day Yunnan; the source data labels the area as Tai kingdoms, and the part within China is corrected here (schematic).',
    source: zhwiki('姚州_(云南)'),
  },
  {
    year: 600, op: 'view', country: 'CHN', within: 'Kanauj', into: 'Zhangzhung Kingdom', prec: 1,
    note: '今西藏阿里一带当时为象雄（羊同），7 世纪中叶并入吐蕃；原数据画入北印度的曲女城，境内部分改正（示意）。',
    noteEn: 'The Ngari area of present-day Xizang was then the land of Zhangzhung, which was absorbed by Tubo in the mid-7th century; the source data assigns it to Kannauj in northern India, and the part within China is corrected here (schematic).',
    source: zhwiki('象雄'),
  },
  {
    year: 700, op: 'view', country: 'CHN', within: 'Kanauj', into: 'Tufan Empire', prec: 1,
    note: '今西藏阿里一带 7 世纪中叶已并入吐蕃；原数据画入北印度的曲女城，境内部分改正（示意）。',
    noteEn: 'The Ngari area of present-day Xizang had been absorbed by Tubo in the mid-7th century; the source data assigns it to Kannauj in northern India, and the part within China is corrected here (schematic).',
    source: zhwiki('象雄'),
  },
  ...[[1100, 'Thai'], [1200, 'Kamarupa']].map(([year, within]) => ({
    year, op: 'view', country: 'CHN', within, into: 'Dali Kingdom', prec: 1,
    note: '今云南西部当时属大理国；原数据画给境外政权，境内部分改正（示意）。',
    noteEn: 'Western Yunnan then belonged to the Dali Kingdom; the source data assigns it to peoples and states beyond the border, and the part within China is corrected here (schematic).',
    source: zhwiki('大理国'),
  })),
  {
    year: 1200, op: 'view', country: 'CHN', within: 'Sultanate of Delhi', into: 'Tibet', prec: 1,
    note: '今西藏阿里一带当时为吐蕃王室后裔所建的古格等地方政权；原数据画入德里苏丹国，境内部分改正（示意）。',
    noteEn: 'The Ngari area of present-day Xizang was then held by Guge and other local regimes founded by descendants of the Tubo royal house; the source data assigns it to the Delhi Sultanate, and the part within China is corrected here (schematic).',
    source: zhwiki('古格'),
  },
  ...[[1279, 'Kashmir and Ladakh', 'Great Khanate'], [1300, 'Kashmir and Ladakh', 'Great Khanate'], [1400, 'Kashmir and Ladakh', 'Ming Empire'], [1530, 'Mughal Empire', 'Ming Chinese Empire']].map(([year, within, into]) => ({
    year, op: 'view', country: 'CHN', within, box: year < 1500 ? undefined : [73, 28, 90, 34.2], into, prec: 1,
    note: into === 'Great Khanate'
      ? '元朝在西藏设乌思、藏、纳里速古鲁孙等三路宣慰使司都元帅府，纳里速即今阿里地区；原数据把阿里西部画给克什米尔与拉达克，境内部分改正（示意）。'
      : '明朝设俄力思军民元帅府，管理阿里地区的军政事务；原数据把阿里西部画给境外政权，境内部分改正（示意）。',
    noteEn: into === 'Great Khanate'
      ? 'The Yuan governed Xizang through the pacification commission of the three circuits of U, Tsang and Ngari Korsum, the last being present-day Ngari; the source data assigns western Ngari to Kashmir and Ladakh, and the part within China is corrected here (schematic).'
      : 'The Ming set up the Ngari Commanding Tribal Office to manage military and political affairs in Ngari; the source data assigns western Ngari to states beyond the border, and the part within China is corrected here (schematic).',
    source: into === 'Great Khanate' ? zhwiki('乌思藏纳里速古鲁孙等三路宣慰使司都元帅府') : OFFICIAL.xizang,
  })),
  ...[[1279, 'Pagan', 'Great Khanate'], [1300, 'Burmese kingdoms', 'Great Khanate'], [1400, 'Burmese kingdoms', 'Ming Empire'], [1492, 'Burmese kingdoms', 'Ming Empire'], [1500, 'Burmese kingdoms', 'Ming Chinese Empire']].map(([year, within, into]) => ({
    year, op: 'view', country: 'CHN', within, into, prec: 1,
    note: into === 'Great Khanate'
      ? '今云南德宏一带元时设金齿宣抚司，西双版纳一带设彻里军民总管府，均属云南行省；原数据画给缅甸诸国，境内部分改正（示意）。'
      : '今云南德宏、西双版纳一带明时设麓川、车里等宣慰司，隶属云南；原数据画给缅甸诸国，境内部分改正（示意）。',
    noteEn: into === 'Great Khanate'
      ? 'Under the Yuan the Dehong area of present-day Yunnan had the Jinchi (Gold Teeth) pacification office and the Xishuangbanna area the Cheli command, both under the Yunnan branch secretariat; the source data assigns them to Burmese kingdoms, and the part within China is corrected here (schematic).'
      : 'Under the Ming the Dehong and Xishuangbanna areas of present-day Yunnan had the pacification commissions of Luchuan and Cheli, both under Yunnan; the source data assigns them to Burmese kingdoms, and the part within China is corrected here (schematic).',
    source: zhwiki(into === 'Great Khanate' ? '金齿' : '车里宣慰司'),
  })),
  ...[[1530, 'Yarkent Khanate'], [1600, 'Yarkent Khanate'], [1650, 'Yarkent Khanate'], [1700, 'Dzungar Khanate'], [1715, 'Dzungar Khanate']].map(([year, into]) => ({
    year, op: 'view', country: 'CHN', within: 'Mughal Empire', into, prec: 1,
    note: year < 1700
      ? '喀喇昆仑山以北的塔什库尔干至和田以南一带属叶尔羌汗国；原数据画入莫卧儿帝国，境内部分改正（示意）。'
      : '叶尔羌汗国 1680 年为准噶尔所并，喀喇昆仑山以北随之归准噶尔；原数据画入莫卧儿帝国，境内部分改正（示意）。',
    noteEn: year < 1700
      ? 'The land north of the Karakoram, from Taxkorgan to south of Hotan, belonged to the Yarkent Khanate; the source data assigns it to the Mughal Empire, and the part within China is corrected here (schematic).'
      : 'The Dzungars annexed the Yarkent Khanate in 1680 and with it the land north of the Karakoram; the source data assigns it to the Mughal Empire, and the part within China is corrected here (schematic).',
    source: zhwiki('叶尔羌汗国'),
  })),
  ...[[1783, 'Lahore'], [1800, 'Afghanistan']].map(([year, within]) => ({
    year, op: 'view', country: 'CHN', within, into: 'Qing Empire', prec: 1,
    note: '清政府平定准噶尔叛乱后，中国西北国界得以确定，1762 年设伊犁将军统辖天山南北；原数据把喀喇昆仑山以北的塔什库尔干、阿克赛钦一带画给境外政权，境内部分改正。',
    noteEn: 'Once the Qing government had put down the Dzungar rebellion the north-western border of China was settled, and in 1762 the post of General of Ili was set up over the lands north and south of the Tian Shan; the source data assigns Taxkorgan and Aksai Chin, north of the Karakoram, to states beyond the border, and the part within China is corrected here.',
    source: OFFICIAL.xinjiang,
  })),

  // 克什米尔：印度、巴基斯坦争议地区，按《公开地图内容表示规范》第十二条绘出地区界，分国设色时不着色
  ...[1960, 1994, 2000, 2010].map((year) => ({
    year, op: 'contested', target: 'India / Pakistan', parts: ['Jammu and Kashmir', 'Azad Kashmir', 'Gilgit-Baltistan', 'Siachen Glacier'], keep: 'China', into: 'Kashmir (disputed)',
    note: '克什米尔为印度和巴基斯坦争议地区，按《公开地图内容表示规范》单独绘出地区界，不着色；原数据分别画入两国（范围取 Natural Earth 争议地区数据，中国领土不在其内）。',
    noteEn: 'Kashmir is disputed between India and Pakistan. Following the Chinese rules on the content of public maps, it is outlined as a separate region and left uncoloured; the source data divides it between the two countries (extent taken from the disputed-area data of Natural Earth, excluding Chinese territory).',
    source: OFFICIAL.mapRules,
  })),
];

// 合成年代切片：在关键年份补一张“局部更新”的切片，世界其他地区沿用 base 年份
// steps 依次执行：remove 删除要素；transplant 从 donor 年份（已校勘）移植要素并从其他要素中扣除其范围；
// unionInto 把多个要素合并为一个新政权；rename 更名
export const synthetic = [
  {
    year: -221, base: -300,
    steps: [
      { op: 'transplant', donor: -200, names: ['Han Empire', 'Nan-Yue', 'Min-Yue'] },
      { op: 'unionInto', names: ['Han Empire', 'Nan-Yue', 'Min-Yue'], name: 'Qin Empire' },
      { op: 'remove', names: ['Qin', 'Zhou states', 'Yue'] },
    ],
    note: '公元前 221 年秦灭六国。秦朝疆域近似取西汉初年汉、南越、闽越范围之并（秦亡后南越、闽越方才自立），其余地区沿用公元前 300 年数据。',
    noteEn: 'In 221 BC Qin conquered the six states. The territory of the Qin dynasty is approximated by the union of the extents of Han, Nanyue and Minyue in the early Western Han (Nanyue and Minyue became independent only after the fall of Qin); other regions follow the 300 BC data.',
    source: zhwiki('秦朝'),
  },
  {
    year: 1206, base: 1200,
    steps: [{ op: 'rename', from: 'Mongol tribes', to: 'Mongol Empire' }],
    note: '1206 年铁木真在斡难河源称成吉思汗，建立大蒙古国；疆域沿用 1200 年蒙古诸部范围。',
    noteEn: 'In 1206 Temujin took the title Genghis Khan at the source of the Onon River and founded the Mongol Empire; the territory follows the 1200 extent of the Mongol tribes.',
    source: zhwiki('大蒙古国'),
  },
  {
    year: 1142, base: 1100,
    steps: [
      { op: 'transplant', donor: 1200, names: ['Southern Song', 'Jin (Jurchen)', 'Kara Khitai Khaganate'] },
      { op: 'remove', names: ['Song Empire', 'Liao'] },
    ],
    note: '1127 年靖康之变后宋室南渡，1142 年绍兴和议确定宋金以淮河—大散关为界；西辽已于 1124—1132 年间立国。东亚范围沿用校勘后的 1200 年，其余地区沿用 1100 年。',
    noteEn: 'After the Jingkang Incident of 1127 the Song court moved south, and the 1142 Treaty of Shaoxing fixed the border between the Song and the Jin (Jurchen) along the line of the Huai River and Dasan Pass; the Western Liao (Kara Khitai) had been founded between 1124 and 1132. East Asia follows the corrected 1200 data, and other regions follow the 1100 data.',
    source: zhwiki('绍兴和议'),
  },
  {
    year: 1234, base: 1206,
    steps: [{ op: 'unionInto', names: ['Mongol Empire', 'Jin (Jurchen)', 'Xixia', 'Kara Khitai Khaganate', 'Khwarazmian dynasty', 'Ghurid dynasty'], name: 'Mongol Empire' }],
    note: '大蒙古国先后灭西辽（1218）、花剌子模（1221）、西夏（1227），1234 年联宋灭金；古尔王朝已于 1215 年为花剌子模所灭，其地随之并入。范围取 1206 年各政权多边形之并。',
    noteEn: 'The Mongol Empire destroyed in turn the Western Liao (1218), the Khwarazmian Empire (1221) and the Western Xia (1227), and in 1234, in alliance with the Song, destroyed the Jin (Jurchen). The Ghurid dynasty had fallen to the Khwarazmians in 1215, and its lands are included. The extent is the union of the 1206 polygons of these polities.',
    source: zhwiki('蒙金战争'),
  },
  {
    year: 1368, base: 1300,
    steps: [
      { op: 'transplant', donor: 1400, names: ['Ming Empire', 'Northern Yuan', 'Jurchen tribes', 'Oirats', 'Joseon'] },
      { op: 'rename', from: 'Joseon', to: 'Goryeo' },
      { op: 'rename', from: 'Shogun Japan (Kamakura)', to: 'Muromachi Shogunate' },
      { op: 'rename', from: 'Ilkhanate', to: 'Post-Ilkhanid states' },
      { op: 'rename', from: 'Seljuk Caliphate', to: 'Anatolian beyliks' },
      { op: 'rename', from: 'Pandya state', to: 'Vijayanagara' },
      { op: 'unionInto', names: ['Majapahit', 'Srivijaya Empire'], name: 'Majapahit' },
      { op: 'remove', names: ['Great Khanate'] },
    ],
    note: '1368 年明军攻占大都，元廷北迁。明朝范围近似取 1400 年（明初至 1387 年方陆续统一四川、云南、辽东）；朝鲜半岛此时仍为高丽。伊儿汗国、罗姆苏丹国与南印度的潘地亚此时已经瓦解，苏门答腊诸邦向满者伯夷朝贡，均按当时情形更名。',
    noteEn: 'In 1368 Ming forces captured Dadu and the Yuan court withdrew to the north. The extent of the Ming is approximated by that of 1400 (it was not until 1387 that the early Ming had brought Sichuan, Yunnan and Liaodong under its rule one after another); the Korean Peninsula was still Goryeo at this time. The Ilkhanate, the Sultanate of Rum and the Pandyas of South India had broken up by then, and the states of Sumatra paid tribute to Majapahit; they are renamed accordingly.',
    source: zhwiki('明朝'),
  },
  {
    year: 1644, base: 1650,
    steps: [],
    note: '1644 年李自成攻入北京、明崇祯帝自缢，清军随即入关。各国范围沿用 1650 年（清与南明并立）。',
    noteEn: 'In 1644 Li Zicheng took Beijing and the Chongzhen Emperor of the Ming hanged himself, and Qing forces then entered through Shanhai Pass. All extents follow the 1650 data (with the Qing and the Southern Ming existing side by side).',
    source: zhwiki('甲申之变'),
  },
  {
    year: 1912, base: 1900,
    steps: [
      { op: 'transplant', donor: 1914, names: ['Republic of China', 'Empire of Japan'] },
      { op: 'remove', names: ['Manchu Empire', 'Imperial Japan', 'Korea'] },
    ],
    note: '1912 年 1 月 1 日中华民国成立，2 月 12 日清帝退位；日本已于 1910 年吞并朝鲜。东亚范围沿用 1914 年，其余地区沿用 1900 年。',
    noteEn: 'The Republic of China was founded on 1 January 1912 and the Qing emperor abdicated on 12 February; Japan had annexed Korea in 1910. East Asia follows the 1914 data, and other regions follow the 1900 data.',
    source: zhwiki('中华民国_(1912年—1949年)'),
  },
  {
    year: 1949, base: 1945,
    steps: [
      { op: 'transplant', donor: 1960, names: ["People's Republic of China", "Korea, Democratic People's Republic of", 'Korea, Republic of', 'India', 'Pakistan', 'Kashmir (disputed)', 'Israel', 'Palestine', 'Syria'] },
      { op: 'remove', names: ['Republic of China', 'Korea (USSR)', 'Korea (USA)', 'British Raj', 'Mandatory Palestine (GB)'] },
      { op: 'unionInto', names: ['Canada', 'Dominion of Newfoundland'], name: 'Canada' },
    ],
    note: '1949 年 10 月 1 日中华人民共和国成立；朝鲜半岛已于 1948 年分立两国，印度与巴基斯坦、以色列也已建国，纽芬兰同年并入加拿大。上述各国范围沿用 1960 年，其余地区沿用 1945 年。',
    noteEn: "The People's Republic of China was founded on 1 October 1949; the Korean Peninsula had been divided into two states in 1948, India, Pakistan and Israel had been founded, and Newfoundland joined Canada that year. These countries follow the 1960 data, and other regions follow the 1945 data.",
    source: zhwiki('中华人民共和国开国大典'),
  },
];

// 同名但不同时代的政权，按年份改用更准确的规范名（仅影响名称，不改几何）
export const yearNames = [
  { years: [-1500], from: 'Zhoa', to: 'Shang' },
  { years: [-1000], from: 'Zhoa', to: 'Western Zhou' },
  { years: [-700], from: 'Zhoa', to: 'Eastern Zhou' },
  { years: [1945], from: 'China', to: 'Republic of China' },
  { years: [1960, 1994, 2000, 2010], from: 'China', to: "People's Republic of China" },
];
