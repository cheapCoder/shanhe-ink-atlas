// 专题导览：每条路线由若干则大事依时间先后串成，条目 id 见 events/（先后次序由程序按年份排定）。
// 途中不经过的年代直接掠过，因此大事再多，读者也能挑一条短路线从容看完
import type { Text } from '../types.ts';

export interface Tour {
  id: string;
  // 印文：一个汉字
  glyph: string;
  name: Text;
  note: Text;
  events: string[];
}

export const TOURS: Tour[] = [
  {
    id: 'silk-road',
    glyph: '丝',
    name: { zh: '丝路驼铃', en: 'The Silk Roads' },
    note: { zh: '从张骞出使到藏经洞重见天日', en: 'From Zhang Qian to the cave library of Dunhuang' },
    events: ['zhang-qian-mission', 'white-horse-temple', 'cai-lun-paper', 'gupta-golden-age', 'byzantine-silkworms', 'battle-of-talas', 'founding-of-baghdad', 'house-of-wisdom', 'diamond-sutra', 'canon-of-medicine', 'genghis-khan-1206', 'siege-of-baghdad', 'black-death', 'ulugh-beg-observatory', 'isfahan-capital', 'torghut-return', 'dunhuang-library-cave'],
  },
  {
    id: 'age-of-sail',
    glyph: '帆',
    name: { zh: '沧海扬帆', en: 'The Age of Sail' },
    note: { zh: '人类怎样把几片大洋连成一张网', en: 'How people joined the oceans into one web' },
    events: ['lapita-voyages', 'norse-vinland', 'chola-srivijaya', 'quanzhou-maritime-trade', 'kilwa-swahili-trade', 'zheng-he-voyages', 'conquest-of-ceuta', 'columbus-1492', 'treaty-of-tordesillas', 'da-gama-india', 'capture-of-malacca', 'magellan-circumnavigation', 'manila-galleon', 'spanish-armada', 'dutch-east-india-company', 'jamestown', 'easter-island-1722', 'cook-botany-bay', 'suez-canal', 'panama-canal'],
  },
  {
    id: 'science',
    glyph: '格',
    name: { zh: '格物致知', en: 'The Ascent of Science' },
    note: { zh: '从零的写法到人类基因组', en: 'From the rules of zero to the human genome' },
    events: ['library-of-alexandria', 'brahmagupta-zero', 'al-khwarizmi-algebra', 'house-of-wisdom', 'canon-of-medicine', 'dream-pool-essays', 'de-revolutionibus', 'galileo-telescope', 'newton-principia', 'linnaeus-species-plantarum', 'smallpox-vaccination', 'origin-of-species', 'periodic-table', 'pasteur-rabies-vaccine', 'x-rays-discovered', 'einstein-annus-mirabilis', 'penicillin', 'dna-double-helix', 'artemisinin-discovered', 'dolly-the-sheep', 'human-genome-project'],
  },
  {
    id: 'inventions',
    glyph: '巧',
    name: { zh: '发明改变世界', en: 'Inventions that Changed the World' },
    note: { zh: '纸、火药、蒸汽、电与网络', en: 'Paper, gunpowder, steam, electricity and the net' },
    events: ['cuneiform-writing', 'cai-lun-paper', 'wujing-zongyao-gunpowder', 'bi-sheng-movable-type', 'gutenberg-bible', 'industrial-revolution', 'montgolfier-balloon', 'stockton-darlington-railway', 'daguerreotype-1839', 'morse-telegraph', 'edison-light-bulb', 'lumiere-cinema', 'wright-brothers-flight', 'baird-television', 'eniac', 'transistor-invented', 'shinkansen-opened', 'arpanet-first-message', 'world-wide-web', 'alphago-lee-sedol'],
  },
  {
    id: 'china',
    glyph: '华',
    name: { zh: '华夏二十四章', en: 'China in Twenty-four Scenes' },
    note: { zh: '由甲骨文到改革开放', en: 'From oracle bones to reform and opening up' },
    events: ['oracle-bones', 'battle-of-muye', 'confucius-travels', 'qin-unification', 'zhang-qian-mission', 'shiji', 'cai-lun-paper', 'battle-of-red-cliffs', 'sui-grand-canal', 'tang-founding', 'an-lushan-rebellion', 'song-founding', 'bi-sheng-movable-type', 'yuan-founding', 'ming-founding', 'zheng-he-voyages', 'bencao-gangmu', 'fall-of-ming', 'dream-of-the-red-chamber', 'first-opium-war', 'xinhai-revolution', 'cpc-founding', 'prc-founding', 'reform-and-opening'],
  },
  {
    id: 'world-wars',
    glyph: '战',
    name: { zh: '两次世界大战', en: 'The World Wars' },
    note: { zh: '三十年间的崩塌与重建', en: 'Three decades of collapse and rebuilding' },
    events: ['russo-japanese-war', 'world-war-one', 'gallipoli-campaign', 'october-revolution', 'influenza-pandemic-1918', 'may-fourth', 'wall-street-crash', 'mukden-incident', 'marco-polo-bridge', 'nanjing-massacre', 'world-war-two', 'pearl-harbor', 'battle-of-stalingrad', 'normandy-landings', 'bretton-woods', 'hiroshima', 'united-nations'],
  },
  {
    id: 'revolutions',
    glyph: '革',
    name: { zh: '革命年代', en: 'An Age of Revolutions' },
    note: { zh: '王权、殖民与旧制度如何被推翻', en: 'How crowns, colonies and old orders fell' },
    events: ['magna-carta', 'act-of-abjuration', 'glorious-revolution', 'us-declaration', 'tupac-amaru-rebellion', 'storming-of-bastille', 'haitian-revolution', 'grito-de-dolores', 'battle-of-boyaca', 'brazil-independence', 'november-uprising', 'communist-manifesto', 'taiping-rebellion', 'meiji-restoration', 'persian-constitutional-revolution', 'mexican-revolution', 'xinhai-revolution', 'october-revolution', 'cpc-founding', 'ghana-independence', 'end-of-apartheid'],
  },
  {
    id: 'faiths',
    glyph: '教',
    name: { zh: '信仰远行', en: 'Faiths on the Move' },
    note: { zh: '佛教、基督教与伊斯兰教的传播', en: 'The spread of Buddhism, Christianity and Islam' },
    events: ['buddha-enlightenment', 'crucifixion-of-jesus', 'white-horse-temple', 'edict-of-milan', 'aksum-christianity', 'hagia-sophia', 'hijrah', 'borobudur', 'diamond-sutra', 'baptism-of-poland', 'christianization-of-rus', 'east-west-schism', 'first-crusade', 'ananda-temple-bagan', 'lalibela-churches', 'tripitaka-koreana', 'mansa-musa-hajj', 'ninety-five-theses', 'kongo-royal-baptism', 'ricci-in-beijing'],
  },
  {
    id: 'plagues',
    glyph: '灾',
    name: { zh: '瘟疫与天灾', en: 'Plague and Disaster' },
    note: { zh: '火山、地震与病菌改写的历史', en: 'History rewritten by volcanoes, quakes and germs' },
    events: ['bronze-age-collapse', 'vesuvius-79', 'plague-of-justinian', 'samalas-eruption', 'black-death', 'columbian-exchange', 'shaanxi-earthquake', 'lisbon-earthquake', 'smallpox-vaccination', 'krakatoa-eruption', 'influenza-pandemic-1918', 'north-sea-flood-delta-works', 'smallpox-eradicated', 'chernobyl-disaster', 'covid-19-pandemic'],
  },
  {
    id: 'money',
    glyph: '钱',
    name: { zh: '钱的历史', en: 'A History of Money' },
    note: { zh: '从吕底亚钱币到国际金融危机', en: 'From Lydian coins to the financial crisis' },
    events: ['lydian-coinage', 'jiaozi', 'ghana-empire-gold', 'wang-anshi-reforms', 'mansa-musa-hajj', 'hanseatic-diet-1356', 'potosi-silver', 'manila-galleon', 'single-whip-law', 'dutch-east-india-company', 'amsterdam-stock-exchange', 'tulip-mania', 'brazilian-gold-rush', 'wealth-of-nations', 'industrial-revolution', 'wall-street-crash', 'bretton-woods', 'oil-crisis-1973', 'reform-and-opening', 'china-joins-wto', 'global-financial-crisis'],
  },
  {
    id: 'arts',
    glyph: '艺',
    name: { zh: '不朽之作', en: 'Works that Endure' },
    note: { zh: '石头、纸上与音乐里的人类', en: 'Humanity in stone, on paper and in music' },
    events: ['great-pyramid', 'shiji', 'hagia-sophia', 'borobudur', 'tale-of-genji', 'shahnameh', 'qingming-scroll', 'angkor-wat', 'moai-of-rapa-nui', 'divine-comedy', 'florence-cathedral-dome', 'michelangelo-david', 'sistine-chapel-ceiling', 'benin-bronzes', 'selimiye-mosque', 'don-quixote', 'taj-mahal', 'night-watch', 'magic-flute', 'dream-of-the-red-chamber', 'beethoven-ninth', 'first-impressionist-exhibition', 'starry-night', 'sydney-opera-house'],
  },
  {
    id: 'americas',
    glyph: '羽',
    name: { zh: '美洲三千年', en: 'Three Thousand Years of the Americas' },
    note: { zh: '玉米与羽蛇的世界，以及它遭遇的一切', en: 'The world of maize and feathered serpents, and what befell it' },
    events: ['olmec-civilization', 'teotihuacan', 'pakal-palenque', 'cahokia-mounds', 'chan-chan', 'founding-of-tenochtitlan', 'inca-pachacuti', 'columbus-1492', 'columbian-exchange', 'fall-of-tenochtitlan', 'battle-of-cajamarca', 'potosi-silver', 'popol-vuh-manuscript', 'us-declaration', 'tupac-amaru-rebellion', 'haitian-revolution', 'grito-de-dolores', 'brazil-independence', 'battle-of-ayacucho', 'american-civil-war', 'mexican-revolution', 'panama-canal', 'brasilia-inaugurated'],
  },
  {
    id: 'africa',
    glyph: '非',
    name: { zh: '非洲大陆', en: 'The African Story' },
    note: { zh: '金字塔、黄金、港城与独立', en: 'Pyramids, gold, port cities and independence' },
    events: ['egypt-unification', 'great-pyramid', 'aksum-christianity', 'ghana-empire-gold', 'lalibela-churches', 'mansa-musa-hajj', 'kilwa-swahili-trade', 'great-zimbabwe', 'songhai-empire', 'kongo-royal-baptism', 'timbuktu-scholarship', 'atlantic-slave-trade', 'benin-bronzes', 'battle-of-tondibi', 'gondar-capital', 'suez-canal', 'battle-of-isandlwana', 'berlin-conference', 'battle-of-adwa', 'ghana-independence', 'year-of-africa', 'oau-founded', 'end-of-apartheid'],
  },
  {
    id: 'stars',
    glyph: '星',
    name: { zh: '仰望星空', en: 'Reaching for the Stars' },
    note: { zh: '从古人观天到拍下黑洞', en: 'From watching the sky to picturing a black hole' },
    events: ['stonehenge', 'aryabhatiya', 'shoushi-calendar', 'ulugh-beg-observatory', 'de-revolutionibus', 'gregorian-calendar', 'galileo-telescope', 'newton-principia', 'montgolfier-balloon', 'wright-brothers-flight', 'einstein-annus-mirabilis', 'hubble-law', 'sputnik-1', 'gagarin-spaceflight', 'apollo-11', 'dong-fang-hong-1', 'chang-e-4', 'first-black-hole-image'],
  },
  {
    id: 'excavations',
    glyph: '掘',
    name: { zh: '掘地寻古', en: 'Digging Up the Past' },
    note: { zh: '那些改写历史的重见天日', en: 'Discoveries that rewrote history' },
    events: ['rosetta-stone', 'hieroglyphs-deciphered', 'mouhot-angkor', 'oracle-bones-discovery', 'dunhuang-library-cave', 'tutankhamun-tomb', 'peking-man-skull', 'vasa-salvaged', 'terracotta-army-discovery', 'lucy-discovered', 'vergina-royal-tombs', 'lord-of-sipan'],
  },
];

export const TOUR_BY_ID = new Map(TOURS.map((t) => [t.id, t]));
