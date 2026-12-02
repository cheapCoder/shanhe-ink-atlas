// 第一次世界大战西线（1914—1918）
// 来源：维基百科「西方战线 (第一次世界大战)」「德国入侵比利时 (1914年)」「列日战役」「第一次马恩河战役」「奔向大海」「第一次伊普尔战役」
// 「凡尔登战役」「索姆河战役」「兴登堡防线」「帕斯尚尔战役」「康布雷战役 (1917年)」「皇帝会战」「第二次马恩河战役」「亚眠战役 (1918年)」
// 「百日攻势」「贡比涅停战协定」及其英文版，另参英文 Great Retreat、Operation Alberich、Second Battle of Mons、Stenay、Pfetterhouse 等条目。
// 各条目说法不一处：1914年德军离巴黎的距离（40或70公里）、兴登堡防线缩短战线的长度、西线总死亡人数，均不写具体数字；
// “德军最黑暗的一天”取亚眠战役、百日攻势条目所记，出自鲁登道夫
import type { Battle } from '../../types.ts';
import { push, site } from './helpers.ts';

// 1915—1917年初的静止战线与1917年以后共用的南段：自瑞士边境经孚日山、圣米耶勒突出部至凡尔登以北
const SOUTH: [number, number][] = [[7.17, 47.5], [7.16, 47.86], [7.05, 48.3], [6.6, 48.7], [6.05, 48.94], [5.75, 48.88], [5.56, 48.86], [5.6, 49.05], [5.55, 49.15], [5.42, 49.25], [5.2, 49.24], [5.0, 49.2]];
// 北段：阿拉斯以北经阿尔芒蒂耶尔、伊普尔突出部、迪克斯迈德以西至纽波特海岸
const NORTH: [number, number][] = [[2.85, 50.45], [2.93, 50.69], [2.95, 50.86], [2.92, 50.93], [2.83, 51.03], [2.73, 51.15]];

