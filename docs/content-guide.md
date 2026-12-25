# 内容撰写指南 · Content Guide

大事（`src/data/events/`）、人物行迹（`src/data/figures/`）、战役（`src/data/battles/`）、名城（`src/data/cities/`）、君主年表（`src/data/rulers/`）与古道（`src/data/corridors/`）是本项目最欢迎贡献的部分。所有内容**中英双语写在同一处**，新增或修改条目时两种语言一并提供。

English summary: events live in `src/data/events/*.ts`, figures and their journeys in `src/data/figures/*.ts`, wars and their shifting front lines in `src/data/battles/*.ts`, cities in `src/data/cities/*.ts`, rulers and era names in `src/data/rulers/*.ts`, roads, sea routes, walls, canals and railways in `src/data/corridors/*.ts`. Every text field is `{ zh, en }`; add both languages together, then run `npm run data:lint`.

## 通用约定

- **年份**：整数，公元前为负数（公元前 221 年写 `-221`），没有公元 0 年。范围 `-3200`—`2025`（名城的始建之年可以更早）。
- **坐标**：`[经度, 纬度]`，东经、北纬为正，保留 2—4 位小数；古地名取遗址或今城市位置。
- **双语文案** `{ zh, en }`：
  - `zh`：简体中文，全角标点，平实的百科语气，数字用阿拉伯数字。
  - `en`：平实的英文百科语气，**只用半角标点，不出现汉字**；中国人名地名用通行拼法（Chang'an、Sima Qian），其他专名用英语通行写法。
  - 两种语言内容对应，但不必逐字直译，以各自读来自然为准。
- **只写可靠的史实**：年代、地点、人物、数字以维基百科等通行资料为准；传说要点明是传说（“相传”/“according to tradition”）；拿不准的细节宁可不写，不要编造精确的日期和数字。
- **语气中立**：陈述事实与影响，不作褒贬评论。
- **地名与措辞**：涉及中国领土与历史的，以中国政府发布的文件为准，见下。
- 数据文件只用可擦除的 TypeScript 语法，`import` 带 `.ts` 后缀（数据脚本由 Node 直接加载）。

## 地名与措辞

涉及中国领土与历史的写法，中英文都以中国政府白皮书、外交部和《公开地图内容表示规范》为准。下表里的不当写法 `npm run data:lint` 会报错（规则在 `scripts/lib/terms.mjs`）；`wiki` 条目名照录维基，不受此限。

| 对象 | 中文 | English |
| --- | --- | --- |
| 西藏（当代与元明清） | 西藏 | Xizang（藏族、藏语、藏传佛教仍作 Tibetan） |
| 7—9 世纪的吐蕃 | 吐蕃 | Tubo |
| 藏南 | 藏南地区 | Zangnan |
| 台湾，1624—1662 年 | 荷兰殖民者侵占台湾（南部）、郑成功收复台湾 | recovered Taiwan |
| 台湾，1895—1945 年 | 日本侵占台湾；1945 年台湾光复、中国收复台湾（两种写法均可） | occupied by Japan; the restoration of Taiwan, China recovered Taiwan |
| 台湾、香港、澳门并提各国时 | 国家和地区 | countries and regions |
| 大陆 | 大陆、祖国大陆 | the (Chinese) mainland |
| 钓鱼岛、南海诸岛 | 钓鱼岛及其附属岛屿、南沙群岛、西沙群岛、中沙群岛、东沙群岛、黄岩岛、曾母暗沙 | Diaoyu Dao, Nansha / Xisha / Zhongsha / Dongsha Islands, Huangyan Dao, Zengmu Ansha |
| 香港、澳门 | 恢复行使主权、回归 | resumed the exercise of sovereignty; return to China; Macao |
| 珠峰 | 珠穆朗玛峰 | Mount Qomolangma (Everest) |
| 九一八 | 九一八事变、伪满洲国 | September 18 Incident; the puppet state of Manchukuo |
| 近代被迫签订的条约 | 不平等的《……条约》 | the unequal Treaty of … |
| 俄罗斯远东旧地 | 库页岛、海参崴、尼布楚等括注今名 | add the present name in brackets |
| 克什米尔 | 印巴争议地区 | disputed between India and Pakistan |

