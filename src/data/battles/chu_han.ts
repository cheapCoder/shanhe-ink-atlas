// 楚汉战争（前206—前202）
// 来源：《史记》项羽本纪、高祖本纪、淮阴侯列传、秦楚之际月表（维基文库点校本）；维基百科「楚汉战争」「鸿沟」「垓下」及各战役条目；
// 地点坐标取自 Wikidata。汉初以十月为岁首，年份按通行换算（汉元年为前206年）；“明修栈道，暗度陈仓”出自元明戏曲，《史记》不载，不写
// 进军路线只取《史记》所记的出发地、途经地与目的地，途经点为示意
import type { Battle } from '../../types.ts';
import { push, site } from './helpers.ts';

export const CHU_HAN: Battle = {
  id: 'chu-han-contention',
  name: { zh: '楚汉战争', en: 'Chu–Han Contention' },
  from: -206, to: -202,
  place: { zh: '关中与中原', en: 'Guanzhong and the Central Plains' },
  region: 'china', lineage: 'china',
  sides: [{ name: { zh: '汉', en: 'Han' } }, { name: { zh: '西楚', en: 'Western Chu' } }],
  sprite: 'horse',
  summary: {
    zh: '秦亡之后，汉王刘邦与西楚霸王项羽争夺天下的战争。刘邦从汉中出兵还定三秦，东进时在彭城被项羽以少胜多击败，此后在荥阳、成皋一线与楚军长期相持；韩信另率一军北上，先后平定魏、赵、齐，从侧翼包抄楚国。前203年双方以鸿沟为界议和，次年汉军合围项羽于垓下，项羽在乌江自刎，刘邦建立汉朝。',
    en: 'After the fall of Qin, Liu Bang, King of Han, and Xiang Yu, Hegemon-King of Western Chu, fought for control of China. Liu Bang marched out of Hanzhong to retake the Guanzhong region, was routed by a much smaller Chu army at Pengcheng, and then held the line at Xingyang and Chenggao for years, while Han Xin led a second army north and conquered Wei, Zhao and Qi. In 203 BCE the two sides made peace along the Hong Canal; the next year Han forces trapped Xiang Yu at Gaixia, he took his own life at Wujiang, and Liu Bang founded the Han dynasty.',
  },
  basis: {
    zh: '这一时期没有连续的战线，图中只画出议和时约定的分界鸿沟，走向依维基百科「鸿沟」条目：自荥阳北引黄河水，东经中牟北、开封北折向南，经尉氏东、太康西至淮阳入颍水。各次进军取《史记》所记的出发地、途经地与目的地，途经点为示意；垓下地望有固镇濠城、灵璧东南等说，图中取 Wikidata 所记的垓下遗址。',
    en: 'There was no continuous front in this period. The only line drawn is the Hong Canal, the boundary agreed in 203 BCE, following the Chinese Wikipedia article: from the Yellow River north of Xingyang it ran east past Zhongmou and Kaifeng, then south past Weishi and Taikang to Huaiyang. Marches join places named in the Records of the Grand Historian, with schematic intermediate points. The site of Gaixia is disputed; the map uses the Gaixia ruins given by Wikidata.',
  },
  wiki: { zh: '楚汉战争', en: 'Chu–Han Contention' },
  phases: [
    {
      year: -206,
      title: { zh: '分封诸侯，还定三秦', en: 'Han retakes the Three Qins' },
      detail: {
        zh: '项羽分封诸侯，自立为西楚霸王，都彭城；封刘邦为汉王，王巴、蜀、汉中，都南郑，又把关中分给章邯等三名秦降将以阻挡汉军。刘邦入汉中时烧绝栈道，以示无意东归。同年八月，他用韩信之计从故道出兵，在陈仓击败雍王章邯，东至咸阳，关中大部归汉。',
        en: 'Xiang Yu parcelled out the realm, made himself Hegemon-King of Western Chu with his capital at Pengcheng, and gave Liu Bang the remote kingdom of Han, with Ba, Shu and Hanzhong and a capital at Nanzheng, while three surrendered Qin generals held Guanzhong to hem him in. Liu Bang burned the plank roads behind him to show he had no eastern ambitions. In the eighth month he followed Han Xin\'s plan, came out by the Gudao road, beat Zhang Han at Chencang and took most of Guanzhong.',
      },
      thrusts: [push(0, [[107.03, 33.08], [106.67, 33.15], [106.52, 33.91], [107.18, 34.36], [108.86, 34.41]])],
      sites: [
        site('battle', 0, 107.18, 34.36, ['陈仓', '汉军从故道北出，在陈仓击败迎战的雍王章邯，又败之于好畤，章邯退守废丘。'], ['Chencang', 'Coming out by the Gudao road, the Han army beat Zhang Han at Chencang and again at Haozhi, and he fell back to Feiqiu.']),
        site('capture', 0, 108.86, 34.41, ['咸阳', '汉军东进至咸阳，围章邯于废丘，塞王司马欣、翟王董翳先后降汉。'], ['Xianyang', 'Han forces pushed east to Xianyang and besieged Zhang Han, while the kings of Sai and Di surrendered.']),
      ],
      wiki: { zh: '三秦', en: 'Three Qins' },
    },
    {
      year: -205,
      title: { zh: '彭城之战', en: 'Rout at Pengcheng' },
      detail: {
        zh: '汉二年春，刘邦率五路诸侯兵共五十六万人东伐楚，趁项羽在齐地作战，于四月攻入西楚都城彭城，日日置酒高会。项羽亲率精兵三万回救，从鲁出胡陵，自萧县晨袭汉军，至中午即大破之；汉卒十余万人被逼入睢水，“睢水为之不流”。刘邦仅与数十骑逃出，退守荥阳。',
        en: 'In the spring of 205 BCE Liu Bang led the armies of five allied kings, 560,000 men in all, against Chu while Xiang Yu was fighting in Qi, and in the fourth month he took the Chu capital Pengcheng and spent his days feasting. Xiang Yu hurried back with 30,000 picked troops, struck from Xiao at dawn and had routed the Han army by noon; more than 100,000 Han soldiers were driven into the Sui River, "which ceased to flow". Liu Bang escaped with a few dozen horsemen and fell back to Xingyang.',
      },
      thrusts: [
        push(0, [[109.31, 34.64], [112.45, 34.68], [115.3, 34.55], [117.19, 34.26]]),
        push(1, [[116.99, 35.58], [116.8, 34.95], [116.94, 34.19], [117.19, 34.26]]),
      ],
      sites: [
        site('capture', 0, 117.19, 34.26, ['彭城', '汉军攻入西楚都城彭城，收其财宝美人，日日置酒高会。'], ['Pengcheng', 'The Han army took the Chu capital, seized its treasure and women, and feasted every day.']),
        site('battle', 1, 116.79, 33.96, ['睢水', '楚军追击溃散的汉军至睢水，汉卒十余万人被逼入水，睢水为之不流。'], ['Sui River', 'Chu pursued the broken Han army to the Sui River, where more than 100,000 men were driven into the water.'], { wiki: { zh: '彭城之战', en: 'Battle of Pengcheng' } }),
      ],
      wiki: { zh: '彭城之战', en: 'Battle of Pengcheng' },
    },
    {
      year: -204,
      title: { zh: '荥阳成皋相持', en: 'Deadlock at Xingyang and Chenggao' },
      detail: {
        zh: '刘邦退至荥阳收拢残兵，在荥阳南的京、索之间击败楚军，使楚军不能西进，又筑甬道连通黄河，取敖仓之粟。前204年楚军围荥阳，汉将纪信假扮汉王出东门诈降，刘邦乘机与数十骑从西门出奔成皋，纪信被项羽烧杀。此后成皋也被楚军攻破，刘邦与滕公同车北渡黄河。',
        en: 'At Xingyang Liu Bang regrouped and beat the Chu army between Jing and Suo, south of the city, so that it could not push west, and a walled road to the Yellow River kept him supplied from the Ao granary. In 204 BCE Chu besieged Xingyang. The Han general Ji Xin rode out of the east gate dressed as the king to feign surrender while Liu Bang slipped out of the west gate to Chenggao; Xiang Yu had Ji Xin burned alive. Later Chenggao fell too, and Liu Bang fled north across the Yellow River.',
      },
      thrusts: [push(1, [[117.19, 34.26], [115.6, 34.5], [114.35, 34.82], [113.6, 34.86]])],
      sites: [
        site('battle', 0, 113.42, 34.74, ['京、索之间', '汉军在荥阳以南的京、索之间击败楚军，楚军因此不能越过荥阳西进。'], ['Between Jing and Suo', 'Han beat Chu south of Xingyang, and Chu could not get past the city to the west.']),
        site('siege', 1, 113.53, 34.88, ['荥阳', '楚军围荥阳，纪信假扮汉王出东门诈降，刘邦乘机从西门出奔成皋。'], ['Xingyang', 'Chu besieged the city; Ji Xin feigned surrender at the east gate while Liu Bang fled by the west gate.'], { wiki: { zh: '纪信', en: 'Ji Xin' } }),
        site('capture', 1, 113.2, 34.85, ['成皋', '楚军攻破成皋，刘邦只与滕公同车出玉门，北渡黄河。'], ['Chenggao', 'Chu took Chenggao, and Liu Bang escaped in a single chariot north across the Yellow River.'], { wiki: { zh: '虎牢关', en: 'Hulao Pass' } }),
      ],
      wiki: { zh: '虎牢关', en: 'Hulao Pass' },
    },
    {
      year: -204,
      title: { zh: '韩信北上，破赵平齐', en: 'Han Xin conquers the north' },
      detail: {
        zh: '正面相持之际，韩信另率一军北上：先以木罂从夏阳渡河袭取安邑，俘魏王豹，又破代兵；前204年与张耳率数万人出井陉，背水列阵，斩陈馀、擒赵王歇；随后遣使降燕，袭破齐军，进入临淄。前203年楚将龙且救齐，韩信在潍水以沙囊壅水，半渡诱敌后决水，斩杀龙且，齐地平定，楚国北翼尽失。',
        en: 'While Liu Bang held the centre, Han Xin led a second army north. He ferried troops across the Yellow River at Xiayang in wooden jars, seized Anyi and captured King Bao of Wei, then beat Dai. In 204 BCE he marched through the Jingxing Pass with a few tens of thousands of men, fought with a river at his back, killed Chen Yu and captured the King of Zhao. Yan submitted and Qi fell; in 203 BCE he dammed the Wei River with sandbags and released the water on Long Ju\'s army, killing him.',
      },
      thrusts: [
        push(0, [[110.44, 35.48], [111.22, 35.14], [112.7, 36.6], [114.14, 38.03], [114.45, 38.06]]),
        push(0, [[114.5, 37.9], [117.0, 36.67], [118.34, 36.89], [119.6, 36.38]]),
      ],
      sites: [
        site('crossing', 0, 110.44, 35.48, ['夏阳', '韩信在临晋陈船佯渡，暗以木罂从夏阳渡河，袭取安邑，俘虏魏王豹。'], ['Xiayang', 'Feinting with boats at Linjin, Han Xin crossed at Xiayang in wooden jars, took Anyi and captured the King of Wei.']),
        site('battle', 0, 114.25, 38.05, ['井陉', '韩信背水列阵，另遣二千轻骑拔赵营、立汉赤帜，赵军大乱，陈馀被斩，赵王歇被擒。'], ['Jingxing', 'With his back to a river, Han Xin held off Zhao while 2,000 horsemen seized its camp and raised Han flags.'], { wiki: { zh: '井陉之战', en: 'Battle of Jingxing' } }),
        site('battle', 0, 119.6, 36.38, ['潍水', '韩信夜以万余沙囊壅潍水上游，半渡诱龙且追击，随即决水，斩杀龙且。'], ['Wei River', 'Han Xin dammed the river with sandbags, lured Long Ju across, then broke the dam and killed him.'], { wiki: { zh: '潍水之战', en: 'Battle of Wei River' } }),
      ],
      wiki: { zh: '井陉之战', en: 'Battle of Jingxing' },
    },
    {
      year: -203,
      title: { zh: '中分天下，约以鸿沟', en: 'The realm divided at the Hong Canal' },
      detail: {
        zh: '刘邦渡河收兵，在汜水大破楚将曹咎，复取成皋，与项羽隔广武涧对峙。此时汉兵盛粮足，楚军兵疲粮绝，彭越又屡在梁地断楚粮道。项羽遂与刘邦约定“中分天下，割鸿沟以西者为汉，鸿沟而东者为楚”，送还被俘的刘邦父母妻子，引兵东归。张良、陈平劝刘邦乘楚军疲弊追击，汉军随即撕毁和约。',
        en: 'Liu Bang crushed the Chu general Cao Jiu on the Si River, retook Chenggao and faced Xiang Yu across the Guangwu ravine. Han was now strong and well fed while Chu was worn out and short of grain, its supply lines cut again and again by Peng Yue. Xiang Yu agreed to divide the realm: west of the Hong Canal for Han, east of it for Chu. He returned Liu Bang\'s captured family and marched east, but Zhang Liang and Chen Ping urged Liu Bang to strike while Chu was exhausted, and Han broke the truce.',
      },
      front: [[[114.87, 33.73], [114.76, 34.06], [114.32, 34.41], [114.36, 34.86], [114.01, 34.79], [113.6, 34.9], [113.45, 34.95]]],
      sites: [
        site('battle', 0, 113.21, 34.85, ['汜水', '楚将曹咎出战，汉军乘其半渡汜水大破之，曹咎与司马欣自刎于汜水上。'], ['Si River', 'The Chu general Cao Jiu was caught crossing the Si; he and Sima Xin took their own lives.']),
        site('siege', null, 113.45, 34.95, ['广武', '楚汉各据广武山临涧筑城相持，项羽伏弩射伤刘邦。'], ['Guangwu', 'The two armies built forts on either side of the Guangwu ravine, and a Chu crossbowman wounded Liu Bang.']),
        site('treaty', null, 114.05, 34.79, ['鸿沟', '项羽与刘邦约定中分天下：鸿沟以西为汉，鸿沟以东为楚。'], ['Hong Canal', 'Xiang Yu and Liu Bang agreed to split the realm: west of the canal for Han, east for Chu.'], { wiki: { zh: '鸿沟', en: 'History of canals in China' } }),
      ],
    },
    {
      year: -202,
      title: { zh: '垓下之围，汉朝建立', en: 'Gaixia and the founding of Han' },
      detail: {
        zh: '前202年，刘邦与韩信、彭越、刘贾等会师，将项羽围困于垓下。楚军兵少食尽，夜闻汉军四面皆楚歌；项羽率八百余骑突围南走，渡淮后只剩百余骑，至东城仅余二十八骑，最后在乌江自刎。同年二月，刘邦在定陶即皇帝位，汉朝建立。',
        en: 'In 202 BCE Liu Bang joined forces with Han Xin, Peng Yue, Liu Jia and others and surrounded Xiang Yu at Gaixia. Short of men and food, the Chu army heard the songs of Chu on every side at night. Xiang Yu broke out south with some 800 horsemen, had a hundred left after crossing the Huai and twenty-eight at Dongcheng, and took his own life at Wujiang. In the second month Liu Bang was proclaimed emperor at Dingtao, founding the Han dynasty.',
      },
      thrusts: [
        push(0, [[118.34, 36.89], [117.9, 35.2], [117.55, 33.33]]),
        push(0, [[114.85, 34.06], [116.2, 33.6], [117.55, 33.33]]),
        push(0, [[116.78, 32.57], [117.1, 33.0], [117.55, 33.33]]),
        push(1, [[117.55, 33.33], [117.6, 32.95], [117.68, 32.53], [118.46, 31.86]]),
      ],
      sites: [
        site('siege', 0, 117.55, 33.33, ['垓下', '项羽兵少食尽，被汉军及诸侯兵重重包围，夜闻四面楚歌，以为楚地已尽归汉。'], ['Gaixia', 'Surrounded and starving, Xiang Yu heard Chu songs on every side and thought all Chu had fallen.'], { wiki: { zh: '垓下之战', en: 'Battle of Gaixia' } }),
        site('battle', 1, 117.68, 32.53, ['东城', '项羽率八百余骑夜溃围南走，至东城只剩二十八骑，仍分队冲杀，斩汉将、刈汉旗。'], ['Dongcheng', 'Xiang Yu broke out with 800 horsemen; by Dongcheng he had 28, yet still cut through the Han ranks.']),
        site('battle', 1, 118.46, 31.86, ['乌江', '项羽谢绝乌江亭长渡江之请，步战杀汉军数百人后自刎而死。'], ['Wujiang', 'Refusing a boat across the Yangtze, Xiang Yu fought on foot, killed hundreds, then took his own life.']),
      ],
      wiki: { zh: '垓下之战', en: 'Battle of Gaixia' },
    },
  ],
};
