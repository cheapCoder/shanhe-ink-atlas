// 解放战争（1946—1949）
// 来源：维基百科中文「第二次国共内战」（“解放战争”重定向至此）「中原突围」「鲁西南战役」「挺进大别山」「辽沈战役」「塔山战役」「锦州战役 (1948年)」
// 「长春围困战」「淮海战役」「双堆集战役」「平津战役」「天津攻城战」「北平和平解放」「渡江战役」「江阴要塞起义」「上海战役」「渡江胜利纪念碑」，
// 英文 Chinese Civil War 及各战役条目作旁证；地点坐标取自 Wikidata。用语依中国通行称谓（中国人民解放军、国民党军、起义、解放、和平解放）。
// 条目间日期有出入处：长春取中文条目的10月19日市区解放，沈阳取11月2日控制全境，淮海战役取“历时66天”
import type { Battle } from '../../types.ts';
import { push, site } from './helpers.ts';

export const LIBERATION_WAR: Battle = {
  id: 'liberation-war',
  name: { zh: '解放战争', en: 'War of Liberation' },
  from: 1946, to: 1949,
  place: { zh: '中国', en: 'China' },
  region: 'china', lineage: 'china',
  sides: [{ name: { zh: '中国人民解放军', en: 'People\'s Liberation Army' } }, { name: { zh: '国民党军', en: 'Kuomintang forces' } }],
  sprite: 'cannon',
  summary: {
    zh: '1946年至1949年，中国共产党领导的中国人民解放军同国民党军之间的战争。1946年6月国民党军大举围攻中原解放区，全面内战爆发；1947年刘邓大军挺进大别山，解放军转入战略进攻；1948年9月至1949年1月，辽沈、淮海、平津三大战役共歼灭和改编国民党军150余万人；1949年4月解放军渡过长江，解放南京、上海，10月1日中华人民共和国成立。',
    en: 'The War of Liberation was fought from 1946 to 1949 between the People\'s Liberation Army, led by the Communist Party of China, and the forces of the Kuomintang. Full-scale civil war broke out in June 1946 with the Kuomintang assault on the Central Plains Liberated Area; in 1947 Liu Bocheng and Deng Xiaoping marched into the Dabie Mountains and the PLA went over to the offensive. The Liaoshen, Huaihai and Pingjin campaigns of September 1948 to January 1949 destroyed or reorganised more than 1.5 million Kuomintang troops, and in April 1949 the PLA crossed the Yangtze and liberated Nanjing and Shanghai. The People\'s Republic of China was founded on 1 October 1949.',
  },
  basis: {
    zh: '解放战争以运动战为主，多数阶段没有连续的战线，图中以进军箭头与战地纪事表示，箭头途经点为示意。渡江战役一幕画出湖口至江阴的长江防线，沿长江河道示意。各战役的起止日期与歼敌数字取中文维基百科各战役条目，条目间有出入处（如长春、沈阳解放的日期）取战役条目所记。',
    en: 'This was largely a war of movement with no continuous front in most phases, so it is shown with marches and battle sites, the arrows following schematic paths. The Yangtze crossing shows the river defence line from Hukou to Jiangyin, drawn along the course of the river. Dates and numbers come from the Chinese Wikipedia articles on each campaign; where articles disagree, as on the dates for Changchun and Shenyang, the campaign article is followed.',
  },
  wiki: { zh: '第二次国共内战', en: 'Chinese Civil War' },
  phases: [
    {
      year: 1946, date: '1946-06-26',
      title: { zh: '中原突围，全面内战爆发', en: 'Full-scale civil war' },
      detail: {
        zh: '1946年6月26日拂晓，国民党军向以湖北宣化店为中心的中原解放区发动全面进攻，中国共产党认为这是全面内战爆发的标志。中原解放区的部队随即突出重围。',
        en: 'At dawn on 26 June 1946 Kuomintang forces launched an all-out attack on the Central Plains Liberated Area around Xuanhuadian in Hubei, which the Communist Party of China regards as the start of full-scale civil war. The Central Plains forces broke out of the encirclement.',
      },
      sites: [
        site('battle', 1, 114.49, 31.69, ['宣化店', '国民党军向中原解放区发动全面进攻，全面内战爆发。'], ['Xuanhuadian', 'Kuomintang forces attacked the Central Plains Liberated Area, and full-scale civil war began.'], { date: '1946-06-26' }),
      ],
    },
    {
      year: 1947, date: '1947-08',
      title: { zh: '挺进大别山', en: 'Into the Dabie Mountains' },
      detail: {
        zh: '1947年6月30日晚，刘伯承、邓小平率晋冀鲁豫野战军四个纵队共12万人，在东起张秋镇、西至临濮集的150余公里正面上强渡黄河，鲁西南战役歼敌5.6万余人。随后大军南下，8月26日渡过淮河，27日抵达大别山区，三个月内夺取33座县城，解放军由战略防御转入战略进攻。',
        en: 'On the night of 30 June 1947 Liu Bocheng and Deng Xiaoping led four columns of the Shanxi-Hebei-Shandong-Henan Field Army, 120,000 men, across the Yellow River on a front of more than 150 km, and in the southwest Shandong campaign destroyed over 56,000 enemy troops. Marching south, they crossed the Huai on 26 August and reached the Dabie Mountains the next day, taking 33 county towns within three months. The PLA had gone over from strategic defence to the offensive.',
      },
      thrusts: [push(0, [[115.45, 35.5], [115.2, 34.6], [115.6, 32.6], [115.0, 31.3]])],
      sites: [
        site('crossing', 0, 115.45, 35.5, ['黄河', '晋冀鲁豫野战军在东起张秋镇、西至临濮集的150余公里正面上强渡黄河。'], ['Yellow River', 'The field army forced the Yellow River on a front of more than 150 km.'], { date: '1947-06-30' }),
        site('capture', 0, 115.0, 31.25, ['大别山', '刘邓大军抵达大别山区，三个月内夺取33座县城，建立大别山根据地。'], ['Dabie Mountains', 'Liu and Deng\'s army reached the mountains and took 33 county towns within three months.'], { date: '1947-08-27' }),
      ],
    },
    {
      year: 1948, date: '1948-11-02',
      title: { zh: '辽沈战役', en: 'The Liaoshen campaign' },
      detail: {
        zh: '1948年9月12日，东北野战军发起辽沈战役，首先攻打锦州。解放军在塔山阻击国民党军东进兵团的增援，10月15日解放锦州；17日长春守军一部起义，19日长春市区解放；11月2日沈阳、营口解放，东北全境解放。战役历时52天，歼灭及收编国民党军47.2万人。',
        en: 'On 12 September 1948 the Northeast Field Army opened the Liaoshen campaign by striking at Jinzhou. At Tashan it held off the Kuomintang relief force, and Jinzhou was liberated on 15 October. On the 17th part of the Changchun garrison rose in revolt and the city was liberated on the 19th; Shenyang and Yingkou followed on 2 November, and all of the Northeast was liberated. In 52 days some 472,000 Kuomintang troops were destroyed or taken over.',
      },
      thrusts: [
        push(0, [[124.4, 43.2], [122.6, 41.9], [121.25, 41.2]]),
        push(0, [[125.32, 43.6], [124.3, 42.5], [123.5, 41.88]]),
      ],
      sites: [
        site('battle', 0, 120.93, 40.85, ['塔山', '解放军在塔山阻击增援锦州的国民党军东进兵团，坚守六天。'], ['Tashan', 'The PLA held Tashan for six days against the force sent to relieve Jinzhou.'], { date: '1948-10-10', wiki: { zh: '塔山战役', en: 'Battle of Tashan' } }),
        site('capture', 0, 121.13, 41.11, ['锦州', '东北野战军攻克锦州，俘虏东北“剿总”副总司令范汉杰。'], ['Jinzhou', 'The Northeast Field Army took Jinzhou and captured the deputy commander Fan Hanjie.'], { date: '1948-10-15', wiki: { zh: '锦州战役 (1948年)', en: 'Battle of Jinzhou' } }),
        site('capture', 0, 125.32, 43.88, ['长春', '长春守军一部于17日起义，19日长春市区解放。'], ['Changchun', 'Part of the garrison revolted on the 17th, and the city was liberated on the 19th.'], { date: '1948-10-19', wiki: { zh: '长春围困战', en: 'Siege of Changchun' } }),
        site('capture', 0, 123.43, 41.8, ['沈阳', '解放军控制沈阳全境，营口同日解放，辽沈战役结束。'], ['Shenyang', 'The PLA took all of Shenyang; Yingkou fell the same day and the campaign ended.'], { date: '1948-11-02' }),
      ],
      wiki: { zh: '辽沈战役', en: 'Liaoshen campaign' },
    },
    {
      year: 1949, date: '1949-01-10',
      title: { zh: '淮海战役', en: 'The Huaihai campaign' },
      detail: {
        zh: '1948年11月6日，华东野战军和中原野战军发起淮海战役：第一阶段在碾庄圩全歼黄百韬兵团，第二阶段在宿县西南的双堆集围歼黄维兵团，第三阶段在永城东北的陈官庄全歼杜聿明集团。战役于1949年1月10日结束，历时66天，共歼灭国民党军55.5万人。',
        en: 'On 6 November 1948 the East China and Central Plains Field Armies opened the Huaihai campaign. In the first phase they wiped out Huang Baitao\'s army group at Nianzhuang; in the second they surrounded and destroyed Huang Wei\'s army group at Shuangduiji, south-west of Suxian; in the third they annihilated Du Yuming\'s forces at Chenguanzhuang, north-east of Yongcheng. The campaign ended on 10 January 1949 after 66 days, with 555,000 Kuomintang troops destroyed.',
      },
      thrusts: [
        push(0, [[118.4, 34.75], [118.1, 34.45], [117.85, 34.32]]),
        push(0, [[116.3, 33.0], [116.6, 33.25], [116.85, 33.4]]),
        push(0, [[117.2, 33.7], [116.9, 33.85], [116.65, 33.98]]),
      ],
      sites: [
        site('battle', 0, 117.78, 34.3, ['碾庄圩', '华东野战军攻克碾庄圩，全歼黄百韬兵团。'], ['Nianzhuang', 'The East China Field Army took Nianzhuang and wiped out Huang Baitao\'s army group.'], { date: '1948-11-22' }),
        site('battle', 0, 116.9, 33.43, ['双堆集', '中原野战军在华东野战军配合下围歼黄维兵团，俘兵团司令黄维。'], ['Shuangduiji', 'The Central Plains Field Army, aided by the East China army, destroyed Huang Wei\'s army group and captured him.'], { date: '1948-12-15', wiki: { zh: '双堆集战役', en: 'Shuangduiji campaign' } }),
        site('battle', 0, 116.58, 34.01, ['陈官庄', '解放军全歼被围的杜聿明集团，杜聿明被俘，淮海战役结束。'], ['Chenguanzhuang', 'The PLA annihilated Du Yuming\'s encircled forces and captured him, ending the campaign.'], { date: '1949-01-10' }),
      ],
      wiki: { zh: '淮海战役', en: 'Huaihai campaign' },
    },
    {
      year: 1949, date: '1949-01-31',
      title: { zh: '平津战役', en: 'The Pingjin campaign' },
      detail: {
        zh: '1948年11月29日，解放军发起平津战役。12月22日攻克新保安，24日解放张家口；1949年1月14日对天津发起总攻，激战29小时，15日解放天津。1月21日双方达成和平解决北平问题的协议，31日北平和平解放。战役历时64天，歼灭及改编国民党军52.1万人。',
        en: 'On 29 November 1948 the PLA opened the Pingjin campaign. It took Xinbao\'an on 22 December and Zhangjiakou on the 24th; on 14 January 1949 it launched the final assault on Tianjin, which was liberated on the 15th after 29 hours of fighting. An agreement on the peaceful settlement of Beiping was reached on 21 January, and on the 31st Beiping was peacefully liberated. In 64 days some 521,000 Kuomintang troops were destroyed or reorganised.',
      },
      thrusts: [
        push(0, [[119.6, 40.05], [118.4, 39.65], [117.35, 39.22]]),
        push(0, [[114.3, 40.2], [114.9, 40.45], [115.35, 40.44]]),
      ],
      sites: [
        site('capture', 0, 115.41, 40.44, ['新保安', '解放军攻克新保安，全歼国民党军第三十五军。'], ['Xinbao\'an', 'The PLA took Xinbao\'an and destroyed the Kuomintang 35th Army.'], { date: '1948-12-22' }),
        site('capture', 0, 114.88, 40.81, ['张家口', '解放军前一天占领张家口市区，至24日上午围歼守军。'], ['Zhangjiakou', 'The PLA entered the city the day before and finished destroying the garrison by the morning of the 24th.'], { date: '1948-12-24' }),
        site('capture', 0, 117.21, 39.15, ['天津', '激战29小时后解放天津，全歼守军13万人。'], ['Tianjin', 'After 29 hours of fighting Tianjin was liberated and its 130,000 defenders destroyed.'], { date: '1949-01-15', wiki: { zh: '天津攻城战', en: 'Tianjin campaign' } }),
        site('treaty', null, 116.41, 39.9, ['北平', '双方达成和平解决北平问题的协议，北平和平解放。'], ['Beiping', 'An agreement settled the question of Beiping peacefully, and the city was liberated.'], { date: '1949-01-31' }),
      ],
      wiki: { zh: '平津战役', en: 'Pingjin campaign' },
    },
    {
      year: 1949, date: '1949-06-02',
      title: { zh: '渡江战役', en: 'Across the Yangtze' },
      detail: {
        zh: '1949年4月20日夜，解放军中线部队率先渡江，21日夜全线强渡长江，一举突破湖口至江阴间500余公里的长江防线，同日江阴要塞7000余名官兵起义。4月23日南京解放，5月27日上海解放，6月2日攻占崇明岛，渡江战役结束，共歼灭国民党军43万余人。同年10月1日，中华人民共和国成立。',
        en: 'On the night of 20 April 1949 the PLA\'s central group began crossing the Yangtze, and on the night of the 21st the whole line forced the river, breaking through more than 500 km of defences between Hukou and Jiangyin; the same day over 7,000 men of the Jiangyin fortress rose in revolt. Nanjing was liberated on 23 April and Shanghai on 27 May, and the campaign ended with the taking of Chongming Island on 2 June, some 430,000 Kuomintang troops having been destroyed. On 1 October the People\'s Republic of China was founded.',
      },
      front: [[[116.25, 29.75], [116.65, 30.05], [117.05, 30.48], [117.3, 30.68], [117.75, 30.98], [118.0, 31.13], [118.35, 31.36], [118.5, 31.7], [118.75, 32.1], [119.45, 32.24], [119.8, 32.2], [120.27, 31.95]]],
      thrusts: [
        push(0, [[116.85, 30.65], [116.95, 30.25]]),
        push(0, [[117.85, 31.5], [118.0, 31.05], [118.4, 30.8]]),
        push(0, [[119.5, 32.6], [119.6, 31.95], [120.7, 31.45], [121.4, 31.25]]),
        push(0, [[118.95, 32.5], [118.78, 32.08]]),
      ],
      sites: [
        site('crossing', 0, 118.01, 31.11, ['荻港', '解放军在荻港一带渡过长江南下。'], ['Digang', 'The PLA crossed the Yangtze around Digang and pushed south.'], { date: '1949-04-20', wiki: { zh: '渡江战役', en: 'Yangtze River Crossing campaign' } }),
        site('capture', 0, 120.27, 31.91, ['江阴', '江阴要塞7000余名官兵起义，投向中国人民解放军。'], ['Jiangyin', 'Over 7,000 officers and men of the Jiangyin fortress rose in revolt and went over to the PLA.'], { date: '1949-04-21' }),
        site('capture', 0, 118.78, 32.06, ['南京', '解放军从下关挹江门进入南京，南京解放。'], ['Nanjing', 'The PLA entered Nanjing through the Yijiang Gate at Xiaguan, and the city was liberated.'], { date: '1949-04-23' }),
        site('capture', 0, 121.47, 31.23, ['上海', '解放军肃清苏州河以北最后的守军，上海解放。'], ['Shanghai', 'The PLA cleared the last defenders north of Suzhou Creek, and Shanghai was liberated.'], { date: '1949-05-27', wiki: { zh: '上海战役', en: 'Shanghai Campaign' } }),
      ],
      wiki: { zh: '渡江战役', en: 'Yangtze River Crossing campaign' },
    },
  ],
};
