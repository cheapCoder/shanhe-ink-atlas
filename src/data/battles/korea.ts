// 朝鲜战争（1950—1953）
// 来源：维基百科「朝鲜战争」「釜山环形防御圈战役」「仁川登陆」「第二次汉城战役」「温井战斗」「抗美援朝第一次战役」至「第五次战役」
// 「清川江战役」「长津湖战役」「兴南大撤退」「第三次汉城战役」「上甘岭战役」「金城战役」「朝鲜停战协定」「朝韩非军事区」，
// 英文「Operation Rugged」（堪萨斯线）及上述条目的英文版。中英文条目日期有出入处，汉城失而复得、平壤易手等取中文条目所记；
// 1951年1月的北纬37度线（平泽—三陟）与堪萨斯线、军事分界线的拐点均为据正文描述推定的示意位置
// 战争起因、入朝经过的表述依 https://www.gov.cn/xinwen/2020-10/23/content_5553715.htm
import type { Battle } from '../../types.ts';
import { push, site } from './helpers.ts';

export const KOREAN_WAR: Battle = {
  id: 'korean-war',
  name: { zh: '朝鲜战争', en: 'Korean War' },
  from: 1950, to: 1953,
  place: { zh: '朝鲜半岛', en: 'Korean Peninsula' },
  region: 'east-asia', lineage: 'china',
  sides: [{ name: { zh: '朝中军队', en: 'DPRK and Chinese forces' } }, { name: { zh: '“联合国军”与韩军', en: 'US-led UN forces and ROK' } }],
  sprite: 'cannon',
  event: 'korean-war',
  summary: {
    zh: '1950年6月25日，朝鲜内战爆发，美国政府随即武装干涉，朝鲜人民军一度推进到洛东江一线。9月，以美国为首的“联合国军”在仁川登陆，随后越过三八线逼近鸭绿江。10月，中国人民志愿军应朝鲜请求入朝参战，抗美援朝战争开始，经五次战役把战线推回三八线附近。此后双方边打边谈，1953年7月27日在板门店签署停战协定。',
    en: 'Civil war broke out in Korea on 25 June 1950 and the US government intervened with armed force; the Korean People\'s Army advanced as far as the Naktong River. In September US-led UN forces landed at Incheon, then crossed the 38th parallel and drove towards the Yalu. In October the Chinese People\'s Volunteers entered the war at the request of the DPRK, beginning what China calls the War to Resist US Aggression and Aid Korea, and in five campaigns pushed the front back to around the 38th parallel. Fighting and talks went on side by side until the armistice was signed at Panmunjom on 27 July 1953.',
  },
  basis: {
    zh: '战线依据维基百科各战役条目的正文：釜山环形防御圈西沿洛东江、北经倭馆以北至浦项以北；1950年11月下旬“联合国军”东西两线之间隔着80至160公里的山区，图中分两段画出；1951年1月的北纬37度线、1951年的堪萨斯线与1953年的军事分界线，正文只有文字走向，拐点为据此推定的示意位置。',
    en: 'Front lines follow the text of the Wikipedia articles on each campaign: the Pusan Perimeter along the Naktong and from above Waegwan to north of Pohang; in late November 1950 the UN forces in the west and east were separated by 80 to 160 km of mountains, so two lines are drawn; the 37th-parallel line of January 1951, the Kansas Line of 1951 and the 1953 demarcation line are described only in words, so their bends are estimated.',
  },
  wiki: { zh: '朝鲜战争', en: 'Korean War' },
  phases: [
    {
      year: 1950, date: '1950-06',
      title: { zh: '战争爆发', en: 'War breaks out' },
      detail: {
        zh: '1950年6月25日，朝鲜内战爆发，6月28日朝鲜人民军攻入汉城。6月27日，美国总统杜鲁门宣布出兵朝鲜，并派遣第七舰队侵入台湾海峡；次日周恩来发表声明，强烈谴责美国第七舰队开进台湾海峡。',
        en: 'Civil war broke out in Korea on 25 June 1950, and on 28 June the Korean People\'s Army entered Seoul. On 27 June US President Harry Truman announced that American forces would intervene in Korea and ordered the Seventh Fleet into the Taiwan Strait; the next day Zhou Enlai issued a statement strongly condemning the fleet\'s move into the strait.',
      },
      front: [[[125.15, 38.0], [126.0, 38.0], [126.6, 38.0], [127.3, 38.0], [128.0, 38.0], [128.72, 38.0]]],
      thrusts: [push(0, [[126.75, 38.3], [126.9, 37.95], [126.99, 37.6]])],
      sites: [site('capture', 0, 126.99, 37.56, ['汉城', '朝鲜人民军攻入汉城。'], ['Seoul', 'The Korean People\'s Army entered Seoul.'], { date: '1950-06-28' })],
    },
    {
      year: 1950, date: '1950-09',
      title: { zh: '洛东江防线', en: 'The Naktong line' },
      detail: {
        zh: '朝鲜人民军继续南进，7月攻占大田，到8月初把“联合国军”和韩军压缩到东南一隅。双方沿着长约230公里的釜山环形防御圈激战：防线西沿洛东江，北经倭馆以北的山区至东海岸，从8月4日一直打到9月中旬。',
        en: 'The Korean People\'s Army pressed on south, took Taejon in July and by early August had squeezed the UN and ROK forces into the south-east corner of the peninsula. Fierce fighting raged along the Pusan Perimeter, some 230 km long, which followed the Naktong River in the west and ran through the mountains north of Waegwan to the east coast, from 4 August until mid-September.',
      },
      front: [[[128.45, 35.12], [128.33, 35.25], [128.42, 35.44], [128.42, 35.56], [128.38, 35.98], [128.52, 36.07], [128.94, 36.05], [129.35, 36.12]]],
      thrusts: [
        push(0, [[126.99, 37.5], [127.38, 36.35], [128.15, 35.85]]),
        push(0, [[126.95, 37.3], [126.9, 36.0], [127.2, 35.2], [128.15, 35.2]]),
      ],
      sites: [
        site('capture', 0, 127.38, 36.35, ['大田', '朝鲜人民军攻占大田，美军第24师伤亡惨重。'], ['Taejon', 'The Korean People\'s Army captured Taejon, inflicting heavy losses on the US 24th Division.'], { date: '1950-07' }),
        site('battle', 0, 128.6, 35.87, ['大邱', '朝鲜人民军强渡洛东江，猛攻大邱、马山一线，双方在环形防线上激战一个多月。'], ['Taegu', 'The KPA forced the Naktong and attacked Taegu and Masan; the fighting along the perimeter lasted more than a month.'], { date: '1950-08-04', wiki: { zh: '釜山环形防御圈战役', en: 'Battle of the Pusan Perimeter' } }),
      ],
      wiki: { zh: '釜山环形防御圈战役', en: 'Battle of the Pusan Perimeter' },
    },
    {
      year: 1950, date: '1950-09-15',
      title: { zh: '仁川登陆', en: 'The Incheon landing' },
      detail: {
        zh: '9月15日，以美国为首的“联合国军”约7.5万人在261艘舰艇支援下于仁川登陆，次日洛东江一线的“联合国军”和韩军转入反攻。朝鲜人民军腹背受敌，被迫北撤；9月28日“联合国军”占领汉城。',
        en: 'On 15 September some 75,000 troops of the US-led UN forces, supported by 261 ships, landed at Incheon, and the next day the UN and ROK forces on the Naktong line went over to the attack. Caught between the two, the Korean People\'s Army fell back north, and on 28 September UN forces took Seoul.',
      },
      thrusts: [
        push(1, [[129.07, 35.08], [127.6, 34.2], [125.9, 35.4], [126.6, 37.47]], true),
        push(1, [[128.6, 35.87], [127.38, 36.35], [127.05, 37.2]]),
      ],
      sites: [
        site('landing', 1, 126.6, 37.48, ['仁川', '“联合国军”约7.5万人在261艘舰艇支援下登陆。'], ['Incheon', 'Some 75,000 UN troops landed, supported by 261 ships.'], { date: '1950-09-15', wiki: { zh: '仁川登陆', en: 'Battle of Inchon' } }),
        site('capture', 1, 126.99, 37.56, ['汉城', '“联合国军”经过巷战占领汉城。'], ['Seoul', 'UN forces took Seoul after street fighting.'], { date: '1950-09-28', wiki: { zh: '第二次汉城战役', en: 'Second Battle of Seoul' } }),
      ],
      wiki: { zh: '仁川登陆', en: 'Battle of Inchon' },
    },
    {
      year: 1950, date: '1950-11',
      title: { zh: '志愿军入朝参战', en: 'The Chinese People\'s Volunteers enter' },
      detail: {
        zh: '10月初，美军和韩军不顾中国政府一再警告，越过三八线北进，19日占领平壤，前锋直逼中朝边境的鸭绿江。应朝鲜请求，中国人民志愿军于10月19日跨过鸭绿江，25日在温井一带打响第一次战役，抗美援朝战争开始；至11月5日，志愿军把“联合国军”从鸭绿江边打回清川江以南。',
        en: 'In early October US and ROK troops, disregarding repeated warnings from the Chinese government, crossed the 38th parallel, took Pyongyang on the 19th and pushed on towards the Yalu, the border with China. At the request of the DPRK, the Chinese People\'s Volunteers crossed the Yalu on 19 October and on the 25th opened their First Phase Offensive near Onjong, beginning the War to Resist US Aggression and Aid Korea. By 5 November they had driven the UN forces back from the Yalu to south of the Chongchon River.',
      },
      front: [
        [[125.2, 39.62], [125.5, 39.9], [125.8, 39.95], [126.15, 39.85], [126.45, 39.9]],
        [[126.9, 40.45], [127.15, 40.62], [127.45, 40.75], [128.0, 41.42], [128.6, 41.5], [129.75, 41.85]],
      ],
      thrusts: [
        push(1, [[126.99, 37.6], [125.74, 39.02], [125.45, 39.85]]),
        push(1, [[128.62, 38.1], [127.5, 39.2], [127.62, 39.9], [128.18, 41.3]]),
        push(0, [[124.39, 40.12], [125.2, 40.15], [125.85, 40.12]]),
        push(0, [[126.19, 41.13], [126.6, 40.85], [127.05, 40.55]]),
      ],
      sites: [
        site('capture', 1, 125.74, 39.02, ['平壤', '“联合国军”占领平壤，继续向鸭绿江推进。'], ['Pyongyang', 'UN forces took Pyongyang and pressed on towards the Yalu.'], { date: '1950-10-19', wiki: { zh: '平壤战役 (1950年)', en: 'Battle of Pyongyang (1950)' } }),
        site('crossing', 0, 124.39, 40.12, ['鸭绿江', '中国人民志愿军从安东、辑安一线跨过鸭绿江入朝。'], ['Yalu River', 'The Chinese People\'s Volunteers crossed the Yalu at Andong and Ji\'an.'], { date: '1950-10-19' }),
        site('battle', 0, 125.9, 40.11, ['温井', '志愿军在温井西北的两水洞与韩军遭遇，打响入朝第一仗，这一天后来定为抗美援朝纪念日。'], ['Onjong', 'The Volunteers clashed with ROK troops near Onjong; the date is marked in China as the anniversary of the war.'], { date: '1950-10-25', wiki: { zh: '温井战斗', en: 'Battle of Onjong' } }),
        site('capture', 1, 128.18, 41.4, ['惠山', '美军第7师一部进至鸭绿江边的惠山。'], ['Hyesan', 'Units of the US 7th Division reached the Yalu at Hyesan.'], { date: '1950-11-21' }),
      ],
      wiki: { zh: '温井战斗', en: 'Battle of Onjong' },
    },
    {
      year: 1950, date: '1950-12',
      title: { zh: '第二次战役', en: 'The Second Phase Offensive' },
      detail: {
        zh: '11月25日，志愿军发起第二次战役，以太白山脉为界分东西两个战场：西线在清川江一带击败“联合国军”，12月6日朝中军队收复平壤；东线在长津湖地区冒着严寒围攻美军。12月15日至24日，“联合国军”从兴南经海路撤走，被逐回三八线以南。',
        en: 'On 25 November the Volunteers launched their Second Phase Offensive on two fronts divided by the Taebaek Mountains. In the west they defeated the UN forces on the Chongchon River, and on 6 December Chinese and Korean troops retook Pyongyang; in the east they attacked US forces around the Chosin Reservoir in bitter cold. Between 15 and 24 December the UN forces left Hungnam by sea, driven back south of the 38th parallel.',
      },
      front: [[[126.67, 37.78], [126.78, 37.88], [127.0, 38.0], [127.5, 38.0], [128.0, 38.02], [128.62, 38.07]]],
      thrusts: [
        push(0, [[125.9, 40.05], [125.89, 39.71], [125.75, 39.05], [126.55, 38.2]]),
        push(0, [[127.1, 40.62], [127.25, 40.38], [127.6, 39.85]]),
        push(1, [[127.6, 39.83], [128.9, 38.6], [129.15, 35.2]], true),
      ],
      sites: [
        site('battle', 0, 125.89, 39.71, ['清川江', '志愿军在西线发起反击，击败“联合国军”，迫其全线南撤。'], ['Chongchon River', 'The Volunteers counter-attacked in the west and forced the UN forces into a general retreat.'], { date: '1950-11-25', wiki: { zh: '清川江战役', en: 'Battle of the Ch\'ongch\'on River' } }),
        site('battle', 0, 127.25, 40.4, ['长津湖', '志愿军在严寒中围攻长津湖地区的美军，迫使其向兴南撤退。'], ['Chosin Reservoir', 'In bitter cold the Volunteers attacked US forces around the reservoir and forced them back to Hungnam.'], { date: '1950-11-27', wiki: { zh: '长津湖战役', en: 'Battle of Chosin Reservoir' } }),
        site('capture', 0, 125.75, 39.02, ['平壤', '朝中军队收复平壤。'], ['Pyongyang', 'Chinese and Korean troops retook Pyongyang.'], { date: '1950-12-06' }),
        site('capture', 0, 127.6, 39.83, ['兴南', '“联合国军”经海路从兴南撤出，24日朝中军队收复兴南。'], ['Hungnam', 'UN forces withdrew from Hungnam by sea; Chinese and Korean troops entered it on the 24th.'], { date: '1950-12-24', wiki: { zh: '兴南大撤退', en: 'Hungnam evacuation' } }),
      ],
      wiki: { zh: '长津湖战役', en: 'Battle of Chosin Reservoir' },
    },
    {
      year: 1951, date: '1951-01',
      title: { zh: '第三次战役', en: 'The Third Phase Offensive' },
      detail: {
        zh: '1950年12月31日，朝中军队发起第三次战役，突破三八线，1951年1月4日进入汉城，5日渡过汉江，8日占领仁川。“联合国军”退至北纬37度线附近，西起平泽、安城，经原州至东海岸三陟以北一线。',
        en: 'On 31 December 1950 Chinese and Korean forces launched their Third Phase Offensive and broke through on the 38th parallel. They entered Seoul on 4 January 1951, crossed the Han River on the 5th and took Incheon on the 8th. The UN forces fell back to around the 37th parallel, on a line from Pyongtaek and Ansong in the west through Wonju to north of Samcheok on the east coast.',
      },
      front: [[[126.85, 36.95], [127.11, 36.99], [127.28, 37.01], [127.92, 37.34], [128.5, 37.42], [129.16, 37.5]]],
      thrusts: [
        push(0, [[126.75, 38.0], [126.99, 37.6], [127.1, 37.1]]),
        push(0, [[127.7, 38.05], [127.75, 37.65], [127.9, 37.42]]),
      ],
      sites: [
        site('capture', 0, 126.99, 37.56, ['汉城', '朝中军队进入汉城，随后渡过汉江、占领仁川。'], ['Seoul', 'Chinese and Korean troops entered Seoul, then crossed the Han and took Incheon.'], { date: '1951-01-04', wiki: { zh: '第三次汉城战役', en: 'Third Battle of Seoul' } }),
      ],
      wiki: { zh: '第三次汉城战役', en: 'Third Battle of Seoul' },
    },
    {
      year: 1951, date: '1951-07',
      title: { zh: '战线稳定，停战谈判开始', en: 'The front settles and talks begin' },
      detail: {
        zh: '1951年1月25日起“联合国军”全线反扑，朝中军队进行第四次战役，3月中旬撤出汉城，退到三八线附近。4月22日朝中军队发起第五次战役，到6月10日结束，战线大体稳定在三八线一带。7月10日，停战谈判在开城来凤庄开始，战争进入边打边谈的阶段。',
        en: 'From 25 January 1951 the UN forces counter-attacked along the whole front. In the Fourth Phase campaign Chinese and Korean forces gave up Seoul in mid-March and fell back to around the 38th parallel. Their Fifth Phase Offensive opened on 22 April and ended on 10 June, after which the front settled near the parallel. On 10 July armistice talks began at Kaesong, and fighting and negotiation went on side by side.',
      },
      front: [[[126.67, 37.78], [126.78, 37.85], [127.0, 38.05], [127.4, 38.08], [127.78, 38.12], [128.1, 38.2], [128.62, 38.07]]],
      thrusts: [
        push(1, [[127.1, 37.1], [127.0, 37.6], [127.15, 38.0]]),
        push(0, [[127.3, 38.4], [127.4, 37.95], [127.5, 37.7]]),
      ],
      sites: [
        site('treaty', null, 126.55, 37.97, ['开城', '停战谈判首次会议在开城来凤庄举行。'], ['Kaesong', 'The first session of the armistice talks was held at Kaesong.'], { date: '1951-07-10', wiki: { zh: '朝鲜停战协定', en: 'Korean Armistice Agreement' } }),
      ],
      wiki: { zh: '抗美援朝第五次战役', en: 'Chinese spring offensive' },
    },
    {
      year: 1952, date: '1952-10',
      title: { zh: '上甘岭战役', en: 'Shangganling (Triangle Hill)' },
      detail: {
        zh: '战线稳定后，双方在三八线附近构筑坚固阵地，展开阵地战。1952年10月14日，“联合国军”向金化以北的上甘岭发起进攻，志愿军依托坑道顽强坚守，表面阵地失而复得，经过42天的战斗，“联合国军”于11月25日停止进攻。',
        en: 'Once the front settled, both sides dug strong positions near the 38th parallel and fought a war of position. On 14 October 1952 UN forces attacked Shangganling, known in English as Triangle Hill, north of Gimhwa. The Volunteers held on from their tunnels, retaking surface positions again and again, and after 42 days of fighting the UN forces called off the attack on 25 November.',
      },
      front: [[[126.67, 37.78], [126.67, 37.96], [127.23, 38.34], [127.47, 38.34], [127.62, 38.43], [127.8, 38.36], [128.14, 38.34], [128.36, 38.61]]],
      sites: [
        site('battle', 1, 127.46, 38.32, ['上甘岭', '“联合国军”向上甘岭发起攻势，志愿军坚守坑道，激战42天后“联合国军”停止进攻。'], ['Shangganling', 'UN forces attacked; the Volunteers held their tunnels, and after 42 days the attack was called off.'], { date: '1952-10-14', wiki: { zh: '上甘岭战役', en: 'Battle of Triangle Hill' } }),
      ],
      wiki: { zh: '上甘岭战役', en: 'Battle of Triangle Hill' },
    },
    {
      year: 1953, date: '1953-07-27',
      title: { zh: '签署停战协定', en: 'The armistice' },
      detail: {
        zh: '1953年7月13日，朝中军队发起金城战役，拉直了中线的金城突出部。7月27日，朝鲜停战协定在板门店签署，当晚22时生效。双方以接触线为军事分界线，各后撤2公里形成非军事区，全长约248公里、宽约4公里，西段在三八线以南，东段在三八线以北。',
        en: 'On 13 July 1953 Chinese and Korean forces opened the Kumsong campaign and eliminated the Kumsong salient on the central front. On 27 July the armistice was signed at Panmunjom and took effect at 22:00 that evening. The line of contact became the military demarcation line, with a demilitarised zone about 248 km long and 4 km wide; it lies south of the 38th parallel in the west and north of it in the east.',
      },
      front: [[[126.67, 37.78], [126.67, 37.96], [127.23, 38.34], [127.47, 38.34], [127.62, 38.36], [127.8, 38.35], [128.14, 38.34], [128.36, 38.61]]],
      thrusts: [push(0, [[127.6, 38.55], [127.62, 38.37]])],
      sites: [
        site('battle', 0, 127.6, 38.44, ['金城', '朝中军队发起金城战役，拉直了中线的金城突出部。'], ['Kumsong', 'Chinese and Korean forces struck at the Kumsong salient and straightened the central front.'], { date: '1953-07-13', wiki: { zh: '金城战役', en: 'Battle of Kumsong' } }),
        site('treaty', null, 126.67, 37.96, ['板门店', '朝鲜停战协定在此签署，当晚22时生效。'], ['Panmunjom', 'The armistice was signed here and took effect at 22:00 that evening.'], { date: '1953-07-27', event: 'korean-war', wiki: { zh: '朝鲜停战协定', en: 'Korean Armistice Agreement' } }),
      ],
      wiki: { zh: '朝鲜停战协定', en: 'Korean Armistice Agreement' },
    },
  ],
};
