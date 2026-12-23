// 第二次布匿战争（前218—前201），以汉尼拔远征为主线
// 来源：维基百科英文 Second Punic War、Hannibal、Hannibal's crossing of the Alps、Battle of the Rhône Crossing、Battle of the Trebia、
// Battle of Lake Trasimene、Battle of Cannae、Siege of Capua (211 BC)、Battle of the Metaurus、Battle of New Carthage、Battle of Ilipa、
// Roman invasion of Africa (204–201 BC)、Battle of Zama，中文「第二次布匿战争」及对应条目；地点坐标取自英文条目。
// 兵力各条目、各史家出入很大（坎尼罗马损失从数万到八万不等），正文只写条目间一致或注明来源的数字；
// 汉尼拔大军的箭头按兵力定宽，锚点取波利比乌斯所记：出发 102,000、越比利牛斯山 59,000、渡罗讷河 46,000、抵意大利 26,000，
// 其后特雷比亚河约 40,000、坎尼约 50,000（各条目所记迦太基方兵力），其间按路程线性插值，仅作示意
import type { Battle, LonLat } from '../../types.ts';
import { band, push, site } from './helpers.ts';

const NEW_CARTHAGE: LonLat = [-0.98, 37.6];
const SAGUNTUM: LonLat = [-0.28, 39.68];
const EBRO: LonLat = [0.86, 40.72];
const PERTHUS: LonLat = [2.87, 42.46];
const RHONE: LonLat = [4.81, 44.14];
// 翻越阿尔卑斯的山口众说纷纭，取放射性碳测年较为支持的特拉韦塞特山口
const TRAVERSETTE: LonLat = [7.07, 44.71];
const TURIN: LonLat = [7.68, 45.08];
const TREBIA: LonLat = [9.57, 44.99];
const TRASIMENE: LonLat = [12.09, 43.2];
const CANNAE: LonLat = [16.13, 41.31];

