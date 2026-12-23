// 赤壁之战（208—209），自曹操南征荆州至三分荆州
// 来源：《三国志》卷1武帝纪（及裴注引《山阳公载记》《孙盛异同评》）、卷9曹仁传、卷32先主传、卷35诸葛亮传、卷36张飞传与赵云传、
// 卷47吴主传、卷54周瑜传与鲁肃传（及裴注引《江表传》）、卷55黄盖传；《资治通鉴》卷65、66（维基文库）。
// 维基百科「赤壁之战」「长坂坡之战」「华容道」及英文 Battle of Red Cliffs 作旁证。地点坐标取今地（Wikidata），汉代城邑与郡治为近似位置；
// 史书月份为农历，故阶段不标公历月日。赤壁地望取主流的今赤壁市西北说；华容道、巴丘、汉津地望有争议，路线为示意。
// 不取《三国演义》情节：八十三万、舌战群儒、蒋干盗书、草船借箭、苦肉计、连环计、借东风、华容道义释曹操等
import type { Battle } from '../../types.ts';
import { push, site } from './helpers.ts';

export const RED_CLIFFS: Battle = {
  id: 'red-cliffs',
  name: { zh: '赤壁之战', en: 'Battle of Red Cliffs' },
  from: 208, to: 209,
  place: { zh: '荆州（今湖北、湖南）', en: 'Jing Province (now Hubei and Hunan)' },
  region: 'china', lineage: 'china',
  sides: [{ name: { zh: '孙权、刘备', en: 'Sun–Liu allies' } }, { name: { zh: '曹操', en: 'Cao Cao' } }],
  sprite: 'fire',
  summary: {
    zh: '东汉建安十三年（208年），曹操南征荆州，刘表之子刘琮投降，刘备南撤至夏口。孙权与刘备联合，派周瑜等率水军与刘备合力抗曹，当年冬天在长江赤壁一带以火攻大破曹军，曹操北还。此后曹操、孙权、刘备三分荆州，三国鼎立之势初现。',
    en: 'In 208 CE, the thirteenth year of the Jian\'an era, Cao Cao marched south into Jing Province. Liu Biao\'s son Liu Cong surrendered and Liu Bei fell back to Xiakou. Sun Quan allied with Liu Bei and sent Zhou Yu and others with a fleet; that winter, at the Red Cliffs on the Yangtze, they routed Cao Cao\'s army with fire, and Cao Cao withdrew north. Jing Province was then divided among Cao Cao, Sun Quan and Liu Bei, the first outline of the Three Kingdoms.',
  },
  basis: {
    zh: '这场战役以行军与水战为主，图中不画战线，只画进军路线，途经点为示意；史书月份为农历。史实只取《三国志》《资治通鉴》所载，不取《三国演义》的虚构情节，如舌战群儒、草船借箭、借东风、华容道义释曹操等。赤壁地望有嘉鱼、蒲圻等多种说法，今主流意见在今湖北赤壁市西北，图中从之；汉代城邑与郡治取今地近似位置。',
    en: 'This was a campaign of marches and river warfare, so no front is drawn, only routes along schematic paths; months are those of the Chinese calendar. Only what the Records of the Three Kingdoms and the Zizhi Tongjian record is used, not the inventions of the novel Romance of the Three Kingdoms, such as borrowing arrows with straw boats, summoning the east wind or Guan Yu sparing Cao Cao on the Huarong road. The site of the Red Cliffs is disputed; the map follows the prevailing view, north-west of modern Chibi in Hubei. Han towns and commandery seats are placed at their approximate modern locations.',
  },
  wiki: { zh: '赤壁之战', en: 'Battle of Red Cliffs' },
  phases: [
    {
      year: 208,
      title: { zh: '曹操南征', en: 'Cao Cao marches south' },
      detail: {
        zh: '建安十三年正月，曹操回到邺城，开凿玄武池操练水军。七月，曹操南征荆州牧刘表。八月刘表去世，其子刘琮继位，驻守襄阳，刘备驻樊城。九月曹操到新野，刘琮举州投降，刘备向南撤走。',
        en: 'In the first month of 208 Cao Cao returned to Ye and dug the Xuanwu Pool to train a navy. In the seventh month he marched south against Liu Biao, governor of Jing Province. Liu Biao died in the eighth month and his son Liu Cong succeeded him at Xiangyang, while Liu Bei held Fancheng. When Cao Cao reached Xinye in the ninth month, Liu Cong surrendered the whole province and Liu Bei fled south.',
      },
      thrusts: [push(1, [[113.82, 34.02], [112.53, 33.01], [112.36, 32.52]])],
      sites: [
        site('capture', 1, 112.15, 32.07, ['襄阳', '刘表之子刘琮驻守襄阳，曹操到新野时，刘琮举州投降。'], ['Xiangyang', 'Liu Biao\'s son Liu Cong held Xiangyang; when Cao Cao reached Xinye he surrendered the province.'], { wiki: { zh: '刘琮 (刘表之子)', en: 'Liu Cong (Han dynasty)' } }),
      ],
    },
    {
      year: 208,
      title: { zh: '当阳长坂', en: 'Changban' },
      detail: {
        zh: '刘备南撤，到当阳时随行百姓十余万、辎重数千辆，日行十余里，另派关羽率船数百艘走水路。曹操怕刘备先占江陵，亲率精骑五千急追，一日一夜行三百余里，在当阳长坂追上。刘备弃妻子与数十骑逃走，张飞据水断桥，赵云保护幼子与甘夫人脱险。刘备斜趋汉津，与关羽船队会合，又遇刘琦所部万余人，一同到达夏口。',
        en: 'Liu Bei retreated south with over 100,000 people and thousands of carts, barely ten li a day, while Guan Yu went by water with several hundred boats. Fearing Liu Bei would seize Jiangling, Cao Cao pursued with 5,000 horsemen, over 300 li in a day and a night, and caught him at Changban. Liu Bei fled with a few dozen riders; Zhang Fei held the crossing and Zhao Yun saved his infant son and Lady Gan. Liu Bei then met Guan Yu\'s boats and Liu Qi\'s 10,000 men and reached Xiakou.',
      },
      thrusts: [
        push(0, [[112.1, 32.0], [111.9, 31.5], [111.79, 30.9]]),
        push(1, [[112.2, 32.0], [112.12, 31.4], [111.88, 30.9]]),
        push(0, [[111.79, 30.83], [112.25, 30.78], [112.62, 30.74]]),
        push(0, [[112.13, 31.98], [112.27, 31.6], [112.55, 31.15], [112.65, 30.8]], true),
        push(0, [[112.65, 30.72], [112.95, 30.42], [113.45, 30.36], [113.85, 30.6], [114.2, 30.58]], true),
      ],
      sites: [
        site('battle', 1, 111.79, 30.83, ['长坂', '曹操精骑追及刘备，刘备弃妻子逃走，张飞据水断桥，赵云保护幼子与甘夫人脱险。'], ['Changban', 'Cao Cao\'s horsemen caught Liu Bei, who fled; Zhang Fei held the crossing and Zhao Yun saved the infant heir and Lady Gan.'], { wiki: { zh: '长坂坡之战', en: 'Battle of Changban' } }),
        site('junction', 0, 114.27, 30.58, ['夏口', '刘备与关羽船队会合，又遇刘琦所部万余人，一同到达夏口。'], ['Xiakou', 'Liu Bei met Guan Yu\'s boats and Liu Qi\'s 10,000 men and reached Xiakou.']),
      ],
      wiki: { zh: '长坂坡之战', en: 'Battle of Changban' },
    },
    {
      year: 208,
      title: { zh: '孙刘联合', en: 'Sun and Liu join forces' },
      detail: {
        zh: '曹操进军占领储有军资的江陵，得到刘表的水军，下令荆州吏民与之更始，并致书孙权，号称“治水军八十万众”。诸葛亮奉命到柴桑求见孙权，鲁肃也力劝孙权抗曹。孙权于是派周瑜、程普为左右督，率水军约三万，与刘备合力迎击曹操。',
        en: 'Cao Cao took Jiangling with its stores, gained Liu Biao\'s navy and offered the people of the province a fresh start. He wrote to Sun Quan that he had "800,000 men in his navy". Zhuge Liang went to Chaisang to seek Sun Quan\'s help, and Lu Su urged resistance as well. Sun Quan sent Zhou Yu and Cheng Pu as joint commanders with a fleet of about 30,000 men to fight Cao Cao alongside Liu Bei.',
      },
      thrusts: [push(1, [[111.79, 30.83], [112.0, 30.6], [112.2, 30.4]]), push(0, [[115.8, 29.68], [115.5, 29.86], [115.05, 30.2], [114.6, 30.48]], true)],
      sites: [
        site('capture', 1, 112.21, 30.35, ['江陵', '曹操占领储有军资的江陵，下令荆州吏民与之更始。'], ['Jiangling', 'Cao Cao took Jiangling with its stores and offered the province a fresh start.']),
        site('junction', 0, 115.8, 29.61, ['柴桑', '诸葛亮到柴桑说孙权，孙权派周瑜、程普率水军约三万与刘备合力抗曹。'], ['Chaisang', 'Zhuge Liang won over Sun Quan here, who sent Zhou Yu and Cheng Pu with some 30,000 men.'], { wiki: { zh: '周瑜', en: 'Zhou Yu' } }),
      ],
    },
    {
      year: 208,
      title: { zh: '火烧赤壁', en: 'Fire at the Red Cliffs' },
      detail: {
        zh: '冬，曹操从江陵顺江东下，与孙刘联军遇于赤壁。曹军已有疾疫，初战不利，退到江北，与南岸的周瑜军隔江对峙。黄盖见曹军战船首尾相接，献火攻之策，以蒙冲斗舰数十艘满载柴草、灌以膏油，先遣人诈降，近前同时放火。时风势猛烈，大火延烧到岸上营寨，曹军人马烧死、溺死者甚众，大败。孙权又亲自率军围攻合肥，牵制曹军。',
        en: 'In winter Cao Cao sailed down the Yangtze and met the allies at the Red Cliffs. Sickness was already rife in his army; worsted in the first clash, he fell back to the north bank. Seeing his ships lying bow to stern, Huang Gai proposed fire: he filled dozens of warships with oil-soaked brushwood, feigned a defection and set them alight as they closed in. A strong wind drove the flames into the camps on shore, and great numbers of men and horses burned or drowned. Sun Quan meanwhile besieged Hefei to tie down Cao Cao\'s forces.',
      },
      thrusts: [
        push(1, [[112.21, 30.3], [112.45, 29.75], [112.9, 29.8], [113.15, 29.5], [113.45, 29.75], [113.57, 29.9]], true),
        push(0, [[114.6, 30.45], [114.27, 30.5], [114.0, 30.2], [113.85, 29.98], [113.68, 29.88]], true),
        push(0, [[116.9, 31.2], [117.22, 31.75]]),
      ],
      sites: [
        site('battle', 0, 113.62, 29.87, ['赤壁', '黄盖以数十艘战船满载柴草诈降，乘风放火，延烧曹军岸上营寨，曹军大败。'], ['Red Cliffs', 'Huang Gai sent in dozens of fire ships under a false surrender; the wind spread the flames to the shore camps and Cao Cao was routed.'], { event: 'battle-of-red-cliffs', wiki: { zh: '赤壁之战', en: 'Battle of Red Cliffs' } }),
        site('siege', 0, 117.28, 31.86, ['合肥', '孙权亲自率军围攻合肥，牵制曹军。'], ['Hefei', 'Sun Quan besieged Hefei in person to tie down Cao Cao\'s forces.']),
      ],
      wiki: { zh: '黄盖', en: 'Huang Gai' },
    },
    {
      year: 208,
      title: { zh: '华容道北撤', en: 'Retreat by the Huarong road' },
      detail: {
        zh: '曹操烧掉余下的船只撤退，从华容道步行回江陵，道路泥泞，只得让体弱的士兵背草填路，骑兵才能通过，许多士兵被人马践踏、陷入泥中而死。孙刘联军水陆并进追到南郡，曹军又遭疾疫，死者甚众。曹操留曹仁、徐晃守江陵，乐进守襄阳，引军北还。周瑜派甘宁占据夷陵，与曹仁在江陵相持一年多。',
        en: 'Cao Cao burned his remaining ships and retreated on foot by the Huarong road. In the deep mud his weakest soldiers had to carry brushwood to fill the way for the cavalry, and many were trampled into the mire. The allies pursued by land and water into Nan Commandery, and sickness killed many more of Cao Cao\'s men. Leaving Cao Ren and Xu Huang at Jiangling and Yue Jin at Xiangyang, Cao Cao went back north. Zhou Yu sent Gan Ning to seize Yiling and faced Cao Ren at Jiangling for more than a year.',
      },
      thrusts: [
        push(1, [[113.55, 29.95], [113.2, 29.88], [112.9, 29.85], [112.5, 30.1], [112.27, 30.32]]),
        push(1, [[112.2, 30.45], [112.05, 31.3], [112.12, 31.95]]),
        push(0, [[113.62, 30.0], [113.2, 30.12], [112.8, 30.22], [112.38, 30.33]]),
      ],
      sites: [
        site('siege', 0, 112.21, 30.35, ['江陵', '周瑜与曹仁相持一年多，双方杀伤甚众，209年曹仁弃城而走。'], ['Jiangling', 'Zhou Yu and Cao Ren faced each other for over a year with heavy losses; in 209 Cao Ren abandoned the city.'], { wiki: { zh: '江陵之战 (208年)', en: 'Battle of Jiangling (208)' } }),
        site('capture', 0, 111.32, 30.78, ['夷陵', '周瑜派甘宁率军先行占据夷陵。'], ['Yiling', 'Zhou Yu sent Gan Ning ahead to seize Yiling.'], { wiki: { zh: '夷陵之战 (208年)', en: 'Battle of Yiling (208)' } }),
      ],
    },
    {
      year: 209,
      title: { zh: '三分荆州', en: 'Jing Province divided' },
      detail: {
        zh: '刘备上表推举刘琦为荆州刺史，随即南征江南四郡，武陵太守金旋、长沙太守韩玄、桂阳太守赵范、零陵太守刘度先后投降。建安十四年，曹仁弃江陵而去；刘琦病死，刘备被推为荆州牧，治所设在公安。曹操、孙权、刘备三分荆州，三国鼎立之势初现。',
        en: 'Liu Bei had Liu Qi named inspector of Jing Province and marched south against the four commanderies beyond the Yangtze; the governors of Wuling, Changsha, Guiyang and Lingling, Jin Xuan, Han Xuan, Zhao Fan and Liu Du, all surrendered. In 209 Cao Ren abandoned Jiangling. When Liu Qi died of illness, Liu Bei was acclaimed governor of Jing Province, with his seat at Gong\'an. Jing Province was now divided among Cao Cao, Sun Quan and Liu Bei, the first outline of the Three Kingdoms.',
      },
      thrusts: [
        push(0, [[112.1, 29.95], [111.9, 29.45], [111.72, 29.12]]),
        push(0, [[112.4, 29.85], [112.8, 29.0], [112.95, 28.3]]),
        push(0, [[112.9, 28.05], [112.5, 27.2], [111.7, 26.32]]),
        push(0, [[113.05, 28.05], [113.15, 27.0], [113.04, 25.92]]),
      ],
      sites: [
        site('capture', 0, 111.68, 29.04, ['武陵', '武陵太守金旋向刘备投降。'], ['Wuling', 'Jin Xuan, governor of Wuling, surrendered to Liu Bei.']),
        site('capture', 0, 112.97, 28.2, ['长沙', '长沙太守韩玄向刘备投降。'], ['Changsha', 'Han Xuan, governor of Changsha, surrendered to Liu Bei.']),
        site('capture', 0, 111.62, 26.22, ['零陵', '零陵太守刘度向刘备投降。'], ['Lingling', 'Liu Du, governor of Lingling, surrendered to Liu Bei.']),
        site('capture', 0, 113.03, 25.8, ['桂阳', '桂阳太守赵范向刘备投降。'], ['Guiyang', 'Zhao Fan, governor of Guiyang, surrendered to Liu Bei.']),
      ],
    },
  ],
};
