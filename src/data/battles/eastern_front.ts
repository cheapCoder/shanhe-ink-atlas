// 苏德战争（1941—1945）
// 来源：维基百科「苏德战争」「巴巴罗萨行动」「列宁格勒围城战」「莫斯科战役」「蓝色方案」「斯大林格勒战役」「天王星行动」
// 「库尔斯克会战」「下第聂伯河攻势」「巴格拉季昂行动」「维斯瓦河-奥得河攻势」「柏林战役」「德国无条件投降书」及所附地图；
// 各城镇的占领与收复日期取其英文条目（如 Kalinin 1941-10-14—12-19 德占、Kursk 1941-11-04—1943-02-08 德占）。
// 战线控制点只取归属有明确记载的城镇，点与点之间为示意；斯大林格勒合围兵力各条目作 29 万或 33 万，正文取“约30万”
import type { Battle } from '../../types.ts';
import { push, site } from './helpers.ts';

export const EASTERN_FRONT: Battle = {
  id: 'eastern-front-ww2',
  name: { zh: '苏德战争', en: 'Eastern Front of World War II' },
  from: 1941, to: 1945,
  place: { zh: '东欧', en: 'Eastern Europe' },
  region: 'europe', lineage: 'russia',
  sides: [{ name: { zh: '苏联', en: 'Soviet Union' } }, { name: { zh: '德国及其仆从国', en: 'Germany and its allies' } }],
  sprite: 'cannon',
  summary: {
    zh: '苏德战争是第二次世界大战中规模最大的战场。1941年6月22日，德国及其仆从国以超过380万兵力入侵苏联，当年冬天兵临莫斯科城下，次年又深入伏尔加河与高加索。苏军在斯大林格勒、库尔斯克相继取胜后转入战略反攻，1945年5月攻克柏林，德国无条件投降。苏联军民在这场战争中死亡约2700万人。',
    en: 'The war between Germany and the Soviet Union was the largest theatre of the Second World War. On 22 June 1941 more than 3.8 million troops of Germany and its allies invaded the Soviet Union; by winter they stood before Moscow, and the next year they drove to the Volga and the Caucasus. After victories at Stalingrad and Kursk the Red Army went over to the offensive, and in May 1945 it took Berlin and Germany surrendered unconditionally. Some 27 million Soviet soldiers and civilians died.',
  },
  basis: {
    zh: '战线依据维基百科「苏德战争」「巴巴罗萨行动」「蓝色方案」「库尔斯克会战」「巴格拉季昂行动」「维斯瓦河-奥得河攻势」等条目的正文与附图，以各阶段归属有明确记载的城镇为控制点（如1941年12月德占加里宁、苏守图拉）。北方的芬兰战线、东普鲁士等被围孤立的据点均未单独画出，1944年罗马尼亚倒戈后的南段从略。',
    en: 'Front lines follow the text and maps of the Wikipedia articles on the Eastern Front, Barbarossa, Case Blue, Kursk, Bagration and the Vistula–Oder offensive, passing towns whose control on each date is recorded (German-held Kalinin and Soviet-held Tula in December 1941, for example). The Finnish front and encircled pockets such as East Prussia are not drawn separately, and the southern sector after Romania changed sides in 1944 is left out.',
  },
  wiki: { zh: '苏德战争', en: 'Eastern Front (World War II)' },
  phases: [
    {
      year: 1941, date: '1941-06-22',
      title: { zh: '巴巴罗萨行动', en: 'Operation Barbarossa' },
      detail: {
        zh: '1941年6月22日，德国撕毁《苏德互不侵犯条约》，联合其仆从国以超过380万兵力，沿约2900公里的战线大举入侵苏联。德军分北、中、南三个集团军群，分别指向列宁格勒、莫斯科和基辅。开战当天，德军在炮火准备开始四分钟后就强渡布格河，围攻布列斯特要塞。',
        en: 'On 22 June 1941 Germany broke its non-aggression pact with the Soviet Union and, with its allies, invaded along a front of some 2,900 km with more than 3.8 million troops. Three army groups struck towards Leningrad, Moscow and Kyiv. Four minutes after the opening bombardment German assault troops were crossing the Bug and closing on the fortress of Brest.',
      },
      front: [[[21.08, 55.85], [22.77, 54.62], [22.98, 53.84], [21.95, 53.15], [23.66, 52.1], [23.55, 51.55], [24.0, 50.85], [24.28, 50.48], [22.77, 49.78], [22.89, 49.0], [24.3, 47.95], [25.9, 47.97], [26.62, 48.25], [27.82, 47.22], [28.27, 45.46], [29.6, 45.38]]],
      sites: [
        site('siege', 1, 23.66, 52.08, ['布列斯特', '德军强渡布格河，围攻控制渡口的布列斯特要塞。'], ['Brest', 'German troops crossed the Bug and besieged the fortress that guarded its crossings.'], { date: '1941-06-22', wiki: { zh: '布列斯特要塞', en: 'Brest Fortress' } }),
      ],
      wiki: { zh: '巴巴罗萨行动', en: 'Operation Barbarossa' },
    },
    {
      year: 1941, date: '1941-12',
      title: { zh: '兵临莫斯科城下', en: 'At the gates of Moscow' },
      detail: {
        zh: '德军三路长驱直入：北路9月8日推进到拉多加湖畔的什利谢利堡，切断列宁格勒的陆上交通，开始长达872天的围城；中路10月起进攻莫斯科，12月初前锋距克里姆林宫约30公里；南路攻占基辅、哈尔科夫，11月一度攻入罗斯托夫。12月5日，苏军在莫斯科城下转入反攻。',
        en: 'The Germans drove deep on three axes. In the north they reached Lake Ladoga at Shlisselburg on 8 September, cutting Leningrad off by land and beginning a siege of 872 days. In the centre the drive on Moscow began in October, and by early December forward units were about 30 km from the Kremlin. In the south they took Kyiv and Kharkiv and briefly held Rostov in November. On 5 December the Red Army counter-attacked before Moscow.',
      },
      front: [[[30.0, 59.87], [30.38, 59.68], [30.9, 59.75], [31.04, 59.93], [31.35, 59.97], [31.45, 59.75], [32.1, 59.45], [33.0, 59.75], [33.62, 59.62], [32.4, 59.2], [31.55, 58.6], [31.65, 58.0], [32.75, 57.6], [33.4, 57.2], [34.6, 56.95], [36.05, 56.95], [36.9, 56.3], [37.55, 56.05], [37.0, 55.7], [36.85, 55.35], [37.3, 54.45], [37.4, 54.05], [38.3, 53.3], [38.6, 52.6], [37.1, 51.75], [36.9, 50.6], [37.05, 49.3], [38.3, 48.2], [38.85, 47.65], [39.05, 47.27]]],
      thrusts: [
        push(1, [[21.9, 55.08], [24.1, 56.3], [28.33, 57.82], [30.2, 59.5]]),
        push(1, [[23.66, 52.1], [27.56, 53.9], [32.05, 54.78], [34.3, 55.21], [36.6, 55.75]]),
        push(1, [[24.0, 50.2], [30.4, 50.4], [35.0, 48.5], [38.7, 47.4]]),
        push(0, [[37.62, 55.75], [36.9, 55.85], [36.2, 55.95]]),
      ],
      sites: [
        site('siege', 1, 30.32, 59.94, ['列宁格勒', '德军推进到拉多加湖畔的什利谢利堡，切断列宁格勒的陆上交通，围城开始。'], ['Leningrad', 'German troops reached Lake Ladoga at Shlisselburg and cut the city off by land.'], { date: '1941-09-08', wiki: { zh: '列宁格勒围城战', en: 'Siege of Leningrad' } }),
        site('battle', 0, 37.62, 55.75, ['莫斯科', '德军前锋推进到距克里姆林宫约30公里处；12月5日起苏军转入反攻。'], ['Moscow', 'German forward units came within about 30 km of the Kremlin; on 5 December the Red Army struck back.'], { date: '1941-12-05', wiki: { zh: '莫斯科战役', en: 'Battle of Moscow' } }),
        site('capture', 0, 33.53, 59.65, ['季赫温', '德军11月8日攻占季赫温，12月9日被苏军反击逐出，退回沃尔霍夫河一线。'], ['Tikhvin', 'Taken by the Germans on 8 November, it was won back on 9 December and they fell back to the Volkhov.'], { date: '1941-12-09' }),
        site('capture', 0, 39.71, 47.22, ['罗斯托夫', '德军11月21日攻占罗斯托夫，苏军28日将其收复，德军退守米乌斯河一线。'], ['Rostov', 'The Germans took Rostov on 21 November; the Red Army retook it on the 28th and they fell back to the Mius.'], { date: '1941-11-28', wiki: { zh: '罗斯托夫战役 (1941年)', en: 'Battle of Rostov (1941)' } }),
      ],
      wiki: { zh: '莫斯科战役', en: 'Battle of Moscow' },
    },
    {
      year: 1942, date: '1942-11',
      title: { zh: '深入伏尔加河与高加索', en: 'To the Volga and the Caucasus' },
      detail: {
        zh: '1942年6月28日，德军发动“蓝色方案”夏季攻势，主攻转向南方：7月攻入沃罗涅日西部，沿顿河东进，8月23日起猛攻斯大林格勒，到11月占领约九成城区；另一路南下高加索，9月攻占新罗西斯克，11月初推进到纳尔奇克、阿拉吉尔一线，这是德军在南方推进的最远处。',
        en: 'On 28 June 1942 Germany launched Case Blue and shifted its main effort south. It took the western part of Voronezh in July, pushed east along the Don and from 23 August assaulted Stalingrad, holding some 90 percent of the city by November. Another thrust drove into the Caucasus, took Novorossiysk in September and in early November reached Nalchik and Alagir, the farthest German advance in the south.',
      },
      front: [[[30.0, 59.87], [30.38, 59.68], [30.9, 59.75], [31.04, 59.93], [31.35, 59.97], [31.45, 59.75], [32.1, 59.45], [31.55, 58.6], [31.65, 58.0], [32.75, 57.6], [32.0, 56.95], [30.75, 56.4], [31.9, 55.95], [33.6, 56.2], [34.4, 56.45], [35.2, 56.05], [35.0, 55.3], [35.3, 54.4], [36.4, 53.2], [37.4, 52.4], [39.25, 51.7], [40.15, 50.45], [41.4, 49.85], [42.75, 49.6], [43.6, 49.3], [44.55, 48.75], [44.5, 48.3], [44.6, 47.3], [44.75, 46.3], [44.8, 44.7], [44.85, 43.75], [44.5, 43.08], [43.6, 43.3], [42.2, 43.4], [40.6, 43.75], [39.3, 44.2], [38.3, 44.6], [37.8, 44.68]]],
      thrusts: [
        push(1, [[36.18, 51.72], [37.8, 51.75], [39.2, 51.67]]),
        push(1, [[36.23, 49.99], [40.0, 49.4], [43.0, 48.95], [44.4, 48.72]]),
        push(1, [[39.71, 47.22], [41.5, 45.2], [43.6, 44.0], [44.2, 43.15]]),
        push(1, [[39.71, 47.22], [38.6, 45.6], [37.85, 44.8]]),
      ],
      sites: [
        site('capture', 1, 39.21, 51.67, ['沃罗涅日', '德军攻入沃罗涅日西部，城市被战线一分为二。'], ['Voronezh', 'German troops took the western part of the city, which was split by the front.'], { date: '1942-07-06' }),
        site('battle', 1, 44.51, 48.71, ['斯大林格勒', '德军第6集团军8月23日起进攻斯大林格勒，到11月占领约九成城区，苏军在伏尔加河岸边坚守。'], ['Stalingrad', 'From 23 August the German Sixth Army assaulted the city and by November held nine-tenths of it.'], { date: '1942-08-23', event: 'battle-of-stalingrad', wiki: { zh: '斯大林格勒战役', en: 'Battle of Stalingrad' } }),
        site('capture', 1, 43.62, 43.48, ['纳尔奇克', '罗马尼亚山地部队攻占纳尔奇克，这是轴心国在高加索推进的最远处之一。'], ['Nalchik', 'Romanian mountain troops took Nalchik, near the farthest Axis advance into the Caucasus.'], { date: '1942-11-02' }),
        site('capture', 1, 37.78, 44.72, ['新罗西斯克', '德军攻占新罗西斯克港，港南高地仍由苏军坚守。'], ['Novorossiysk', 'The Germans took the port, but the heights to the south stayed in Soviet hands.'], { date: '1942-09-10' }),
      ],
      wiki: { zh: '蓝色方案', en: 'Case Blue' },
    },
    {
      year: 1943, date: '1943-02',
      title: { zh: '斯大林格勒大捷', en: 'Victory at Stalingrad' },
      detail: {
        zh: '1942年11月19日，苏军发起“天王星行动”，从斯大林格勒南北两翼同时突破，两路在卡拉奇会师，把德军第6集团军等约30万轴心国部队合围在顿河以东。被围德军残部于1943年2月2日投降。斯大林格勒战役双方伤亡合计约200万人，此后苏德战场的战略主动权转入苏军手中。',
        en: 'On 19 November 1942 the Red Army launched Operation Uranus, breaking through on both flanks of Stalingrad. The two pincers met at Kalach and encircled the German Sixth Army and other Axis units, about 300,000 men, east of the Don. The last of the trapped forces surrendered on 2 February 1943. With some two million casualties on both sides, it was one of the bloodiest battles of the war, and afterwards the initiative passed to the Red Army.',
      },
      thrusts: [
        push(0, [[42.73, 49.6], [43.1, 49.15], [43.52, 48.73]]),
        push(0, [[44.55, 48.1], [44.05, 48.35], [43.56, 48.68]]),
      ],
      sites: [
        site('junction', 0, 43.52, 48.7, ['卡拉奇', '天王星行动的南北两路苏军在顿河畔的卡拉奇会师，合围约30万轴心国部队。'], ['Kalach', 'The two Soviet pincers of Operation Uranus met on the Don, trapping some 300,000 Axis troops.'], { date: '1942-11', wiki: { zh: '天王星行动', en: 'Operation Uranus' } }),
        site('capture', 0, 44.51, 48.71, ['斯大林格勒', '被围德军残部投降，斯大林格勒战役以苏军胜利告终。'], ['Stalingrad', 'The last trapped German troops surrendered and the battle ended in Soviet victory.'], { date: '1943-02-02', event: 'battle-of-stalingrad', wiki: { zh: '斯大林格勒战役', en: 'Battle of Stalingrad' } }),
      ],
      wiki: { zh: '斯大林格勒战役', en: 'Battle of Stalingrad' },
    },
    {
      year: 1943, date: '1943-07',
      title: { zh: '库尔斯克会战', en: 'The Battle of Kursk' },
      detail: {
        zh: '苏军冬季反攻后，战线在库尔斯克一带形成一个南北约250公里、东西约160公里的突出部。1943年7月5日，德军发动“堡垒行动”，从北面的奥廖尔和南面的别尔哥罗德夹击突出部，7月12日双方在普罗霍罗夫卡附近展开大规模坦克战。德军攻势受挫，苏军随即转入反攻，8月5日解放奥廖尔。',
        en: 'After the Soviet winter offensive the front bulged around Kursk in a salient about 250 km from north to south and 160 km across. On 5 July 1943 Germany launched Operation Citadel, attacking it from Oryol in the north and Belgorod in the south, and on 12 July a great tank battle was fought near Prokhorovka. The German attack stalled, the Red Army struck back, and Oryol was liberated on 5 August.',
      },
      front: [
        [[30.0, 59.87], [30.38, 59.68], [30.9, 59.72], [31.15, 59.83], [31.5, 59.7], [32.1, 59.45], [31.55, 58.6], [31.65, 58.0], [31.2, 57.2], [30.3, 56.35], [31.4, 55.65], [33.0, 54.9], [34.35, 54.4], [35.4, 54.05], [36.3, 53.55], [36.95, 52.95], [36.6, 52.45], [35.4, 52.25], [34.6, 52.1], [34.7, 51.5], [35.4, 50.9], [36.2, 50.75], [36.7, 50.66], [36.9, 50.1], [37.12, 49.25], [38.0, 48.6], [38.6, 47.9], [38.98, 47.3]],
        [[37.95, 45.35], [37.85, 45.05], [37.8, 44.72]],
      ],
      thrusts: [
        push(1, [[36.07, 52.97], [36.2, 52.6], [36.3, 52.3]]),
        push(1, [[36.6, 50.6], [36.68, 50.85], [36.74, 51.02]]),
        push(0, [[37.0, 53.4], [36.5, 53.1], [36.1, 52.98]]),
        push(0, [[36.9, 51.1], [36.7, 50.7], [36.3, 50.05]]),
      ],
      sites: [
        site('battle', null, 36.74, 51.04, ['普罗霍罗夫卡', '德军南路攻势在普罗霍罗夫卡附近遭苏军坦克部队迎击，双方展开大规模坦克战。'], ['Prokhorovka', 'The southern German thrust ran into Soviet tank forces here, and a great tank battle followed.'], { date: '1943-07-12', wiki: { zh: '普洛霍罗夫卡战役', en: 'Battle of Prokhorovka' } }),
        site('capture', 0, 36.07, 52.97, ['奥廖尔', '苏军反攻解放奥廖尔，此城被德军占领近两年。'], ['Oryol', 'The Soviet counter-offensive liberated Oryol after almost two years of German occupation.'], { date: '1943-08-05' }),
      ],
      wiki: { zh: '库尔斯克会战', en: 'Battle of Kursk' },
    },
    {
      year: 1943, date: '1943-12',
      title: { zh: '强渡第聂伯河', en: 'Across the Dnieper' },
      detail: {
        zh: '库尔斯克会战后，苏军沿南方战线全线推进，8月下旬发起第聂伯河会战，在宽大正面上强渡第聂伯河。11月6日基辅解放；同月苏军打到彼列科普地峡，切断了克里米亚德军的陆上联系。到12月下旬会战结束时，第聂伯河以东的乌克兰大部已经收复。',
        en: 'After Kursk the Red Army advanced along the whole southern front, and in late August it opened the Battle of the Dnieper, forcing the river on a broad front. Kyiv was liberated on 6 November, and in the same month Soviet troops reached the Perekop isthmus and cut the land link of the German forces in Crimea. By the end of December most of Ukraine east of the Dnieper had been retaken.',
      },
      front: [[[30.0, 59.87], [30.4, 59.78], [30.9, 59.72], [31.15, 59.83], [31.5, 59.7], [32.1, 59.45], [31.55, 58.6], [31.65, 58.0], [30.9, 57.0], [29.6, 56.05], [30.5, 55.25], [30.9, 54.4], [30.6, 53.2], [30.55, 52.4], [30.0, 51.6], [29.0, 51.0], [29.1, 50.25], [30.2, 49.8], [31.4, 49.35], [32.6, 48.55], [33.6, 47.95], [34.6, 47.6], [33.8, 47.2], [33.0, 46.75], [32.2, 46.52]]],
      thrusts: [
        push(0, [[36.18, 51.72], [33.5, 51.0], [30.7, 50.5]]),
        push(0, [[37.3, 49.2], [35.6, 48.6], [34.2, 47.8]]),
        push(0, [[38.9, 47.35], [35.6, 46.9], [33.8, 46.3]]),
      ],
      sites: [
        site('capture', 0, 30.52, 50.45, ['基辅', '苏军解放乌克兰首府基辅。'], ['Kyiv', 'Soviet troops liberated Kyiv, the Ukrainian capital.'], { date: '1943-11-06', wiki: { zh: '基辅战役 (1943年)', en: 'Battle of Kiev (1943)' } }),
        site('capture', 0, 33.69, 46.16, ['彼列科普', '苏军打到彼列科普地峡，切断克里米亚德军第17集团军的陆上联系。'], ['Perekop', 'Soviet troops reached the isthmus and cut off the German 17th Army in Crimea by land.'], { date: '1943-11' }),
      ],
      wiki: { zh: '下第聂伯河攻势', en: 'Battle of the Dnieper' },
    },
    {
      year: 1944, date: '1944-08',
      title: { zh: '巴格拉季昂行动', en: 'Operation Bagration' },
      detail: {
        zh: '1944年1月27日，列宁格勒围困被彻底打破。6月22日，苏军以230多万兵力发起“巴格拉季昂行动”，攻向兵力不足80万的德国中央集团军群，7月3日解放明斯克，8月推进到维斯瓦河与东普鲁士边境；南翼苏军攻入罗马尼亚，8月23日罗马尼亚国王发动政变，退出轴心国阵营。',
        en: 'The siege of Leningrad was finally broken on 27 January 1944. On 22 June more than 2.3 million Soviet troops launched Operation Bagration against German Army Group Centre, which had fewer than 800,000 men. Minsk was liberated on 3 July, and by August the Red Army stood on the Vistula and the border of East Prussia. In the south it entered Romania, where a coup led by the king on 23 August took the country out of the Axis.',
      },
      front: [[[27.95, 59.38], [27.6, 58.8], [27.3, 58.37], [26.72, 58.4], [26.1, 58.3], [26.0, 57.5], [25.0, 56.9], [24.6, 56.75], [23.75, 56.8], [23.15, 56.85], [22.6, 56.3], [22.7, 55.9], [22.6, 55.1], [22.75, 54.6], [22.5, 53.7], [21.9, 53.0], [21.2, 52.3], [21.2, 51.75], [21.55, 51.3], [21.35, 50.75], [21.35, 50.45], [21.95, 50.0], [22.0, 49.7], [22.4, 49.25], [22.89, 49.0], [24.0, 48.2], [25.2, 47.6], [25.9, 46.8], [25.8, 46.0]]],
      thrusts: [
        push(0, [[30.3, 55.3], [27.56, 53.9], [25.28, 54.69], [23.3, 54.65]]),
        push(0, [[30.9, 52.45], [27.6, 52.9], [23.66, 52.1], [21.4, 52.1]]),
        push(0, [[26.0, 50.0], [24.03, 49.84], [21.7, 50.55]]),
        push(0, [[27.6, 47.2], [26.1, 44.43]]),
      ],
      sites: [
        site('capture', 0, 30.32, 59.94, ['列宁格勒', '列宁格勒围困被彻底打破，围城共持续872天。'], ['Leningrad', 'The siege was finally broken after 872 days.'], { date: '1944-01-27', wiki: { zh: '列宁格勒围城战', en: 'Siege of Leningrad' } }),
        site('capture', 0, 27.56, 53.9, ['明斯克', '苏军坦克部队冲入白俄罗斯首府明斯克，次日肃清城内德军。'], ['Minsk', 'Soviet tanks broke into the Belarusian capital, and the city was cleared the next day.'], { date: '1944-07-03' }),
      ],
      wiki: { zh: '巴格拉季昂行动', en: 'Operation Bagration' },
    },
    {
      year: 1945, date: '1945-02',
      title: { zh: '从维斯瓦河到奥得河', en: 'From the Vistula to the Oder' },
      detail: {
        zh: '1945年1月12日，苏军从维斯瓦河的桥头堡发起维斯瓦河—奥得河攻势，三周内推进约480公里，2月初抵达奥得河，前锋距柏林只有约70公里。北面的苏军攻入东普鲁士，把柯尼斯堡一带的德军分割包围；南面的苏军于2月13日攻克布达佩斯。',
        en: 'On 12 January 1945 the Red Army attacked from its bridgeheads on the Vistula and in three weeks advanced some 480 km, reaching the Oder in early February only about 70 km from Berlin. To the north Soviet forces drove into East Prussia and cut off the Germans around Königsberg; to the south Budapest fell on 13 February.',
      },
      front: [
        [[23.3, 57.05], [23.1, 56.7], [22.5, 56.4], [21.8, 56.3], [21.05, 56.2]],
        [[19.55, 54.3], [18.85, 53.6], [17.5, 53.35], [16.5, 53.15], [15.2, 52.85], [14.75, 52.58], [14.65, 52.3], [15.4, 51.95], [16.2, 51.68], [16.6, 51.35], [17.05, 51.0], [17.95, 50.6], [18.6, 49.85], [19.5, 49.0], [19.4, 48.1], [19.05, 47.5], [17.9, 47.0], [17.5, 46.4], [17.0, 45.85]],
      ],
      thrusts: [
        push(0, [[21.38, 51.75], [19.46, 51.76], [16.93, 52.41], [14.85, 52.58]]),
        push(0, [[21.75, 50.65], [19.94, 50.06], [17.1, 50.95]]),
        push(0, [[22.3, 54.6], [20.9, 54.65]]),
        push(0, [[20.6, 53.2], [19.75, 54.15]]),
      ],
      sites: [
        site('crossing', 0, 14.67, 52.59, ['奥得河', '苏军前锋抵达奥得河，距柏林只有约70公里；对岸的屈斯特林要塞到3月才失守。'], ['Oder', 'Soviet spearheads reached the Oder about 70 km from Berlin; the fortress of Küstrin held out until March.'], { date: '1945-02', wiki: { zh: '维斯瓦河-奥得河攻势', en: 'Vistula–Oder offensive' } }),
        site('siege', 0, 20.45, 54.7, ['柯尼斯堡', '苏军攻入东普鲁士，把柯尼斯堡一带的德军分割包围。'], ['Königsberg', 'Soviet forces drove into East Prussia and encircled the Germans around Königsberg.'], { date: '1945-01' }),
        site('capture', 0, 19.05, 47.49, ['布达佩斯', '被围的布达佩斯德匈守军投降。'], ['Budapest', 'The encircled German and Hungarian garrison of Budapest surrendered.'], { date: '1945-02-13', wiki: { zh: '布达佩斯围城战', en: 'Siege of Budapest' } }),
      ],
      wiki: { zh: '维斯瓦河-奥得河攻势', en: 'Vistula–Oder offensive' },
    },
    {
      year: 1945, date: '1945-05',
      title: { zh: '攻克柏林', en: 'The fall of Berlin' },
      detail: {
        zh: '1945年4月16日，苏军从奥得河、尼斯河一线发起柏林战役，随即合围柏林。4月25日，苏军与美军在易北河畔的托尔高会师。5月2日柏林守军投降；5月8日深夜，德国在柏林卡尔斯霍斯特签署无条件投降书，莫斯科时间已是5月9日。苏德战争中，苏联军民死亡约2700万人。',
        en: 'On 16 April 1945 the Red Army opened the Battle of Berlin from the Oder and Neisse rivers and soon surrounded the city. On 25 April Soviet and American troops met on the Elbe at Torgau. The Berlin garrison surrendered on 2 May, and late on 8 May Germany signed its unconditional surrender at Karlshorst in Berlin, when it was already 9 May in Moscow. Some 27 million Soviet soldiers and civilians had died in the war.',
      },
      thrusts: [
        push(0, [[14.38, 52.52], [13.9, 52.55], [13.48, 52.52]]),
        push(0, [[14.7, 51.7], [13.9, 52.05], [13.45, 52.42]]),
        push(0, [[14.7, 51.7], [13.9, 51.6], [13.05, 51.56]]),
      ],
      sites: [
        site('battle', 0, 14.38, 52.52, ['泽洛', '苏军从奥得河一线向柏林发起总攻。'], ['Seelow', 'The Red Army launched its final offensive towards Berlin from the Oder.'], { date: '1945-04-16' }),
        site('junction', 0, 13.01, 51.56, ['托尔高', '苏军与美军在易北河畔的托尔高附近会师。'], ['Torgau', 'Soviet and American troops met on the Elbe near Torgau.'], { date: '1945-04-25', wiki: { zh: '易北河会师', en: 'Elbe Day' } }),
        site('capture', 0, 13.38, 52.52, ['柏林', '苏军攻入市区，经过巷战，柏林守军于5月2日投降。'], ['Berlin', 'After street fighting in the city, the Berlin garrison surrendered on 2 May.'], { date: '1945-05-02', wiki: { zh: '柏林战役', en: 'Battle of Berlin' } }),
        site('treaty', null, 13.53, 52.48, ['卡尔斯霍斯特', '德国在此签署无条件投降书，签字时莫斯科已是5月9日。'], ['Karlshorst', 'Germany signed its unconditional surrender here; in Moscow it was already 9 May.'], { date: '1945-05-08', wiki: { zh: '德国无条件投降书', en: 'German Instrument of Surrender' } }),
      ],
      wiki: { zh: '柏林战役', en: 'Battle of Berlin' },
    },
  ],
};