“台湾光复”的依据是全国人大常委会 2025 年 10 月 24 日关于设立台湾光复纪念日的决定。

历史上的边疆民族政权、地方政权写明“地方政权”“受册封”等史实关系，不写成与中国对立的“外国”。

## 大事 `HistoryEvent`

```ts
{
  id: 'battle-of-gaugamela',                    // 小写连字符，全局唯一，定下后不再改
  title: { zh: '高加米拉战役', en: 'Battle of Gaugamela' },
  year: -331, date: '-331-10-01',               // date 可省；只在日期确凿时写（1582 年以前为儒略历）
  // endYear: 1433,                             // 持续多年的事件可写终止年
  // approx: true,                              // 年代为约数
  place: { zh: '高加米拉（今伊拉克埃尔比勒附近）', en: 'Gaugamela (near Erbil, Iraq)' },
  coord: [43.25, 36.57],
  category: 'war',                              // war politics culture science religion exploration disaster economy
  sprite: 'horse',                              // 见下
  importance: 3,                                // 见下
  summary: {
    zh: '马其顿国王亚历山大在高加米拉击败大流士三世统率的波斯大军，波斯阿契美尼德王朝随之崩溃。此后亚历山大一路东进至印度河流域，建立起横跨欧、亚、非三洲的帝国。',
    en: 'Alexander of Macedon defeated the Persian army of Darius III at Gaugamela, and the Achaemenid Empire collapsed in its wake. Alexander pressed on as far as the Indus valley, creating an empire that spanned Europe, Asia and Africa.',
  },
  figures: ['alexander'],                       // 可省：直接相关的人物 id（须是本项目收录的人物）
  // lineage: 'china',                          // 可省：所属国家谱系，见下
  // zoom: 4,                                   // 可省：停驻时的镜头倍数（3—5，默认 3.2；地点密集处取大些）
  wiki: { zh: '高加米拉战役', en: 'Battle of Gaugamela' },   // 中、英文维基百科条目名（配图与出处由此抓取）
}
```

- `summary`：zh 70—150 字，en 40—90 词。写清“发生了什么、为什么重要”，尽量带一两个具体的数字或细节。
- `importance`：
  - `3` 改变世界或一个大文明格局的转折点（导览“精要”档会停驻，全库约占一成）；
  - `2` 重要的大事（约五成）；
  - `1` 值得一记的事件（约四成）。
- `sprite`（水墨小动画，选最贴切的一个）：`battle` 交战 · `horse` 骑兵远征 · `cannon` 火炮与近代战争 · `fire` 焚毁、起义、动乱 · `mushroom` 核爆 · `ship` 中式帆船 · `galley` 古代与中世纪的桨帆船 · `galleon` 大航海以来的三桅帆船 · `steamer` 轮船 · `airship` 飞艇 · `plane` 飞机 · `camel` 商旅、沙漠 · `walker` 行脚、长征 · `rocket` 航天 · `seal` 开国、立制 · `crown` 加冕、帝国 · `flag` 独立、革命、建政 · `scroll` 典籍、条约、思想 · `printing` 印刷、出版 · `temple` 宗教与纪念性建筑 · `pyramid` 金字塔与巨石建筑 · `wall` 城墙、长城、柏林墙 · `wreath` 竞技、庆典、和平 · `steam` 工业、经济、技术 · `atom` 现代科学 · `plague` 瘟疫 · `volcano` 天灾
- `lineage`（事件属于某国历史时填写，时间轴据此切换到该国纪年，国别导览也由此汇集）：取 `src/data/lineages.ts` 里的 id，现有 `china` `mongol` `korea` `japan` `india` `vietnam` `khmer` `thailand` `indonesia` `mesopotamia` `persia` `arab` `ottoman` `greece` `rome` `britain` `france` `germany` `italy` `spain` `portugal` `netherlands` `austria` `poland` `sweden` `russia` `egypt` `ethiopia` `mali` `usa` `mexico` `peru` `brazil`

## 人物 `Figure`

