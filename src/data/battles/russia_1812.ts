// 1812年俄法战争（拿破仑侵俄）
// 来源：维基百科英文 French invasion of Russia、Battle of Vitebsk (1812)、Battle of Smolensk (1812)、Battle of Borodino、Fire of Moscow (1812)、
// Battle of Maloyaroslavets、Battle of Vyazma、Battle of Krasnoi、Battle of Berezina、Charles Joseph Minard，中文「俄法战争」及对应条目；地点坐标取自 Wikidata。
// 各条目兵力、伤亡说法出入很大（入侵兵力 45 万至 68.5 万不等），正文只写条目间一致或注明来源的数字；
// 法军箭头按米纳德流图所记兵力定宽：渡涅曼河 422,000、抵莫斯科 100,000、至奥尔沙约 24,000（据 Battle of Krasnoi 所引）、退出 10,000，其间按路程线性插值，仅作示意
import type { Battle, LonLat } from '../../types.ts';
import { band, push, site } from './helpers.ts';

const KAUNAS: LonLat = [23.89, 54.9];
const VILNIUS: LonLat = [25.28, 54.69];
const VITEBSK: LonLat = [30.21, 55.19];
const SMOLENSK: LonLat = [32.05, 54.78];
const VYAZMA: LonLat = [34.29, 55.21];
const BORODINO: LonLat = [35.82, 55.53];
const MOSCOW: LonLat = [37.62, 55.76];
const MALOYAROSLAVETS: LonLat = [36.46, 55.02];
const KRASNY: LonLat = [31.43, 54.56];
const ORSHA: LonLat = [30.43, 54.51];
const STUDIENKA: LonLat = [28.35, 54.32];
const SMORGON: LonLat = [26.4, 54.48];

// 进军：考纳斯—维尔纽斯—维捷布斯克—斯摩棱斯克—维亚济马—博罗季诺—莫斯科，分三段给前三个阶段
const ADVANCE = band(1, [KAUNAS, VILNIUS, VITEBSK, SMOLENSK, VYAZMA, BORODINO, MOSCOW], [422000, 100000], [1, 3]);
// 退却：莫斯科—小雅罗斯拉韦茨—折回斯摩棱斯克大道—奥尔沙；再经别列津纳河、斯莫尔贡、维尔纽斯回到考纳斯
const RETREAT = band(1, [MOSCOW, MALOYAROSLAVETS, BORODINO, VYAZMA, SMOLENSK, KRASNY, ORSHA], [100000, 24000], [4]);
const LAST_LEG = band(1, [ORSHA, STUDIENKA, SMORGON, VILNIUS, KAUNAS], [24000, 10000]);

