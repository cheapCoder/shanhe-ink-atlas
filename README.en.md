<div align="center">

# Shanhe Ink Atlas · 山河墨史

**5,000 years of empires, events and journeys — painted in ink and wash**

*以水墨之笔，绘五千年山河更迭、大事兴替与人物行迹*

[**Live demo**](https://shanhe-ink-atlas.vercel.app/en/) · English · [简体中文](README.md)

[![CI](https://github.com/cheapCoder/shanhe-ink-atlas/actions/workflows/ci.yml/badge.svg)](https://github.com/cheapCoder/shanhe-ink-atlas/actions/workflows/ci.yml)
[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-b03a2e)](LICENSE)
[![中文 / English](https://img.shields.io/badge/i18n-中文%20%2F%20English-3e5c76)](src/locale)
[![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![D3](https://img.shields.io/badge/d3--geo-Canvas-f9a03c?logo=d3dotjs&logoColor=white)](https://d3js.org)

<img src="docs/screenshots/demo.webp" alt="Shanhe Ink Atlas in motion: unrolling the scroll, switching nations, following Zheng He" width="100%">

</div>

An interactive atlas of world history in the style of Chinese ink-wash painting. From 3200 BCE to the present day, the map plays back the rise and fall of states like a hand scroll being unrolled, pauses at the scene of major events to tell their story, and marks each one with a small animated ink sprite. You can also follow a single nation or civilization through the ages, trace the lifelong journey of a historical figure, or watch the front lines of major wars shift phase by phase. The interface and all content are available in **English and Chinese**.

## Highlights

- 🖌️ **A living scroll painting** — rice-paper texture, watercolour washes, ink-shaded mountains and coastal ripples are all drawn on Canvas. The English edition is centred on the Atlantic, the Chinese one on the Pacific, and you can switch at any time.
- 🌏 **Bilingual throughout** — interface, event narration, life journeys, and the names of states and rivers on the map, switchable with one click. Adding a language means adding one more set of strings.
- 🗺️ **Five millennia of borders** — 62 time slices (54 from historical-basemaps, 8 redrawn for key years such as the Qin unification, the Treaty of Shaoxing and the Ming-Qing transition), cross-faded as time flows.
- 📜 **810 events** — the camera flies to each site and pauses for a short, sourced narration. While you read about one, see what was going on **elsewhere in the world at the same time**.
- 🎞️ **15 themed tours** — the Silk Roads, the Age of Sail, the ascent of science, reaching for the stars, digging up the past. Skip the five-thousand-year version and take one with a dozen or two stops, or follow the history of a single nation.
- 🧭 **104 lives, 2,000+ stops** — from Zhang Qian, Xuanzang and Zheng He to Marco Polo, Vasco da Gama and Captain Cook. Routes are drawn as curved brush strokes, every stop tells its story in three or four sentences, and the traveller changes from camel to oared galley, treasure ship, galleon, steamer or airship as the age and the sea require.
- 🎯 **Guess the Year** — a map with its year hidden: who rules where, and when is this? Five maps a day, the same for everyone, with a score to share. [Play today's five](https://shanhe-ink-atlas.vercel.app/en/#quiz).
- 🏯 **33 nations and civilizations** — highlighted in cinnabar with a territory chart. **The dynasties on the timeline change with the nation you are looking at**: Asuka, Nara and Heian for Japan; kingdom, republic and empire for Rome.
- 👑 **1,900+ rulers and era names** — the banner always says who was on the throne and in which era, such as "Emperor Xuanzong of Tang · Tianbao 9".
- 🏙️ **335 cities** — names change with the year: Byzantium, Constantinople and Istanbul are one city. Capitals wear a cinnabar ring and abandoned cities fade to pale ink. Open one to see its names through history, the states it was capital of, the events that happened there and the people who came.
- 🛤️ **31 roads and great works** — the Silk Road, the Tea Horse Road, the Maritime Silk Road, the Great Wall, the Grand Canal, the Trans-Siberian Railway and more, each shown in its own time and with its own brush stroke.
- ⚔️ **9 wars, 60 phases** — the Second Punic War, the Chu-Han Contention, the Battle of Red Cliffs, Napoleon's invasion of Russia, the Western Front of the First World War, the Chinese People's War of Resistance against Japanese Aggression, the Eastern Front of the Second World War, China's War of Liberation and the Korean War. Front lines are drawn in ink with a wash of colour on each side, earlier lines linger as faint traces, and the front glides from one phase to the next while offensive arrows push forward. Wars of movement are drawn as bands that narrow with the army's strength, after Minard's famous graphic. Battles, sieges, landings and truces are marked on the map with small seals and link to the events in the chronicle.
- 🎵 **Music that follows the map** — no audio files: a plucked-string improvisation synthesised in the browser, whose scale and timbre shift as the camera moves between East Asia, South Asia, West Asia and Europe.
- 🖼️ **Cards to keep** — turn the view in front of you into an inscribed vertical print with a QR code, to save or send.
- 🎞️ **Borders on film** — one click records a nation's changing territory as a short video, entirely in your browser; nothing is uploaded.
- 🔎 **Search everything** — press `/` to find events, people, cities and routes, places along a journey, nations and tours, in either language; old city names work too.
- 🔗 **A page for every entry** — each event, person and city has its own address in both languages, with a title and picture when shared.
- 🪟 **Embed it anywhere** — copy an `<iframe>` for any view and drop it into a blog post, a lesson or an article.
- 📚 **Traceable by design** — every border correction records its reason and source; events and figures are cross-checked against Wikidata.
- ⚡ **Static, serverless, smooth** — the map is painted entirely on a background thread, so the main thread draws no vectors while you fly between nations (see [Performance](#performance)).

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/figure.en.webp" alt="Journeys mode"><p align="center">Journeys · The voyages of Zheng He</p></td>
    <td width="50%"><img src="docs/screenshots/quiz.en.webp" alt="Guess the Year"><p align="center">Guess the Year · Five maps a day</p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/territory.en.webp" alt="Nations mode"><p align="center">Nations · Rome and its chronology</p></td>
    <td width="50%"><img src="docs/screenshots/battle.en.webp" alt="Fronts mode"><p align="center">Fronts · The Eastern Front of World War II</p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/overview.en.webp" alt="Overview mode"><p align="center">Overview · 1453, the fall of Constantinople</p></td>
    <td width="50%"><img src="docs/screenshots/search.en.webp" alt="Search"><p align="center">Search · Look up a place, see who went there</p></td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/card.en.webp" alt="A shareable card" width="38%">&nbsp;&nbsp;&nbsp;&nbsp;
  <img src="docs/screenshots/mobile.en.webp" alt="On a phone" width="28.6%">
</p>
<p align="center">A card to share · On a phone</p>

## Getting started

Requires Node.js 22.18 or later (the data scripts import `.ts` files directly using Node's built-in type stripping).

```bash
npm install
npm run dev        # dev server at http://127.0.0.1:5173
npm run build      # type-check + production build into dist/
npm run preview    # preview the production build
npm test           # unit tests; end-to-end tests: npm run test:e2e (build first)
```

`dist/` is a plain static site that can be hosted anywhere. When deploying to your own domain, set `SITE_URL` (e.g. `https://example.com`) at build time so that entry pages and `sitemap.xml` carry the right addresses; on Vercel the production domain is picked up automatically. Borders, base maps and images are all preprocessed static files (`public/data`, `public/images`); nothing is fetched from third-party services at runtime.

## How to use

| Mode | What it does |
| --- | --- |
| Overview | Plays back changing borders along the timeline. With *Tour* on, playback flies to events, pauses to narrate, then moves on |
| Nations | Pick a nation or civilization: its core is highlighted in cinnabar, dependencies dashed, with a territory chart and periods in the side panel; the timeline switches to that nation's chronology |
| Journeys | Pick a person: the timeline marks their lifespan, the map draws their route leg by leg with a sprite travelling along it, and the panel narrates each stop |
| Fronts | Pick a war: polity colours fade back, and the map shows each phase's front line (the cinnabar side is one belligerent, the indigo side the other), offensive arrows and the key battles. During playback the front glides from phase to phase, leaving earlier lines as faint ink traces; the panel narrates each phase, and a battle can be opened in the chronicle |
| Events | All events in chronological order, searchable in either language and filterable by category; click one to fly there |

**Timeline** — world-history eras and the chronology of the nation in view on top (it follows the nation, person or event you are looking at; click the name under the year to choose another); time-slice ticks and event marks below. Click or drag to jump to any year. Three playback speeds.

**Tour** — open the *Tour* menu beside the timeline and pick a route. World history comes in three depths: *Essentials* stops only at turning points, *In depth* at every major event, *Complete* at all of them. There are also 15 themed tours and a tour for each nation, each marked with its number of stops and approximate length. Dwell time is estimated from the length of the narration, pauses while your pointer is on the card, and can be cut short with *Continue*. Events that follow closely are chained without flying home in between.

**Cities and routes** — shown on the map in Overview, Nations and Events mode; click one for its story. The 城 and 道 buttons at the bottom right hide each layer.

**Guess the Year** — start it from the opening scroll or the top of the *Tour* menu. Drag and zoom the map, mark your guess on the time line, and see how close you came; older maps allow a wider margin. Share your score, or tap a map on the score sheet to visit its year.

**Keyboard** — `/` or `Ctrl`+`K` search; `Space` play/pause; `←` `→` previous/next event (stop in Journeys mode, phase in Fronts mode, period in Nations mode); `Esc` close details or notes.

**Language and music** — the four small seals at the top right are search, music on/off, language, and data notes. You can also force a language with `?lang=en` or `?lang=zh`.

**Sharing** — the 赠 seal at the bottom right of the map turns the current view into a card and gives you its address. Every entry also has a permanent address, such as `/en/event/qin-unification/`, `/en/figure/xuanzang/`, `/en/nation/japan/` or `/en/tour/silk-road/`.

**Embedding** — copy the embed code next to the card, or add `?embed=1` to any address (`?embed=play` starts it playing). An embedded map stays silent and leaves the page's scrolling alone:

```html
<iframe src="https://shanhe-ink-atlas.vercel.app/en/nation/rome/?embed=1" width="100%" height="520" style="border:0" loading="lazy"></iframe>
```

In dev mode, open `/?sprites` to browse every ink sprite.

## Contributing

Content is the most welcome contribution: a missing event, a richer journey, a city or a ruler, a corrected date or coordinate, a better translation. Both languages of an entry live in the same place, so one entry is one edit.

```bash
npm run data:lint   # offline check of all content: fields, both languages, dates, coordinates, cross-references
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the data format and ground rules (the detailed writing guide, in Chinese, is [docs/content-guide.md](docs/content-guide.md)).

## Data sources

| Content | Source | License |
| --- | --- | --- |
| Historical borders | [historical-basemaps](https://github.com/aourednik/historical-basemaps) (André Ourednik) | GPL-3.0 |
| Coastlines, rivers, lakes | [Natural Earth](https://www.naturalearthdata.com/) 1:50m (plus 1:10m historic water bodies) | Public domain |
| Shaded relief | Natural Earth SR_50M | Public domain |
| Disputed areas, South China Sea line | Natural Earth 1:10m disputed areas, boundaries and maritime indicators (China point of view) | Public domain |
| Events, figures, wars, cities, rulers and routes | Chinese and English Wikipedia, Wikidata | CC BY-SA 4.0 / CC0 |
| Images | Wikimedia Commons, free-licence or public-domain files only | Credited per image |

Every event, figure, war, city and route lists the Wikipedia articles it draws on at the bottom of its card. Front lines are schematic, drawn from the text and maps of those articles; each war explains its sources under *About the front lines*. The in-app notes panel (the 注 seal) lists all sources, the full correction log and the notes on borders.

## License

- Code, data pipeline and `public/data/borders`: [GPL-3.0](LICENSE)
- Event, figure, war, city and route text: written from Wikipedia, CC BY-SA 4.0
- Images: each keeps its original Wikimedia Commons licence, credited in the app
- Coastlines, rivers, lakes and relief: Natural Earth, public domain

## Data pipeline

Raw data lives in `data_raw/` (not committed). Run these in order to rebuild every static file from scratch:

```bash
npm run data:raw       # download historical-basemaps, Natural Earth vectors and SR_50M relief
npm run data:patch     # borders: apply only newly written fixes to the existing slices (the everyday command)
npm run data:borders   # borders: clean, correct, redraw, simplify to TopoJSON; write index, areas and correction log
npm run data:base      # base map: land, lakes (modern reservoirs removed), rivers with names, South China Sea line and islands
npm run data:relief    # reproject shaded relief into a 4096×2130 ink mountain texture
npm run data:wiki      # fetch Wikipedia links and Commons images (licence-checked, converted to WebP) for events, figures, journey stops, wars, cities and routes; add -- --new to fetch new entries only
npm run data:verify    # cross-check dates, coordinates and birthplaces against Wikidata → docs/verify_report.md
npm run data:check     # check ring orientation and abnormal areas in the output slices
npm run data:lint      # offline check of all content
```

Entries added since the last `data:wiki` run have no image yet; their cards still show the text and article links.

The map uses the Natural Earth projection, centred on 150°E (Pacific) or 11°E (Atlantic). The relief texture and label anchors are precomputed for the Pacific view and converted for the other, so after changing it (keep `src/modules/map_view/engine/projection.ts` and `scripts/lib/geo_ops.mjs` in sync) re-run `data:borders` and `data:relief`.

### Corrections

Some historical-basemaps slices disagree with the accepted record (no Tang dynasty in 700, a misplaced Jin-Southern Song border in 1200, the Qing still shown during the Republic, and so on). `scripts/borders_fixes.mjs` records every fix with its reason and source, in both languages. Upstream keeps changing, so a fresh `data:borders` run yields slightly different edges: review each slice before merging it. To add just a few fixes, use `npm run data:patch`, which applies the new entries to the existing slices and leaves everything else untouched. Years added upstream but not yet reviewed are listed in `UNREVIEWED` in `build_borders.mjs`. The kinds of fix are:

- `rename` — fix anachronistic polity names (Sui → Tang in 700, Eastern Jin → Southern Qi in 500, Qing → Republic of China in 1914);
- `merge` / `splitByLine` — merge regions shown separately into their polity, or split along historical boundaries (the Huai River-Dasan Pass line between Southern Song and Jin);
- `borrow` — the source still shows the whole Yuan in 1400, so the 1492 Ming and Joseon outlines are borrowed as an approximation; for 1938 it draws Japanese-occupied Northeast China as part of Japan, which is returned to China using the 1930 outline;
- `view` — areas the source folds into the wrong polity are separated or reassigned using Natural Earth's China point-of-view boundaries: the West Bank and the Gaza Strip are shown as Palestine, and Yunnan and Ngari, drawn as part of South-East or South Asian states, go back to the polities that held them;
- `drop` — remove a polity whose date and place are both wrong, such as Nanzhao drawn in eastern Myanmar in 700;
- `contested` — Kashmir, disputed between India and Pakistan, is outlined separately and left uncoloured in slices from 1949 on;
- `transfer` — move Zangnan and the disputed areas on the western and middle sectors of the China-India border into China, using Natural Earth's China point-of-view data;
- `claimLand` / `draw` — areas the source leaves blank or assigns wrongly are drawn from schematic outlines, such as the Han Protectorate of the Western Regions and Hexi commanderies, the Tang Anxi Protectorate and Kuye Island (Sakhalin) under the Qing;
- `synthetic` — new slices for key years missing from the source: Qin unification (221 BCE), Treaty of Shaoxing (1142), rise of the Mongols (1206), fall of the Jin (1234), early Ming (1368), Ming-Qing transition (1644), Republic of China (1912), People's Republic of China (1949).

## How it works

- **Map engine** (`src/modules/map_view/engine`) — the main thread draws no map vectors at all. A background painter produces two kinds of bitmap: one of the whole world, and a crisp one for the current view. At rest you see the crisp one; as soon as the camera moves, the whole-world bitmap takes over and each frame only changes a CSS transform, leaving the compositing to the browser. While the camera is in flight the painter is already working on the destination, which fades in on approach, so nothing is left to draw on landing. Resting the pointer on a nation is enough to have its pictures prepared in advance.
- **Initial load** (`scripts/vite`) — long-form narration is split into one bundle per language and fetched only after the opening scroll; Chinese fonts are re-subset to the characters the site actually uses, so the first screen needs two or three slices.
- **Entry pages** (`scripts/vite/pages.ts`) — the build writes a page in each language for every event, person, nation, war, tour, city and route, carrying its own title, description, picture and text while remaining the same app.
- **Journeys** (`src/modules/figure_route`) — each leg is drawn as an arc, so outbound and return trips along the same road separate naturally; sea legs with intermediate points run through them as a smooth spline. A land mask decides the brush: solid ink on land, dashed blue at sea, fine dots in the air, and the traveller boards a ship when the route leaves the shore.
- **Fronts** (`src/modules/battle_map`) — each front line is a spline through its recorded points, resampled by arc length to a fixed number of evenly spaced points, so the lines of neighbouring phases can be interpolated point by point and glide during playback; offensive arrows are cut from their splines by progress and taper from tail to head.
- **Cities and routes** (`src/modules/places`) — drawn on the effects canvas above the map. The world view marks only the great capitals of the year and more cities appear as you zoom in; city names keep clear of one another, of state names and of event labels. The layer is redrawn only when the year crosses a founding, a renaming or a move of capital.
- **Music** (`src/modules/sound`) — Karplus-Strong plucked strings, a flute and a drone synthesised with Web Audio; no audio files.
  You can swap in a looping audio file instead: set `VITE_BGM_URL` at build time to a path relative to the site root (e.g. `audio/bgm.mp3` for a file in `public/audio/`) or a full URL — in `.env.local` locally, or in the project's Environment Variables on Vercel, then redeploy. The synthesised music, and its regional changes, are then switched off. Only use music you have the right to play publicly.
- **Languages** (`src/locale`) — interface strings are one file per language; content data keeps both languages side by side and `tx()` picks the current one.

## Performance

Same machine, same actions (Chromium at 1440×860 in a 4-core cloud container with no GPU, so everything is composited in software; an everyday computer is considerably faster):

| Switching between 10 nations, per switch | Before background painting | Now |
| --- | --- | --- |
| Main-thread blocking time (4x CPU slowdown, roughly a mid-range phone) | 1962 ms | 20 ms |
| Total main-thread work (4x slowdown) | 3779 ms | 1857 ms |
| Frames per second (4x slowdown) | 9 | 45 |
| Stalls over 50 ms (no slowdown) | 7 | 0 |
| Total main-thread work (no slowdown) | 2406 ms | 533 ms |

| First load at 10 Mbps, 60 ms latency (Chinese / English) | Before background painting | Now |
| --- | --- | --- |
| Download, including map data fetched by workers | 4621 / 3165 KB | 4290 / 2950 KB |
| Ready to unroll | 5.7 / 4.5 s | 5.6 / 4.2 s |

Blocking time is the part of each long task beyond 50 ms, summed, as in Lighthouse's Total Blocking Time; the slowdown applies to the main thread only. The two versions were run alternately, three times each, and averaged; cloud containers vary, and single runs of the current version block for anywhere between 4 and 30 ms. To measure it yourself, run `npm run build && npm run preview`, then `npm run bench` in another terminal.

## Project structure

```
scripts/                 data pipeline (download, borders, base map, relief, Wikipedia, verification)
public/data/borders      time-slice TopoJSON, index, area table, correction log
public/data/base         land, lakes, rivers, relief texture, South China Sea layer
scripts/vite             build plugins (content splitting, font subsetting, entry pages)
public/images            images for events, figures, journey stops, wars, cities and routes (WebP)
src/data                 events, journeys, wars and front lines, cities, routes, lineages, per-nation chronologies, rulers and era names, themed tours, names of polities and places, sources
src/locale               interface strings (Chinese, English)
src/store                global state (zustand)
src/modules/map_view     Canvas ink-wash map engine: projection, paper, base map, colouring, labels, background painter, stacked sheets
src/modules/…            timeline, playback and tour, detail cards, panels, territory, journeys, fronts, cities and routes, search, quiz, music, share cards and links, border films, embeds, sprites, intro, notes
tests                    unit tests (vitest) and end-to-end tests (Playwright)
docs/content-guide.md    content writing guide (Chinese)
```

## Notes on borders

- Historical borders are scholarly reconstructions; most boundaries are approximate, and changes jump between time slices rather than varying year by year.
- Borders, place names and wording that concern China follow documents published by the Chinese government: the [rules on the content of public maps](https://www.gov.cn/zhengce/zhengceku/2023-02/17/content_5741977.htm) and the white papers on [Xizang](https://www.chinanews.com/gn/2021/05-21/9482246.shtml), [Xinjiang](https://www.gov.cn/zhengce/2019-07/21/content_5412300.htm), [Taiwan](https://www.gov.cn/zhengce/2022-08/10/content_5704839.htm) and [Diaoyu Dao](https://www.mfa.gov.cn/web/ziliao_674904/zcwj_674915/201209/t20120925_7949931.shtml). Every such decision is recorded with its source in the correction log.
- Xizang from the Yuan dynasty on and Taiwan from the Qing dynasty on are shown within the territory of the Chinese central government of the time. Taiwan was occupied by Japan from 1895 to 1945; since the rules call for historical borders to be drawn as they actually were, those slices are coloured accordingly and the island is labelled "Taiwan (occupied by Japan)". Outer Mongolia during the Republic of China is shown according to its legal status before 1946.
- Zangnan and the disputed areas on the western and middle sectors of the China-India border are shown as part of China from the 1650 slice on. Slices from 1949 on include the dashed line, the islands of the South China Sea and Diaoyu Dao, and show Kashmir separately and uncoloured.
- This is an illustrative map that has not been through official map review. It is not a standard map and must not be used as a basis for delimiting boundaries; publishing maps with national borders in China requires review and an approval number.
