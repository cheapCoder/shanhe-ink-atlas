// 中国人民抗日战争（1931—1945）
// 来源（官方表述为准）：习近平2015年9月3日纪念大会讲话、胡锦涛2005年9月3日纪念大会讲话（外交部网站）；
// 全国人大常委会2014年关于设立抗战胜利纪念日、南京大屠杀死难者国家公祭日的决定（新华社）；2025年设立台湾光复纪念日的决定（新华社）；
// 《台湾问题与新时代中国统一事业》白皮书（2022，中国政府网）；国务院新闻办“中国关键词”（九一八事变、七七事变、正面战场、敌后战场、南京受降）；
// 人民网“抗战大事记”（据《中国抗日战争史》）；《中国共产党简史》；人民日报、新华社、解放军报关于平型关、台儿庄、徐州会战、百团大战、衡阳、湘西会战的报道。
// 维基百科作旁证（条目名见各处 wiki 字段）。各来源日期有出入处取官方大事记：太原11月8日、武汉10月下旬、桂林柳州11月10日；
// 日军占领的多是城市与交通线，敌后又有大片根据地，不画连续战线
import type { Battle } from '../../types.ts';
import { push, site } from './helpers.ts';

export const WAR_OF_RESISTANCE: Battle = {
  id: 'war-of-resistance',
  name: { zh: '中国人民抗日战争', en: 'Chinese People\'s War of Resistance against Japanese Aggression' },
  from: 1931, to: 1945,
  place: { zh: '中国', en: 'China' },
  region: 'china', lineage: 'china',
  sides: [{ name: { zh: '中国军队', en: 'Chinese forces' } }, { name: { zh: '侵华日军', en: 'Japanese invaders' } }],
  sprite: 'cannon',
  summary: {
    zh: '1931年九一八事变是中国人民抗日战争的起点，1937年七七事变后全民族抗战开始。中国国民党和中国共产党领导的抗日军队分别担负正面战场和敌后战场的作战，经过战略防御、战略相持到战略反攻，历经十四年艰苦卓绝的斗争，于1945年取得中国人民抗日战争的伟大胜利。据不完全统计，战争期间中国军民伤亡3500多万人。',
    en: 'The September 18th Incident of 1931 marked the start of the Chinese People\'s War of Resistance against Japanese Aggression, and the July 7th Incident of 1937 began nationwide resistance. The anti-Japanese forces led by the Kuomintang and by the Communist Party of China fought on the frontal battlefields and behind enemy lines respectively, moving from strategic defence through stalemate to counter-offensive, and after fourteen years of arduous struggle won victory in 1945. By incomplete count, more than 35 million Chinese soldiers and civilians were killed or wounded.',
  },
  basis: {
    zh: '这场战争没有连续的战线：日军占领的多是城市与交通线，敌后又有大片抗日根据地，因此图中不画战线，只以进军箭头与战地纪事表示各阶段，箭头途经点为示意。史实、日期与数字以外交部、国务院新闻办、新华社、人民日报等官方发布为准，维基百科为辅；各来源有出入处取官方大事记所记。',
    en: 'There was no continuous front: the Japanese held mostly cities and lines of communication, while large base areas lay behind their lines. So no front is drawn, only marches along schematic paths and the key battles. Facts, dates and figures follow official Chinese sources such as the Ministry of Foreign Affairs, the State Council Information Office, Xinhua and People\'s Daily, with Wikipedia as a secondary source; where sources differ, the official chronology is used.',
  },
  wiki: { zh: '中国抗日战争', en: 'Second Sino-Japanese War' },
  phases: [
    {
      year: 1931, date: '1931-09-18',
      title: { zh: '九一八事变', en: 'The September 18th Incident' },
      detail: {
        zh: '1931年9月18日夜，日本关东军蓄意炸毁沈阳柳条湖附近的南满铁路路轨，栽赃中国军队，随即炮轰北大营，次日侵占沈阳。此后不到半年，东北三省100万平方公里的土地沦陷。九一八事变成为中国人民抗日战争的起点，揭开了世界反法西斯战争的序幕。',
        en: 'On the night of 18 September 1931 Japan\'s Kwantung Army blew up a stretch of the South Manchuria Railway near Liutiaohu outside Shenyang, blamed Chinese troops and shelled the Beidaying barracks, occupying Shenyang the next day. Within six months all three north-eastern provinces, a million square kilometres, had fallen. The incident marked the start of the Chinese People\'s War of Resistance and opened the world anti-fascist war.',
      },
      thrusts: [push(1, [[123.46, 41.83], [124.6, 43.0], [125.32, 43.88], [126.6, 45.75]]), push(1, [[123.46, 41.83], [122.3, 41.5], [121.13, 41.11]])],
      sites: [
        site('battle', 1, 123.46, 41.83, ['柳条湖', '日本关东军炸毁南满铁路路轨，栽赃中国军队，炮轰北大营，次日侵占沈阳。'], ['Liutiaohu', 'The Kwantung Army blew up the railway, blamed Chinese troops, shelled Beidaying and took Shenyang.'], { date: '1931-09-18', event: 'mukden-incident', wiki: { zh: '九一八事变', en: 'Mukden incident' } }),
      ],
      wiki: { zh: '九一八事变', en: 'Mukden incident' },
    },
    {
      year: 1937, date: '1937-11',
      title: { zh: '全民族抗战开始', en: 'Nationwide resistance begins' },
      detail: {
        zh: '1937年7月7日，日军炮轰宛平城，第29军奋起抗战，全民族抗战由此开始。8月13日日军进攻上海，国民政府调集70多万兵力，与9个师团25万日军激战三个月，粉碎了日军“三个月灭亡中国”的企图，11月12日上海沦陷。9月25日，八路军第115师在平型关伏击日军，歼敌1000余人，打破了日军“不可战胜”的神话。',
        en: 'On 7 July 1937 Japanese troops shelled the town of Wanping, the 29th Army fought back, and nationwide resistance began. On 13 August Japan attacked Shanghai; more than 700,000 Chinese troops fought nine Japanese divisions, some 250,000 men, for three months and wrecked Japan\'s plan to subdue China in three months, before Shanghai fell on 12 November. On 25 September the Eighth Route Army\'s 115th Division ambushed the Japanese at Pingxingguan, killing over 1,000 and shattering the myth of Japanese invincibility.',
      },
      thrusts: [
        push(1, [[116.21, 39.85], [115.47, 38.87], [114.5, 38.04]]),
        push(1, [[115.4, 39.75], [114.5, 39.45], [114.0, 39.37]]),
        push(1, [[122.6, 31.7], [121.47, 31.23]], true),
      ],
      sites: [
        site('battle', 1, 116.21, 39.85, ['卢沟桥', '日军炮轰宛平城，第29军奋起抗战，全民族抗战开始。'], ['Lugou Bridge', 'Japanese troops shelled Wanping, the 29th Army fought back, and nationwide resistance began.'], { date: '1937-07-07', event: 'marco-polo-bridge', wiki: { zh: '七七事变', en: 'Marco Polo Bridge incident' } }),
        site('battle', 0, 113.96, 39.35, ['平型关', '八路军第115师伏击日军，歼敌1000余人，击毁汽车100余辆。'], ['Pingxingguan', 'The 115th Division ambushed the Japanese, killing over 1,000 and destroying more than 100 vehicles.'], { date: '1937-09-25', wiki: { zh: '平型关战役', en: 'Battle of Pingxingguan' } }),
        site('battle', 1, 121.47, 31.23, ['上海', '中国军队与日军激战三个月，11月12日上海沦陷。'], ['Shanghai', 'Chinese troops fought the Japanese for three months; Shanghai fell on 12 November.'], { date: '1937-08-13', wiki: { zh: '淞沪会战', en: 'Battle of Shanghai' } }),
      ],
      wiki: { zh: '淞沪会战', en: 'Battle of Shanghai' },
    },
    {
      year: 1938, date: '1938-10',
      title: { zh: '徐州、武汉会战，转入相持', en: 'Xuzhou, Wuhan and stalemate' },
      detail: {
        zh: '1937年11月8日太原失守，12月13日南京沦陷，侵华日军在南京制造了三十多万人惨遭杀戮的大屠杀。1938年春，中国军队在台儿庄歼灭日军1万余人，5月19日徐州失守。10月下旬日军先后占领广州、武汉，此后已无力发动大规模战略进攻，全民族抗战由战略防御阶段转入战略相持阶段。',
        en: 'Taiyuan fell on 8 November 1937 and Nanjing on 13 December, where the Japanese invaders massacred more than 300,000 people. In the spring of 1938 Chinese forces destroyed over 10,000 Japanese troops at Taierzhuang, though Xuzhou fell on 19 May. After taking Guangzhou and Wuhan in late October, Japan could no longer mount large strategic offensives, and the war moved from strategic defence into strategic stalemate.',
      },
      thrusts: [
        push(1, [[118.78, 32.04], [117.9, 33.3], [117.28, 34.15]]),
        push(1, [[117.0, 36.6], [117.4, 35.4], [117.7, 34.62]]),
        push(1, [[118.4, 31.4], [116.0, 29.8], [114.4, 30.5]]),
        push(1, [[114.3, 32.3], [114.3, 30.75]]),
      ],
      sites: [
        site('capture', 1, 118.78, 32.04, ['南京', '侵华日军攻占南京，开始长达四十多天的大屠杀，三十多万人惨遭杀戮。'], ['Nanjing', 'The Japanese invaders took Nanjing and began a massacre of more than forty days that killed over 300,000 people.'], { date: '1937-12-13', event: 'nanjing-massacre', wiki: { zh: '南京大屠杀', en: 'Nanjing Massacre' } }),
        site('battle', 0, 117.74, 34.56, ['台儿庄', '中国军队在台儿庄歼灭日军1万余人，4月7日战役胜利结束。'], ['Taierzhuang', 'Chinese forces destroyed over 10,000 Japanese troops; the battle ended in victory on 7 April.'], { date: '1938-04-07', wiki: { zh: '台儿庄战役', en: 'Battle of Taierzhuang' } }),
        site('capture', 1, 114.32, 30.58, ['武汉', '日军占领武汉三镇，抗战由战略防御阶段转入战略相持阶段。'], ['Wuhan', 'The Japanese occupied Wuhan, and the war moved from strategic defence into stalemate.'], { date: '1938-10', wiki: { zh: '武汉会战', en: 'Battle of Wuhan' } }),
      ],
      wiki: { zh: '武汉会战', en: 'Battle of Wuhan' },
    },
    {
      year: 1940, date: '1940-12',
      title: { zh: '敌后战场与百团大战', en: 'Behind enemy lines' },
      detail: {
        zh: '中国共产党领导的八路军、新四军等在日军占领区内开展游击战争，组织抗日政权，到1940年底在华北、华中、华南创建了16块抗日民主根据地。1940年8月20日夜，八路军发起百团大战，先后参战的有105个团20余万人，至12月初共作战1824次，毙伤日伪军2.5万余人，破坏铁路470余公里。',
        en: 'The Eighth Route Army, the New Fourth Army and other forces led by the Communist Party of China waged guerrilla war in Japanese-occupied areas and set up anti-Japanese governments; by the end of 1940 there were 16 base areas in north, central and south China. On the night of 20 August 1940 the Eighth Route Army opened the Hundred Regiments Offensive, with 105 regiments, over 200,000 men; by early December it had fought 1,824 engagements, killed or wounded over 25,000 Japanese and puppet troops and wrecked more than 470 km of railway.',
      },
      thrusts: [push(0, [[113.6, 38.55], [113.62, 38.0]]), push(0, [[113.4, 37.3], [113.5, 37.8]]), push(0, [[114.2, 37.5], [113.95, 37.9]])],
      sites: [
        site('battle', 0, 113.6, 37.9, ['正太铁路', '八路军发起百团大战，首战即在正太铁路沿线打响，破坏铁路470余公里。'], ['Zhengtai Railway', 'The offensive opened along the Zhengtai Railway; more than 470 km of track were wrecked.'], { date: '1940-08-20', wiki: { zh: '百团大战', en: 'Hundred Regiments Offensive' } }),
      ],
      wiki: { zh: '百团大战', en: 'Hundred Regiments Offensive' },
    },
    {
      year: 1944, date: '1944-12',
      title: { zh: '豫湘桂战役', en: 'Operation Ichi-Go' },
      detail: {
        zh: '1944年4月起，日军发动打通大陆交通线的“一号作战”，正面战场接连失利：5月25日洛阳失陷，6月18日长沙失陷；衡阳守军第10军1.7万人抗击10万日军47昼夜，8月8日衡阳失守；11月10日桂林、柳州失陷。至1944年底至1945年初，日军打通大陆交通线。与此同时，敌后抗日武装已开始局部反攻。',
        en: 'From April 1944 Japan launched Operation Ichi-Go to open a land corridor through China, and the frontal battlefields suffered defeat after defeat: Luoyang fell on 25 May and Changsha on 18 June; at Hengyang the 17,000 men of the 10th Army held off 100,000 Japanese for 47 days before the city fell on 8 August; Guilin and Liuzhou fell on 10 November. By the turn of 1945 the corridor was open. Behind enemy lines, meanwhile, local counter-offensives had begun.',
      },
      thrusts: [
        push(1, [[114.3, 34.9], [113.4, 34.7], [112.5, 34.62]]),
        push(1, [[113.1, 29.4], [112.97, 28.3], [112.6, 27.0]]),
        push(1, [[112.5, 26.8], [111.2, 25.9], [110.2, 25.3], [109.5, 24.4]]),
      ],
      sites: [
        site('capture', 1, 112.97, 28.2, ['长沙', '长衡会战中，日军于6月18日占领长沙，继续南下衡阳。'], ['Changsha', 'In the Changsha–Hengyang campaign the Japanese took Changsha on 18 June and pressed on to Hengyang.'], { date: '1944-06-18', wiki: { zh: '第四次长沙会战', en: 'Battle of Changsha (1944)' } }),
        site('siege', 1, 112.57, 26.89, ['衡阳', '第10军1.7万人抗击10万日军47昼夜，8月8日衡阳失守。'], ['Hengyang', 'The 17,000 men of the 10th Army held off 100,000 Japanese for 47 days; the city fell on 8 August.'], { date: '1944-08-08', wiki: { zh: '衡阳保卫战', en: 'Battle of Hengyang' } }),
        site('capture', 1, 110.18, 25.23, ['桂林', '日军占领桂林、柳州，此后打通大陆交通线。'], ['Guilin', 'The Japanese took Guilin and Liuzhou and went on to open their land corridor.'], { date: '1944-11-10', wiki: { zh: '桂柳会战', en: 'Battle of Guilin–Liuzhou' } }),
      ],
      wiki: { zh: '豫湘桂会战', en: 'Operation Ichi-Go' },
    },
    {
      year: 1945, date: '1945-10-25',
      title: { zh: '抗战胜利，台湾光复', en: 'Victory and the restoration of Taiwan' },
      detail: {
        zh: '1945年4月至6月，中国军队在湘西会战中击退日军。8月中旬，八路军、新四军等展开大反攻；15日日本宣布无条件投降，21日侵华日军代表在湖南芷江签署投降备忘录，9月2日日本签署投降书，次日后来定为中国人民抗日战争胜利纪念日。9月9日中国战区受降仪式在南京举行，10月25日台湾光复，重回祖国怀抱。',
        en: 'From April to June 1945 Chinese forces drove back the Japanese in western Hunan. In mid-August the Eighth Route Army, the New Fourth Army and other forces launched a general counter-offensive; on the 15th Japan announced its unconditional surrender, and on the 21st a Japanese envoy signed a surrender memorandum at Zhijiang in Hunan. Japan signed the instrument of surrender on 2 September, and the next day became Victory Day of the War of Resistance. The China Theatre surrender ceremony was held in Nanjing on 9 September, and on 25 October Taiwan was restored to China.',
      },
      thrusts: [push(0, [[110.4, 27.2], [111.3, 27.35]])],
      sites: [
        site('treaty', null, 109.72, 27.45, ['芷江', '侵华日军副总参谋长今井武夫在芷江签署投降备忘录，这是日军在华投降的第一份官方文件。'], ['Zhijiang', 'Imai Takeo signed a surrender memorandum here, the first official document of Japan\'s surrender in China.'], { date: '1945-08-21', wiki: { zh: '芷江受降', en: '1945 Zhijiang surrender ceremony' } }),
        site('treaty', null, 118.78, 32.04, ['南京', '中国战区受降仪式在南京举行，侵华日军总司令冈村宁次在投降书上签字。'], ['Nanjing', 'At the China Theatre surrender ceremony, the Japanese commander-in-chief Okamura Yasuji signed the surrender.'], { date: '1945-09-09', wiki: { zh: '第二次世界大战中国战区受降仪式', en: 'Surrender ceremony of the Second Sino-Japanese War' } }),
        site('treaty', null, 121.51, 25.04, ['台北', '中国战区台湾省受降仪式在台北举行，中国政府恢复对台湾行使主权。'], ['Taipei', 'The surrender ceremony for Taiwan Province was held in Taipei, and China resumed the exercise of sovereignty over Taiwan.'], { date: '1945-10-25' }),
      ],
      wiki: { zh: '第二次世界大战中国战区受降仪式', en: 'Surrender ceremony of the Second Sino-Japanese War' },
    },
  ],
};