```ts
{
  id: 'confucius',
  name: { zh: '孔子', en: 'Confucius' },
  birth: -551, death: -479,                      // approx: true 表示生卒年为约数
  title: { zh: '思想家、教育家', en: 'Philosopher and teacher' },
  region: 'china',                               // china east-asia south-asia central-asia west-asia europe africa americas
  lineage: 'china',                              // 可省：所属国家谱系（同上表），时间轴据此显示该国纪年
  sprite: 'walker',                              // 沿路线行进的小动画：walker horse camel ship 等
  summary: { zh: '……', en: '……' },               // zh 90—200 字，en 55—120 词
  route: [ /* 见下 */ ],
  wiki: { zh: '孔子', en: 'Confucius' },
}
```

### 行迹站点

每个站点用 `w(年份, 经度, 纬度, 中文文案, 英文文案, 附加项)` 写成，文案依次是 **地点、一句话标题、三四句讲解**：

```ts
w(-497, 115.03, 35.76,
  ['帝丘（卫国都城，今河南濮阳）', '离鲁适卫，开始周游列国', '鲁国君臣沉迷齐国所赠的女乐，孔子失望之下带着弟子离开鲁国，先到卫国。此后十四年间，他辗转卫、宋、陈、蔡等国游说诸侯，始终未获重用。'],
  ['Diqiu (capital of Wey, now Puyang, Henan)', 'Leaves Lu and begins his wanderings', 'Disillusioned with a court distracted by gifts from Qi, Confucius left Lu with his disciples and went first to Wey. For the next fourteen years he travelled among the states seeking a ruler who would put his teachings into practice.'],
  { wiki: { zh: '濮阳市', en: 'Puyang' } }),
```

- **地点**：zh 写“古地名（今地名）”，en 写 `Ancient name (now Modern place)`；今地名明确时可只写一个。
- **一句话标题**：zh 不超过 18 字，en 不超过 10 个词，说清这一站发生了什么。
- **讲解**：zh 80—150 字，en 45—85 词。写这一站的经过和意义，再带一两个具体的细节或后续影响（遗址现状、相关人物、数字）；不要重复标题。
- 站点按时间先后排列，年份不递减；第一站是出生，最后一站通常是去世。
- **数量**：依人物生平而定，一般 15—25 站。优先写“人到了哪里、在那里做了什么”的关键节点，宁缺毋滥；长期停留在一地的人物不必硬凑，同一地点的不同阶段可以写成多站。
- **附加项**（都可省）：
  - `sea: true`：这一站是走海路到达的。画线时按底图分辨海陆：海上画花青虚线，头尾的陆路仍画墨线。写完可用 `node scripts/sea_routes.mjs <人物 id>` 检查航线有没有横穿陆地。
  - `air: true`：乘飞机或飞艇到达（画成一线细点）。
  - `via: [[经度, 纬度], …]`：途经的中间点，用来让路线绕开陆地或沿实际路径行进，不标注地名。
  - `event: '<大事 id>'`：这一站就是某则大事（如亚历山大的“高加米拉”站对应 `battle-of-gaugamela`）。详情卡会沿用该大事的配图并提供跳转。
  - `wiki: { zh, en }`：这一站配图所依据的维基百科条目（遗址、建筑、战役、名画等最能代表这一站的条目）。尽量每站都填，挑不出贴切的条目就不填；条目名须是确实存在的条目。

## 战役 `Battle`

战役与战线变迁写在 `src/data/battles/`，一场战役一个文件，在 `index.ts` 里登记。战役按阶段展开：每个阶段有一条**战线**（该阶段结束时双方的接触线）、若干**攻势**箭头和几处**战地纪事**。