export const SECOND_PUNIC_WAR: Battle = {
  id: 'second-punic-war',
  name: { zh: '第二次布匿战争', en: 'Second Punic War' },
  from: -218, to: -201,
  place: { zh: '西班牙、意大利与北非', en: 'Spain, Italy and North Africa' },
  region: 'europe', lineage: 'rome',
  sides: [{ name: { zh: '罗马', en: 'Rome' } }, { name: { zh: '迦太基', en: 'Carthage' } }],
  sprite: 'horse',
  summary: {
    zh: '前218年至前201年罗马与迦太基之间的战争。迦太基名将汉尼拔从西班牙出发，翻越比利牛斯山与阿尔卑斯山攻入意大利，在特雷比亚河、特拉西梅诺湖和坎尼接连大败罗马军，此后在意大利转战十余年，却始终未能使罗马屈服。罗马将军西庇阿先在西班牙击败迦太基军，再渡海进攻北非，前202年在扎马击败被召回的汉尼拔，迦太基被迫求和。',
    en: 'The war between Rome and Carthage from 218 to 201 BCE. The Carthaginian general Hannibal marched from Spain over the Pyrenees and the Alps into Italy and crushed Roman armies at the Trebia, Lake Trasimene and Cannae, then fought on in Italy for more than a decade without bringing Rome to its knees. The Roman general Scipio defeated the Carthaginians in Spain, carried the war to Africa, and in 202 BCE beat the recalled Hannibal at Zama, forcing Carthage to sue for peace.',
  },
  basis: {
    zh: '这场战争以运动战为主，图中只画行军路线，途经点为示意；汉尼拔翻越阿尔卑斯山的山口众说纷纭，图中取放射性碳测年较为支持的特拉韦塞特山口。汉尼拔大军的箭头仿米纳德流图按兵力定宽，锚点取波利比乌斯所记：出发时步骑10.2万、越比利牛斯山5.9万、渡罗讷河4.6万、抵意大利2.6万，此后在特雷比亚河约4万、在坎尼约5万，其间按路程线性插值，仅作示意。',
    en: 'This was a war of movement, so only the marches are drawn, along schematic paths. The pass Hannibal used over the Alps is disputed; the map takes the Col de la Traversette, which radiocarbon dating tends to support. In homage to Minard, Hannibal\'s arrows are as wide as his army was strong, anchored on Polybius: 102,000 at the start, 59,000 over the Pyrenees, 46,000 at the Rhône and 26,000 on reaching Italy, then about 40,000 at the Trebia and 50,000 at Cannae, tapering with distance in between.',
  },
  wiki: { zh: '第二次布匿战争', en: 'Second Punic War' },
  phases: [
    {
      year: -218,
      title: { zh: '萨贡托与出征', en: 'Saguntum and the march north' },
      detail: {
        zh: '前219年，汉尼拔围攻萨贡托八个月后将其攻陷，罗马于次年春宣战。前218年五六月间，汉尼拔率军从新迦太基（今卡塔赫纳）沿海岸北上。据波利比乌斯记载，出发时有步兵9万、骑兵1.2万；在比利牛斯山以南征战两个月，损失1.3万人，又分兵留守和遣返各约1.1万人，越过比利牛斯山时剩下步兵5万、骑兵9千。',
        en: 'In 219 BCE Hannibal took Saguntum after an eight-month siege, and Rome declared war the following spring. In May or June 218 BCE he led his army north along the coast from New Carthage, modern Cartagena. According to Polybius he set out with 90,000 infantry and 12,000 cavalry; two months of fighting south of the Pyrenees cost 13,000 men, and some 22,000 more were left behind or sent home, so that 50,000 infantry and 9,000 cavalry crossed the mountains.',
      },
      thrusts: band(1, [NEW_CARTHAGE, SAGUNTUM, EBRO, PERTHUS], [102000, 59000]),
      sites: [
        site('siege', 1, -0.28, 39.68, ['萨贡托', '汉尼拔围攻萨贡托八个月后将其攻陷，次年春罗马宣战。'], ['Saguntum', 'Hannibal took the city after an eight-month siege; Rome declared war the next spring.']),
        site('crossing', 1, 2.87, 42.46, ['比利牛斯山', '大军九月初越过比利牛斯山，所经山口有佩尔蒂斯等几种说法。'], ['Pyrenees', 'The army crossed the Pyrenees in early September; the Col du Perthus is one of several suggested routes.']),
      ],
    },
    {
      year: -218,
      title: { zh: '翻越阿尔卑斯山', en: 'Over the Alps' },
      detail: {
        zh: '大军九月下旬在今阿维尼翁与奥朗日之间渡过罗讷河，37头战象分三天渡河，此时尚有步兵3.8万、骑兵8千。深秋时节，汉尼拔用15天翻越阿尔卑斯山，所经山口至今众说纷纭。11月抵达山南高卢时，据波利比乌斯只剩步兵2万、骑兵6千，随后攻下陶里尼人的主城（今都灵一带）。',
        en: 'In late September the army crossed the Rhône somewhere between modern Avignon and Orange, ferrying all 37 elephants over in three days; it still had 38,000 infantry and 8,000 cavalry. In late autumn Hannibal crossed the Alps in fifteen days by a pass that is still disputed. When he reached Cisalpine Gaul in November, Polybius says, he had only 20,000 infantry and 6,000 cavalry left, and he went on to take the chief town of the Taurini, near modern Turin.',
      },
      thrusts: [...band(1, [PERTHUS, RHONE], [59000, 46000]), ...band(1, [RHONE, TRAVERSETTE, TURIN], [46000, 26000])],
      sites: [
        site('crossing', 1, 4.81, 44.14, ['罗讷河', '汉尼拔在今阿维尼翁与奥朗日之间渡过罗讷河，37头战象分三天渡河。'], ['Rhône', 'Hannibal crossed between modern Avignon and Orange, ferrying his 37 elephants over in three days.']),
        site('crossing', 1, 7.07, 44.71, ['阿尔卑斯山', '大军用15天翻越阿尔卑斯山，山口有特拉韦塞特、克拉皮耶、小圣伯纳德等说。'], ['Alps', 'The army crossed the Alps in fifteen days; the Traversette, Clapier and Little St Bernard passes are among those proposed.']),
        site('capture', 1, 7.68, 45.08, ['都灵', '汉尼拔攻下敌对的陶里尼人的主城，在山南高卢立足。'], ['Turin', 'Hannibal took the chief town of the hostile Taurini and gained a foothold in Cisalpine Gaul.']),
      ],
    },
    {
      year: -216,
      title: { zh: '特雷比亚、特拉西梅诺与坎尼', en: 'Trebia, Trasimene and Cannae' },
      detail: {
        zh: '汉尼拔在意大利连战连捷：前218年12月在特雷比亚河击败罗马军；前217年6月在特拉西梅诺湖北岸设伏，歼灭罗马军1.5万人，执政官弗拉米尼乌斯阵亡。罗马改由费边避战拖延。前216年夏，双方在坎尼会战，汉尼拔以约5万人两翼包抄约8.6万罗马大军，罗马损失至少6.75万人。',
        en: 'In Italy Hannibal won battle after battle. In December 218 BCE he beat the Romans on the Trebia; in June 217 BCE he ambushed an army on the north shore of Lake Trasimene, killing 15,000 men including the consul Flaminius. Rome turned to Fabius and his strategy of avoiding battle. In the summer of 216 BCE, at Cannae, Hannibal\'s 50,000 men enveloped a Roman army of some 86,000 on both flanks, and the Romans lost at least 67,500.',
      },
      thrusts: [...band(1, [TURIN, TREBIA], [26000, 40000]), ...band(1, [TREBIA, TRASIMENE, [14.5, 42.1], CANNAE], [40000, 50000])],
      sites: [
        site('battle', 1, 9.57, 44.99, ['特雷比亚河', '汉尼拔击败罗马军，罗马方只有约1万人突围而出。'], ['Trebia', 'Hannibal routed the Romans; only about 10,000 of them fought their way out.'], { wiki: { zh: '特雷比亚河战役', en: 'Battle of the Trebia' } }),
        site('battle', 1, 12.09, 43.2, ['特拉西梅诺湖', '汉尼拔在湖北岸设伏，歼灭罗马军1.5万人，执政官弗拉米尼乌斯阵亡。'], ['Lake Trasimene', 'From an ambush on the north shore Hannibal killed 15,000 Romans, among them the consul Flaminius.'], { wiki: { zh: '特拉西美诺湖战役', en: 'Battle of Lake Trasimene' } }),
        site('battle', 1, 16.13, 41.31, ['坎尼', '汉尼拔以约5万人两翼包抄约8.6万罗马大军，罗马损失至少6.75万人。'], ['Cannae', 'Hannibal\'s 50,000 enveloped some 86,000 Romans, who lost at least 67,500.'], { event: 'battle-of-cannae', wiki: { zh: '坎尼会战', en: 'Battle of Cannae' } }),
      ],
      wiki: { zh: '坎尼会战', en: 'Battle of Cannae' },
    },
    {
      year: -207,
      title: { zh: '转战意大利', en: 'Years in Italy' },
      detail: {
        zh: '坎尼之后，意大利第二大城卡普阿倒向迦太基。汉尼拔转战意大利南部，前212年夺取塔兰托城，却未能控制港口；前211年，他为解卡普阿之围进军罗马城下，罗马大军不为所动，卡普阿随即陷落。前207年，汉尼拔的弟弟哈斯德鲁巴率援军进入意大利，在梅陶罗河战败身亡。',
        en: 'After Cannae Capua, the second city of Italy, went over to Carthage. Hannibal campaigned in the south, taking the town of Tarentum in 212 BCE but not its harbour. In 211 BCE he marched on Rome to draw the Romans away from Capua, but the besiegers held their ground and Capua soon fell. In 207 BCE his brother Hasdrubal brought reinforcements into Italy and was defeated and killed on the Metaurus.',
      },
      thrusts: [
        push(1, [CANNAE, [15.0, 41.3], [14.25, 41.08], [12.6, 41.85]]),
        push(1, [[8.6, 44.9], [11.2, 44.4], [12.9, 43.85]]),
        push(0, [[13.6, 43.2], [13.05, 43.72]]),
      ],
      sites: [
        site('capture', 1, 17.24, 40.47, ['塔兰托', '汉尼拔夺取塔兰托城，但未能控制港口。'], ['Tarentum', 'Hannibal took the town but failed to win its harbour.']),
        site('siege', 0, 14.25, 41.08, ['卡普阿', '罗马围攻倒向迦太基的卡普阿，汉尼拔进军罗马城下也未能解围，卡普阿随后陷落。'], ['Capua', 'Rome besieged Capua; Hannibal\'s march on Rome failed to lift the siege and the city fell.']),
        site('battle', 0, 13.01, 43.78, ['梅陶罗河', '罗马军击败南下增援的哈斯德鲁巴，哈斯德鲁巴阵亡。'], ['Metaurus', 'The Romans defeated Hasdrubal\'s relief army, and Hasdrubal was killed.'], { wiki: { zh: '梅陶罗河战役', en: 'Battle of the Metaurus' } }),
      ],
      // 梅陶罗河战役条目的主图是简陋的示意图，阶段配图改取汉尼拔条目
      wiki: { zh: '汉尼拔', en: 'Hannibal' },
    },
    {
      year: -203,
      title: { zh: '西庇阿反攻', en: 'Scipio strikes back' },
      detail: {
        zh: '罗马将军西庇阿转攻迦太基的根本：前209年攻取迦太基在西班牙的重镇新迦太基，前206年在伊利帕大败迦太基军；前204年率军渡海，在北非乌提卡以北的法里纳角登陆。前203年，在意大利征战近15年的汉尼拔被召回，从克罗托内渡海，在小莱普提斯登陆。',
        en: 'The Roman general Scipio struck at the roots of Carthaginian power. In 209 BCE he took New Carthage, Carthage\'s stronghold in Spain, and in 206 BCE he routed a Carthaginian army at Ilipa; in 204 BCE he crossed to Africa and landed at Cape Farina, north of Utica. In 203 BCE Hannibal, after nearly fifteen years in Italy, was recalled; he sailed from Croton and landed at Leptis Minor.',
      },
      thrusts: [
        push(0, [[1.25, 41.12], [0.0, 39.3], [-0.9, 37.75]]),
        push(0, [[-2.0, 37.9], [-4.0, 37.75], [-5.85, 37.55]]),
        push(0, [[12.45, 37.8], [11.2, 37.65], [10.32, 37.2]], true),
        push(1, [[17.12, 39.08], [14.5, 37.0], [10.95, 35.75]], true),
      ],
      sites: [
        site('capture', 0, -0.98, 37.6, ['新迦太基', '西庇阿攻取迦太基在西班牙的重镇新迦太基。'], ['New Carthage', 'Scipio took New Carthage, Carthage\'s stronghold in Spain.'], { wiki: { zh: '卡塔赫纳战役 (前209年)', en: 'Battle of New Carthage' } }),
        site('battle', 0, -5.94, 37.55, ['伊利帕', '西庇阿在伊利帕大败迦太基军。'], ['Ilipa', 'Scipio routed the Carthaginian army at Ilipa.'], { wiki: { zh: '伊利帕战役', en: 'Battle of Ilipa' } }),
        site('landing', 0, 10.28, 37.18, ['法里纳角', '西庇阿率军渡海，在乌提卡以北的法里纳角登陆北非。'], ['Cape Farina', 'Scipio crossed to Africa and landed at Cape Farina, north of Utica.']),
        site('landing', 1, 10.87, 35.68, ['小莱普提斯', '汉尼拔被召回，率老兵从克罗托内渡海，在此登陆。'], ['Leptis Minor', 'Recalled from Italy, Hannibal sailed from Croton with his veterans and landed here.']),
      ],
    },
    {
      year: -202,
      title: { zh: '扎马会战', en: 'Zama' },
      detail: {
        zh: '前202年，西庇阿与汉尼拔在扎马决战，战场一般认为在今突尼斯锡利亚纳附近。汉尼拔有约4万至5万人和80头战象，仍被击败，约2万人阵亡、2万人被俘。前201年春，迦太基接受和约：50年内赔款1万塔兰特白银，不得拥有战象，舰队只留10艘战舰，第二次布匿战争以罗马获胜告终。',
        en: 'In 202 BCE Scipio and Hannibal met at Zama, a battlefield usually placed near modern Siliana in Tunisia. Hannibal had some 40,000 to 50,000 men and 80 elephants but was defeated, with about 20,000 killed and 20,000 captured. In the spring of 201 BCE Carthage accepted peace: an indemnity of 10,000 talents of silver over fifty years, no war elephants and a fleet of only ten warships. The war ended in Roman victory.',
      },
      thrusts: [push(0, [[10.28, 37.18], [9.8, 36.7], [9.5, 36.35]]), push(1, [[10.87, 35.68], [10.1, 35.9], [9.55, 36.25]])],
      sites: [
        site('battle', 0, 9.45, 36.3, ['扎马', '西庇阿击败汉尼拔，迦太基军约2万人阵亡、2万人被俘。'], ['Zama', 'Scipio defeated Hannibal; some 20,000 Carthaginians were killed and 20,000 captured.'], { wiki: { zh: '扎马战役', en: 'Battle of Zama' } }),
        site('treaty', null, 10.32, 36.85, ['迦太基', '迦太基接受和约，50年内赔款1万塔兰特白银，舰队只留10艘战舰。'], ['Carthage', 'Carthage accepted peace: 10,000 talents over fifty years and a fleet of only ten warships.']),
      ],
      wiki: { zh: '扎马战役', en: 'Battle of Zama' },
    },
  ],
};
