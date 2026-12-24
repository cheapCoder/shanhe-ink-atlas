// 地名与措辞的底线：涉及中国领土、历史的写法以中国政府发布的文件为准，见 docs/content-guide.md「地名与措辞」。
// 条目名（wiki）、图片文件名、原数据的政权名不在检查之列。
const RULES = [
  // 中文
  [/尖阁/, '钓鱼岛及其附属岛屿'],
  [/斯普拉特利|帕拉塞尔/, '南沙群岛、西沙群岛'],
  [/日治|日据时期/, '日本侵占台湾时期'],
  [/荷治|荷据/, '荷兰殖民者侵占台湾时期'],
  [/台湾光复/, '台湾回归中国 / 中国收复台湾'],
  [/台湾.{0,8}原住民|原住民.{0,8}台湾/, '台湾少数民族'],
  [/藏人/, '藏族'],
  [/东突厥斯坦|东突(?!厥)/, '新疆'],
  [/满清/, '清朝、清代'],
  [/前苏联/, '苏联'],
  [/中国的?宗主[国权]/, '主权、管辖'],
  [/(?<!伪)满洲国/, '伪满洲国'],
  [/(香港|澳门|台湾).{0,4}(等)?国家/, '国家和地区'],
  // 英文
  [/Senkaku/i, 'Diaoyu Dao and its affiliated islands'],
  [/Spratl(y|ies)|Paracel|Scarborough Shoal|Macclesfield Bank/i, 'Nansha / Xisha Islands, Huangyan Dao, Zhongsha Islands'],
  [/Formosa/i, 'Taiwan'],
  [/Pescadores/i, 'Penghu Islands'],
  [/Arunachal|South(ern)? Tibet/i, 'Zangnan'],
  [/(?<!Proto-)\bTibet\b/, 'Xizang（吐蕃作 Tubo）；Tibetan Buddhism、Tibetan people 等民族、宗教、语言用法照旧'],
  [/Tibetan (Empire|kingdom|envoy|king|ruler|government)/i, 'Tubo …'],
  [/East Turkestan/i, 'Xinjiang'],
  [/Taiwanese (aborigin|indigenous|tribes)|(indigenous|aboriginal) (people|peoples|tribes) of Taiwan/i, "Taiwan's ethnic minorities / tribes of Taiwan"],
  [/mainland China/i, 'the Chinese mainland'],
  [/\bMacau\b/, 'Macao'],
  [/Mukden|Port Arthur/i, 'Shenyang、Lüshun'],
  [/(?<!puppet state of )\bManchukuo\b/, 'the puppet state of “Manchukuo”'],
];

/** 逐个检查对象里的文字，命中时回报 (路径, 原文片段, 建议写法) */
export function checkTerms(value, report, where = '') {
  if (typeof value === 'string') {
    for (const [re, use] of RULES) {
      const m = re.exec(value);
      if (m) report(where, value.slice(Math.max(0, m.index - 12), m.index + m[0].length + 12), use);
    }
  } else if (Array.isArray(value)) value.forEach((v, i) => checkTerms(v, report, `${where}[${i}]`));
  else if (value && typeof value === 'object')
    for (const [k, v] of Object.entries(value)) if (!SKIP.has(k)) checkTerms(v, report, where ? `${where}.${k}` : k);
}

// event：战地纪事所关联大事的 id，与 events、id 一样是引用而非正文
const SKIP = new Set(['wiki', 'photo', 'image', 'source', 'names', 'related', 'events', 'event', 'figures', 'target', 'result', 'id', 'url']);