```ts
// 来源：战线依据维基百科「朝鲜战争」「釜山环形防御圈」等条目所附地图与正文
export const KOREAN_WAR: Battle = {
  id: 'korean-war',                              // 小写连字符，全局唯一；可与同名大事的 id 相同
  name: { zh: '朝鲜战争', en: 'Korean War' },
  from: 1950, to: 1953,
  place: { zh: '朝鲜半岛', en: 'Korean Peninsula' },
  region: 'east-asia',                           // 同人物的 region
  lineage: 'china',                              // 可省：时间轴据此显示该国纪年
  sides: [{ name: { zh: '中朝方面', en: 'China and the DPRK' } }, { name: { zh: '“联合国军”', en: 'UN Command' } }],
  summary: { zh: '……', en: '……' },               // zh 90—200 字，en 55—120 词
  sprite: 'cannon',
  basis: { zh: '……', en: '……' },                 // 战线依据：参照了哪些资料、如何取舍、精度如何
  event: 'korean-war',                           // 可省：纪事中对应的大事
  phases: [ /* 见下 */ ],
  wiki: { zh: '朝鲜战争', en: 'Korean War' },
};
```

### 战局阶段

```ts
{
  year: 1950, date: '1950-09',                   // date 写到月或日，只写可考的
  title: { zh: '仁川登陆', en: 'The Incheon landing' },   // zh 不超过 18 字，en 不超过 10 词
  detail: { zh: '……', en: '……' },               // zh 45—170 字，en 25—100 词：这一阶段的经过与意义
  front: [[[126.6, 37.7], [127.2, 38.0], …]],    // 这一阶段结束时的战线，可分几段
  thrusts: [push(1, [[129.04, 35.1], [130.3, 36.5], [126.62, 37.47]], true)],
  sites: [site('landing', 1, 126.62, 37.47, ['仁川', '……'], ['Incheon', '……'], { date: '1950-09-15', wiki: { zh: '仁川登陆战', en: 'Battle of Inchon' } })],
  wiki: { zh: '仁川登陆战', en: 'Battle of Inchon' },      // 可省：这一阶段的配图与延伸阅读
}
```

- **交战双方**：`sides[0]` 是甲方，在地图上用朱色；`sides[1]` 是乙方，用花青。中外说法不一时，名称与叙述以中国立场为准（见 CLAUDE.md）。
- **战线**：`[经度, 纬度]` 点列，沿记录方向的**左侧是甲方**、右侧是乙方（例如甲方在北，就自西向东记；甲方在东，就自北向南记）。只取经得起核对的点：资料里写明的城镇、河流、关隘，点与点之间由程序以弧线顺滑连接。相邻两个阶段的战线段数相同、方向一致时，播放中会平滑推移；`data:lint` 会提示方向相反的情况。战线不明确的阶段（如运动战、登陆后的追击）可以不写 `front`，只写攻势与纪事。
- **攻势** `push(一方, 点列, 渡海?)`：自出发地经途经点指向兵锋所及，表示促成这一阶段局面的进军；渡海、登陆写 `true`，画成虚线。每阶段一般 1—4 条。
- **按兵力定宽的进退**（仿米纳德流图，适合没有固定战线的运动战）`band(一方, 整条路线, [起点人数, 终点人数], [切点序号…])`：把一条路线在切点处切成几段，依次放进相继的阶段，箭杆宽度按兵力由宽渐窄，前面阶段的路段留作淡影。兵力只取资料写明的锚点，中间按路程线性插值，须在 `basis` 里说明。例见 `russia_1812.ts`。
- **战地纪事** `site(种类, 一方, 经度, 纬度, 中文 [地名, 一句话], 英文 [地名, 一句话], 附加项)`：种类为 `battle` 会战 · `siege` 围城 · `landing` 登陆 · `capture` 攻克 · `crossing` 渡河 · `junction` 会师 · `treaty` 议和停战；一方为主动者（0 或 1），议和等双方之事写 `null`。一句话 zh 不超过 70 字、en 不超过 45 词。附加项 `date`、`event`（纪事中的大事 id）、`wiki` 都可省。每阶段一般 1—4 处。
- **数量**：一场战役 5—9 个阶段为宜，抓住战局转折，不必面面俱到。
- **依据**：战线、日期、兵力与伤亡数字须有出处。维基以外的依据在条目上方注释 `// 来源：…`；`basis` 写明战线是据哪些资料绘出的示意线。

## 名城 `City`