export const WESTERN_FRONT: Battle = {
  id: 'western-front-ww1',
  name: { zh: '第一次世界大战西线', en: 'Western Front of World War I' },
  from: 1914, to: 1918,
  place: { zh: '比利时与法国北部', en: 'Belgium and northern France' },
  region: 'europe', lineage: 'france',
  sides: [{ name: { zh: '协约国', en: 'Allies' } }, { name: { zh: '德国', en: 'Germany' } }],
  sprite: 'cannon',
  event: 'world-war-one',
  summary: {
    zh: '第一次世界大战中，德国与法国、英国、比利时以及后来参战的美国在西欧交战的主战场。1914年德军取道比利时进攻法国，在马恩河被挡住后，双方掘壕对峙，形成从北海到瑞士边境约700公里长的堑壕线，此后三年多战线几乎不动，凡尔登、索姆河等战役伤亡动辄数十万乃至上百万。1918年德军春季攻势失败，协约国百日攻势迫使德国于11月11日签署停战协定。',
    en: 'The Western Front was the main theatre of the First World War in western Europe, where Germany fought France, Britain, Belgium and later the United States. In 1914 the German army swept through Belgium into France; after it was halted on the Marne both sides dug in, and a line of trenches some 700 km long ran from the North Sea to Switzerland. For more than three years it barely moved, while battles such as Verdun and the Somme cost hundreds of thousands of casualties each. After its spring offensive failed in 1918, Germany was driven back and signed the armistice on 11 November.',
  },
  basis: {
    zh: '战线依据维基百科西线、第一次马恩河战役、兴登堡防线、德军春季攻势、百日攻势等条目英文版的正文，以各阶段归属有明确记载的城镇为控制点（如1915—1917年法守苏瓦松、德占努瓦永，1918年7月德占蒙迪迪耶、协约国守维莱布勒托讷）。1914年9月只画出德军最远推进时的接触线，其以北尚未形成连续战线；1918年11月战线北段的位置为推定。',
    en: 'Front lines follow the English Wikipedia articles on the Western Front, the First Battle of the Marne, the Hindenburg Line, the German spring offensive and the Hundred Days Offensive, passing towns whose control is recorded (French Soissons and German Noyon in 1915–1917; German Montdidier and Allied Villers-Bretonneux in July 1918). The September 1914 line shows only the German high-water mark, with no continuous front yet to its north, and the northern end of the November 1918 line is estimated.',
  },
  wiki: { zh: '西方战线 (第一次世界大战)', en: 'Western Front (World War I)' },
  phases: [
    {
      year: 1914, date: '1914-08',
      title: { zh: '取道比利时', en: 'Through Belgium' },
      detail: {
        zh: '萨拉热窝事件后，德国按修改过的施里芬计划，绕开法德边境的法军防线，取道中立国比利时迂回法国。8月4日德军入侵比利时，16日列日最后一座要塞投降，20日占领布鲁塞尔；23日英国远征军在蒙斯迎战后，协约国军队开始“大撤退”。与此同时，法军在边境战役中受挫。',
        en: 'After the assassination at Sarajevo, Germany carried out a modified Schlieffen Plan, bypassing the French defences on the common border by sweeping through neutral Belgium. German troops invaded Belgium on 4 August; the last fort at Liège surrendered on the 16th and Brussels fell on the 20th. After the British stood at Mons on 23 August the Allies began the Great Retreat, while the French offensives of the Battle of the Frontiers failed.',
      },
      thrusts: [
        push(1, [[6.1, 50.77], [5.57, 50.64], [4.35, 50.85], [3.6, 50.4], [2.95, 49.6]]),
        push(1, [[6.0, 50.3], [4.87, 50.47], [3.9, 49.9], [3.4, 49.3]]),
        push(1, [[6.1, 49.6], [5.1, 49.45], [4.5, 49.05]]),
      ],
      sites: [
        site('siege', 1, 5.57, 50.64, ['列日', '德军围攻列日要塞群，城区8月7日陷落，最后一座要塞8月16日投降。'], ['Liège', 'German troops besieged the ring of forts; the city fell on 7 August and the last fort on the 16th.'], { date: '1914-08-16', wiki: { zh: '列日战役', en: 'Battle of Liège' } }),
        site('capture', 1, 4.35, 50.85, ['布鲁塞尔', '德军不战而入布鲁塞尔，比利时军队退守安特卫普。'], ['Brussels', 'German troops entered Brussels unopposed as the Belgian army fell back to Antwerp.'], { date: '1914-08-20' }),
        site('battle', 1, 3.95, 50.45, ['蒙斯', '英国远征军在蒙斯阻击德军后后撤，协约国军队开始大撤退。'], ['Mons', 'The British Expeditionary Force fought at Mons and then fell back, beginning the Great Retreat.'], { date: '1914-08-23' }),
      ],
      wiki: { zh: '德国入侵比利时 (1914年)', en: 'German invasion of Belgium (1914)' },
    },
    {
      year: 1914, date: '1914-09-05',
      title: { zh: '兵临马恩河', en: 'On the Marne' },
      detail: {
        zh: '德军右翼一路追击，9月初越过马恩河，前锋抵达大莫兰河，逼近巴黎。德军的接触线从巴黎东北的南特伊勒欧杜安起，经马恩河以南的圣贡沼泽一带，一直延伸到凡尔登以西；凡尔登、南锡仍在法军手中。9月5日，法军第六集团军从巴黎向东出击，第一次马恩河战役打响。',
        en: 'Pursuing the retreating Allies, the German right wing crossed the Marne in early September and reached the Grand Morin, threatening Paris. Its line ran from Nanteuil-le-Haudouin north-east of Paris, south of the Marne past the marshes of Saint-Gond, to the west of Verdun; Verdun and Nancy stayed in French hands. On 5 September the French Sixth Army struck east from Paris and the First Battle of the Marne began.',
      },
      front: [[[7.17, 47.5], [7.2, 47.85], [7.05, 48.3], [6.5, 48.75], [5.9, 49.05], [5.45, 49.3], [5.2, 49.05], [4.99, 48.85], [4.59, 48.75], [3.99, 48.77], [3.72, 48.75], [3.4, 48.72], [3.11, 48.84], [2.92, 48.98], [2.81, 49.14]]],
      thrusts: [
        push(1, [[3.95, 50.45], [3.3, 49.8], [3.0, 49.25], [3.1, 48.88]]),
        push(1, [[4.87, 50.4], [4.2, 49.6], [3.9, 48.82]]),
      ],
      sites: [
        site('battle', 0, 2.95, 49.04, ['莫城', '法军第六集团军从巴黎向东出击，在莫城以北与德军交战。'], ['Meaux', 'The French Sixth Army advanced east from Paris and engaged the Germans north of Meaux.'], { date: '1914-09-05', wiki: { zh: '第一次马恩河战役', en: 'First Battle of the Marne' } }),
        site('battle', 1, 3.85, 48.78, ['圣贡沼泽', '德军第三集团军在圣贡沼泽一带猛攻福煦指挥的法军第九集团军。'], ['Marshes of Saint-Gond', 'The German Third Army assaulted Foch\'s Ninth Army in the marshes near Sézanne.'], { date: '1914-09-08' }),
      ],
      wiki: { zh: '第一次马恩河战役', en: 'First Battle of the Marne' },
    },
    {
      year: 1914, date: '1914-11',
      title: { zh: '奔向大海，掘壕对峙', en: 'The Race to the Sea' },
      detail: {
        zh: '9月5日至12日的第一次马恩河战役中，法军与英军在巴黎与凡尔登之间约230公里的战线上反击，德军后撤约65公里，在埃纳河北岸高地掘壕据守。此后双方竞相向北迂回对方侧翼，这场“奔向大海”在10月19日前后抵达比利时的北海海岸。到11月，从北海到瑞士边境已形成连绵的堑壕线。',
        en: 'In the First Battle of the Marne, from 5 to 12 September, French and British forces counter-attacked along a 230 km front between Paris and Verdun. The Germans fell back some 65 km and dug in on the heights north of the Aisne. Each side then tried to turn the other\'s northern flank, and this "Race to the Sea" reached the Belgian coast around 19 October. By November continuous trenches ran from the North Sea to the Swiss frontier.',
      },
      front: [[...SOUTH, [4.6, 49.2], [4.1, 49.3], [3.65, 49.42], [3.3, 49.42], [2.9, 49.58], [2.75, 49.85], [2.72, 50.02], [2.85, 50.3], ...NORTH]],
      thrusts: [
        push(0, [[3.1, 48.85], [3.35, 49.15], [3.55, 49.38]]),
        push(0, [[2.75, 49.45], [2.7, 50.2], [2.8, 50.85]]),
        push(1, [[3.3, 49.7], [3.05, 50.4], [2.95, 50.95]]),
      ],
      sites: [
        site('battle', 0, 3.67, 49.43, ['埃纳河', '协约国军队追至埃纳河，德军在北岸高地掘壕固守，攻势就此受阻。'], ['Aisne', 'The Allies pursued to the Aisne, where the Germans dug in on the northern heights and held.'], { date: '1914-09-13' }),
        site('battle', 1, 2.75, 51.1, ['艾泽尔河', '比利时军队在纽波特与迪克斯迈德之间的艾泽尔河一线阻击德军。'], ['Yser', 'The Belgian army held the Germans on the Yser between Nieuwpoort and Diksmuide.'], { date: '1914-10-16', wiki: { zh: '艾泽尔河战役', en: 'Battle of the Yser' } }),
        site('battle', 1, 2.89, 50.85, ['伊普尔', '德军猛攻伊普尔，协约国军队守住了伊普尔突出部。'], ['Ypres', 'The Germans attacked Ypres; the Allies held on to the Ypres salient.'], { date: '1914-10-19', wiki: { zh: '第一次伊普尔战役', en: 'First Battle of Ypres' } }),
      ],
      wiki: { zh: '奔向大海', en: 'Race to the Sea' },
    },
    {
      year: 1916, date: '1916-07',
      title: { zh: '凡尔登与索姆河', en: 'Verdun and the Somme' },
      detail: {
        zh: '1916年2月21日，德军向凡尔登以北的高地发起进攻，战役持续到12月18日，双方伤亡合计约70万人。7月1日，英法联军在索姆河发起攻势，英军当天伤亡57470人，其中19240人阵亡，是英军史上最惨重的一天；9月15日，坦克首次投入实战。索姆河战役至11月18日结束，伤亡超过百万，战线推进有限。',
        en: 'On 21 February 1916 Germany attacked the heights north of Verdun; the battle lasted until 18 December and cost some 700,000 casualties on both sides. On 1 July British and French forces opened the Battle of the Somme. The British lost 57,470 men that day, 19,240 of them killed, the worst day in the army\'s history, and on 15 September tanks went into action for the first time. The Somme ended on 18 November with more than a million casualties and little ground gained.',
      },
      front: [[...SOUTH, [4.6, 49.2], [4.1, 49.3], [3.65, 49.42], [3.3, 49.42], [2.9, 49.58], [2.75, 49.85], [2.72, 50.02], [2.85, 50.3], ...NORTH]],
      thrusts: [
        push(1, [[5.45, 49.42], [5.42, 49.25]]),
        push(0, [[2.58, 49.98], [2.85, 50.03]]),
      ],
      sites: [
        site('battle', 1, 5.42, 49.21, ['凡尔登', '德军进攻凡尔登以北高地，法军死守，双方伤亡合计约70万人。'], ['Verdun', 'Germany attacked the heights north of Verdun; the French held, and the two sides suffered some 700,000 casualties.'], { date: '1916-02-21', wiki: { zh: '凡尔登战役', en: 'Battle of Verdun' } }),
        site('battle', 0, 2.7, 50.02, ['索姆河', '英法联军发起攻势，首日英军伤亡57470人；坦克也在此首次投入实战。'], ['Somme', 'The British and French attacked; the British lost 57,470 men on the first day, and tanks first fought here.'], { date: '1916-07-01', wiki: { zh: '索姆河战役', en: 'Battle of the Somme' } }),
      ],
      wiki: { zh: '凡尔登战役', en: 'Battle of Verdun' },
    },
    {
      year: 1917, date: '1917-04',
      title: { zh: '退守兴登堡防线', en: 'Back to the Hindenburg Line' },
      detail: {
        zh: '1917年2月至3月，德军主动撤到新筑的兴登堡防线，这条防线从阿拉斯向南经圣康坦至苏瓦松附近的拉福，缩短了战线。4月6日美国对德宣战。4月16日法军发动尼维尔攻势受挫；7月31日至11月10日，英军在伊普尔发动帕斯尚尔战役，伤亡约48.7万人；11月20日，英军在康布雷投入324辆坦克，首次大规模集中使用坦克。',
        en: 'In February and March 1917 the Germans pulled back to the newly built Hindenburg Line, which ran from Arras south past St Quentin to Laffaux near Soissons and shortened their front. The United States declared war on Germany on 6 April. The French Nivelle Offensive of 16 April failed; from 31 July to 10 November the British fought the Battle of Passchendaele at Ypres, with some 487,000 casualties; and on 20 November they made the first massed tank attack, with 324 tanks, at Cambrai.',
      },
      front: [[...SOUTH, [4.6, 49.2], [4.1, 49.3], [3.65, 49.42], [3.38, 49.45], [3.3, 49.66], [3.15, 49.88], [2.9, 50.17], [2.85, 50.3], ...NORTH]],
      thrusts: [
        push(0, [[3.55, 49.35], [3.7, 49.42]]),
        push(0, [[2.88, 50.86], [3.02, 50.9]]),
        push(0, [[2.98, 50.03], [3.13, 50.13]]),
      ],
      sites: [
        site('battle', 0, 3.71, 49.44, ['贵妇小径', '法军在贵妇小径一带发动尼维尔攻势，未能突破德军防线。'], ['Chemin des Dames', 'The French Nivelle Offensive struck the ridge but failed to break the German line.'], { date: '1917-04-16', wiki: { zh: '尼维尔攻势', en: 'Nivelle offensive' } }),
        site('battle', 0, 3.02, 50.9, ['帕斯尚尔', '英军在伊普尔以东的泥泞中进攻三个多月，双方伤亡约48.7万人。'], ['Passchendaele', 'The British attacked through the mud east of Ypres for over three months, with some 487,000 casualties.'], { date: '1917-07-31', wiki: { zh: '帕斯尚尔战役', en: 'Battle of Passchendaele' } }),
        site('battle', 0, 3.13, 50.13, ['康布雷', '英军投入324辆坦克，首次大规模集中使用坦克作战。'], ['Cambrai', 'The British sent in 324 tanks in the first massed tank attack.'], { date: '1917-11-20', wiki: { zh: '康布雷战役 (1917年)', en: 'Battle of Cambrai (1917)' } }),
      ],
      wiki: { zh: '兴登堡防线', en: 'Hindenburg Line' },
    },
    {
      year: 1918, date: '1918-07',
      title: { zh: '德军春季攻势', en: 'The German spring offensive' },
      detail: {
        zh: '1918年3月21日起，德军接连发动春季攻势：先在索姆河一带向西推进近100公里，直到亚眠以东的维莱布勒托讷才被挡住，这是1914年以来双方推进最深的一次；随后又在利斯河、埃纳河取得突破，6月3日前锋距巴黎只有56公里。7月15日，德军在兰斯两侧发动第二次马恩河战役，这是其最后一次大规模进攻，很快被击退。',
        en: 'From 21 March 1918 Germany launched a series of spring offensives. The first drove nearly 100 km west across the Somme, the deepest advance by either side since 1914, before it was stopped at Villers-Bretonneux east of Amiens. Further blows broke through on the Lys and the Aisne, and on 3 June the Germans were 56 km from Paris. Their last major offensive, the Second Battle of the Marne, opened on either side of Reims on 15 July and was soon thrown back.',
      },
      front: [[...SOUTH, [4.6, 49.2], [4.1, 49.25], [3.75, 49.12], [3.64, 49.05], [3.38, 49.02], [3.2, 49.08], [3.1, 49.25], [3.15, 49.38], [2.83, 49.5], [2.5, 49.65], [2.6, 49.87], [2.6, 50.0], [2.85, 50.3], [2.8, 50.45], [2.62, 50.62], [2.6, 50.72], [2.76, 50.8], [2.92, 50.87], [2.92, 50.93], [2.83, 51.03], [2.73, 51.15]]],
      thrusts: [
        push(1, [[3.25, 49.85], [2.95, 49.85], [2.62, 49.87]]),
        push(1, [[2.98, 50.65], [2.66, 50.72]]),
        push(1, [[3.73, 49.45], [3.5, 49.22], [3.4, 49.06]]),
      ],
      sites: [
        site('battle', 0, 2.52, 49.87, ['维莱布勒托讷', '德军春季攻势的第一波在此被挡住，4月25日协约国军队收复该镇。'], ['Villers-Bretonneux', 'The first German spring offensive was halted here; the Allies retook the town on 25 April.'], { date: '1918-04-25' }),
        site('capture', 1, 3.4, 49.04, ['蒂耶里堡', '德军再次推进到马恩河，进入蒂耶里堡，6月3日前锋距巴黎只有56公里。'], ['Château-Thierry', 'The Germans reached the Marne again and entered Château-Thierry, 56 km from Paris by 3 June.'], { date: '1918-06-01' }),
        site('battle', 1, 3.67, 49.08, ['马恩河', '德军在兰斯两侧发动最后一次大攻势，三天后被挡住。'], ['Marne', 'Germany\'s last major offensive, on either side of Reims, was halted within three days.'], { date: '1918-07-15', wiki: { zh: '第二次马恩河战役', en: 'Second Battle of the Marne' } }),
      ],
      wiki: { zh: '皇帝会战', en: 'German spring offensive' },
    },
    {
      year: 1918, date: '1918-11-11',
      title: { zh: '百日攻势与停战', en: 'The Hundred Days and the armistice' },
      detail: {
        zh: '1918年8月8日，协约国军队在亚眠发起反攻，鲁登道夫称这一天为“德军最黑暗的一天”，百日攻势由此开始。协约国军队连续进攻，把德军逼向梅斯至布鲁日的铁路一线；先后约有210万美军投入西线。11月11日清晨，德国在贡比涅森林雷通德的一节火车车厢里签署停战协定，上午11时生效，战斗停止。',
        en: 'On 8 August 1918 the Allies counter-attacked at Amiens, "the black day of the German Army" in Ludendorff\'s words, and the Hundred Days Offensive began. Blow after blow pushed the Germans back towards the railway from Metz to Bruges, and in all some 2.1 million American troops served on the Western Front. Early on 11 November Germany signed the armistice in a railway carriage in the forest of Compiègne near Rethondes; it took effect at 11 a.m. and the fighting stopped.',
      },
      front: [[[7.17, 47.5], [7.16, 47.86], [7.05, 48.3], [6.6, 48.7], [6.05, 48.95], [5.85, 49.05], [5.5, 49.3], [5.25, 49.5], [5.0, 49.75], [4.75, 49.85], [4.3, 50.05], [4.05, 50.3], [4.0, 50.48], [3.8, 50.75], [3.65, 51.05], [3.82, 51.2]]],
      thrusts: [
        push(0, [[2.4, 49.87], [3.2, 49.92], [3.9, 50.25]]),
        push(0, [[4.95, 49.15], [5.1, 49.45]]),
        push(0, [[2.9, 50.9], [3.5, 51.0]]),
      ],
      sites: [
        site('battle', 0, 2.29, 49.89, ['亚眠', '协约国军队发起反攻，鲁登道夫称这一天为“德军最黑暗的一天”。'], ['Amiens', 'The Allies counter-attacked; Ludendorff called it "the black day of the German Army".'], { date: '1918-08-08', wiki: { zh: '亚眠战役 (1918年)', en: 'Battle of Amiens (1918)' } }),
        site('capture', 0, 3.95, 50.45, ['蒙斯', '加拿大军队在停战生效之前攻占蒙斯。'], ['Mons', 'Canadian troops captured Mons before the armistice took effect.'], { date: '1918-11-11' }),
        site('capture', 0, 5.19, 49.49, ['斯特奈', '美军第89师在停战前几小时攻占斯特奈。'], ['Stenay', 'The US 89th Division took Stenay only hours before the armistice.'], { date: '1918-11-11' }),
        site('treaty', null, 2.91, 49.43, ['贡比涅', '协约国与德国在贡比涅森林的火车车厢里签署停战协定，上午11时生效。'], ['Compiègne', 'The armistice was signed in a railway carriage in the forest and took effect at 11 a.m.'], { date: '1918-11-11', wiki: { zh: '贡比涅停战协定', en: 'Armistice of 11 November 1918' } }),
      ],
      wiki: { zh: '百日攻势', en: 'Hundred Days Offensive' },
    },
  ],
};
