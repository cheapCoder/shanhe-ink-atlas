<div align="center">

# 山河墨史 · Shanhe Ink Atlas

**以水墨之笔，绘五千年山河更迭、大事兴替与人物行迹**

*An ink-wash atlas of world history — 5,000 years of empires, events and journeys, unrolled like a Chinese scroll painting.*

[**在线体验**](https://shanhe-ink-atlas.vercel.app) · 简体中文 · [English](README.en.md)

[![CI](https://github.com/cheapCoder/shanhe-ink-atlas/actions/workflows/ci.yml/badge.svg)](https://github.com/cheapCoder/shanhe-ink-atlas/actions/workflows/ci.yml)
[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-b03a2e)](LICENSE)
[![中文 / English](https://img.shields.io/badge/i18n-中文%20%2F%20English-3e5c76)](src/locale)
[![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![D3](https://img.shields.io/badge/d3--geo-Canvas-f9a03c?logo=d3dotjs&logoColor=white)](https://d3js.org)

<img src="docs/screenshots/demo.webp" alt="山河墨史演示：展卷、切换国家、跟随郑和下西洋" width="100%">

</div>

水墨风格的世界历史疆域与大事件交互地图。从公元前 3200 年到当代，沿一条历史长卷自动播放各国疆域的消长，在大事发生地停驻讲解，并以水墨小动画点出事件的典型人物或器物；可单独查看一个国家或文明的历代疆域，追寻历史人物一生的行迹，也可逐阶段观看重大战役的战线推移。界面与全部内容提供**中文、英文**两种语言。

## 亮点

- 🖌️ **一幅会动的长卷**：宣纸纹理、淡彩晕染、墨色山体与近岸水纹全部由 Canvas 绘制，世界地图像国画一样徐徐展开；中文版以太平洋居中，英文版以大西洋居中，随时可换。
- 🌏 **中英双语**：界面、大事讲解、人物行迹、地图上的政权名与河流名都有两种语言，一键切换；新增语言只需补一份文案。
- 🗺️ **五千年疆域**：62 幅年代切片（54 幅来自 historical-basemaps，8 幅为秦统一、绍兴和议、明清易代等关键年份补绘），切片之间淡入淡出。
- 📜 **454 则大事**：飞往发生地停驻讲解，则则有出处、有配图。读一则大事时，可以顺手看看**同一时期的世界**各处正在发生什么。
- 🎞️ **15 条专题导览**：丝绸之路、大航海、科学之路、星辰大海、考古发现……不想从头看五千年，就挑一条，十几二十站走完；也可以只看一个国家的历史。
- 🧭 **84 位人物、1700 余个行迹站点**：从张骞、玄奘、郑和到马可·波罗、达·伽马、库克船长，路线是一笔一笔的弧线墨迹，每一站都有两三句讲解；行进的小人也随时代换乘，骆驼、桨帆船、宝船、盖伦船、轮船、飞艇各有其时。
- 🎯 **识年**：给你一张隐去年份的疆域图，猜猜是哪一年。每天五题，人人相同，成绩可以分享。[来猜今天的五题](https://shanhe-ink-atlas.vercel.app/zh/#quiz)。
- 🏯 **32 个国家与文明**：朱色突出本部，附疆域面积曲线；**时间轴上的朝代纪年随所看的国家切换**，看日本就是飞鸟、奈良、平安，看罗马就是王政、共和、帝国。
- ⚔️ **4 场重大战役、31 个战局阶段**：楚汉战争、一战西线、苏德战争、朝鲜战争。战线以浓墨勾出、随阶段平滑推移，往期战线留作残影，会战、围城、登陆、停战以小印标在地图上。
- 🎵 **随地域变化的配乐**：不含音频文件，由浏览器实时生成的拨弦散板；镜头到了东亚、南亚、西亚、欧洲，调式与音色随之而变。
- 🖼️ **带得走的画片**：把眼前的画面题上款识，生成一张带二维码的竖幅画片，存图或转发。
- 🎞️ **疆域短片**：一键把一国历代疆域的消长录成几十秒的视频，全程在浏览器里完成，不上传任何东西。
- 🔎 **全站检索**：按 `/` 就能搜大事、人物、站点地名、国家与专题，中英文皆可。
- 🔗 **条条有固定网址**：每则大事、每位人物都有中英文各一页，转发时带标题与题图。
- 🪟 **嵌进你的网页**：任一画面都能取一段 `<iframe>` 代码，放进博客、课件或文章里。
- 📚 **处处可追溯**：每一处校勘都写明理由与出处，大事与人物逐条和 Wikidata 比对。
- ⚡ **纯静态、零后端、飞得顺**：地图全在后台线程作画，换国家、飞往大事时主线程不画一笔矢量（见[性能](#性能)）。

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/overview.webp" alt="纵览模式"><p align="center">纵览 · 1453 年，君士坦丁堡陷落</p></td>
    <td width="50%"><img src="docs/screenshots/territory.webp" alt="疆域模式"><p align="center">疆域 · 罗马的疆域与年表</p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/figure.webp" alt="人物模式"><p align="center">人物 · 玄奘西行</p></td>
    <td width="50%"><img src="docs/screenshots/battle.webp" alt="战役模式"><p align="center">战役 · 苏德战争</p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/figure.en.webp" alt="英文界面"><p align="center">English · 郑和下西洋</p></td>
    <td width="50%"><img src="docs/screenshots/quiz.webp" alt="识年"><p align="center">识年 · 每天五题，看疆域猜年代</p></td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/card.webp" alt="分享画片" width="38%">&nbsp;&nbsp;&nbsp;&nbsp;
  <img src="docs/screenshots/mobile.webp" alt="手机上" width="28.6%">
</p>
<p align="center">分享画片 · 手机上</p>

> 在线体验部署在 Vercel，`*.vercel.app` 在中国大陆访问可能不稳定，可本地运行或自行部署到其他静态托管。

## 运行

需要 Node.js 22.18 或更高版本（数据脚本直接导入 `.ts` 数据文件，依赖 Node 内置的类型擦除）。

```bash
npm install
npm run dev        # 开发服务器 http://127.0.0.1:5173
npm run build      # 类型检查 + 生产构建到 dist/
npm run preview    # 预览生产构建
npm test           # 单元测试；端到端测试用 npm run test:e2e（须先 build）
```

`dist/` 是纯静态站点，可直接部署到任意静态托管；部署到自己的域名时，构建前设置环境变量 `SITE_URL`（如 `https://example.com`），条目网页与 `sitemap.xml` 里的网址随之而变（在 Vercel 上自动取生产域名）。疆域、底图与配图都是预处理好的静态文件（`public/data`、`public/images`），运行时不请求第三方服务。

## 使用

| 模式 | 说明 |
| --- | --- |
| 纵览 | 沿时间轴自动播放疆域变迁。打开「导览」后，播放到大事会飞往发生地、停驻讲解，再继续前行 |
| 疆域 | 选一个国家或文明：地图上以朱色突出其本部、以虚线标出附属，侧栏给出疆域面积曲线和分期，时间轴换成该国的年表 |
| 人物 | 选一位人物：时间轴标出生卒区间，地图上逐段画出行迹，行进中的精灵随路线移动，右侧逐站讲解 |
| 战役 | 选一场战役：疆域设色退淡，地图上画出各阶段的战线（朱色一侧为甲方、花青一侧为乙方）、攻势箭头与战地纪事；播放时战线逐阶段推移，往期战线留作淡墨残影，右侧逐阶段讲解，点开纪事可跳到相关大事 |
| 纪事 | 全部大事按年代排列，可按关键字（中英文皆可）检索、按类别筛选，点选即飞往发生地 |

**时间轴**：上方是世界史分期和所看国家的朝代纪年（随所看的国家、人物、大事自动切换，顶部纪年处也可点开自选一国），下方是年代切片刻度（虚点为补绘切片）与大事印记，点选或拖动可以跳到任意年份。播放速度分缓、中、疾三档。

**导览**：点开时间轴旁的「导览」选一条路线。通史分三档，「精」只在改变格局的大事停驻，「详」在重要大事都停驻，「全」每则都停；另有 15 条专题和各国的国别导览。每条都标着站数和大约要多少分钟。停留时间按讲解篇幅估算，鼠标移入详情卡时暂停计时，点「继续前行」可提前离开；相邻的大事会直接接续飞过去。

**识年**：从开篇或「导览」选单的顶端进入。拖动、缩放地图看清各国，再在年表上落笔；年代越古远，容差越大。五题之后可以分享成绩，点成绩单上的任一题，可去看那一年。

**快捷键**：`/` 或 `Ctrl`+`K` 检索；`空格` 播放或暂停；`←` `→` 切换上一个或下一个大事（人物模式切换行迹站点，战役模式切换阶段，疆域模式切换时期）；`Esc` 收起详情或数据说明。

**语言与配乐**：右上角四枚小印依次是检索、配乐开关、语言切换与数据说明。也可以用 `?lang=zh` 或 `?lang=en` 指定语言。

**分享**：地图右下角的「赠」印把当前画面做成画片，并给出这一画面的网址。每个条目还有自己的固定网址，如 `/zh/event/qin-unification/`、`/en/figure/xuanzang/`、`/zh/nation/japan/`、`/en/tour/silk-road/`。

**嵌入**：同一张画片旁可复制嵌入代码，或给任一网址加上 `?embed=1`（`?embed=play` 则自动播放）。嵌入的小窗不出声，也不抢所在网页的滚动：

```html
<iframe src="https://shanhe-ink-atlas.vercel.app/zh/nation/rome/?embed=1" width="100%" height="520" style="border:0" loading="lazy"></iframe>
```

开发模式下访问 `/?sprites` 可查看全部水墨动画精灵。

## 参与贡献

最欢迎的贡献是内容：补一则大事、把一位人物的行迹写得更细、补一场战役的战线、订正一个年份或坐标、改进一句译文。每个条目的中英文写在同一处，改一处即可：

```bash
npm run data:lint   # 离线检查全部大事、人物与战役：字段、双语、年代、坐标、相互引用
```

撰写约定见 [docs/content-guide.md](docs/content-guide.md)，整体说明见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 数据来源

| 内容 | 来源 | 许可 |
| --- | --- | --- |
| 历史疆域 | [historical-basemaps](https://github.com/aourednik/historical-basemaps)（André Ourednik） | GPL-3.0 |
| 海岸、河流、湖泊 | [Natural Earth](https://www.naturalearthdata.com/) 1:50m（另用 1:10m 历史水域） | 公有领域 |
| 山体晕渲 | Natural Earth SR_50M 晕渲地形 | 公有领域 |
| 争议地区、南海断续线 | Natural Earth 1:10m 争议地区、国界与海上界线指示（中国视角） | 公有领域 |
| 大事、人物与战役 | 中文、英文维基百科，Wikidata | CC BY-SA 4.0 / CC0 |
| 配图 | Wikimedia Commons，仅取自由许可或公有领域文件 | 逐图注明作者与许可 |

每则大事、每位人物、每场战役都在详情卡底部列出所依据的维基条目；战线是据各战役条目的正文与附图绘出的示意线，每场战役的「战线依据」写明所据资料；应用内「注」按钮打开的数据说明列出全部来源、校勘记录和合规说明。

`public/data/borders` 由 historical-basemaps 加工而来，按 GPL-3.0 再分发时须同样以 GPL-3.0 提供这些数据及其加工脚本。

## 许可

- 代码、数据流水线与 `public/data/borders`：[GPL-3.0](LICENSE)
- 大事、人物与战役的文字：依据维基百科撰写，CC BY-SA 4.0
- 配图：沿用各文件在 Wikimedia Commons 上的原许可，作者与许可见详情卡和应用内数据说明
- 海岸、河流、湖泊与山体晕渲：Natural Earth，公有领域

## 数据流水线

原始数据放在 `data_raw/`（不入库），依次执行即可从零重建全部静态数据：

```bash
npm run data:raw       # 下载 historical-basemaps、Natural Earth 矢量与 SR_50M 晕渲
npm run data:patch     # 疆域：只把新写的校勘施加到现有切片上，别处不动（平时用这一条）
npm run data:borders   # 疆域：清理、校勘、补绘、简化为 TopoJSON，输出切片索引、面积表、校勘记录
npm run data:base      # 底图：陆地、湖泊（剔除现代水库）、河流及中文河名，南海断续线与南海诸岛
npm run data:relief    # 晕渲地形重投影为 4096×2130 的墨色山体纹理
npm run data:wiki      # 拉取维基条目链接与 Commons 配图（校验许可后转 WebP）：大事、人物、行迹站点与战役
npm run data:verify    # 与 Wikidata 的时间、坐标、生卒地逐条比对，生成 docs/verify_report.md
npm run data:check     # 检查输出切片的环方向与异常面积
npm run data:lint      # 离线检查大事、人物与战役的内容数据
```

维基与 Wikidata 的响应缓存在 `data_raw/wiki_cache`、`data_raw/wikidata_cache`，重跑不会重复请求。新增的大事与行迹站点在跑过 `data:wiki` 之前没有配图，详情卡照常显示文字与条目链接。

地图采用自然地球投影，中央经线为东经 150°（太平洋居中）或东经 11°（大西洋居中）。山体纹理和政权标注锚点按前者预先算好，显示时换算到后者；修改投影（`src/modules/map_view/engine/projection.ts` 与 `scripts/lib/geo_ops.mjs` 须同步）后要重跑 `data:borders` 和 `data:relief`。

### 校勘与补绘

historical-basemaps 的部分切片与通行史实不符（如 700 年没有唐朝、1200 年的金与南宋边界错位、民国时期仍标为清朝等）。`scripts/borders_fixes.mjs` 记录了全部修正，每条都以中英文写明原因和依据。上游仍在更新，重跑 `data:borders` 得到的边界会略有出入，合入前请逐张核对；只是添几条修正时改用 `npm run data:patch`，它把新写的条目施加到现有切片上，别处原样不动；上游新增而尚未校勘的年份列在 `build_borders.mjs` 的 `UNREVIEWED` 里，核对后再启用。修正的方式有：

- `rename`：改正年代错置的政权名称，例如原数据 700 年仍标为隋（改为唐）、500 年仍标为东晋（改为南齐）、1914 年仍标为清（改为中华民国）；
- `merge` / `splitByLine`：把被单列的地区并入所属政权（如元以后的西藏、民国时期的新疆与东北、历代的香港），或沿历史分界线切分（如按绍兴和议的淮河—大散关一线分出南宋与金）；
- `borrow`：原数据 1400 年仍是元朝全境，借用 1492 年的明朝、朝鲜轮廓作为近似；1938 年把日本侵占的中国东北画入日本，按 1930 年范围改回中国；
- `view`：按 Natural Earth 中国视角的国界数据，把误并的地方单列或划出，例如把约旦河西岸与加沙地带单列为巴勒斯坦，把误画入中南半岛、南亚诸国的云南、阿里归回当时的政权；
- `drop`：删去年代、位置都不对的政权，例如 700 年标在今缅甸东部的南诏；
- `contested`：克什米尔为印度和巴基斯坦争议地区，1949 年以后的切片单独绘出地区界，不着色；
- `transfer`：原数据把藏南地区及中印边界西段、中段的争议地区划给阿萨姆、英属印度或印度，按 Natural Earth 中国视角的争议地区与国界数据划归中国；
- `claimLand` / `draw`：原数据留白或误划的地方，按示意轮廓补绘，例如两汉的西域都护府、河西四郡，唐的安西都护府，清的库页岛；
- `synthetic`：在原数据缺失的关键年份补绘切片——秦统一（前 221）、绍兴和议（1142）、蒙古兴起（1206）、金亡（1234）、明初（1368）、明清易代（1644）、民国（1912）、新中国（1949）。

地图上的政权名称由 `src/data/polityNames.ts` 统一给出中英文写法，并按当前年份修正同一切片内的朝代称谓（例如 630 年显示「唐」，1150 年显示南宋、金、西夏、西辽）。

### 数据校验

`docs/verify_report.md` 列出本项目与 Wikidata 不一致的字段。差异不等于错误：Wikidata 的事件条目常记录战役开始日、条约生效日、儒略历日期或所在国家的中心坐标，报告中现存的差异均已逐条复核，属于上述口径不同。

## 实现要点

- **地图引擎**（`src/modules/map_view/engine`）：主线程不画任何地图矢量。后台画师产出两种位图：整幅世界一张，按当前视图精绘的清晰画一张。静止时显示清晰画；镜头一动就换上整幅世界，每帧只改画布的 CSS 变换，贴图交给浏览器的合成器。起飞的同时，后台已在精绘目的地那一屏，镜头接近时淡入，落地的一刻不需要再画什么。鼠标在国家名上稍作停留，画稿就先备好了。
- **首屏体积**（`scripts/vite`）：讲解长文按语言各成一包，展卷之后才下载；中文字体按全站实际用到的字重新切分，首屏只需两三片。
- **条目网页**（`scripts/vite/pages.ts`）：构建时为每则大事、每位人物、每个国家、每场战役与每条专题各生成中英文两页，自带标题、简介、题图与正文，仍是同一个应用。
- **人物路线**（`src/modules/figure_route`）：每段路程在平面上画成弧线，往返同一路线时去程与回程自然分开；有中间点的海路以样条顺滑穿过各点。画线时按海陆掩膜分笔：陆上浓墨，海上花青虚线，空中细点；行进的小人上了海就换乘帆船。
- **战线推移**（`src/modules/battle_map`）：每条战线以样条顺滑穿过所记的点，再按弧长重采样为等距的定数点，相邻阶段的战线因此可以逐点插值，播放时平滑推移；攻势箭头按进度截取样条，由细渐粗地伸向兵锋所及。
- **标注**（`src/modules/map_view/engine/scribe.ts`、`labelWorker.ts`）：主线程只排版，毛笔字交给另一个后台线程光栅化，写好的位图直接移交；后台用不了网页字体的浏览器退回主线程，按每帧几毫秒分批写。
- **配乐**（`src/modules/sound`）：Karplus–Strong 拨弦、箫与持续音由 Web Audio 实时合成，无需任何音频文件。
  也可以换成一段循环播放的音频：构建时设置环境变量 `VITE_BGM_URL`（相对站点根目录的路径，如把文件放进 `public/audio/` 后写 `audio/bgm.mp3`；或完整 URL），在本地写进 `.env.local`，在 Vercel 上写进项目的 Environment Variables 后重新部署。设置后不再合成配乐，也不随地域变化。请只使用你有权公开播放的音乐。
- **多语言**（`src/locale`）：文案表按语言分文件；内容数据把两种语言写在同一处，由 `tx()` 取当前语言。

## 性能

同一台机器、同一组操作（Chromium，1440×860，4 核无显卡的云端容器，画面由软件合成，换成日常电脑会快得多）：

| 连续切换 10 个国家，每次切换 | 改用后台作画之前 | 现在 |
| --- | --- | --- |
| 主线程阻塞（处理器减速 4 倍，近似中低端手机） | 1442 毫秒 | 3.7 毫秒 |
| 主线程总占用（减速 4 倍） | 3422 毫秒 | 1351 毫秒 |
| 帧率（减速 4 倍） | 13 | 50 |
| 超过 50 毫秒的卡顿（不减速） | 5.8 次 | 0 次 |
| 主线程总占用（不减速） | 2035 毫秒 | 341 毫秒 |

| 首屏（10 Mbps，延迟 60 毫秒；中文 / 英文） | 改用后台作画之前 | 现在 |
| --- | --- | --- |
| 下载量，含后台线程取的地图数据 | 4621 / 3165 KB | 3938 / 2582 KB |
| 可以展卷 | 5.5 / 4.2 秒 | 4.6 / 3.8 秒 |

阻塞时间是每个长任务超出 50 毫秒的部分之和，与 Lighthouse 的 Total Blocking Time 算法相同；减速只作用于主线程。想自己测：`npm run build && npm run preview`，另开终端 `npm run bench`。

## 目录

```
scripts/                 数据流水线（下载、疆域加工、底图、晕渲、维基、校验）
public/data/borders      年代切片 TopoJSON、索引、面积表、校勘记录
public/data/base         陆地、湖泊、河流、晕渲纹理
scripts/vite             构建插件（内容拆包、字体切分、条目网页）
public/images            事件、人物、行迹站点与战役配图（WebP）
src/data                 大事、人物行迹、战役战线、国家谱系、各国年表、专题导览、政权与地名译名、数据来源
src/locale               界面文案（中文、英文）
src/store                全局状态（zustand）
src/modules/map_view     Canvas 水墨地图引擎：投影、宣纸、底图、着色、标注、后台画师、画幅叠层
src/modules/…            时间轴、播放与导览、详情卡、侧栏、疆域、人物路线、战线、检索、识年、配乐、分享画片与链接、疆域短片、嵌入模式、动画精灵、开场、数据说明
tests                    单元测试（vitest）与端到端测试（Playwright）
docs/content-guide.md    内容撰写指南
```

## 合规说明

- 历史疆域是学术复原，边界多为近似，且切片之间的变化按年代跳变而非逐年连续。
- 涉及中国领土与历史的画法、地名和表述，以中国政府发布的文件为准，每条处理都连同出处记在校勘记录里。主要依据：[《公开地图内容表示规范》](https://www.gov.cn/zhengce/zhengceku/2023-02/17/content_5741977.htm)、[《西藏和平解放与繁荣发展》](https://www.chinanews.com/gn/2021/05-21/9482246.shtml)、[《新疆的若干历史问题》](https://www.gov.cn/zhengce/2019-07/21/content_5412300.htm)、[《台湾问题与新时代中国统一事业》](https://www.gov.cn/zhengce/2022-08/10/content_5704839.htm)、[《钓鱼岛是中国的固有领土》](https://www.mfa.gov.cn/web/ziliao_674904/zcwj_674915/201209/t20120925_7949931.shtml)。用词对照见[撰写指南](docs/content-guide.md#地名与措辞)，`npm run data:lint` 会检查。
- 西藏自元代起、台湾自清代起均按中国历代中央政府版图表示；1895—1945 年台湾被日本侵占，按规范第三条“按照实际历史疆界绘制”的要求照当时情形着色，并在图上注明“台湾（日本侵占）”，1945 年起归中国。民国时期的外蒙古按 1946 年中华民国承认其独立之前的法理地位并入中华民国。
- 边疆民族政权与地方政权（如匈奴、突厥、吐蕃、回鹘、渤海、南诏、大理、西辽、察合台汗国、叶尔羌汗国、准噶尔）在“国别”里归入中国谱系，以“并立”淡染。
- 藏南地区及中印边界西段、中段的争议地区，自 1650 年切片起并入中国，范围取 Natural Earth 中国视角的争议地区与国界数据；1949 年以后的切片绘出断续线（南海各段取 Natural Earth 中国视角海上界线，台湾岛以东一段参照标准地图示意补绘）、南海诸岛（含曾母暗沙、黄岩岛）、钓鱼岛与赤尾屿，克什米尔单独绘出、不着色。
- 疆域线取自开放数据，与我国标准地图仍可能存在差异，**本图为示意图，不能视为标准地图**。
- 本项目为个人非商业的示意性作品，未经地图审核。在中国境内正式出版或商业展示含国界线的地图，须依法送审并标注审图号，或改用自然资源部标准地图服务提供的底图。
