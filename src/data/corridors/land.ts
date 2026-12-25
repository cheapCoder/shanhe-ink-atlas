import type { Corridor } from '../../types.ts';

// 交通与工程线 · 古道、长城与铁路。路线取主干走向的示意，坐标为 [经度, 纬度]；撰写约定见 docs/content-guide.md
export const CORRIDORS_LAND: Corridor[] = [
  // —— 古道 ——
  {
    id: 'silk-road',
    name: { zh: '丝绸之路', en: 'Silk Road' },
    kind: 'road',
    from: -130, to: 1450, approx: true,
    paths: [
      // 长安—河西走廊—天山南麓（北道）—葱岭—中亚—波斯—两河—安条克
      [[108.94, 34.34], [107.24, 34.36], [105.72, 34.58], [104.63, 35.0], [103.83, 36.06], [102.64, 37.93], [100.45, 38.93], [98.49, 39.73], [95.78, 40.52], [95.15, 41.8], [93.51, 42.82], [90.21, 42.87], [89.53, 42.85], [88.65, 42.79], [86.57, 42.06], [86.15, 41.73], [84.25, 41.78], [82.96, 41.72], [80.26, 41.17], [78.55, 39.78], [75.99, 39.47], [75.25, 39.72], [73.95, 39.68], [73.25, 39.73], [72.8, 40.53], [70.94, 40.53], [69.62, 40.28], [67.84, 40.12], [66.96, 39.65], [64.42, 39.77], [63.58, 39.08], [61.83, 37.66], [61.16, 36.53], [59.61, 36.3], [58.8, 36.21], [57.68, 36.21], [54.34, 36.17], [53.39, 35.58], [51.44, 35.59], [50.36, 35.02], [48.51, 34.8], [47.44, 34.39], [47.07, 34.31], [45.58, 34.52], [44.58, 33.09], [43.78, 33.35], [42.83, 33.64], [41.98, 34.37], [40.73, 34.75], [40.14, 35.33], [39.01, 35.95], [37.16, 36.2], [36.16, 36.2]],
      // 南道：瓜州—敦煌—阳关—昆仑山北麓诸绿洲—喀什
      [[95.78, 40.52], [94.66, 40.14], [94.07, 39.93], [91.6, 39.55], [88.97, 39.22], [88.17, 39.02], [85.53, 38.14], [83.85, 37.75], [82.69, 37.07], [81.67, 36.86], [79.92, 37.11], [78.28, 37.62], [77.41, 37.88], [77.24, 38.41], [75.99, 39.47]],
      // 汉代楼兰道：玉门关—楼兰—孔雀河—库尔勒
      [[94.66, 40.14], [93.86, 40.35], [91.8, 40.4], [89.92, 40.52], [87.9, 41.1], [86.15, 41.73]],
      // 天山北道：高昌—北庭—伊犁—碎叶—怛罗斯—塔什干—撒马尔罕
      [[89.53, 42.85], [89.18, 44.0], [87.62, 43.83], [86.04, 44.31], [84.68, 44.43], [82.89, 44.6], [81.2, 44.6], [80.87, 44.05], [80.0, 44.17], [76.89, 43.24], [75.2, 42.81], [73.18, 42.87], [71.37, 42.9], [69.6, 42.32], [69.24, 41.3], [67.84, 40.12]],
    ],
    summary: {
      zh: '西汉张骞出使西域（前138年起）后贯通的欧亚陆路商道。东起长安，经河西走廊到敦煌，分南北两道绕行塔里木盆地，越葱岭入中亚，再经撒马尔罕、梅尔夫、泰西封抵达地中海东岸。丝绸由此西传，良马、葡萄、佛教等相继东来。“丝绸之路”一名由德国地理学家李希霍芬于1877年提出。',
      en: "Network of overland trade routes opened after Zhang Qian's missions to the Western Regions from 138 BCE. From Chang'an it ran through the Hexi Corridor to Dunhuang, split into northern and southern roads around the Tarim Basin, crossed the Pamirs into Central Asia and continued via Samarkand, Merv and Ctesiphon to the eastern Mediterranean. Silk went west; horses, grapes and Buddhism came east. The German geographer Ferdinand von Richthofen coined the name in 1877.",
    },
    wiki: { zh: '丝绸之路', en: 'Silk Road' },
  },
  {
    id: 'steppe-silk-road',
    name: { zh: '草原丝绸之路', en: 'Steppe Route' },
    kind: 'road',
    from: -500, to: 1400, approx: true,
    paths: [
      // 阴山道与参天可汗道：大同—呼和浩特—包头—戈壁—鄂尔浑河谷
      [[113.3, 40.08], [111.75, 40.84], [109.84, 40.66], [108.52, 41.57], [107.2, 42.9], [105.8, 44.3], [104.3, 45.8], [102.83, 47.2]],
      // 西段：哈拉和林—阿尔泰山—准噶尔—哈萨克草原—乌拉尔河—伏尔加河—顿河口
      [[102.83, 47.2], [101.45, 47.47], [99.2, 47.6], [96.84, 47.74], [94.3, 47.95], [91.64, 48.0], [89.8, 47.0], [87.8, 46.6], [85.72, 46.79], [83.63, 46.53], [81.6, 46.1], [79.0, 46.6], [75.5, 46.9], [72.0, 47.3], [68.5, 47.6], [65.0, 47.8], [61.5, 47.8], [58.0, 47.8], [54.6, 47.6], [51.53, 47.51], [49.3, 47.1], [47.07, 46.65], [44.7, 47.0], [42.0, 47.2], [39.42, 47.11]],
    ],
    summary: {
      zh: '穿越欧亚草原带的东西商道：自中原北出长城，越阴山、戈壁到漠北鄂尔浑河流域，再西经阿尔泰山、哈萨克草原，过乌拉尔河、伏尔加河抵顿河口。约公元前5世纪已有商贸往来，斯基泰、匈奴、突厥、回鹘等游牧民族相继活跃其间；13世纪蒙古帝国驿站相连，商路盛极一时。',
      en: 'East-west trade route across the Eurasian steppe. From northern China it crossed the Yin Mountains and the Gobi to the Orkhon valley in Mongolia, then ran west past the Altai and over the Kazakh steppe, across the Ural and Volga rivers to the mouth of the Don. Trade along it dates back at least to the 5th century BCE, carried by Scythians, Xiongnu, Turks and Uyghurs; it peaked under the 13th-century Mongol Empire with its chain of relay stations.',
    },
    wiki: { zh: '草原丝绸之路', en: 'Steppe Route' },
  },
  {
    id: 'tea-horse-road',
    name: { zh: '茶马古道', en: 'Tea Horse Road' },
    kind: 'road',
    from: 700, to: 1950, approx: true,
    paths: [
      // 川藏线：雅安—康定—理塘—巴塘—昌都—拉萨
      [[103.04, 29.98], [102.23, 29.91], [101.96, 30.05], [101.01, 30.03], [100.27, 30.0], [99.11, 30.0], [98.59, 29.68], [97.57, 30.65], [97.17, 31.14], [95.83, 30.74], [94.71, 30.93], [93.24, 30.64], [93.25, 29.88], [91.73, 29.83], [91.13, 29.65]],
      // 滇藏线：普洱—大理—丽江—香格里拉—德钦—芒康
      [[101.04, 23.06], [100.83, 24.45], [100.51, 25.04], [100.16, 25.69], [99.9, 26.54], [100.23, 26.87], [99.7, 27.83], [99.3, 28.24], [98.91, 28.48], [98.6, 29.04], [98.59, 29.68]],
    ],
    summary: {
      zh: '横跨川、滇与青藏高原的马帮商道网络，以川藏、滇藏两线为主干：一线自雅安经康定、昌都至拉萨，一线自普洱经大理、丽江、香格里拉入藏。兴于唐宋的“茶马互市”，内地茶叶入藏，高原良马东来，盛于明清；20世纪50年代川藏、滇藏公路通车后渐被取代。',
      en: "Network of mule-caravan routes linking Sichuan and Yunnan with the Qinghai-Xizang Plateau. Its two trunk lines ran from Ya'an via Kangding and Qamdo to Lhasa, and from Pu'er via Dali, Lijiang and Shangri-La into Xizang. It grew out of the official tea-for-horses trade of the Tang and Song, flourished under the Ming and Qing, and gave way to motor roads in the 1950s.",
    },
    wiki: { zh: '茶马古道', en: 'Tea Horse Road' },
  },
  {
    id: 'qin-straight-road',
    name: { zh: '秦直道', en: 'Qin Straight Road' },
    kind: 'road',
    from: -212, to: 1700, approx: true,
    paths: [
      // 云阳甘泉宫—子午岭—延安西部—鄂尔多斯高原—九原
      [[108.53, 34.95], [108.57, 35.28], [108.7, 35.58], [108.85, 35.85], [109.1, 36.15], [109.0, 36.55], [109.05, 37.0], [109.15, 37.5], [109.35, 38.1], [109.55, 38.75], [109.75, 39.35], [109.95, 39.85], [109.9, 40.3], [109.85, 40.57]],
    ],
    summary: {
      zh: '秦始皇三十五年（前212年）命蒙恬修筑的南北大道，南起云阳甘泉宫（今陕西淳化），沿子午岭北上，穿越鄂尔多斯高原，北渡黄河抵九原郡（今内蒙古包头西），全长700余公里，宽处达数十米，可使大军迅速驰援北疆。秦汉至隋唐仍是关中通往北方的要道，清代逐渐荒废。',
      en: 'North-south highway built by Meng Tian on the orders of Qin Shi Huang from 212 BCE. It ran over 700 km from the Ganquan Palace at Yunyang (now Chunhua, Shaanxi) along the Ziwu Ridge and across the Ordos Plateau to Jiuyuan, west of modern Baotou, so that troops could reach the northern frontier quickly; stretches were tens of metres wide. It remained a main road north from Guanzhong through the Tang and fell into disuse under the Qing.',
    },
    wiki: { zh: '秦直道', en: 'Meng Tian' },
  },
  {
    id: 'persian-royal-road',
    name: { zh: '波斯御道', en: 'Royal Road' },
    kind: 'road',
    from: -500, to: -330, approx: true,
    paths: [
      // 萨第斯—戈尔迪乌姆—安卡拉—卡帕多细亚—渡幼发拉底河—尼尼微—阿尔贝拉—苏萨
      [[28.04, 38.49], [29.41, 38.68], [30.54, 38.76], [31.98, 39.65], [32.86, 39.93], [34.16, 39.15], [35.63, 38.85], [37.27, 38.72], [38.32, 38.35], [39.22, 38.67], [40.23, 37.91], [40.73, 37.31], [41.22, 37.08], [43.15, 36.36], [44.01, 36.19], [44.39, 35.47], [44.63, 34.88], [45.3, 34.1], [45.55, 33.75], [45.97, 33.12], [47.27, 32.69], [48.26, 32.19]],
    ],
    summary: {
      zh: '波斯阿契美尼德王朝大流士一世时期整修贯通的驿道，西起小亚细亚的萨第斯，横贯安纳托利亚高原，渡幼发拉底河与底格里斯河，东抵都城苏萨，全长约2700公里，沿途设111个驿站。信使接力换马，9天可跑完全程，步行则需约90天。希罗多德盛赞世上没有比波斯信使更快的了。',
      en: 'Highway rebuilt in the 5th century BCE under Darius I of the Achaemenid Persian Empire. It ran about 2,700 km from Sardis in western Anatolia across the Anatolian plateau and over the Euphrates and Tigris to the capital Susa, with 111 relay stations. Mounted couriers changing horses covered it in nine days, against some ninety days on foot; Herodotus wrote that nothing in the world travelled faster.',
    },
    wiki: { zh: '波斯御道', en: 'Royal Road' },
  },
  {
    id: 'appian-way',
    name: { zh: '阿庇亚大道', en: 'Appian Way' },
    kind: 'road',
    from: -312,
    paths: [
      // 罗马—特拉奇纳—卡普阿—贝内文托—维诺萨—塔兰托—布林迪西
      [[12.49, 41.88], [12.67, 41.72], [13.03, 41.47], [13.25, 41.29], [13.43, 41.36], [13.61, 41.26], [13.77, 41.24], [13.89, 41.13], [14.25, 41.08], [14.64, 41.06], [14.78, 41.13], [15.0, 41.05], [15.82, 40.96], [16.42, 40.82], [17.24, 40.47], [17.64, 40.5], [17.94, 40.64]],
    ],
    summary: {
      zh: '古罗马最早的战略大道之一。前312年监察官阿庇乌斯·克劳狄主持修筑罗马至卡普阿段，约195公里；前3世纪中叶延伸至亚得里亚海港口布林迪西，全长约540公里，号称“道路女王”。罗马军队由此南下征服意大利南部，商旅由此渡海通往希腊与东方。部分古道保存至今，2024年列入世界遗产。',
      en: 'One of the earliest and most important Roman roads. The censor Appius Claudius Caecus built the first 195 km from Rome to Capua in 312 BCE; by the mid-3rd century BCE it reached the Adriatic port of Brundisium (Brindisi), about 540 km in all. Called the queen of roads, it carried Roman armies south and travellers on by sea to Greece and the East. Long stretches survive, and it became a World Heritage Site in 2024.',
    },
    wiki: { zh: '阿庇亚大道', en: 'Appian Way' },
  },
  {
    id: 'incense-route',
    name: { zh: '乳香之路', en: 'Incense Route' },
    kind: 'road',
    from: -300, to: 200, approx: true,
    paths: [
      // 佐法尔—哈德拉毛—舍卜沃—马里卜—奈季兰—汉志—黑格拉—佩特拉—加沙
      [[54.44, 17.04], [52.4, 17.1], [50.6, 16.4], [49.0, 16.06], [48.63, 15.93], [47.01, 15.37], [45.68, 14.97], [45.33, 15.42], [45.08, 16.01], [44.13, 17.49], [43.52, 19.53], [42.6, 20.0], [40.41, 21.27], [39.83, 21.42], [39.3, 22.95], [39.61, 24.47], [39.29, 25.7], [37.92, 26.62], [37.88, 26.79], [36.57, 28.38], [35.9, 29.5], [35.44, 30.33], [34.77, 30.79], [34.45, 31.5]],
    ],
    summary: {
      zh: '连接阿拉伯半岛南部与地中海的古代商队路线。乳香、没药产于今阿曼佐法尔和也门哈德拉毛一带，骆驼商队经舍卜沃、马里卜、奈季兰，沿汉志北上，过雅特里布（麦地那）、黑格拉，到纳巴泰人的佩特拉，再达加沙港。约前3世纪至公元2世纪最为兴盛，南阿拉伯诸国与纳巴泰王国因此致富。',
      en: 'Caravan route linking southern Arabia with the Mediterranean. Frankincense and myrrh from Dhofar (Oman) and Hadramawt (Yemen) were carried by camel through Shabwa, Marib and Najran, north along the Hejaz past Yathrib (Medina) and Hegra to the Nabataean city of Petra and on to the port of Gaza. The trade flourished from about the 3rd century BCE to the 2nd century CE and enriched the kingdoms of South Arabia and the Nabataeans.',
    },
    wiki: { zh: '香料之路', en: 'Incense trade route' },
  },
  {
    id: 'trans-saharan-trade',
    name: { zh: '跨撒哈拉商路', en: 'Trans-Saharan Trade Routes' },
    kind: 'road',
    from: 700, to: 1600, approx: true,
    paths: [
      // 西线：西吉尔马萨—塔加扎盐矿—塔乌代尼—廷巴克图
      [[-4.27, 31.28], [-4.6, 29.6], [-4.9, 27.6], [-5.0, 25.6], [-4.98, 23.62], [-3.98, 22.68], [-3.6, 20.8], [-3.32, 18.9], [-3.0, 16.77]],
      // 中线：加奥—塔德梅卡—因萨拉赫—瓦尔格拉—凯鲁万
      [[-0.04, 16.27], [1.2, 18.8], [1.6, 21.3], [2.0, 23.9], [2.2, 25.6], [2.47, 27.2], [2.7, 28.9], [2.88, 30.58], [5.33, 31.95], [6.07, 33.1], [8.13, 33.92], [8.78, 34.43], [10.1, 35.68]],
      // 东线：的黎波里—费赞（迈尔祖格）—比尔马—乍得湖
      [[13.19, 32.89], [12.98, 31.43], [14.0, 29.6], [14.43, 27.04], [13.92, 25.92], [14.65, 24.93], [14.2, 22.75], [12.97, 20.2], [12.92, 18.69], [13.25, 16.85], [13.11, 14.25]],
    ],
    summary: {
      zh: '穿越撒哈拉沙漠、连接北非与西非萨赫勒地区的骆驼商路。北非商人以盐、布匹、马匹换取西非的黄金、象牙和奴隶，主要线路由西吉尔马萨经塔加扎盐矿到廷巴克图，由的黎波里经费赞到乍得湖。8世纪至17世纪初最为兴盛，造就了加纳、马里、桑海等西非帝国，伊斯兰教也随商队南传。',
      en: 'Camel caravan routes across the Sahara linking North Africa with the Sahel of West Africa. Salt, cloth and horses went south in exchange for gold, ivory and slaves; main routes ran from Sijilmasa via the Taghaza salt mines to Timbuktu, and from Tripoli through the Fezzan to Lake Chad. The trade peaked from the 8th to the early 17th century, enriching the empires of Ghana, Mali and Songhai and carrying Islam south.',
    },
    wiki: { zh: '跨撒哈拉贸易', en: 'Trans-Saharan trade' },
  },
  {
    id: 'amber-road',
    name: { zh: '琥珀之路', en: 'Amber Road' },
    kind: 'road',
    from: -100, to: 400, approx: true,
    paths: [
      // 波罗的海桑比亚海岸—维斯瓦河—卡利什—摩拉维亚山口—卡农图姆—潘诺尼亚—阿奎莱亚
      [[20.1, 54.83], [19.4, 54.16], [18.75, 53.48], [18.6, 53.01], [18.09, 51.76], [17.04, 51.11], [17.9, 49.94], [17.73, 49.55], [17.39, 49.3], [16.88, 48.76], [16.86, 48.11], [16.59, 47.68], [16.62, 47.23], [15.87, 46.42], [15.27, 46.23], [14.51, 46.05], [13.37, 45.77]],
    ],
    summary: {
      zh: '把波罗的海沿岸的琥珀运往地中海的古代商路。罗马帝国时期的主干道自波罗的海南岸沿维斯瓦河南下，经卡利什、摩拉维亚山口，在卡农图姆渡过多瑙河，再穿过潘诺尼亚抵亚得里亚海畔的阿奎莱亚。琥珀贸易早在青铜时代已经出现，公元1世纪尼禄时曾有罗马骑士沿此路北上采购琥珀。',
      en: 'Ancient trade route carrying amber from the Baltic coast to the Mediterranean. Its main Roman-era line ran south from the Baltic along the Vistula, past Calisia (Kalisz) and through the Moravian Gate, crossed the Danube at Carnuntum and ran through Pannonia to Aquileia on the Adriatic. The amber trade went back to the Bronze Age; under Nero a Roman knight travelled this way to buy amber for the games in Rome.',
    },
    wiki: { zh: '琥珀之路', en: 'Amber Road' },
  },
  {
    id: 'inca-road-system',
    name: { zh: '印加路网', en: 'Inca Road System' },
    kind: 'road',
    from: 1438, to: 1533, approx: true,
    paths: [
      // 山地干道：基多—库斯科—的的喀喀湖—阿根廷西北—乌斯帕亚塔—圣地亚哥
      [[-78.51, -0.22], [-78.62, -0.93], [-78.65, -1.67], [-78.88, -2.54], [-79.0, -2.9], [-79.2, -3.99], [-79.45, -5.24], [-78.51, -7.16], [-78.05, -7.81], [-76.8, -9.83], [-76.08, -10.95], [-75.5, -11.78], [-74.6, -12.9], [-73.95, -13.65], [-73.38, -13.66], [-72.88, -13.64], [-71.97, -13.53], [-71.37, -14.17], [-70.59, -14.88], [-70.13, -15.65], [-69.46, -16.21], [-69.04, -16.57], [-67.11, -17.97], [-66.78, -18.9], [-66.2, -20.2], [-65.72, -21.44], [-65.35, -23.2], [-66.1, -25.05], [-66.05, -26.7], [-67.03, -27.65], [-67.5, -29.16], [-68.6, -30.6], [-69.35, -32.59], [-69.91, -32.82], [-70.65, -33.45]],
      // 沿海干道：通贝斯—昌昌—帕查卡马克—纳斯卡—阿里卡
      [[-80.45, -3.57], [-80.63, -5.19], [-79.85, -6.51], [-79.07, -8.11], [-78.3, -9.47], [-77.83, -10.67], [-76.9, -12.26], [-75.91, -13.65], [-74.94, -14.83], [-74.25, -15.86], [-72.71, -16.62], [-70.94, -17.19], [-70.25, -18.01], [-70.31, -18.48]],
    ],
    summary: {
      zh: '印加帝国的道路系统，克丘亚语称“卡帕克·南”（Qhapaq Ñan，意为“王道”），总长约4万公里，以两条南北干道为骨架：山地干道北起基多，经库斯科、的的喀喀湖延伸到今智利、阿根廷；沿海干道沿太平洋岸延伸。沿途设驿站与仓库，信使“查斯基”接力传递消息。2014年列入世界遗产。',
      en: 'Road network of the Inca Empire, called Qhapaq Ñan, the royal road, in Quechua. About 40,000 km in all, it rested on two north-south trunk roads: a highland road from Quito through Cusco and past Lake Titicaca into present-day Chile and Argentina, and a coastal road along the Pacific. Relay runners called chasquis carried messages between way stations, and storehouses supplied armies. It became a World Heritage Site in 2014.',
    },
    wiki: { zh: '印加路网', en: 'Inca road system' },
  },
  {
    id: 'camino-de-santiago',
    name: { zh: '圣地亚哥朝圣之路', en: 'Camino de Santiago' },
    kind: 'road',
    from: 830, approx: true,
    paths: [
      // 法国之路：圣让-皮耶德波尔—潘普洛纳—布尔戈斯—莱昂—圣地亚哥-德孔波斯特拉
      [[-1.24, 43.16], [-1.32, 43.01], [-1.64, 42.82], [-1.82, 42.67], [-2.03, 42.67], [-2.45, 42.47], [-2.95, 42.44], [-3.7, 42.34], [-4.41, 42.27], [-5.03, 42.37], [-5.57, 42.6], [-6.06, 42.46], [-6.6, 42.55], [-7.04, 42.71], [-7.41, 42.78], [-8.54, 42.88]],
      // 图尔之路：巴黎—图尔—波尔多—比利牛斯山
      [[2.35, 48.86], [1.91, 47.9], [0.69, 47.39], [0.34, 46.58], [-0.63, 45.75], [-0.58, 44.84], [-1.05, 43.71], [-1.24, 43.16]],
    ],
    summary: {
      zh: '通往西班牙西北部圣地亚哥-德孔波斯特拉的天主教朝圣路。相传耶稣使徒圣雅各葬于此地，9世纪其墓被“发现”后朝圣兴起，这里与罗马、耶路撒冷并称基督教三大圣地。最著名的“法国之路”从比利牛斯山麓的圣让-皮耶德波尔出发，经潘普洛纳、布尔戈斯、莱昂，全程约800公里，至今仍是热门徒步路线。',
      en: 'Network of Catholic pilgrimage routes to Santiago de Compostela in north-western Spain, where, according to tradition, the apostle Saint James is buried. Pilgrimage grew after his tomb was identified in the 9th century, and Santiago came to rank with Rome and Jerusalem among the great shrines of Christendom. The best-known French Way runs about 800 km from Saint-Jean-Pied-de-Port below the Pyrenees through Pamplona, Burgos and León, and remains a popular walk today.',
    },
    wiki: { zh: '聖雅各之路', en: 'Camino de Santiago' },
  },
  // —— 长城与边墙 ——
  {
    id: 'qin-great-wall',
    name: { zh: '秦长城', en: 'Qin Great Wall' },
    kind: 'wall',
    from: -214, to: -207,
    paths: [
      // 西段：临洮—陇西—固原—榆林—黄河（沿用秦昭襄王长城）
      [[103.86, 35.38], [104.21, 35.14], [104.63, 35.0], [105.24, 35.21], [105.73, 35.52], [105.73, 35.96], [106.24, 36.01], [107.31, 36.57], [107.99, 36.46], [108.17, 36.93], [108.79, 37.6], [109.29, 37.96], [109.73, 38.29], [110.49, 38.84], [111.12, 40.18]],
      // 北段：阴山—固阳—张北—赤峰—阜新—辽东
      [[107.2, 41.25], [108.7, 41.15], [110.06, 41.15], [111.45, 41.1], [112.57, 40.9], [113.12, 41.03], [113.83, 40.87], [114.72, 41.16], [115.69, 41.67], [116.65, 41.6], [117.76, 41.94], [118.89, 42.26], [119.92, 42.29], [120.66, 42.85], [121.67, 42.02], [122.54, 42.39], [122.83, 41.99], [123.17, 41.27]],
    ],
    summary: {
      zh: '秦始皇统一六国后，命大将蒙恬北击匈奴、收复河套，约于前214年起连接、扩建秦、赵、燕三国旧长城，西起临洮（今甘肃境内），沿黄河、阴山东延至辽东，号称“万里长城”。墙体多为夯土，阴山一带以石块砌筑，内蒙古固阳段保存最好。秦长城奠定了后世长城的基本走向。',
      en: 'After unifying China, Qin Shi Huang sent the general Meng Tian north against the Xiongnu and, from around 214 BCE, had the old walls of the states of Qin, Zhao and Yan joined and extended. The result ran from Lintao in today\'s Gansu along the Yellow River and the Yin Mountains east to Liaodong, the first Wall of Ten Thousand Li. Mostly rammed earth, it was built of stone in the Yin Mountains, where the Guyang section survives best.',
    },
    wiki: { zh: '秦长城', en: 'Qin Great Wall' },
  },
  {
    id: 'ming-great-wall',
    name: { zh: '明长城', en: 'Ming Great Wall' },
    kind: 'wall',
    from: 1368, to: 1644,
    paths: [
      // 主线：嘉峪关—河西走廊—宁夏河东墙—榆林—偏关—大同—张家口—慕田峪—古北口—山海关
      [[98.23, 39.8], [98.6, 39.82], [99.82, 39.38], [100.45, 38.98], [101.09, 38.78], [101.97, 38.25], [102.64, 37.93], [102.9, 37.47], [104.06, 37.19], [105.19, 37.51], [106.34, 38.1], [107.4, 37.78], [107.6, 37.59], [108.8, 37.6], [109.29, 37.96], [109.73, 38.29], [110.49, 38.84], [111.07, 39.03], [111.5, 39.44], [112.29, 39.51], [112.43, 40.24], [113.28, 40.32], [114.09, 40.42], [114.88, 40.83], [115.73, 41.33], [116.45, 40.55], [116.56, 40.44], [117.15, 40.69], [118.3, 40.42], [118.86, 40.31], [119.75, 40.01], [119.78, 39.99]],
      // 内长城：偏关—宁武关—雁门关—平型关—紫荆关—居庸关—八达岭
      [[111.5, 39.44], [112.3, 39.0], [112.87, 39.18], [113.93, 39.31], [114.69, 39.36], [115.17, 39.43], [115.62, 40.0], [116.07, 40.29], [116.02, 40.36], [116.45, 40.55]],
      // 辽东边墙：山海关—锦州—辽河套—沈阳—开原—抚顺—宽甸—虎山
      [[119.75, 40.01], [120.34, 40.33], [120.72, 40.62], [121.13, 41.1], [121.8, 41.6], [122.12, 41.69], [122.43, 41.41], [122.73, 41.51], [123.43, 41.8], [123.84, 42.29], [124.04, 42.55], [123.96, 41.88], [124.25, 41.5], [124.5, 41.25], [124.78, 40.73], [124.51, 40.22]],
    ],
    summary: {
      zh: '明朝为防御蒙古等北方民族，自洪武元年（1368年）起历时200余年修筑的边墙，西起甘肃嘉峪关，东至辽宁丹东虎山，2009年国家文物局测定全长8851.8公里。沿线设九边重镇，蓟镇一带由戚继光主持包砖、修建空心敌台。山海关、居庸关、八达岭等保存完好，今天所见的长城大多是明长城。',
      en: 'Frontier wall built over more than two centuries by the Ming dynasty, from 1368, against the Mongols and other northern peoples. It runs from Jiayu Pass in Gansu to Hushan near Dandong in Liaoning, 8,851.8 km in all by a 2009 national survey. Nine garrison commands guarded it, and around Jizhen Qi Jiguang faced it with brick and added hollow watchtowers. Shanhai Pass, Juyong Pass and Badaling survive intact; most of the Great Wall seen today is Ming work.',
    },
    wiki: { zh: '明长城', en: 'Ming Great Wall' },
  },
  {
    id: 'hadrians-wall',
    name: { zh: '哈德良长城', en: "Hadrian's Wall" },
    kind: 'wall',
    from: 122, to: 410, approx: true,
    paths: [
      // 索尔韦湾畔的鲍内斯—卡莱尔—豪斯斯特兹—纽卡斯尔—沃尔森德
      [[-3.17, 54.94], [-2.94, 54.9], [-2.6, 54.99], [-2.33, 55.01], [-2.14, 55.03], [-1.88, 55.01], [-1.61, 54.97], [-1.53, 54.99]],
    ],
    summary: {
      zh: '罗马皇帝哈德良于122年下令在不列颠北部修筑的防御城墙，东起泰恩河口的沃尔森德，西至索尔韦湾，全长约117公里（80罗马里），每隔1罗马里设一座小堡，另有约16座要塞。它标志着罗马帝国的西北边界，约410年罗马结束对不列颠的统治后逐渐废弃，1987年列入世界遗产。',
      en: 'Defensive wall across northern Britain begun on the orders of Emperor Hadrian in 122 CE. It ran about 117 km, or 80 Roman miles, from Wallsend on the Tyne to the Solway Firth, with a small fort at every Roman mile and some 16 larger forts. It marked the north-western frontier of the Roman Empire and fell out of use after Roman rule in Britain ended around 410. It has been a World Heritage Site since 1987.',
    },
    wiki: { zh: '哈德良长城', en: "Hadrian's Wall" },
  },
  {
    id: 'roman-limes',
    name: { zh: '罗马帝国边墙（莱茵—多瑙河）', en: 'Roman Limes (Rhine-Danube)' },
    kind: 'wall',
    from: 83, to: 476, approx: true,
    paths: [
      // 下日耳曼：莱茵河口—奈梅亨—科隆—莱茵布罗尔
      [[4.4, 52.2], [5.12, 52.09], [5.86, 51.84], [6.45, 51.66], [6.69, 51.2], [6.96, 50.94], [7.1, 50.73], [7.33, 50.5]],
      // 上日耳曼—雷蒂亚边墙：陶努斯山—美因河—洛尔希—魏森堡—艾宁
      [[7.33, 50.5], [7.71, 50.33], [8.57, 50.27], [8.79, 50.48], [8.98, 50.08], [9.26, 49.7], [9.37, 49.58], [9.43, 49.43], [9.63, 48.87], [9.69, 48.8], [10.09, 48.84], [10.97, 49.03], [11.78, 48.85]],
      // 多瑙河边防：雷根斯堡—维也纳—阿昆库姆—贝尔格莱德—锡利斯特拉—多瑙河三角洲
      [[11.78, 48.85], [12.1, 49.02], [12.57, 48.88], [13.46, 48.57], [14.47, 48.21], [15.58, 48.39], [16.37, 48.21], [16.86, 48.11], [18.18, 47.74], [19.04, 47.56], [18.93, 46.96], [18.68, 45.99], [19.0, 45.35], [19.85, 45.25], [20.46, 44.82], [21.21, 44.74], [22.66, 44.63], [22.89, 43.82], [24.47, 43.71], [25.35, 43.61], [27.27, 44.12], [27.95, 44.69], [28.18, 45.15], [28.46, 45.27], [29.17, 45.04]],
    ],
    summary: {
      zh: '罗马帝国在欧洲大陆的北方边防线。下游沿莱茵河设防；中段为横跨莱茵河与多瑙河之间的“上日耳曼—雷蒂亚边墙”，长568公里，1世纪末起由图密善、图拉真、哈德良等皇帝陆续修筑，设木栅、壕沟、石墙和约900座瞭望塔；其东沿多瑙河直到黑海，以要塞和军团营地防守。约260年罗马放弃两河之间的边墙，退守河防。',
      en: 'Northern frontier of the Roman Empire on the European mainland. It followed the lower Rhine, then cut across the land between Rhine and Danube as the Upper Germanic-Raetian Limes, 568 km of palisades, ditches, walls and some 900 watchtowers built from the late 1st century under Domitian, Trajan and Hadrian; beyond, it followed the Danube to the Black Sea, held by forts and legionary bases. Around 260 Rome gave up the stretch between the rivers and fell back on them.',
    },
    wiki: { zh: '羅馬帝國界牆', en: 'Limes (Roman Empire)' },
  },
  // —— 铁路 ——
  {
    id: 'trans-siberian-railway',
    name: { zh: '西伯利亚大铁路', en: 'Trans-Siberian Railway' },
    kind: 'rail',
    from: 1916,
    paths: [
      // 莫斯科—雅罗斯拉夫尔—基洛夫—彼尔姆—叶卡捷琳堡—鄂木斯克—新西伯利亚—伊尔库茨克—赤塔—哈巴罗夫斯克—符拉迪沃斯托克
      [[37.66, 55.78], [39.87, 57.63], [41.53, 58.48], [45.5, 58.37], [49.66, 58.6], [53.11, 57.98], [56.25, 58.01], [56.94, 57.43], [60.6, 56.84], [65.53, 57.15], [69.47, 56.11], [73.37, 54.98], [75.97, 55.21], [78.35, 55.35], [80.28, 55.19], [82.92, 55.03], [85.62, 56.06], [87.75, 56.21], [90.49, 56.27], [92.87, 56.01], [95.71, 56.21], [98.01, 55.94], [98.95, 54.9], [100.58, 54.56], [102.05, 53.92], [104.28, 52.29], [103.71, 51.66], [105.87, 51.71], [107.58, 51.83], [108.83, 51.27], [110.46, 51.36], [113.5, 52.03], [114.36, 51.62], [116.52, 52.52], [119.77, 53.74], [123.94, 53.98], [125.8, 53.45], [127.68, 52.0], [128.47, 50.92], [130.08, 49.42], [131.06, 49.0], [132.93, 48.79], [135.07, 48.48], [134.47, 46.82], [133.73, 45.93], [132.82, 44.6], [131.95, 43.8], [131.89, 43.12]],
    ],
    summary: {
      zh: '横贯俄罗斯、连接莫斯科与太平洋岸符拉迪沃斯托克（海参崴）的铁路，全长约9289公里，是世界上最长的铁路线。1891年动工，1904年起借道穿越中国东北的中东铁路通车，1916年阿穆尔河（黑龙江）北岸段完工后全线在俄国境内贯通。它带动了西伯利亚的移民与开发，也加强了俄国在远东的势力。',
      en: 'Railway across Russia from Moscow to Vladivostok on the Pacific, about 9,289 km long and the longest line in the world. Construction began in 1891; through traffic ran from 1904 by way of the Chinese Eastern Railway across Northeast China, and the all-Russian route was completed in 1916 with the line along the north bank of the Amur (Heilong) River. It drove the settlement and development of Siberia and strengthened Russian power in the Far East.',
    },
    wiki: { zh: '西伯利亚大铁路', en: 'Trans-Siberian Railway' },
  },
  {
    id: 'first-transcontinental-railroad',
    name: { zh: '美国第一条横贯大陆铁路', en: 'First Transcontinental Railroad' },
    kind: 'rail',
    from: 1869,
    paths: [
      // 奥马哈—普拉特河谷—夏延—奥格登—普罗蒙特里峰—内华达—里诺—内华达山脉—萨克拉门托—奥克兰
      [[-95.94, 41.26], [-97.37, 41.43], [-98.34, 40.92], [-99.08, 40.7], [-100.77, 41.12], [-101.72, 41.13], [-102.98, 41.14], [-104.82, 41.14], [-105.59, 41.31], [-107.24, 41.79], [-109.2, 41.59], [-109.47, 41.53], [-110.96, 41.27], [-111.97, 41.22], [-112.55, 41.62], [-113.12, 41.75], [-114.96, 41.11], [-115.76, 40.83], [-116.93, 40.64], [-117.74, 40.97], [-118.47, 40.18], [-119.28, 39.63], [-119.81, 39.53], [-120.18, 39.33], [-120.95, 39.1], [-121.49, 38.58], [-121.29, 37.96], [-122.27, 37.8]],
    ],
    summary: {
      zh: '美国第一条横贯大陆的铁路。联合太平洋铁路从内布拉斯加州奥马哈附近向西修，中央太平洋铁路从加利福尼亚州萨克拉门托向东修，1869年5月10日在犹他州普罗蒙特里峰钉下“金道钉”接轨，连同衔接线路全长约3077公里。中央太平洋铁路雇用了1万多名华工，承担了翻越内华达山脉最艰险的工程。横贯东西的旅程从数月缩短到一周左右。',
      en: 'The first railroad across the United States. The Union Pacific built west from near Omaha, Nebraska, and the Central Pacific east from Sacramento, California, until the lines met at Promontory Summit, Utah, where the golden spike was driven on 10 May 1869; with connecting lines it ran about 3,077 km to the Pacific. More than ten thousand Chinese workers built much of the Central Pacific, including the hardest stretch over the Sierra Nevada. A coast-to-coast journey shrank from months to about a week.',
    },
    wiki: { zh: '第一條橫貫大陸鐵路', en: 'First transcontinental railroad' },
  },
  {
    id: 'beijing-zhangjiakou-railway',
    name: { zh: '京张铁路', en: 'Beijing-Zhangjiakou Railway' },
    kind: 'rail',
    from: 1909,
    paths: [
      // 丰台—西直门—南口—居庸关—青龙桥—康庄—沙城—宣化—张家口
      [[116.29, 39.86], [116.35, 39.94], [116.32, 40.0], [116.29, 40.14], [116.13, 40.24], [116.07, 40.29], [116.0, 40.36], [115.89, 40.42], [115.52, 40.41], [115.27, 40.49], [115.05, 40.61], [114.88, 40.82]],
    ],
    summary: {
      zh: '中国人自行设计、建造的第一条干线铁路，詹天佑任总工程师，1905年动工，1909年通车，自北京丰台经南口、居庸关、八达岭至张家口，全长约201公里。关沟段坡陡弯急，詹天佑采用“人”字形线路降低坡度，全线提前两年完工，费用低于预算。2019年京张高铁通车，与百年老线并行。',
      en: 'The first trunk railway designed and built by Chinese engineers, under chief engineer Zhan Tianyou. Built from 1905 to 1909, it ran about 201 km from Fengtai in Beijing via Nankou, Juyong Pass and Badaling to Zhangjiakou. On the steep Guangou gorge it used a zigzag switchback to ease the gradient, and the line was finished two years early and under budget. In 2019 a high-speed railway opened alongside the century-old route.',
    },
    wiki: { zh: '京张铁路', en: 'Beijing–Zhangjiakou Railway' },
  },
  {
    id: 'qinghai-xizang-railway',
    name: { zh: '青藏铁路', en: 'Qinghai-Xizang Railway' },
    kind: 'rail',
    from: 2006,
    paths: [
      // 西宁—德令哈—格尔木—昆仑山口—沱沱河—唐古拉山口—那曲—拉萨
      [[101.78, 36.62], [101.26, 36.68], [100.99, 36.9], [100.14, 37.33], [99.02, 37.3], [98.48, 36.93], [97.37, 37.37], [95.57, 37.32], [94.9, 36.4], [94.58, 35.89], [94.05, 35.65], [93.08, 35.21], [92.45, 34.22], [92.07, 33.58], [91.93, 32.9], [91.68, 32.26], [92.05, 31.47], [91.1, 30.47], [90.54, 30.09], [91.11, 29.65]],
    ],
    summary: {
      zh: '连接青海西宁与西藏拉萨的铁路，全长1956公里，是世界上海拔最高、线路最长的高原铁路。西宁至格尔木段1984年投入运营；格尔木至拉萨段2001年动工，2006年7月1日通车，翻越海拔5072米的唐古拉山口，约550公里穿越多年冻土区。它结束了西藏不通铁路的历史。',
      en: 'Railway from Xining in Qinghai to Lhasa in Xizang, 1,956 km long and the highest and longest plateau railway in the world. The Xining-Golmud section entered service in 1984; the Golmud-Lhasa section was built from 2001 and opened on 1 July 2006, crossing the Tanggula Pass at 5,072 m with some 550 km laid over permafrost. It brought the railway to Xizang for the first time.',
    },
    wiki: { zh: '青藏铁路', en: 'Qinghai–Tibet railway' },
  },
  {
    id: 'tazara-railway',
    name: { zh: '坦赞铁路', en: 'TAZARA Railway' },
    kind: 'rail',
    from: 1976,
    paths: [
      // 达累斯萨拉姆—基萨基—伊法卡拉—马坎巴科—姆贝亚—通杜马—卡萨马—姆皮卡—卡皮里姆波希
      [[39.27, -6.84], [37.62, -7.47], [36.88, -7.7], [36.68, -8.13], [35.81, -8.8], [34.83, -8.85], [33.46, -8.9], [32.77, -9.3], [31.18, -10.21], [31.45, -11.83], [30.23, -13.23], [28.68, -13.97]],
    ],
    summary: {
      zh: '连接坦桑尼亚达累斯萨拉姆与赞比亚卡皮里姆波希的铁路，全长1860公里，由中国援建，1970年动工，1975年全线铺通，1976年7月正式移交。中国先后派出工程技术人员约5.6万人次，66人献出生命。它为内陆国赞比亚的铜矿开辟了一条不经南部白人政权地区的出海通道，被誉为中非友谊的丰碑。',
      en: 'Railway of 1,860 km from Dar es Salaam in Tanzania to Kapiri Mposhi in Zambia, built with Chinese aid. Work began in 1970, the track was completed in 1975 and the line was formally handed over in July 1976. China sent some 56,000 engineers and workers in rotation, and 66 of them died. It gave landlocked Zambia\'s copper an outlet to the sea that avoided the white-minority regimes to the south, and is remembered as a monument to China-Africa friendship.',
    },
    wiki: { zh: '坦赞铁路', en: 'TAZARA Railway' },
  },
];