export const RUSSIA_1812: Battle = {
  id: 'french-invasion-of-russia',
  name: { zh: '1812年俄法战争', en: 'French invasion of Russia' },
  from: 1812, to: 1812,
  place: { zh: '立陶宛、白俄罗斯与俄国西部', en: 'Lithuania, Belarus and western Russia' },
  region: 'europe', lineage: 'russia',
  sides: [{ name: { zh: '俄国', en: 'Russia' } }, { name: { zh: '法国及其盟国', en: 'France and its allies' } }],
  sprite: 'horse',
  summary: {
    zh: '1812年6月，拿破仑率领大军团入侵俄国。俄军避战后撤、坚壁清野，9月两军在博罗季诺血战，法军随后进入莫斯科，城中却燃起大火。俄方拒不议和，法军被迫沿原路撤退，在严寒中饥寒交迫、屡遭截击，12月残部撤出俄国，大军团几乎全军覆没。米纳德1869年的流图以带宽表示兵力：渡过涅曼河时42.2万人，回到涅曼河的只有1万人。',
    en: 'In June 1812 Napoleon invaded Russia with his Grande Armée. The Russians retreated, stripping the land as they went; in September the armies fought a bloody battle at Borodino, and the French entered Moscow only to see it burn. With no peace offered, they retreated along the road they had come by, starving, freezing and harried all the way, and in December the remnant left Russia. Minard\'s famous graphic of 1869 draws the army as a band: 422,000 men crossed the Neman, and 10,000 came back.',
  },
  basis: {
    zh: '这场战争以运动战为主，没有连续的战线，图中只画进军与退却的路线，途经点取条目所记城镇，其间为示意。法军箭头仿米纳德流图按兵力定宽，锚点取其所记的42.2万（渡涅曼河）、10万（莫斯科）、约2.4万（奥尔沙）与1万（退出），其间按路程线性递减，并非各地的实际人数。',
    en: 'This was a war of movement with no continuous front, so only the routes are drawn, through towns named in the sources with schematic paths in between. In homage to Minard, the French arrows are as wide as the army was strong, anchored on his figures of 422,000 at the Neman, 100,000 at Moscow, about 24,000 at Orsha and 10,000 at the end, and tapering with distance in between; they are not actual numbers at each place.',
  },
  wiki: { zh: '俄法战争', en: 'French invasion of Russia' },
  phases: [
    {
      year: 1812, date: '1812-06-24',
      title: { zh: '渡过涅曼河', en: 'Across the Neman' },
      detail: {
        zh: '1812年6月24日，拿破仑的大军团开始在考纳斯附近架设浮桥渡过涅曼河，入侵俄国。各条目所记兵力不一，首批入境的超过45万人，连同后续部队约60万人。俄军不与决战，向东撤退；6月28日拿破仑抵达维尔纽斯，沿途已倒毙五千多匹马。',
        en: 'On 24 June 1812 Napoleon\'s Grande Armée began crossing the Neman near Kaunas on pontoon bridges and invaded Russia. Sources differ on its strength: more than 450,000 men in the first wave and some 600,000 with later reinforcements. The Russian armies fell back east rather than give battle, and by the time Napoleon reached Vilnius on 28 June more than 5,000 dead horses lay behind him.',
      },
      thrusts: [ADVANCE[0]],
      sites: [
        site('crossing', 1, 23.89, 54.9, ['考纳斯', '大军团在考纳斯附近架起浮桥，渡过涅曼河进入俄国。'], ['Kaunas', 'The Grande Armée bridged the Neman near Kaunas and crossed into Russia.'], { date: '1812-06-24' }),
        site('capture', 1, 25.28, 54.69, ['维尔纽斯', '拿破仑抵达维尔纽斯，俄军已先行东撤。'], ['Vilnius', 'Napoleon reached Vilnius; the Russians had already withdrawn east.'], { date: '1812-06-28' }),
      ],
      wiki: { zh: '俄法战争', en: 'French invasion of Russia' },
    },
    {
      year: 1812, date: '1812-08',
      title: { zh: '斯摩棱斯克', en: 'Smolensk' },
      detail: {
        zh: '东进途中补给困难，俄军焦土撤退又使征集粮草难上加难，法军的消耗比俄军更大。7月26日至27日两军在维捷布斯克交战，俄军随后撤走；8月16日至18日斯摩棱斯克之战中，法军炮火把城市烧成焦土，2250座建筑八成以上被毁，俄军再度撤离。8月24日，大军团沿旧斯摩棱斯克大道向莫斯科进发。',
        en: 'Supplies ran short on the march east, and the Russians\' scorched-earth retreat made foraging harder still, so the French wore down faster than their enemy. The armies fought at Vitebsk on 26–27 July before the Russians withdrew. At Smolensk on 16–18 August French guns burned the city, destroying 84 percent of its 2,250 buildings, and the Russians fell back again. On 24 August the Grande Armée set off along the Old Smolensk Road towards Moscow.',
      },
      thrusts: [ADVANCE[1]],
      sites: [
        site('battle', 1, 30.17, 55.18, ['维捷布斯克', '两军在维捷布斯克交战，俄军于次日下午撤出。'], ['Vitebsk', 'The armies fought at Vitebsk; the Russians pulled out the next afternoon.'], { date: '1812-07-26', wiki: { zh: '维捷布斯克之战 (1812年)', en: 'Battle of Vitebsk (1812)' } }),
        site('battle', 1, 32.05, 54.78, ['斯摩棱斯克', '法军炮火将城市化为焦土，2250座建筑中84%被毁，俄军撤离。'], ['Smolensk', 'French guns burned the city, destroying 84 percent of its 2,250 buildings, and the Russians withdrew.'], { date: '1812-08-16', wiki: { zh: '斯摩棱斯克之战 (1812年)', en: 'Battle of Smolensk (1812)' } }),
      ],
      wiki: { zh: '斯摩棱斯克之战 (1812年)', en: 'Battle of Smolensk (1812)' },
    },
    {
      year: 1812, date: '1812-09',
      title: { zh: '博罗季诺与莫斯科', en: 'Borodino and Moscow' },
      detail: {
        zh: '9月7日，两军在莫斯科以西的博罗季诺村附近决战，约25万人参战，至少7万人伤亡，是拿破仑战争中最血腥的一天。俄军随后放弃莫斯科；9月14日拿破仑率约10万人进入莫斯科，城中大火从当天一直烧到18日，四分之三的城市化为灰烬。',
        en: 'On 7 September the armies met near the village of Borodino, west of Moscow. About a quarter of a million men fought and at least 70,000 fell, the bloodiest single day of the Napoleonic Wars. The Russians then abandoned Moscow, and on 14 September Napoleon entered it with about 100,000 men. Fire broke out that day and burned until the 18th, reducing three quarters of the city to ashes.',
      },
      thrusts: [ADVANCE[2]],
      sites: [
        site('battle', null, 35.82, 55.53, ['博罗季诺', '约25万人参战，至少7万人伤亡，是拿破仑战争中最血腥的一天。'], ['Borodino', 'About 250,000 men fought and at least 70,000 fell, the bloodiest day of the Napoleonic Wars.'], { date: '1812-09-07', wiki: { zh: '博罗季诺之战', en: 'Battle of Borodino' } }),
        site('capture', 1, 37.62, 55.76, ['莫斯科', '拿破仑进入莫斯科，城中大火延烧四天，四分之三的城市被焚毁。'], ['Moscow', 'Napoleon entered Moscow; fire raged for four days and destroyed three quarters of the city.'], { date: '1812-09-14', wiki: { zh: '莫斯科大火 (1812年)', en: 'Fire of Moscow (1812)' } }),
      ],
      wiki: { zh: '博罗季诺之战', en: 'Battle of Borodino' },
    },
    {
      year: 1812, date: '1812-11',
      title: { zh: '沿原路撤退', en: 'Back down the same road' },
      detail: {
        zh: '俄方始终不肯议和，10月19日拿破仑撤出莫斯科，手下还有约10.8万人。他想南下卡卢加，10月24日在小雅罗斯拉韦茨被俄军挡住，只得沿来时已被洗劫一空的斯摩棱斯克大道撤退；11月3日在维亚济马又遭俄军截击，9日退回斯摩棱斯克时只剩约4.1万人在列。',
        en: 'With no peace offered, Napoleon left Moscow on 19 October with some 108,000 men. He tried to march south towards Kaluga, but on 24 October the Russians blocked him at Maloyaroslavets and forced him back onto the road he had already stripped bare. The Russians struck again at Vyazma on 3 November, and when the army reached Smolensk on the 9th only about 41,000 men were still under arms.',
      },
      thrusts: [RETREAT[0], push(0, [[36.62, 54.5], [36.5, 54.9]]), push(0, [[35.1, 54.85], [34.4, 55.12]])],
      sites: [
        site('battle', 0, 36.46, 55.02, ['小雅罗斯拉韦茨', '俄军挡住法军南下，迫使其沿来时的残破道路撤退。'], ['Maloyaroslavets', 'The Russians blocked the march south and forced the French back onto their devastated route.'], { date: '1812-10-24', wiki: { zh: '小雅罗斯拉韦茨之战', en: 'Battle of Maloyaroslavets' } }),
        site('battle', 0, 34.29, 55.21, ['维亚济马', '俄军截击沿大道撤退的法军。'], ['Vyazma', 'The Russians attacked the French retreating along the road.'], { date: '1812-11-03' }),
      ],
      wiki: { zh: '小雅罗斯拉韦茨之战', en: 'Battle of Maloyaroslavets' },
    },
    {
      year: 1812, date: '1812-12-14',
      title: { zh: '别列津纳河与退出俄国', en: 'The Berezina and the end' },
      detail: {
        zh: '11月15日至18日，法军在克拉斯诺伊一带屡遭截击，掉队者被俘两万多人。11月26日至29日，残部在鲍里索夫以北的斯图江卡架桥强渡别列津纳河，又损失数万人。12月5日拿破仑在斯莫尔贡离开军队返回巴黎；12月14日，后卫渡过涅曼河，残部撤出俄国。',
        en: 'From 15 to 18 November the French were attacked again and again around Krasnoi, and more than 26,000 stragglers were taken prisoner. On 26–29 November the remnant bridged the Berezina at Studienka, north of Borisov, and forced a crossing at the cost of tens of thousands more. Napoleon left the army at Smorgon on 5 December and hurried back to Paris; on 14 December the rearguard recrossed the Neman and the survivors left Russia.',
      },
      thrusts: [RETREAT[1], ...LAST_LEG, push(0, [[31.95, 54.25], [31.5, 54.48]])],
      sites: [
        site('battle', 0, 31.43, 54.56, ['克拉斯诺伊', '俄军在克拉斯诺伊一带连续截击，掉队的法军被俘两万多人。'], ['Krasnoi', 'Russian attacks around Krasnoi took more than 26,000 French stragglers prisoner.'], { date: '1812-11-15' }),
        site('crossing', 1, 28.35, 54.32, ['别列津纳河', '法军在斯图江卡架桥强渡别列津纳河，损失惨重。'], ['Berezina', 'The French bridged the river at Studienka and crossed at a terrible cost.'], { date: '1812-11-26', wiki: { zh: '别列津纳河之战', en: 'Battle of Berezina' } }),
        site('crossing', 1, 23.89, 54.9, ['涅曼河', '后卫渡过涅曼河，残部撤出俄国；米纳德图记回到这里的只有1万人。'], ['Neman', 'The rearguard recrossed the Neman; Minard counts only 10,000 men returning here.'], { date: '1812-12-14' }),
      ],
      wiki: { zh: '别列津纳河之战', en: 'Battle of Berezina' },
    },
  ],
};
