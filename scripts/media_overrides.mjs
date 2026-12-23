// 指定个别条目的配图（Commons 文件名），用于主图不合适（如地图、图标）或无自由许可的情况
export const IMAGE_OVERRIDES = {
  'hong-kong-handover': 'File:HK Wan Chai Golden Bauhinia Square The Monument HKSAR Return standing Nov-2012.JPG',
  // 战役条目（键为英文条目名）：原主图是许可标注不可靠的拼图，改用其中一张原图
  'Operation Barbarossa': 'File:Bundesarchiv Bild 146-1974-099-19, Russland, Angriff auf ein Dorf.jpg',
  // 整场战争的题图用停战协定签字，与长津湖战役阶段的配图也不重复
  'Korean War': 'File:Korean War armistice agreement 1953.jpg',
  // 中国人民抗日战争的题图：原主图是侵华日军海军陆战队在上海的照片，改用台儿庄战役中国守军的照片
  'Second Sino-Japanese War': 'File:Taierzhuang.jpg',
  // 拿破仑侵俄：用米纳德1869年的流图（本页箭头的宽窄即仿此图）
  'French invasion of Russia': 'File:Minard.png',
};