```ts
{
  id: 'istanbul',
  coord: [28.98, 41.01],
  rank: 3,                                       // 3 世界名城、历代大都 · 2 区域中心 · 1 地方名城，见下
  founded: -667, approx: true,                   // 建城或有史可考的起始之年，approx 可省
  // ruined: 1431,                               // 可省：毁弃之年，此后画作空心淡墨的遗址
  names: [                                       // 历代正式或通行的名称，按起用之年先后
    { from: -667, name: { zh: '拜占庭', en: 'Byzantium' } },
    { from: 330, name: { zh: '君士坦丁堡', en: 'Constantinople' } },
    { from: 1930, name: { zh: '伊斯坦布尔', en: 'Istanbul' } },
  ],
  capital: [{ from: 1453, to: 1922, of: { zh: '奥斯曼帝国', en: 'Ottoman Empire' } }],   // 可省：作为都城的时段
  summary: { zh: '……', en: '……' },               // zh 80—160 字，en 50—100 词
  lineage: 'ottoman',                            // 可省：所属国家谱系，看这座城时时间轴显示该国纪年
  wiki: { zh: '伊斯坦布尔', en: 'Istanbul' },
}
```

- `rank` 决定放大到多近才显出：纵览全图只见当年的都城里等级为 `3` 的，再放大依次见全部 `3`、`2`、`1`。
- 详情卡里的“此地大事”“人物足迹”取 25 公里以内的大事与行迹站点（遗址取 8 公里），不用手写；附近不止一座时归当时还在的最近一座。

## 君主年表 `Reign`

按国家谱系 id 归集，顶部纪年处据此显示在位者与年号（如“唐玄宗 · 天宝九年”）：

```ts
import { r, ra } from './reign.ts';

export const RULERS_XXX: Record<string, Reign[]> = {
  china: [r(626, 649, '唐太宗', 'Emperor Taizong of Tang', [[627, '贞观', 'Zhenguan']])],
  egypt: [ra(-1279, -1213, '拉美西斯二世', 'Ramesses II')],   // ra：在位年代为约数
};
```

- **一国一条主线**：某年显示在位期覆盖该年的最后一位；同年交替时，后即位的写在后面。
- **年号**：取改元不晚于该年的最后一个；即位后沿用前朝年号的，把沿用的年号写成第一个，改元之年可早于即位之年。
- **没有年号的中国君主**（周王、秦、汉初）显示“周平王四十九年”。主线上晚于元年才轮到的，用 `r()` 的第 6 个参数写元年（如秦昭襄王 `-306`）；年代为约数的不显示年数。
- 共和国写国家元首或实际最高领导人。1912—1948 年用民国纪年，1949 年起用公元纪年。

## 古道与工程线 `Corridor`

陆上的写在 `land.ts`（古道、长城、铁路），水上的写在 `water.ts`（海路、运河）：

```ts
{
  id: 'silk-road',
  name: { zh: '丝绸之路', en: 'Silk Road' },
  kind: 'road',                                  // road 古道 · sea 海路 · wall 长城与边墙 · canal 运河 · rail 铁路
  from: -130, to: 1450, approx: true,            // 使用年代；沿用至今的省略 to
  paths: [[[108.94, 34.34], [103.83, 36.06], …]],  // 一条或几条折线：沿主干走向每 100—300 公里取一点，海路绕开陆地
  summary: { zh: '……', en: '……' },               // zh 55—150 字，en 35—90 词
  wiki: { zh: '丝绸之路', en: 'Silk Road' },
}
```

## 专题导览 `Tour`

写在 `src/data/tours.ts`，把若干则已有的大事串成一条路线：

```ts
{
  id: 'silk-road',                               // 小写连字符，也是固定网址的一部分
  glyph: '丝',                                   // 印文，一个汉字
  name: { zh: '丝路驼铃', en: 'The Silk Roads' },
  note: { zh: '从张骞出使到藏经洞重见天日', en: 'From Zhang Qian to the cave library of Dunhuang' },
  events: ['zhang-qian-mission', 'white-horse-temple', /* … */],   // 大事 id，程序按年代排先后
}
```

一条 12—24 站为宜，约十来分钟看完；要有一条说得清的线索，不求全。

## 国家谱系与年表

