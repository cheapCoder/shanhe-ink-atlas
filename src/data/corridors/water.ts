import type { Corridor } from '../../types.ts';

// 交通与工程线 · 海路与运河。路线取主干走向的示意，坐标为 [经度, 纬度]；撰写约定见 docs/content-guide.md
export const CORRIDORS_WATER: Corridor[] = [
  // —— 海路 ——
  {
    id: 'maritime-silk-road',
    name: { zh: '海上丝绸之路', en: 'Maritime Silk Road' },
    kind: 'sea',
    from: -111, to: 1500, approx: true,
    paths: [
      // 泉州—南海—马六甲海峡—斯里兰卡—卡利卡特—霍尔木兹
      [[118.66, 24.83], [118.85, 24.7], [118.6, 24.35], [118.3, 24.15], [117.2, 23.25], [115.8, 22.45], [114.4, 22.05], [113.6, 21.6], [112.3, 20.9], [111.4, 19.7], [111.0, 18.2], [110.0, 16.8], [109.6, 14.5], [109.6, 12.6], [109.2, 11.0], [107.5, 9.5], [106.0, 7.6], [105.0, 4.8], [104.6, 1.8], [104.45, 1.32], [103.9, 1.24], [103.5, 1.25], [102.9, 1.7], [102.2, 2.18], [101.2, 2.85], [100.4, 3.7], [99.6, 4.8], [98.6, 5.7], [96.5, 6.1], [95.4, 6.2], [93.6, 6.3], [88.0, 5.9], [82.0, 5.6], [80.6, 5.75], [80.22, 6.03], [78.5, 6.9], [77.4, 7.7], [76.58, 8.88], [76.2, 9.4], [76.24, 9.96], [75.77, 11.25], [74.9, 12.0], [74.4, 13.2], [73.3, 15.5], [72.5, 18.0], [71.0, 20.3], [68.8, 21.8], [66.5, 24.2], [62.5, 24.9], [59.5, 25.2], [57.4, 25.6], [56.7, 26.4], [56.45, 27.07]],
      // 广州出珠江口
      [[113.26, 23.12], [113.55, 23.08], [113.5, 22.95], [113.55, 22.8], [113.65, 22.6], [113.75, 22.4], [113.8, 22.15], [113.6, 21.6]],
      // 卡利卡特—索科特拉岛以北—亚丁
      [[75.77, 11.25], [72.5, 12.2], [66.0, 13.0], [59.0, 13.6], [54.0, 13.2], [50.5, 12.4], [47.5, 12.6], [45.0, 12.78]],
      // 亚丁—瓜达富伊角—摩加迪沙—马林迪—基尔瓦
      [[45.0, 12.78], [47.5, 12.2], [51.6, 12.0], [51.9, 10.0], [50.0, 6.5], [47.6, 3.6], [46.0, 2.0], [45.34, 2.04], [43.3, -0.6], [40.12, -3.22], [40.0, -3.7], [39.67, -4.06], [40.0, -4.6], [40.05, -5.4], [40.05, -7.3], [40.1, -8.2], [39.51, -8.96]],
    ],
    summary: {
      zh: '古代中国与亚非各地往来的海上商路。西汉已从徐闻、合浦通航印度南部；唐宋以后广州、泉州成为大港，船队乘季风南下，经马六甲海峡、斯里兰卡至印度西南岸的卡利卡特，再分赴波斯湾口的霍尔木兹、红海口的亚丁和东非沿岸。输出丝绸、瓷器、茶叶，输入香料、珠宝、药材，又称“陶瓷之路”“香药之路”。',
      en: 'Sea routes linking China with South-east Asia, South Asia, Arabia and East Africa. Han dynasty ships already sailed from Xuwen and Hepu to southern India; from the Tang and Song, Guangzhou and Quanzhou were great ports. Riding the monsoons, ships passed the Strait of Malacca and Sri Lanka to Calicut, then on to Hormuz at the mouth of the Persian Gulf, Aden at the mouth of the Red Sea and the East African coast. Silk, porcelain and tea went out; spices, gems and medicines came in.',
    },
    wiki: { zh: '海上丝绸之路', en: 'Maritime Silk Road' },
  },
  {
    id: 'manila-galleon',
    name: { zh: '马尼拉大帆船航线', en: 'Manila Galleon Route' },
    kind: 'sea',
    from: 1565, to: 1815,
    paths: [
      // 西行：阿卡普尔科—北纬13度横渡—关岛—圣贝纳迪诺海峡—马尼拉
      [[-99.89, 16.85], [-102.5, 15.3], [-108.0, 14.0], [-115.0, 13.0], [-123.0, 12.6], [-131.0, 12.5], [-139.0, 12.5], [-147.0, 12.6], [-155.0, 12.8], [-163.0, 13.0], [-171.0, 13.0], [-179.0, 13.1], [173.0, 13.2], [165.0, 13.3], [157.0, 13.4], [150.0, 13.4], [145.1, 13.0], [144.66, 13.29], [140.0, 13.0], [134.0, 12.7], [128.5, 12.6], [125.5, 12.6], [124.18, 12.58], [123.9, 12.55], [123.55, 12.78], [122.8, 12.75], [121.9, 13.0], [121.3, 13.62], [120.6, 13.62], [120.35, 14.1], [120.55, 14.42], [120.96, 14.59]],
      // 东行回程：马尼拉—日本以东—北太平洋西风带—加利福尼亚沿岸—阿卡普尔科
      [[120.96, 14.59], [120.55, 14.42], [120.35, 14.1], [120.6, 13.62], [121.3, 13.62], [121.9, 13.0], [122.8, 12.75], [123.55, 12.78], [123.9, 12.55], [124.18, 12.58], [125.3, 13.2], [127.0, 15.5], [129.5, 19.0], [132.5, 23.0], [136.0, 27.5], [140.5, 32.0], [145.0, 35.5], [151.0, 37.5], [158.0, 38.5], [166.0, 39.2], [174.0, 39.5], [-178.0, 39.5], [-170.0, 39.5], [-162.0, 39.5], [-154.0, 39.5], [-146.0, 39.5], [-138.0, 39.6], [-130.0, 39.8], [-124.8, 40.2], [-123.8, 38.2], [-122.2, 36.3], [-121.0, 34.3], [-119.6, 33.6], [-117.8, 31.6], [-116.5, 29.5], [-115.5, 27.6], [-113.3, 25.0], [-110.2, 22.6], [-107.0, 20.6], [-105.3, 19.0], [-102.6, 17.4], [-99.89, 16.85]],
    ],
    summary: {
      zh: '1565—1815年西班牙经营的跨太平洋贸易航线，往返于菲律宾马尼拉与墨西哥阿卡普尔科。西行船顺东北信风经关岛横渡；东行回程须北上至日本以东的北纬30多度，借西风横跨北太平洋到加利福尼亚沿岸再南下，单程至少4个月。美洲白银由此大量流入中国，中国丝绸、瓷器远销美洲和欧洲。',
      en: 'Spanish trade route across the Pacific between Manila and Acapulco, run from 1565 to 1815. Westbound galleons rode the trade winds past Guam; the eastbound return, pioneered by Andrés de Urdaneta, climbed to the latitudes east of Japan and crossed the North Pacific on the westerlies to the California coast before running south, a voyage of at least four months. American silver flowed to China in vast amounts, and Chinese silk and porcelain reached the Americas and Europe.',
    },
    wiki: { zh: '马尼拉大帆船', en: 'Manila galleon' },
  },
  {
    id: 'atlantic-triangular-trade',
    name: { zh: '大西洋三角贸易', en: 'Atlantic Triangular Trade' },
    kind: 'sea',
    from: 1550, to: 1850, approx: true,
    paths: [
      // 利物浦—西非海岸—维达（中间航程）—巴巴多斯—牙买加—墨西哥湾流—利物浦
      [[-3.0, 53.42], [-3.6, 53.55], [-4.6, 53.55], [-5.6, 52.9], [-5.8, 52.0], [-6.3, 50.6], [-8.0, 48.5], [-11.0, 44.0], [-12.5, 38.0], [-12.8, 32.0], [-12.8, 28.6], [-16.0, 24.5], [-17.6, 21.0], [-17.3, 17.5], [-17.8, 14.75], [-17.4, 12.3], [-15.6, 9.6], [-13.0, 6.5], [-8.5, 3.9], [-4.0, 4.4], [-0.5, 5.0], [1.6, 5.9], [2.09, 6.33], [1.0, 4.5], [-3.0, 2.0], [-10.0, 1.5], [-17.0, 2.5], [-24.0, 4.5], [-31.0, 6.5], [-38.0, 8.5], [-45.0, 10.5], [-52.0, 12.0], [-58.0, 12.8], [-59.5, 12.95], [-59.62, 13.1], [-61.05, 13.55], [-64.0, 15.2], [-69.0, 16.6], [-73.0, 17.2], [-75.8, 17.65], [-76.8, 17.93], [-76.1, 17.75], [-74.9, 18.9], [-74.0, 19.9], [-74.2, 21.0], [-74.6, 22.6], [-73.5, 24.5], [-70.0, 27.5], [-64.0, 32.5], [-60.0, 35.0], [-56.0, 37.5], [-47.0, 41.5], [-38.0, 45.0], [-29.0, 48.0], [-20.0, 50.2], [-12.0, 51.2], [-8.0, 51.2], [-6.0, 51.95], [-5.5, 52.9], [-4.5, 53.6], [-3.0, 53.42]],
    ],
    summary: {
      zh: '16—19世纪往来于欧洲、非洲、美洲之间的三角形贸易。欧洲商船载枪支、布匹、酒类驶往西非换取奴隶，经“中间航程”运往加勒比海和美洲种植园出售，再满载蔗糖、烟草、棉花返回欧洲。约1250万非洲人被强行运离非洲，许多人死于途中。英国利物浦是当时最大的奴隶贸易港之一。',
      en: 'Three-cornered Atlantic trade of the 16th to 19th centuries. European ships carried guns, cloth and alcohol to West Africa to buy enslaved people, shipped them across the Middle Passage to plantations in the Caribbean and the Americas, and returned with sugar, tobacco and cotton. Some 12.5 million Africans were forced onto slave ships, and many died at sea. Liverpool was among the busiest slaving ports.',
    },
    wiki: { zh: '三角贸易', en: 'Triangular trade' },
  },
  {
    id: 'viking-routes',
    name: { zh: '维京航线', en: 'Viking Routes' },
    kind: 'sea',
    from: 793, to: 1066,
    paths: [
      // 西北：挪威西海岸—设得兰—法罗群岛以南—冰岛
      [[4.85, 60.35], [1.5, 60.1], [-1.4, 59.68], [-4.0, 60.6], [-6.6, 61.3], [-11.5, 62.4], [-15.5, 63.4], [-19.0, 63.1], [-21.5, 63.55], [-23.0, 63.75], [-23.0, 64.05], [-21.95, 64.15]],
      // 冰岛布雷达峡湾—格陵兰东部定居点—文兰（纽芬兰）
      [[-23.9, 65.1], [-27.5, 64.5], [-33.0, 63.0], [-38.5, 61.0], [-42.5, 59.5], [-44.5, 59.55], [-46.3, 60.45], [-50.0, 59.5], [-54.0, 57.5], [-57.5, 55.0], [-55.8, 54.0], [-55.4, 52.6], [-55.53, 51.6]],
      // 南路：丹麦里伯—北海—林迪斯法恩；北海—多佛尔海峡—塞纳河—巴黎
      [[8.76, 55.33], [8.2, 55.25], [7.0, 55.0], [3.0, 55.0], [-1.0, 55.6], [-1.8, 55.68]],
      [[8.2, 55.25], [7.5, 54.3], [5.5, 53.75], [3.8, 52.7], [2.2, 51.4], [1.55, 51.0], [0.6, 50.4], [0.05, 49.55], [1.09, 49.44], [2.35, 48.86]],
      // 东路（瓦良格人至希腊人之路）：比尔卡—芬兰湾—涅瓦河—诺夫哥罗德—第聂伯河—基辅—黑海—君士坦丁堡
      [[17.54, 59.33], [18.0, 59.05], [19.2, 59.2], [21.5, 59.45], [24.0, 59.75], [26.0, 59.8], [28.0, 60.05], [29.5, 60.02], [30.05, 59.95], [30.3, 59.93], [31.0, 59.95], [32.25, 60.15], [32.3, 60.0], [31.27, 58.52], [31.13, 57.15], [30.53, 56.34], [31.87, 54.78], [30.42, 54.51], [30.33, 53.9], [30.05, 53.1], [30.65, 51.7], [30.52, 50.45], [31.46, 49.75], [33.42, 49.07], [35.04, 48.46], [35.08, 47.83], [34.4, 47.57], [32.62, 46.64], [31.41, 46.6], [30.9, 45.9], [30.0, 44.6], [29.4, 43.0], [29.25, 41.35], [29.08, 41.18], [28.98, 41.01]],
    ],
    summary: {
      zh: '8—11世纪斯堪的纳维亚维京人的航海与扩张路线。793年劫掠英格兰林迪斯法恩修道院，揭开维京时代序幕。他们向西经设得兰、法罗群岛移居冰岛、格陵兰，约1000年抵达北美纽芬兰；向南侵扰英、法沿岸，建立诺曼底公国；向东沿涅瓦河、第聂伯河南下直抵君士坦丁堡。1066年斯坦福桥之战常被视为维京时代的终结。',
      en: 'Sea and river routes of the Scandinavian Vikings in the 8th to 11th centuries. The raid on Lindisfarne in 793 opened the Viking Age. Westward they settled Iceland and Greenland by way of Shetland and the Faroes and reached Newfoundland around 1000; southward they raided England and France, where Normandy was founded; eastward they followed the Neva and Dnieper down to Constantinople. The Battle of Stamford Bridge in 1066 is often taken as the end of the era.',
    },
    wiki: { zh: '维京扩张', en: 'Viking expansion' },
  },
  {
    id: 'hanseatic-routes',
    name: { zh: '汉萨同盟商路', en: 'Hanseatic Trade Routes' },
    kind: 'sea',
    from: 1200, to: 1669, approx: true,
    paths: [
      // 东线：吕贝克—维斯比—塔林—涅瓦河—诺夫哥罗德
      [[10.69, 53.87], [10.88, 53.96], [11.3, 54.15], [12.2, 54.45], [13.4, 54.8], [15.0, 55.45], [16.9, 56.2], [17.8, 57.3], [17.95, 57.62], [18.26, 57.64], [18.1, 57.85], [18.9, 58.25], [21.5, 59.2], [23.4, 59.55], [24.75, 59.45], [24.8, 59.65], [26.0, 59.8], [28.0, 60.05], [29.5, 60.02], [30.05, 59.95], [30.25, 59.93], [31.0, 59.95], [32.0, 60.1], [32.3, 60.0], [31.27, 58.52]],
      // 西线：吕贝克—汉堡—易北河口—弗里斯兰沿岸—布鲁日；分支至伦敦
      [[10.69, 53.87], [9.99, 53.55], [9.7, 53.58], [9.42, 53.79], [9.14, 53.9], [8.7, 53.87], [7.6, 54.0], [6.0, 53.7], [4.5, 53.2], [4.2, 52.4], [3.3, 51.6], [3.35, 51.38], [3.22, 51.21]],
      [[3.3, 51.6], [1.6, 51.55], [0.8, 51.5], [-0.09, 51.51]],
      // 北线：吕贝克—厄勒海峡—斯卡恩角—卑尔根
      [[10.88, 53.96], [11.6, 54.35], [12.3, 54.75], [12.8, 55.0], [12.75, 55.35], [12.75, 55.7], [12.65, 56.05], [11.9, 56.6], [10.9, 57.85], [8.5, 58.0], [6.8, 57.85], [5.2, 58.5], [4.8, 59.4], [4.9, 60.12], [5.15, 60.17], [5.13, 60.33], [5.3, 60.39]],
    ],
    summary: {
      zh: '北德意志商人城市联盟汉萨同盟掌控的北海—波罗的海航线。以吕贝克为中心，东经哥得兰岛的维斯比、塔林至诺夫哥罗德，西经汉堡至布鲁日、伦敦，北至挪威卑尔根，在诺夫哥罗德、卑尔根、伦敦、布鲁日设有四大商站。俄罗斯的毛皮与蜂蜡、挪威的鳕鱼干、佛兰德斯的呢绒和波罗的海的谷物由此流通。1669年召开最后一次汉萨大会。',
      en: 'North Sea and Baltic shipping lanes of the Hanseatic League, an alliance of North German merchant towns. From Lübeck they ran east via Visby on Gotland and Reval (Tallinn) to Novgorod, west via Hamburg to Bruges and London, and north to Bergen in Norway; those four cities hosted the great foreign trading posts, the kontors. Russian furs and wax, Norwegian stockfish, Flemish cloth and Baltic grain moved along them. The last Hanseatic diet met in 1669.',
    },
    wiki: { zh: '汉萨同盟', en: 'Hanseatic League' },
  },
  // —— 运河 ——
  {
    id: 'sui-tang-grand-canal',
    name: { zh: '隋唐大运河', en: 'Sui-Tang Grand Canal' },
    kind: 'canal',
    from: 605, to: 1127,
    paths: [
      // 永济渠：涿郡—沧州—临清—大名—新乡—武陟沁口—洛口—洛阳
      [[116.35, 39.88], [116.97, 38.95], [116.84, 38.3], [116.36, 37.44], [115.7, 36.84], [115.28, 36.54], [115.15, 36.28], [114.9, 35.95], [114.55, 35.68], [114.07, 35.4], [113.93, 35.3], [113.4, 35.1], [113.03, 34.78], [112.45, 34.62]],
      // 通济渠—山阳渎—江南河：洛阳—开封—商丘—宿州—盱眙—淮安—扬州—镇江—苏州—杭州
      [[112.45, 34.62], [113.03, 34.78], [113.38, 34.89], [114.31, 34.8], [115.65, 34.42], [116.45, 33.93], [116.98, 33.65], [117.88, 33.48], [118.5, 33.0], [119.15, 33.5], [119.36, 33.24], [119.46, 32.78], [119.42, 32.39], [119.43, 32.19], [119.97, 31.81], [120.3, 31.57], [120.62, 31.3], [120.75, 30.75], [120.16, 30.27]],
      // 广通渠：长安—渭南—华阴—潼关
      [[108.94, 34.34], [109.5, 34.5], [110.08, 34.57], [110.24, 34.54]],
    ],
    summary: {
      zh: '隋朝以洛阳为中心开凿的运河体系：605年开通济渠连接黄河与淮河，并疏浚山阳渎通长江；608年开永济渠北通涿郡（今北京）；610年开江南河至余杭（今杭州）；西有广通渠通长安。全长2700余公里，沟通海河、黄河、淮河、长江、钱塘江五大水系，唐宋时为漕运命脉，北宋以后渐废。',
      en: 'Canal system of the Sui dynasty centred on Luoyang. The Tongji Canal (605) linked the Yellow River to the Huai, with the Shanyang Canal on to the Yangtze; the Yongji Canal (608) ran north to Zhuojun near modern Beijing; the Jiangnan Canal (610) reached Yuhang (Hangzhou); and the Guangtong Canal led west to Chang\'an. Over 2,700 km long and joining five river systems, it carried grain to the capitals under the Tang and Northern Song, then fell into decline.',
    },
    wiki: { zh: '隋唐大运河', en: 'Grand Canal (China)' },
  },
  {
    id: 'beijing-hangzhou-grand-canal',
    name: { zh: '京杭大运河', en: 'Beijing-Hangzhou Grand Canal' },
    kind: 'canal',
    from: 1293,
    paths: [
      // 北京—通州—天津—沧州—德州—临清—聊城—济宁—台儿庄—宿迁—淮安—扬州—镇江—苏州—杭州
      [[116.38, 39.94], [116.66, 39.91], [117.2, 39.13], [116.97, 38.95], [116.8, 38.58], [116.84, 38.3], [116.57, 38.07], [116.39, 37.63], [116.36, 37.44], [116.07, 37.21], [115.7, 36.84], [115.98, 36.46], [116.0, 36.06], [116.37, 35.6], [116.59, 35.41], [116.67, 35.1], [117.1, 34.8], [117.73, 34.56], [117.96, 34.33], [118.28, 33.96], [119.02, 33.6], [119.36, 33.24], [119.46, 32.78], [119.42, 32.39], [119.43, 32.19], [119.97, 31.81], [120.3, 31.57], [120.62, 31.3], [120.75, 30.75], [120.14, 30.32]],
    ],
    summary: {
      zh: '元朝开凿会通河、通惠河，截弯取直，使运河不再绕道洛阳，1293年全线贯通：北起大都（今北京），经天津、临清、济宁、淮安、扬州、苏州，南至杭州，全长约1794公里，是世界上最长的古代运河。明清两代每年经此北运漕粮数百万石，1901年漕运停止。2014年列入世界遗产，2022年实现百年来首次全线水流贯通。',
      en: 'Under the Yuan dynasty new cuts, the Huitong and Tonghui canals, straightened the route so it no longer looped through Luoyang. From 1293 it ran about 1,794 km from Dadu (Beijing) via Tianjin, Linqing, Jining, Huai\'an, Yangzhou and Suzhou to Hangzhou, the longest canal of the ancient world. Ming and Qing grain fleets carried millions of piculs north on it each year until 1901. It became a World Heritage Site in 2014, and in 2022 water flowed along its whole length again.',
    },
    wiki: { zh: '京杭大运河', en: 'Grand Canal (China)' },
  },
  {
    id: 'lingqu-canal',
    name: { zh: '灵渠', en: 'Lingqu Canal' },
    kind: 'canal',
    from: -214, to: 1958,
    paths: [
      // 兴安铧嘴分湘江水—南渠穿兴安县城—溶江入漓江
      [[110.7, 25.6], [110.67, 25.61], [110.62, 25.57], [110.58, 25.53], [110.55, 25.49]],
    ],
    summary: {
      zh: '秦始皇为进军岭南，命史禄开凿的运河，前214年建成，位于今广西兴安县。在湘江上游筑铧嘴分水，“湘七漓三”，以南渠引水越过分水岭注入漓江，沟通长江与珠江两大水系。全长36.4公里，所设陡门是船闸的先声。此后两千多年是岭南与中原的水路要道，20世纪30年代铁路通车后航运渐衰，1958年断航。',
      en: 'Canal dug for the Qin conquest of Lingnan and completed in 214 BCE under the official Shi Lu, in today\'s Xing\'an County, Guangxi. A ploughshare-shaped weir split the upper Xiang River, sending three tenths of its water through the South Canal over the watershed into the Li River, so joining the Yangtze and Pearl River systems. Only 36.4 km long, it used flash locks that foreshadowed the pound lock. Traffic dwindled after railways arrived in the 1930s and ended in 1958.',
    },
    wiki: { zh: '灵渠', en: 'Lingqu' },
  },
  {
    id: 'suez-canal',
    name: { zh: '苏伊士运河', en: 'Suez Canal' },
    kind: 'canal',
    from: 1869,
    paths: [
      // 塞得港—坎塔拉—伊斯梅利亚（提姆萨赫湖）—大苦湖—苏伊士
      [[32.3, 31.26], [32.32, 30.85], [32.28, 30.58], [32.35, 30.42], [32.4, 30.32], [32.53, 30.15], [32.55, 29.95]],
    ],
    summary: {
      zh: '贯通苏伊士地峡、连接地中海与红海的运河，由法国人雷赛布主持，1859年动工，1869年通航，今长约193公里，无船闸。从欧洲到印度洋的船只从此不必绕行非洲好望角。1956年埃及将运河收归国有，引发第二次中东战争（苏伊士运河战争）；1967—1975年运河因中东战争关闭。',
      en: 'Sea-level canal across the Isthmus of Suez linking the Mediterranean and the Red Sea. Promoted by Ferdinand de Lesseps, it was begun in 1859 and opened in 1869; about 193 km long today, it has no locks. Ships between Europe and the Indian Ocean no longer had to round the Cape of Good Hope. Egypt\'s nationalisation of the canal in 1956 led to the Suez Crisis, and it was closed from 1967 to 1975 in the aftermath of the Arab-Israeli war.',
    },
    wiki: { zh: '苏伊士运河', en: 'Suez Canal' },
  },
  {
    id: 'panama-canal',
    name: { zh: '巴拿马运河', en: 'Panama Canal' },
    kind: 'canal',
    from: 1914,
    paths: [
      // 科隆—加通船闸—加通湖—甘博阿—库莱布拉水道—米拉弗洛雷斯船闸—巴尔博亚
      [[-79.92, 9.36], [-79.92, 9.27], [-79.85, 9.18], [-79.69, 9.12], [-79.65, 9.05], [-79.62, 9.02], [-79.59, 8.99], [-79.57, 8.95]],
    ],
    summary: {
      zh: '横穿巴拿马地峡、连接大西洋（加勒比海）与太平洋的船闸式运河，长约82公里。法国人1881年首次开挖失败，美国1904年接手，1914年通航，船闸把船只抬升约26米进入加通湖。纽约至旧金山的航程不必绕行南美洲合恩角，缩短约1.3万公里。运河区长期由美国控制，1999年12月31日交还巴拿马。',
      en: 'Lock canal about 82 km long across the Isthmus of Panama, linking the Atlantic, by way of the Caribbean, with the Pacific. A French attempt begun in 1881 failed; the United States took over in 1904 and opened the canal in 1914, with locks lifting ships about 26 m to Gatun Lake. A voyage from New York to San Francisco became some 13,000 km shorter than the route round Cape Horn. The US-controlled Canal Zone passed to Panama on 31 December 1999.',
    },
    wiki: { zh: '巴拿马运河', en: 'Panama Canal' },
  },
  {
    id: 'erie-canal',
    name: { zh: '伊利运河', en: 'Erie Canal' },
    kind: 'canal',
    from: 1825,
    paths: [
      // 奥尔巴尼—斯克内克塔迪—尤蒂卡—锡拉丘兹—罗切斯特—洛克波特—布法罗
      [[-73.75, 42.65], [-73.94, 42.81], [-74.19, 42.94], [-74.86, 43.04], [-75.23, 43.1], [-75.46, 43.21], [-76.15, 43.05], [-76.7, 43.01], [-76.99, 43.06], [-77.61, 43.16], [-78.19, 43.25], [-78.69, 43.17], [-78.88, 42.89]],
    ],
    summary: {
      zh: '美国纽约州连接哈得孙河与伊利湖的运河，1817年动工，1825年通航，从奥尔巴尼到布法罗全长约584公里，以83座船闸克服约170米落差。五大湖地区的农产品从此廉价运往大西洋岸，纽约随之成为美国第一大港，沿线城市兴起，推动了中西部的开发。今为纽约州运河系统的一部分。',
      en: 'Canal across New York State linking the Hudson River with Lake Erie. Begun in 1817 and opened in 1825, it ran about 584 km from Albany to Buffalo and climbed some 170 m through 83 locks. Freight costs from the Great Lakes to the Atlantic fell sharply, New York City became the nation\'s leading port, towns sprang up along the route and settlement of the Midwest accelerated. It survives as part of the New York State Canal System.',
    },
    wiki: { zh: '伊利运河', en: 'Erie Canal' },
  },
];