- **谱系**（`src/data/lineages.ts`）：把各年代切片里的政权名串成一国疆域的演变。`names` 是本体（朱色），`related` 是同时期并立或附属的政权（淡染）；切片里的政权名可用 `node scripts/list_names.mjs public/data/borders names.csv` 导出。`showcase` 指定从列表选中时先看哪一年，省略则取疆域最大的一年。新增的国家还要登记进 `LINEAGE_GROUPS`。
- **年表**（`src/data/chronology.ts`）：时间轴上该国的朝代或政体，依通行年表。
- 牵涉领土、主权与族群归属的处理先在 issue 里讨论，见 README 的合规说明。

## 疆域校勘

各年代的政权轮廓取自 historical-basemaps，与通行史实不符之处在 `scripts/borders_fixes.mjs` 里逐条修正。一条修正写明年份、做法、中英文理由与出处，读者会在“数据说明”的校勘记里看到：

```js
{
  year: 1100, op: 'rename', from: 'Kingdom of Sukhotai', to: 'Thai',
  // 原数据错在哪里、史实如何；noteEn 与之对应，只用 ASCII 字符
  note: '素可泰王国建于 1238 年；1100 年当地为泰人诸部，尚未立国。',
  noteEn: 'The Sukhothai Kingdom was founded in 1238; ...',
  source: zhwiki('素可泰王国'),
}
```

| `op` | 用处 | 其他字段 |
| --- | --- | --- |
| `rename` | 改正错置的政权名 | `from` `to` |
| `merge` | 被单列的一地并入所属政权 | `from` `into` |
| `splitByLine` | 沿一条分界线（或一个方框）切成两方 | `target`，`line` 与 `side`（或 `box`），线内归 `a`、其余归 `b` |
| `borrow` | 借另一年代的轮廓，从 `within` 境内划出；省略 `within` 时只填空白 | `from`（年份）`source_name` `name`，可加 `skip` `subject` |
| `claimLand` / `draw` | 按示意范围补绘；前者只填空白，后者不论原先属谁 | `land` `area` `into`，可加 `subject` |

写好后把条目施加到现有切片，再逐项检查：

```bash
npm run data:raw            # 只需一次：下载 Natural Earth 等原始数据
npm run data:patch          # 只施加新写的条目，别处原样不动
npm run data:check          # 几何是否完好
npm run test                # 若干城市在若干年代的归属
```

- 切片里的政权名要在 `src/data/polityNames.ts` 有中英文写法；属于某国谱系的，同时登记进 `src/data/lineages.ts`。
- 范围只是示意的，在 `note` 里说明。轮廓宁可借用相近年代的，不要凭空勾画细致的边界。
- 改动后在 `tests/unit/borders.test.ts` 的归属表里添一行，写上年份、城市坐标与应属的政权。
- 牵涉中国领土、边界与主权的，先开 issue 讨论。

## 核实史实

```bash
npm run wiki -- "Battle of Talas"                       # 条目是否存在、另一语言的条目名、坐标、导言
npm run wiki -- --zh "怛罗斯战役"                        # 查中文条目
npm run wiki -- --full "Battle of Talas" --grep "751|paper"   # 在全文里找能佐证某个细节的句子
npm run wiki -- --commons "Zheng He treasure ship"      # 在 Commons 找自由许可的图片
```

## 校验

```bash
npm run data:lint                                   # 检查全部内容
node scripts/check_data.mjs src/data/events/xxx.ts  # 只检查某个文件
```

脚本检查：字段齐全、两种语言都有且没有写反、年份与坐标在合理范围、站点与战局阶段的年份不倒序、城名与君主年号的先后次序、引用的人物 / 大事 / 谱系 / 专题存在、相邻战线的记录方向一致，并对过长或过短的文案给出警告。错误必须改掉，警告请逐条看一眼。

配图与维基链接由 `npm run data:wiki` 根据 `wiki` 字段抓取（只采用 Wikimedia Commons 上的自由许可图片；加 `-- --new` 只补新条目，加 `-- --only=events`、`figures` 或 `topics` 只抓某一类。条目主图不合适时，用 `npm run wiki -- --commons "关键词"` 找一张，写进 `scripts/media_overrides.mjs`），与 Wikidata 的交叉校验由 `npm run data:verify` 完成；这两步需要联网，可以由维护者代跑。
