import type { City } from '../../types.ts';

// 历史名城 · 东亚、东南亚、南亚与中亚。撰写约定见 docs/content-guide.md
export const CITIES_ASIA: City[] = [
  // 朝鲜半岛
  {
    id: 'seoul', coord: [126.978, 37.566], rank: 3, founded: -18, approx: true,
    names: [
      { from: -18, name: { zh: '慰礼城', en: 'Wiryeseong' } },
      { from: 757, name: { zh: '汉阳', en: 'Hanyang' } },
      { from: 1395, name: { zh: '汉城', en: 'Hanseong' } },
      { from: 1910, name: { zh: '京城', en: 'Keijo' } },
      { from: 1946, name: { zh: '首尔', en: 'Seoul' } },
    ],
    capital: [
      { from: -18, to: 475, of: { zh: '百济', en: 'Baekje' } },
      { from: 1394, to: 1399, of: { zh: '朝鲜王朝', en: 'Joseon' } },
      { from: 1405, to: 1897, of: { zh: '朝鲜王朝', en: 'Joseon' } },
      { from: 1897, to: 1910, of: { zh: '大韩帝国', en: 'Korean Empire' } },
      { from: 1948, to: 2025, of: { zh: '大韩民国', en: 'Republic of Korea' } },
    ],
    summary: {
      zh: '朝鲜半岛中部汉江畔的古城。相传公元前18年百济定都慰礼城于此；1394年朝鲜王朝迁都汉阳，次年改称汉城，此后五百年间为王朝的政治中心，景福宫、昌德宫与城墙至今尚存。日本殖民统治时期称京城，1946年改名首尔，1948年起为大韩民国首都，如今是人口近千万的大都市。',
      en: 'An old city on the Han River in the middle of the Korean peninsula. According to tradition, Baekje set up its capital of Wiryeseong here in 18 BCE. In 1394 the Joseon dynasty moved its capital to Hanyang, renamed Hanseong the next year, and it remained the seat of the kingdom for five centuries; the Gyeongbokgung and Changdeokgung palaces and parts of the city wall still stand. Called Keijo under Japanese colonial rule, it was renamed Seoul in 1946 and became the capital of the Republic of Korea in 1948.',
    },
    lineage: 'korea',
    wiki: { zh: '首尔', en: 'Seoul' },
  },
  {
    id: 'pyongyang', coord: [125.754, 39.019], rank: 2, founded: -108,
    names: [
      { from: -108, name: { zh: '乐浪', en: 'Lelang' } },
      { from: 427, name: { zh: '平壤', en: 'Pyongyang' } },
    ],
    capital: [
      { from: 427, to: 668, of: { zh: '高句丽', en: 'Goguryeo' } },
      { from: 1948, to: 2025, of: { zh: '朝鲜民主主义人民共和国', en: 'Democratic People\'s Republic of Korea' } },
    ],
    summary: {
      zh: '大同江畔的古城。公元前108年汉武帝灭卫满朝鲜，设乐浪郡，郡治在今平壤一带。427年中国古代东北地方民族政权高句丽迁都于此；668年唐与新罗联军攻灭高句丽，唐朝在平壤设安东都护府。高丽王朝以此为西京。1948年起为朝鲜民主主义人民共和国首都，朝鲜战争中城市几乎被夷为平地，战后重建。',
      en: 'An old city on the Taedong River. After Emperor Wu of Han destroyed Wiman Joseon in 108 BCE, the Lelang commandery was set up with its seat in the Pyongyang area. In 427 Goguryeo, a regional ethnic regime of ancient Northeast China, moved its capital here; after Tang and Silla forces destroyed Goguryeo in 668, the Tang placed the Protectorate General to Pacify the East at Pyongyang. Goryeo made it its Western Capital. Since 1948 it has been the capital of North Korea; flattened in the Korean War, it was rebuilt afterwards.',
    },
    lineage: 'korea',
    wiki: { zh: '平壤', en: 'Pyongyang' },
  },
  {
    id: 'gyeongju', coord: [129.212, 35.856], rank: 2, founded: -57, approx: true,
    names: [
      { from: -57, name: { zh: '金城', en: 'Geumseong' } },
      { from: 940, name: { zh: '庆州', en: 'Gyeongju' } },
    ],
    capital: [{ from: -57, to: 935, of: { zh: '新罗', en: 'Silla' } }],
    summary: {
      zh: '新罗近千年的都城，当时称金城、徐罗伐。7世纪后期新罗统一大同江以南地区后，这里成为半岛的政治文化中心，《三国遗事》称其全盛时有十七万余户。佛国寺、石窟庵、瞻星台等遗迹至今尚存，均列入世界遗产。935年新罗归降高丽，940年城市改名庆州。',
      en: 'Capital of Silla for nearly a thousand years, known then as Geumseong or Seorabeol. After Silla unified the peninsula south of the Taedong River in the late 7th century, the city became the political and cultural centre of the peninsula; the Samguk yusa credits it with over 178,000 households at its height. Bulguksa temple, the Seokguram grotto and the Cheomseongdae observatory survive as World Heritage sites. Silla submitted to Goryeo in 935, and the city was renamed Gyeongju in 940.',
    },
    lineage: 'korea',
    wiki: { zh: '慶州市', en: 'Gyeongju' },
  },
  {
    id: 'kaesong', coord: [126.554, 37.971], rank: 2, founded: 919,
    names: [
      { from: 919, name: { zh: '开州', en: 'Gaeju' } },
      { from: 960, name: { zh: '开京', en: 'Gaegyeong' } },
      { from: 995, name: { zh: '开城', en: 'Kaesong' } },
    ],
    capital: [
      { from: 919, to: 1232, of: { zh: '高丽', en: 'Goryeo' } },
      { from: 1270, to: 1392, of: { zh: '高丽', en: 'Goryeo' } },
      { from: 1392, to: 1394, of: { zh: '朝鲜王朝', en: 'Joseon' } },
      { from: 1399, to: 1405, of: { zh: '朝鲜王朝', en: 'Joseon' } },
    ],
    summary: {
      zh: '高丽王朝的都城。918年王建建立高丽，次年定都家乡松岳，称开州，960年改称开京，此后四百余年为半岛的政治与商业中心，蒙古入侵时王室曾避居江华岛（1232—1270）。英文 Korea 一名即源自高丽。1392年李成桂在此建立朝鲜王朝，两年后迁都汉阳。满月台宫址等遗迹列入世界遗产，城市以出产人参闻名。',
      en: 'Capital of the Goryeo dynasty. Wang Geon founded Goryeo in 918 and the next year made his home town of Songak its capital, first called Gaeju and from 960 Gaegyeong. For over four centuries it was the political and commercial centre of the peninsula, though the court took refuge on Ganghwa Island during the Mongol invasions (1232-1270). The name Korea comes from Goryeo. Yi Seong-gye founded Joseon here in 1392 and moved the capital to Hanyang two years later. The Manwoldae palace site is a World Heritage site, and the city is known for its ginseng.',
    },
    lineage: 'korea',
    wiki: { zh: '开城市', en: 'Kaesong' },
  },
  {
    id: 'buyeo', coord: [126.91, 36.275], rank: 1, founded: 538,
    names: [
      { from: 538, name: { zh: '泗沘', en: 'Sabi' } },
      { from: 757, name: { zh: '扶余', en: 'Buyeo' } },
    ],
    capital: [{ from: 538, to: 660, of: { zh: '百济', en: 'Baekje' } }],
    summary: {
      zh: '百济后期的都城泗沘。538年百济圣王从熊津迁都于此，百济的佛教与工艺在此臻于鼎盛，并经海路传入日本。660年唐与新罗联军攻破泗沘，百济灭亡；663年唐军又在白江口大败日本与百济残部的联军。今为韩国忠清南道扶余郡，扶苏山城、定林寺址等属世界遗产“百济历史遗迹区”。',
      en: 'Sabi, the last capital of Baekje. King Seong moved the court here from Ungjin in 538, and Baekje Buddhism and craftsmanship reached their height here, passing across the sea to Japan. In 660 a Tang and Silla alliance took Sabi and Baekje fell; in 663 Tang forces crushed the Japanese and Baekje loyalist fleet at the Battle of Baekgang. The town is now Buyeo County in South Chungcheong, and the Busosanseong fortress and Jeongnimsa temple site belong to the Baekje Historic Areas World Heritage site.',
    },
    lineage: 'korea',
    wiki: { zh: '扶余郡', en: 'Buyeo County' },
  },
  {
    id: 'busan', coord: [129.075, 35.18], rank: 1, founded: 1407,
    names: [{ from: 1407, name: { zh: '釜山', en: 'Busan' } }],
    summary: {
      zh: '朝鲜半岛东南端的港口。1407年朝鲜王朝把日本商船限定在富山浦（今釜山）等港口停泊，此后在此设立倭馆；1592年丰臣秀吉发动侵朝战争，首战即攻陷釜山。1876年《江华条约》使釜山成为朝鲜最早的通商口岸。朝鲜战争期间韩国政府迁至釜山，这里成为战时临时首都和最后的防守据点。今为韩国第二大城市和最大港口。',
      en: 'A port at the southeastern tip of the Korean peninsula. In 1407 Joseon restricted Japanese merchant ships to Busanpo and a few other ports, and a Japanese trading house was later set up here; in 1592 Toyotomi Hideyoshi\'s invasion of Korea began with the capture of Busan. The Treaty of Ganghwa of 1876 made it Korea\'s first treaty port. During the Korean War the South Korean government moved here, making Busan a wartime temporary capital and the last line of defence. It is now South Korea\'s second city and largest port.',
    },
    lineage: 'korea',
    wiki: { zh: '釜山广域市', en: 'Busan' },
  },

  // 日本
  {
    id: 'nara', coord: [135.805, 34.685], rank: 2, founded: 710,
    names: [
      { from: 710, name: { zh: '平城京', en: 'Heijo-kyo' } },
      { from: 784, name: { zh: '奈良', en: 'Nara' } },
    ],
    capital: [
      { from: 710, to: 740, of: { zh: '日本', en: 'Japan' } },
      { from: 745, to: 784, of: { zh: '日本', en: 'Japan' } },
    ],
    summary: {
      zh: '奈良时代的都城平城京。710年元明天皇迁都于此，城市仿照唐长安的棋盘格局规划，朱雀大路纵贯南北。圣武天皇在此兴建东大寺，752年大佛开眼；唐朝高僧鉴真东渡后于759年创建唐招提寺，正仓院至今保存着经丝绸之路传来的珍宝。784年迁都长冈京后宫城荒废，城市依托寺社延续至今。',
      en: 'Heijo-kyo, the capital of the Nara period. Empress Genmei moved the court here in 710, and the city was laid out on a grid modelled on Tang Chang\'an, with the broad Suzaku avenue running north to south. Emperor Shomu built Todai-ji, whose Great Buddha was consecrated in 752; the Chinese monk Jianzhen founded Toshodai-ji in 759 after reaching Japan, and the Shosoin still keeps treasures brought along the Silk Road. After the court moved to Nagaoka in 784 the palace fell into ruin, but the town lived on around its temples.',
    },
    lineage: 'japan',
    wiki: { zh: '奈良市', en: 'Nara, Nara' },
  },
  {
    id: 'kyoto', coord: [135.768, 35.012], rank: 3, founded: 794,
    names: [
      { from: 794, name: { zh: '平安京', en: 'Heian-kyo' } },
      { from: 1868, name: { zh: '京都', en: 'Kyoto' } },
    ],
    capital: [{ from: 794, to: 1868, of: { zh: '日本', en: 'Japan' } }],
    summary: {
      zh: '日本的千年古都。794年桓武天皇迁都平安京，城市仿照唐长安与洛阳布局，平安时代后期起通称京都，直到明治初年天皇迁往东京，一直是日本的都城。平安时代的宫廷文化在此孕育出《源氏物语》；1467年爆发的应仁之乱使城市大半焚毁。二战中京都基本免于空袭，清水寺、金阁寺等17处古迹列入世界遗产。',
      en: 'Japan\'s capital for a thousand years. Emperor Kanmu moved the court to Heian-kyo in 794, laying the city out after Tang Chang\'an and Luoyang; from the late Heian period it was generally called Kyoto, and it remained the imperial capital until the emperor moved to Tokyo after the Meiji Restoration. Heian court culture produced The Tale of Genji here, and the Onin War that broke out in 1467 burned much of the city. Largely spared bombing in the Second World War, Kyoto has seventeen World Heritage sites, among them Kiyomizu-dera and Kinkaku-ji.',
    },
    lineage: 'japan',
    wiki: { zh: '京都市', en: 'Kyoto' },
  },
  {
    id: 'kamakura', coord: [139.547, 35.319], rank: 1, founded: 1180,
    names: [{ from: 1180, name: { zh: '镰仓', en: 'Kamakura' } }],
    summary: {
      zh: '日本第一个武家政权的所在地。1180年源赖朝以镰仓为根据地，1192年受封征夷大将军，镰仓幕府在此执政，与京都朝廷并立，开启了近七百年的武家政治。蒙古两次东征日本（1274、1281）时，幕府由此调度九州防务。1333年幕府被攻灭，城市随之衰落。露天的镰仓大佛与鹤冈八幡宫至今是著名古迹。',
      en: 'Seat of Japan\'s first warrior government. Minamoto no Yoritomo made Kamakura his base in 1180 and was appointed shogun in 1192; the Kamakura shogunate governed from here alongside the imperial court in Kyoto, beginning nearly seven centuries of warrior rule. During the Mongol invasions of 1274 and 1281 the shogunate directed the defence of Kyushu from Kamakura. The shogunate fell in 1333 and the town declined. Its open-air Great Buddha and the Tsurugaoka Hachimangu shrine remain famous landmarks.',
    },
    lineage: 'japan',
    wiki: { zh: '镰仓市', en: 'Kamakura' },
  },
  {
    id: 'tokyo', coord: [139.752, 35.685], rank: 3, founded: 1457,
    names: [
      { from: 1457, name: { zh: '江户', en: 'Edo' } },
      { from: 1868, name: { zh: '东京', en: 'Tokyo' } },
    ],
    capital: [{ from: 1868, to: 2025, of: { zh: '日本', en: 'Japan' } }],
    summary: {
      zh: '1457年武将太田道灌在此筑江户城。1603年德川家康开设江户幕府，江户成为日本实际的政治中心，18世纪人口逾百万，是当时世界上最大的城市之一。1868年明治维新后改名东京，意为“东方的京城”，天皇迁居于此。城市在1923年关东大地震和1945年美军大轰炸中两度几乎全毁，战后重建为全球最大的都市圈之一，1964年举办了亚洲首届夏季奥运会。',
      en: 'In 1457 the warlord Ota Dokan built Edo Castle here. When Tokugawa Ieyasu founded his shogunate in 1603, Edo became the real seat of power in Japan, and by the 18th century it had over a million people, among the largest cities in the world. After the Meiji Restoration of 1868 it was renamed Tokyo, "eastern capital", and the emperor moved here. Twice nearly destroyed, by the Great Kanto earthquake of 1923 and the American firebombing of 1945, it was rebuilt into one of the world\'s largest metropolitan areas and hosted Asia\'s first Summer Olympics in 1964.',
    },
    lineage: 'japan',
    wiki: { zh: '东京', en: 'Tokyo' },
  },
  {
    id: 'osaka', coord: [135.502, 34.694], rank: 2, founded: 645,
    names: [
      { from: 645, name: { zh: '难波', en: 'Naniwa' } },
      { from: 1496, name: { zh: '大坂', en: 'Osaka' } },
      { from: 1868, name: { zh: '大阪', en: 'Osaka' } },
    ],
    capital: [
      { from: 645, to: 654, of: { zh: '日本', en: 'Japan' } },
      { from: 744, to: 745, of: { zh: '日本', en: 'Japan' } },
    ],
    summary: {
      zh: '古称难波，濒临大阪湾，自古是日本通往大陆的门户，遣隋使、遣唐使多由此出航。645年孝德天皇迁都难波，744年圣武天皇又短暂以此为都。1583年丰臣秀吉在石山本愿寺旧址修筑大坂城，1615年大坂夏之阵后丰臣氏灭亡。江户时代这里是全国米粮与商品的集散地，号称“天下的厨房”；明治初年改写为大阪。',
      en: 'Known in early times as Naniwa, this port on Osaka Bay was Japan\'s gateway to the continent, and envoys to the Sui and Tang courts sailed from here. Emperor Kotoku moved the court to Naniwa in 645, and Emperor Shomu briefly made it the capital again in 744. In 1583 Toyotomi Hideyoshi built Osaka Castle on the site of the Ishiyama Hongan-ji temple; the Toyotomi line ended with the siege of 1615. In the Edo period the city was the clearing house for the nation\'s rice and goods, known as "the kitchen of the realm".',
    },
    lineage: 'japan',
    wiki: { zh: '大阪市', en: 'Osaka' },
  },
  {
    id: 'nagasaki', coord: [129.873, 32.75], rank: 2, founded: 1571,
    names: [{ from: 1571, name: { zh: '长崎', en: 'Nagasaki' } }],
    summary: {
      zh: '九州西岸的港口。1571年大名大村纯忠开港供葡萄牙船停泊，长崎迅速成为日本对外贸易和天主教传播的中心。德川幕府锁国后，1641年起只许荷兰与中国商船来此贸易，荷兰人被限居人工岛出岛，长崎成为日本了解西方的唯一窗口，“兰学”由此兴起。1945年8月9日美国在长崎投下第二颗原子弹，数万人罹难。',
      en: 'A port on the west coast of Kyushu. The daimyo Omura Sumitada opened it to Portuguese ships in 1571, and it quickly became the centre of Japan\'s foreign trade and of Catholic missions. Under the Tokugawa seclusion policy, from 1641 only Dutch and Chinese ships could trade here, the Dutch confined to the artificial island of Dejima, so Nagasaki became Japan\'s only window on the West and the birthplace of "Dutch learning". On 9 August 1945 the United States dropped the second atomic bomb on the city, killing tens of thousands.',
    },
    lineage: 'japan',
    wiki: { zh: '长崎市', en: 'Nagasaki' },
  },
  {
    id: 'hiroshima', coord: [132.455, 34.385], rank: 1, founded: 1589,
    names: [{ from: 1589, name: { zh: '广岛', en: 'Hiroshima' } }],
    summary: {
      zh: '濑户内海沿岸的城市。1589年大名毛利辉元在太田川三角洲修筑广岛城，城下町由此形成。明治以后广岛成为重要的军事基地，甲午战争期间日本大本营一度设在这里。1945年8月6日美国在广岛投下人类历史上第一颗用于实战的原子弹，市区大部被毁，到年底约14万人死亡。原爆圆顶屋作为和平纪念碑列入世界遗产。',
      en: 'A city on the Seto Inland Sea. The daimyo Mori Terumoto built Hiroshima Castle on the delta of the Ota River in 1589, and a castle town grew around it. After the Meiji Restoration it became a major military base, and during the First Sino-Japanese War of 1894-1895 the Imperial General Headquarters moved here. On 6 August 1945 the United States dropped the first atomic bomb used in war on Hiroshima, destroying most of the city; about 140,000 people had died by the end of the year. The A-Bomb Dome is a World Heritage site.',
    },
    lineage: 'japan',
    wiki: { zh: '广岛市', en: 'Hiroshima' },
  },
  {
    id: 'fukuoka', coord: [130.402, 33.59], rank: 1, founded: 759, approx: true,
    names: [
      { from: 759, name: { zh: '博多', en: 'Hakata' } },
      { from: 1889, name: { zh: '福冈', en: 'Fukuoka' } },
    ],
    summary: {
      zh: '九州北部博多湾畔的港城，古称博多。东汉光武帝于57年赐给倭奴国王的“汉委奴国王”金印，1784年在湾口的志贺岛出土。古代这里设有接待外国使节的鸿胪馆，是遣唐使出航和对华、对朝贸易的门户。1274年和1281年元军两度进攻博多湾，均未能立足而退。1601年黑田长政在博多西侧筑福冈城，1889年两地合并为福冈市。',
      en: 'A port on Hakata Bay in northern Kyushu, long known as Hakata. The gold seal that Emperor Guangwu of Han granted to the king of Na in 57 CE was unearthed in 1784 on Shikanoshima island at the mouth of the bay. In ancient times the Korokan guesthouse for foreign envoys stood here, and Hakata was Japan\'s gateway for missions to Tang China and for trade with China and Korea. Yuan forces attacked Hakata Bay in 1274 and 1281 but failed to gain a foothold. Kuroda Nagamasa built Fukuoka Castle beside Hakata in 1601, and the two towns merged as Fukuoka in 1889.',
    },
    lineage: 'japan',
    wiki: { zh: '福冈市', en: 'Fukuoka' },
  },
  {
    id: 'shuri', coord: [127.719, 26.217], rank: 1, founded: 1429,
    names: [
      { from: 1429, name: { zh: '首里', en: 'Shuri' } },
      { from: 1954, name: { zh: '那霸', en: 'Naha' } },
    ],
    capital: [{ from: 1429, to: 1879, of: { zh: '琉球国', en: 'Ryukyu Kingdom' } }],
    summary: {
      zh: '琉球国的王都。1429年尚巴志统一琉球三山，以首里城为王宫。自1372年中山王察度向明朝朝贡起，琉球是明清两朝的藩属国，历代国王均接受中国皇帝册封，册封使多次渡海到首里主持典礼。1609年萨摩藩入侵琉球。1879年日本吞并琉球，废琉球国，设冲绳县。首里后并入那霸市，首里城2019年失火焚毁，正在重建。',
      en: 'The royal capital of the Ryukyu Kingdom. Sho Hashi unified the three Ryukyuan kingdoms in 1429 and ruled from Shuri Castle. From 1372, when King Satto of Chuzan first sent tribute to the Ming, Ryukyu was a tributary state of the Ming and Qing, and its kings were invested by the Chinese emperors, whose envoys sailed to Shuri to perform the ceremony. Satsuma invaded Ryukyu in 1609, and in 1879 Japan annexed the kingdom and made it Okinawa Prefecture. Shuri later merged into Naha; Shuri Castle burned in 2019 and is being rebuilt.',
    },
    wiki: { zh: '首里城', en: 'Shuri Castle' },
  },

  // 蒙古高原
  {
    id: 'karakorum', coord: [102.848, 47.21], rank: 2, founded: 1220, ruined: 1388,
    names: [{ from: 1220, name: { zh: '哈拉和林', en: 'Karakorum' } }],
    capital: [
      { from: 1235, to: 1260, of: { zh: '大蒙古国', en: 'Mongol Empire' } },
      { from: 1371, to: 1388, of: { zh: '北元', en: 'Northern Yuan' } },
    ],
    summary: {
      zh: '大蒙古国的都城，位于今蒙古国鄂尔浑河畔。1220年成吉思汗定都于此，1235年窝阔台筑城并建万安宫，各国使节与商旅云集；1254年来访的法国传教士鲁布鲁克记下宫中由巴黎工匠打造的银树酒泉。忽必烈迁都开平与大都后，和林成为岭北行省治所。元亡后北元一度以此为都，1380年后屡遭明军攻毁，16世纪人们用其废墟的砖石兴建了额尔德尼召。',
      en: 'Capital of the Mongol Empire, on the Orkhon River in present-day Mongolia. Genghis Khan chose the site in 1220, and in 1235 Ogedei walled the city and built his palace; envoys and merchants gathered here from across Eurasia, and the friar William of Rubruck, who came in 1254, described a silver drinking fountain shaped like a tree, made by a Parisian goldsmith. After Kublai moved the capital to Shangdu and Dadu, Karakorum became the seat of Lingbei province. It was the Northern Yuan capital in the 1370s and 1380s and was repeatedly sacked by Ming armies; in the 16th century the Erdene Zuu monastery was built from its ruins.',
    },
    lineage: 'mongol',
    wiki: { zh: '哈拉和林', en: 'Karakorum' },
  },
  {
    id: 'ulaanbaatar', coord: [106.917, 47.919], rank: 2, founded: 1639,
    names: [
      { from: 1639, name: { zh: '库伦', en: 'Urga' } },
      { from: 1924, name: { zh: '乌兰巴托', en: 'Ulaanbaatar' } },
    ],
    capital: [{ from: 1946, to: 2025, of: { zh: '蒙古', en: 'Mongolia' } }],
    summary: {
      zh: '蒙古高原的中心城市，起源于1639年为哲布尊丹巴呼图克图设立的游牧寺院营地，汉文称库伦，先后迁移29次，1778年定址于土拉河畔。清朝在此设库伦办事大臣，管理喀尔喀蒙古事务，这里也是通往恰克图的中俄茶叶贸易要站。1924年改名乌兰巴托，意为“红色英雄”；1946年中华民国政府承认外蒙古独立后为蒙古首都。它也是世界上最寒冷的首都。',
      en: 'The chief city of the Mongolian plateau began in 1639 as a mobile monastery camp for the Jebtsundamba Khutughtu, called Kulun in Chinese and Urga in the West. It moved 29 times before settling on the Tuul River in 1778. Under the Qing it was the seat of the amban in charge of Khalkha Mongolia and a key stop on the tea road to Kyakhta. Renamed Ulaanbaatar, "red hero", in 1924, it became the capital of Mongolia after the Republic of China recognised the independence of Outer Mongolia in 1946. It is the coldest national capital in the world.',
    },
    lineage: 'mongol',
    wiki: { zh: '乌兰巴托', en: 'Ulaanbaatar' },
  },

  // 中南半岛
  {
    id: 'hanoi', coord: [105.854, 21.028], rank: 3, founded: 679,
    names: [
      { from: 679, name: { zh: '宋平', en: 'Tong Binh' } },
      { from: 866, name: { zh: '大罗', en: 'Dai La' } },
      { from: 1010, name: { zh: '升龙', en: 'Thang Long' } },
      { from: 1428, name: { zh: '东京', en: 'Dong Kinh' } },
      { from: 1831, name: { zh: '河内', en: 'Hanoi' } },
    ],
    capital: [
      { from: 1010, to: 1397, of: { zh: '大越（李朝、陈朝）', en: 'Dai Viet (Ly and Tran dynasties)' } },
      { from: 1428, to: 1789, of: { zh: '大越（后黎朝）', en: 'Dai Viet (Later Le dynasty)' } },
      { from: 1902, to: 1945, of: { zh: '法属印度支那', en: 'French Indochina' } },
      { from: 1945, to: 2025, of: { zh: '越南', en: 'Vietnam' } },
    ],
    summary: {
      zh: '红河三角洲上的古城。越南北部在10世纪以前长期是中国历代王朝的郡县，唐朝在此设安南都护府，866年唐将高骈修筑大罗城。1010年李太祖迁都大罗，改名升龙，此后李、陈、后黎诸朝多以此为都；1428年黎利改称东京，西方称越南北部为 Tonkin 即源于此。1831年阮朝改名河内。1902年起为法属印度支那首府，1945年后为越南首都。',
      en: 'An old city on the Red River delta. For over a thousand years northern Vietnam was a set of commanderies of Chinese dynasties; under the Tang it was the seat of the Protectorate General to Pacify the South, and the Tang general Gao Pian built the citadel of Dai La here in 866. In 1010 Ly Thai To moved his capital to Dai La and renamed it Thang Long, and most later dynasties ruled from it; Le Loi renamed it Dong Kinh in 1428, the origin of the Western name Tonkin. The Nguyen renamed it Hanoi in 1831. It was the capital of French Indochina from 1902 and of Vietnam from 1945.',
    },
    lineage: 'vietnam',
    wiki: { zh: '河内市', en: 'Hanoi' },
  },
  {
    id: 'hue', coord: [107.585, 16.463], rank: 2, founded: 1687,
    names: [{ from: 1687, name: { zh: '顺化', en: 'Hue' } }],
    capital: [
      { from: 1738, to: 1775, of: { zh: '广南阮主', en: 'Nguyen lords' } },
      { from: 1802, to: 1945, of: { zh: '阮朝', en: 'Nguyen dynasty' } },
    ],
    summary: {
      zh: '越南中部香江畔的古都。当地原属占婆，1306年作为聘礼划归大越，后称顺化。1687年广南阮主移驻富春（今顺化），1802年阮福映统一越南后定都于此，仿照北京紫禁城营建皇城。此后顺化一直是阮朝都城，直到1945年末代皇帝保大退位。1968年春节攻势中城市遭受重创，顺化古建筑群今为世界遗产。',
      en: 'An old capital on the Perfume River in central Vietnam. The area belonged to Champa until it was ceded to Dai Viet as a royal dowry in 1306. The Nguyen lords moved their seat to Phu Xuan, the present Hue, in 1687. After Nguyen Phuc Anh unified Vietnam in 1802 he made it his capital and built an imperial city modelled on the Forbidden City in Beijing. Hue remained the Nguyen capital until the last emperor, Bao Dai, abdicated in 1945. The city was badly damaged in the Tet Offensive of 1968; its monuments are a World Heritage site.',
    },
    lineage: 'vietnam',
    wiki: { zh: '顺化市', en: 'Huế' },
  },
  {
    id: 'ho-chi-minh-city', coord: [106.7, 10.776], rank: 2, founded: 1698,
    names: [
      { from: 1698, name: { zh: '嘉定', en: 'Gia Dinh' } },
      { from: 1862, name: { zh: '西贡', en: 'Saigon' } },
      { from: 1976, name: { zh: '胡志明市', en: 'Ho Chi Minh City' } },
    ],
    capital: [
      { from: 1949, to: 1955, of: { zh: '越南国', en: 'State of Vietnam' } },
      { from: 1955, to: 1975, of: { zh: '越南共和国（南越）', en: 'Republic of Vietnam (South Vietnam)' } },
    ],
    summary: {
      zh: '湄公河三角洲东北缘的港口城市，原为高棉人的村落波雷诺哥。1698年广南阮主在此设嘉定府，华人移民在此聚居，形成堤岸华埠。1859年法军攻占嘉定城，此后城市称西贡，为法属交趾支那首府，有“东方巴黎”之称。1955年至1975年为越南共和国（南越）首都。1975年4月30日北越军队攻占西贡，越南战争结束，次年改名胡志明市。',
      en: 'A port on the northeastern edge of the Mekong Delta, once the Khmer village of Prey Nokor. The Nguyen lords set up the prefecture of Gia Dinh here in 1698, and Chinese settlers built up the Cho Lon district. French forces took the citadel in 1859, and as Saigon the city became the capital of French Cochinchina, nicknamed "the Paris of the Orient". It was the capital of the Republic of Vietnam (South Vietnam) from 1955 to 1975. North Vietnamese forces took Saigon on 30 April 1975, ending the Vietnam War, and the city was renamed Ho Chi Minh City the following year.',
    },
    lineage: 'vietnam',
    wiki: { zh: '胡志明市', en: 'Ho Chi Minh City' },
  },
  {
    id: 'angkor', coord: [103.86, 13.43], rank: 3, founded: 889, approx: true, ruined: 1431,
    names: [{ from: 889, name: { zh: '吴哥', en: 'Angkor' } }],
    capital: [
      { from: 889, to: 928, of: { zh: '高棉帝国', en: 'Khmer Empire' } },
      { from: 944, to: 1431, of: { zh: '高棉帝国', en: 'Khmer Empire' } },
    ],
    summary: {
      zh: '高棉帝国的都城，位于今柬埔寨暹粒以北，当时名为耶输陀罗补罗。9世纪末耶输跋摩一世在此建城，此后历代国王营造了大量石构寺庙与水利工程：12世纪苏利耶跋摩二世建成吴哥窟，阇耶跋摩七世修建吴哥通王城。元朝周达观1296年随使团来此，所著《真腊风土记》是现存唯一的同时代亲历记述。1431年暹罗军攻陷吴哥，都城南迁后逐渐荒废。',
      en: 'Capital of the Khmer Empire, north of present-day Siem Reap in Cambodia, known in its time as Yasodharapura. Yasovarman I founded the city in the late 9th century, and later kings filled it with stone temples and vast waterworks: Suryavarman II built Angkor Wat in the 12th century and Jayavarman VII built Angkor Thom. Zhou Daguan, who came with a Yuan embassy in 1296, wrote the only surviving eyewitness account of life in the city. After Ayutthaya captured Angkor in 1431, the capital moved south and the city was gradually abandoned.',
    },
    lineage: 'khmer',
    wiki: { zh: '吴哥', en: 'Angkor' },
  },
  {
    id: 'phnom-penh', coord: [104.92, 11.56], rank: 2, founded: 1372, approx: true,
    names: [{ from: 1372, name: { zh: '金边', en: 'Phnom Penh' } }],
    capital: [
      { from: 1434, to: 1497, of: { zh: '柬埔寨', en: 'Cambodia' } },
      { from: 1865, to: 2025, of: { zh: '柬埔寨', en: 'Cambodia' } },
    ],
    summary: {
      zh: '湄公河与洞里萨河交汇处的城市。相传1372年一位名叫奔的妇人在河中拾得佛像，堆山建寺供奉，城名在高棉语中即“奔夫人之山”。1434年前后高棉国王从吴哥迁都于此，后又他迁；1865年诺罗敦国王重新定都金边，此后一直是柬埔寨首都。1975年红色高棉进城后把全城居民驱赶到农村，城市一度几乎成为空城。',
      en: 'A city where the Mekong meets the Tonle Sap. According to tradition, in 1372 a woman named Penh found Buddha images in the river and raised a hill and shrine to house them; the city\'s name means "Penh\'s hill". King Ponhea Yat moved the Khmer capital here from Angkor around 1434, though the court later moved on. King Norodom re-established the capital at Phnom Penh in 1865, and it has been Cambodia\'s capital ever since. After the Khmer Rouge entered in 1975 they drove the whole population into the countryside, leaving the city almost empty.',
    },
    lineage: 'khmer',
    wiki: { zh: '金边', en: 'Phnom Penh' },
  },
  {
    id: 'sukhothai', coord: [99.703, 17.02], rank: 1, founded: 1238,
    names: [{ from: 1238, name: { zh: '素可泰', en: 'Sukhothai' } }],
    capital: [{ from: 1238, to: 1438, of: { zh: '素可泰王国', en: 'Sukhothai Kingdom' } }],
    summary: {
      zh: '泰族建立的第一个王国素可泰的都城。1238年泰族首领摆脱高棉统治建国，兰甘亨王在位的13世纪末国势最盛，相传他创制了泰文，1292年的兰甘亨碑被视为最早的泰文碑铭。元朝史籍称之为暹国，与元朝互有使节往来。14世纪后期素可泰臣服于阿瑜陀耶，1438年并入其版图。古城遗址今为素可泰历史公园，列入世界遗产。',
      en: 'Capital of Sukhothai, the first kingdom founded by the Tai people. Tai chiefs threw off Khmer rule and founded the kingdom in 1238, and it reached its height under King Ram Khamhaeng in the late 13th century; tradition credits him with creating the Thai script, and his inscription dated 1292 is regarded as the earliest Thai text. Yuan sources call the kingdom Xian, and it exchanged envoys with the Yuan court. Sukhothai became a vassal of Ayutthaya in the late 14th century and was absorbed in 1438. The ruins are a World Heritage historical park.',
    },
    lineage: 'thailand',
    wiki: { zh: '素可泰歷史公園', en: 'Sukhothai Historical Park' },
  },
  {
    id: 'ayutthaya', coord: [100.568, 14.356], rank: 2, founded: 1351,
    names: [{ from: 1351, name: { zh: '阿瑜陀耶', en: 'Ayutthaya' } }],
    capital: [{ from: 1351, to: 1767, of: { zh: '阿瑜陀耶王国', en: 'Ayutthaya Kingdom' } }],
    summary: {
      zh: '湄南河中的岛城，华人称大城。1351年乌通王（拉玛铁菩提一世）在此建都，阿瑜陀耶王国延续四百余年，是东南亚大陆的强国和贸易中心，明朝称之为暹罗，郑和船队曾到访。城外有日本人、葡萄牙人、荷兰人和华人各自的聚居区。1767年缅甸贡榜王朝攻陷并焚毁全城，王国灭亡，遗址今为世界遗产。',
      en: 'An island city in the Chao Phraya River. U Thong, crowned as Ramathibodi I, founded his capital here in 1351, and the Ayutthaya Kingdom lasted more than four centuries as the leading power and trading hub of mainland Southeast Asia; the Ming called it Siam, and Zheng He\'s fleets called there. Japanese, Portuguese, Dutch and Chinese merchants lived in their own quarters outside the walls. In 1767 the Burmese Konbaung army captured the city and burned it to the ground, ending the kingdom. The ruins are a World Heritage site.',
    },
    lineage: 'thailand',
    wiki: { zh: '大城府', en: 'Ayutthaya (city)' },
  },
  {
    id: 'bangkok', coord: [100.494, 13.751], rank: 2, founded: 1782,
    names: [{ from: 1782, name: { zh: '曼谷', en: 'Bangkok' } }],
    capital: [{ from: 1782, to: 2025, of: { zh: '暹罗（泰国）', en: 'Siam (Thailand)' } }],
    summary: {
      zh: '湄南河下游的港城。阿瑜陀耶陷落后，华裔将领郑信于1767年在河西的吞武里建都；1782年拉玛一世建立却克里王朝，迁都河东的曼谷，修建大王宫与玉佛寺，原住此地的华商迁往三聘一带，形成今天的唐人街。19世纪曼谷是暹罗对外开放的窗口，暹罗也是东南亚唯一未沦为殖民地的国家。1932年立宪革命在此发生，1939年国名改为泰国。',
      en: 'A port on the lower Chao Phraya. After Ayutthaya fell, Taksin, a general of Chinese descent, set up his capital at Thonburi on the west bank in 1767. In 1782 Rama I founded the Chakri dynasty and moved the capital across the river to Bangkok, building the Grand Palace and the Temple of the Emerald Buddha; the Chinese merchants living on the site moved to Sampheng, today\'s Chinatown. In the 19th century Bangkok was Siam\'s window on the world, and Siam alone in Southeast Asia escaped colonial rule. The 1932 revolution took place here, and the country was renamed Thailand in 1939.',
    },
    lineage: 'thailand',
    wiki: { zh: '曼谷', en: 'Bangkok' },
  },
  {
    id: 'luang-prabang', coord: [102.135, 19.89], rank: 1, founded: 1353,
    names: [{ from: 1353, name: { zh: '琅勃拉邦', en: 'Luang Prabang' } }],
    capital: [{ from: 1353, to: 1563, of: { zh: '澜沧王国', en: 'Lan Xang' } }],
    summary: {
      zh: '湄公河与南康河交汇处的古城。1353年法昂建立澜沧王国，以此为都，城名得自供奉于此的勃拉邦金佛。1563年塞塔提腊王迁都万象后，这里仍是王室的精神中心；1707年澜沧分裂后为琅勃拉邦王国都城，直到1975年老挝王室被废，一直是国王驻地。古城保存着大量佛寺与法式建筑，1995年列入世界遗产。',
      en: 'An old town where the Nam Khan meets the Mekong. Fa Ngum founded the kingdom of Lan Xang in 1353 with its capital here, and the city takes its name from the Phra Bang, a revered golden Buddha image kept in it. After King Setthathirath moved the capital to Vientiane in 1563 it remained the spiritual centre of the monarchy; when Lan Xang split in 1707 it became capital of the Kingdom of Luang Phrabang, and it was the royal seat until the Lao monarchy was abolished in 1975. Its temples and French colonial houses became a World Heritage site in 1995.',
    },
    wiki: { zh: '琅勃拉邦', en: 'Luang Prabang' },
  },
  {
    id: 'vientiane', coord: [102.633, 17.975], rank: 2, founded: 1354,
    names: [{ from: 1354, name: { zh: '万象', en: 'Vientiane' } }],
    capital: [
      { from: 1563, to: 1707, of: { zh: '澜沧王国', en: 'Lan Xang' } },
      { from: 1707, to: 1828, of: { zh: '万象王国', en: 'Kingdom of Vientiane' } },
      { from: 1953, to: 2025, of: { zh: '老挝', en: 'Laos' } },
    ],
    summary: {
      zh: '湄公河左岸的城市。1563年澜沧国王塞塔提腊为躲避缅甸进攻，把都城从琅勃拉邦迁到万象，并修建了塔銮。1707年澜沧分裂后为万象王国都城。1827年阿努王起兵反抗暹罗失败，暹罗军队洗劫并拆毁全城，万象荒废数十年。法国殖民时期在此设立老挝的行政中心，1953年老挝独立后定为首都。',
      en: 'A city on the left bank of the Mekong. In 1563 King Setthathirath of Lan Xang moved his capital here from Luang Prabang to escape Burmese attacks and built the great stupa of Pha That Luang. When Lan Xang split in 1707 it became the capital of the Kingdom of Vientiane. After King Anouvong\'s revolt against Siam failed in 1827, Siamese troops sacked and razed the city, which lay deserted for decades. The French made it the administrative centre of their Lao protectorate, and it became the capital of independent Laos in 1953.',
    },
    wiki: { zh: '万象', en: 'Vientiane' },
  },
  {
    id: 'bagan', coord: [94.86, 21.172], rank: 2, founded: 849, approx: true,
    names: [{ from: 849, name: { zh: '蒲甘', en: 'Bagan' } }],
    capital: [{ from: 1044, to: 1287, of: { zh: '蒲甘王朝', en: 'Pagan Kingdom' } }],
    summary: {
      zh: '伊洛瓦底江中游的古城，缅甸第一个统一王朝蒲甘王朝的都城。据缅甸史书，849年频耶王筑城；1044年阿奴律陀即位，统一缅甸并推崇上座部佛教。此后两百多年间，君臣在平原上修建了一万多座佛塔、寺庙和僧院，至今仍存两千多座。1287年元军南下，王朝随之瓦解。2019年蒲甘列入世界遗产。',
      en: 'An old city on the middle Irrawaddy, capital of Pagan, the first kingdom to unify Myanmar. Burmese chronicles say King Pyinbya walled the city in 849. Anawrahta, who came to the throne in 1044, unified the country and championed Theravada Buddhism. Over the next two and a half centuries kings and subjects built more than 10,000 stupas, temples and monasteries on the plain, of which over 2,000 survive. The kingdom collapsed after the Yuan invasion of 1287. Bagan became a World Heritage site in 2019.',
    },
    wiki: { zh: '蒲甘', en: 'Bagan' },
  },
  {
    id: 'yangon', coord: [96.156, 16.805], rank: 2, founded: 1755,
    names: [{ from: 1755, name: { zh: '仰光', en: 'Yangon' } }],
    capital: [
      { from: 1852, to: 1948, of: { zh: '英属缅甸', en: 'British Burma' } },
      { from: 1948, to: 2006, of: { zh: '缅甸', en: 'Burma (Myanmar)' } },
    ],
    summary: {
      zh: '缅甸南部的港口，围绕古老的大金寺发展而来，原为孟族小镇大光。1755年雍籍牙攻占此地，扩建后改名仰光，意为“战争结束”。1852年第二次英缅战争后英国占领仰光，按网格规划重建，后成为英属缅甸的首府。1948年缅甸独立后为首都，2006年政府迁往内比都，但仰光仍是全国最大城市和经济中心。',
      en: 'A port in southern Myanmar that grew up around the ancient Shwedagon Pagoda, once the small Mon town of Dagon. King Alaungpaya captured it in 1755, enlarged it and renamed it Yangon, "end of strife". The British took the city in the Second Anglo-Burmese War of 1852, rebuilt it on a grid plan as Rangoon and made it the capital of British Burma. It was the capital of independent Burma from 1948 until the government moved to Naypyidaw in 2006, and it remains the country\'s largest city and commercial centre.',
    },
    wiki: { zh: '仰光', en: 'Yangon' },
  },
  {
    id: 'mandalay', coord: [96.084, 21.975], rank: 1, founded: 1857,
    names: [{ from: 1857, name: { zh: '曼德勒', en: 'Mandalay' } }],
    capital: [{ from: 1857, to: 1885, of: { zh: '贡榜王朝', en: 'Konbaung dynasty' } }],
    summary: {
      zh: '伊洛瓦底江东岸的城市，缅甸最后一座王都。1857年敏东王在曼德勒山下兴建新都，取代阿摩罗补罗，以应验在佛历2400年建立佛教之都的预言。1885年第三次英缅战争中英军攻占曼德勒，末代国王锡袍被流放印度，缅甸全境沦为英国殖民地。王宫在二战中毁于战火。今为缅甸第二大城市，也是与云南贸易的重镇。',
      en: 'A city on the east bank of the Irrawaddy and Burma\'s last royal capital. King Mindon founded it at the foot of Mandalay Hill in 1857, replacing Amarapura, to fulfil a prophecy of a Buddhist capital for the 2,400th year of the Buddhist era. British troops took Mandalay in the Third Anglo-Burmese War of 1885 and exiled the last king, Thibaw, to India, bringing all Burma under British rule. The palace was destroyed in the Second World War. Mandalay is now Myanmar\'s second city and a hub of trade with Yunnan.',
    },
    wiki: { zh: '曼德勒', en: 'Mandalay' },
  },

  // 马来群岛与菲律宾
  {
    id: 'malacca', coord: [102.249, 2.194], rank: 3, founded: 1396, approx: true,
    names: [{ from: 1396, name: { zh: '马六甲', en: 'Malacca' } }],
    capital: [{ from: 1396, to: 1511, of: { zh: '马六甲苏丹国（满剌加）', en: 'Malacca Sultanate' } }],
    summary: {
      zh: '马六甲海峡北岸的港城。14世纪末巨港王子拜里米苏拉在此立国。1405年明成祖遣使册封，封其西山为“镇国之山”，郑和船队在此设官厂囤积货物；1411年拜里米苏拉亲率使团到南京朝贡。15世纪马六甲成为东西方贸易的枢纽。1511年葡萄牙人攻占马六甲，此后1641年归荷兰、1824年归英国，古城2008年列入世界遗产。',
      en: 'A port on the northern shore of the Strait of Malacca. Parameswara, a prince from Palembang, founded a kingdom here at the end of the 14th century. In 1405 the Yongle Emperor sent envoys to recognise it, and Zheng He\'s fleets kept a fortified depot in the town; in 1411 Parameswara himself led a mission to Nanjing. In the 15th century Malacca became the hub of trade between east and west. The Portuguese captured it in 1511; it passed to the Dutch in 1641 and to the British in 1824. Its historic centre became a World Heritage site in 2008.',
    },
    wiki: { zh: '马六甲市', en: 'Malacca City' },
  },
  {
    id: 'singapore', coord: [103.851, 1.29], rank: 2, founded: 1330, approx: true,
    names: [
      { from: 1330, name: { zh: '淡马锡', en: 'Temasek' } },
      { from: 1819, name: { zh: '新加坡', en: 'Singapore' } },
    ],
    capital: [{ from: 1965, to: 2025, of: { zh: '新加坡', en: 'Singapore' } }],
    summary: {
      zh: '马来半岛南端的岛城。元代汪大渊约1330年到此，在《岛夷志略》中记为“单马锡”，当时已是设防的贸易港。14世纪后期改称新加坡拉（狮城），后渐衰落。1819年英国人莱佛士在此开辟自由港，华人移民大量涌入，新加坡迅速成为海峡殖民地的首府和东南亚的贸易中心。1942年被日军占领，1965年脱离马来西亚独立建国。',
      en: 'An island city at the tip of the Malay Peninsula. The Yuan traveller Wang Dayuan visited around 1330 and recorded it as Danmaxi, Temasek, already a fortified trading port. Later in the 14th century it came to be called Singapura, "lion city", before falling into decline. In 1819 Stamford Raffles founded a British free port here; Chinese immigrants poured in, and Singapore became the capital of the Straits Settlements and the trading centre of Southeast Asia. Japan occupied it in 1942, and it became independent from Malaysia in 1965.',
    },
    wiki: { zh: '新加坡', en: 'Singapore' },
  },
  {
    id: 'jakarta', coord: [106.827, -6.175], rank: 2, founded: 1527,
    names: [
      { from: 1527, name: { zh: '查雅加达', en: 'Jayakarta' } },
      { from: 1619, name: { zh: '巴达维亚', en: 'Batavia' } },
      { from: 1942, name: { zh: '雅加达', en: 'Jakarta' } },
    ],
    capital: [
      { from: 1619, to: 1942, of: { zh: '荷属东印度', en: 'Dutch East Indies' } },
      { from: 1949, to: 2025, of: { zh: '印度尼西亚', en: 'Indonesia' } },
    ],
    summary: {
      zh: '爪哇岛西北岸的港城，前身是巽他王国的港口巽他格拉巴。1527年淡目苏丹国攻占此港，改名查雅加达，意为“胜利之城”。1619年荷兰东印度公司夺取该城，重建为巴达维亚，作为其亚洲总部和荷属东印度的首府；1740年荷兰殖民者在此屠杀约1万名华人，史称“红溪惨案”。1942年日军占领后改名雅加达，1945年印度尼西亚在此宣布独立，后定为首都。',
      en: 'A port on the northwest coast of Java, once Sunda Kelapa, the harbour of the Sunda Kingdom. Forces of the Demak Sultanate took it in 1527 and renamed it Jayakarta, "city of victory". The Dutch East India Company seized it in 1619 and rebuilt it as Batavia, its Asian headquarters and later the capital of the Dutch East Indies; in 1740 Dutch colonists massacred about 10,000 Chinese residents here. Renamed Jakarta during the Japanese occupation of 1942, it was where Indonesia proclaimed independence in 1945, and it became the national capital.',
    },
    lineage: 'indonesia',
    wiki: { zh: '雅加达', en: 'Jakarta' },
  },
  {
    id: 'palembang', coord: [104.756, -2.976], rank: 2, founded: 682,
    names: [{ from: 682, name: { zh: '巨港', en: 'Palembang' } }],
    capital: [{ from: 682, to: 1025, of: { zh: '室利佛逝', en: 'Srivijaya' } }],
    summary: {
      zh: '苏门答腊岛东南部穆西河畔的港城，一般认为是7至11世纪海上强国室利佛逝的中心，城中出土的682年格杜坎武吉碑是其最早的记载。唐朝僧人义净赴印度求法前后在此学习梵文、译写佛经，记述了当地佛教之盛。1025年印度朱罗王朝袭击室利佛逝，其势渐衰。明朝称此地为旧港，1407年郑和在此擒获海盗陈祖义，随后设立旧港宣慰司。',
      en: 'A port on the Musi River in southeastern Sumatra, generally regarded as the centre of Srivijaya, the maritime power of the 7th to 11th centuries; the Kedukan Bukit inscription of 682 found here is its earliest record. The Tang monk Yijing studied Sanskrit and translated scriptures here before and after his journey to India, and described its flourishing Buddhism. Srivijaya declined after the Chola raid of 1025. The Ming called the city Jiugang, "old port"; in 1407 Zheng He captured the pirate Chen Zuyi here, and the Ming then set up a pacification commission for the town.',
    },
    lineage: 'indonesia',
    wiki: { zh: '巨港', en: 'Palembang' },
  },
  {
    id: 'yogyakarta', coord: [110.364, -7.797], rank: 1, founded: 1755,
    names: [{ from: 1755, name: { zh: '日惹', en: 'Yogyakarta' } }],
    capital: [
      { from: 1755, to: 1945, of: { zh: '日惹苏丹国', en: 'Yogyakarta Sultanate' } },
      { from: 1946, to: 1948, of: { zh: '印度尼西亚', en: 'Indonesia' } },
    ],
    summary: {
      zh: '爪哇岛中南部的古城，爪哇文化的中心。1755年《吉扬提条约》将马打兰苏丹国一分为二，曼古布米亲王以哈孟库布沃诺一世的称号建立日惹苏丹国，次年迁入新王宫，苏丹家族至今仍在此世袭。印度尼西亚独立战争期间，1946年至1948年日惹是共和国的首都。城外不远处有9世纪的婆罗浮屠和普兰巴南神庙。',
      en: 'An old city in south central Java and a centre of Javanese culture. The Treaty of Giyanti of 1755 split the Mataram Sultanate in two, and Prince Mangkubumi, as Sultan Hamengkubuwono I, founded the Sultanate of Yogyakarta, moving into his new palace the following year; his descendants still reign here. During the Indonesian National Revolution the city was the capital of the Republic from 1946 to 1948. The 9th-century temples of Borobudur and Prambanan stand not far away.',
    },
    lineage: 'indonesia',
    wiki: { zh: '日惹', en: 'Yogyakarta' },
  },
  {
    id: 'manila', coord: [120.975, 14.591], rank: 2, founded: 1571,
    names: [{ from: 1571, name: { zh: '马尼拉', en: 'Manila' } }],
    capital: [
      { from: 1571, to: 1898, of: { zh: '西属菲律宾', en: 'Spanish Philippines' } },
      { from: 1901, to: 1946, of: { zh: '美属菲律宾', en: 'American Philippines' } },
      { from: 1946, to: 1948, of: { zh: '菲律宾', en: 'Philippines' } },
      { from: 1976, to: 2025, of: { zh: '菲律宾', en: 'Philippines' } },
    ],
    summary: {
      zh: '马尼拉湾畔的港城，原为穆斯林拉者统治的马尼拉王国。1571年西班牙殖民者黎牙实比在此建城，作为西属菲律宾的首府，并筑起王城。此后两百多年间，往返于马尼拉与墨西哥阿卡普尔科之间的大帆船把美洲白银运到亚洲，换取中国的丝绸与瓷器，城外形成华人聚居的涧内。1898年后为美国殖民统治中心，1946年菲律宾独立后为首都。',
      en: 'A port on Manila Bay, once the seat of a Muslim rajah. The Spanish conquistador Miguel Lopez de Legazpi founded the Spanish city here in 1571 as capital of the Philippines and walled it as Intramuros. For some 250 years the Manila galleons carried American silver across the Pacific from Acapulco to exchange for Chinese silk and porcelain, and a large Chinese quarter, the Parian, grew up outside the walls. Manila was the seat of American colonial rule after 1898 and became the capital of the independent Philippines in 1946.',
    },
    wiki: { zh: '马尼拉', en: 'Manila' },
  },
  {
    id: 'cebu', coord: [123.894, 10.296], rank: 1, founded: 1565,
    names: [{ from: 1565, name: { zh: '宿务', en: 'Cebu' } }],
    capital: [{ from: 1565, to: 1571, of: { zh: '西属菲律宾', en: 'Spanish Philippines' } }],
    summary: {
      zh: '菲律宾中部宿务岛东岸的港城。1521年麦哲伦船队到达宿务，为拉者胡马邦施洗，不久麦哲伦在附近的马克坦岛与当地首领拉普拉普作战身亡。1565年黎牙实比率西班牙船队在此登陆，建立西班牙在菲律宾的第一个殖民据点，宿务因此是菲律宾最古老的西班牙城市，直到1571年首府迁往马尼拉。麦哲伦十字架至今保存在城中。',
      en: 'A port on the east coast of Cebu island in the central Philippines. Magellan\'s fleet arrived in 1521 and baptised Rajah Humabon; weeks later Magellan was killed fighting the chief Lapulapu on nearby Mactan. In 1565 Miguel Lopez de Legazpi landed here with a Spanish fleet and founded the first Spanish settlement in the islands, making Cebu the oldest Spanish city in the Philippines; it was the colony\'s capital until the move to Manila in 1571. Magellan\'s Cross is still kept in the city.',
    },
    wiki: { zh: '宿务市', en: 'Cebu City' },
  },

  // 南亚
  {
    id: 'delhi', coord: [77.225, 28.645], rank: 3, founded: 736, approx: true,
    names: [{ from: 736, name: { zh: '德里', en: 'Delhi' } }],
    capital: [
      { from: 1214, to: 1327, of: { zh: '德里苏丹国', en: 'Delhi Sultanate' } },
      { from: 1334, to: 1506, of: { zh: '德里苏丹国', en: 'Delhi Sultanate' } },
      { from: 1648, to: 1857, of: { zh: '莫卧儿帝国', en: 'Mughal Empire' } },
      { from: 1911, to: 1947, of: { zh: '英属印度', en: 'British India' } },
      { from: 1947, to: 2025, of: { zh: '印度', en: 'India' } },
    ],
    summary: {
      zh: '印度北部亚穆纳河畔的古都。8世纪起托马拉王朝在此兴起，此后历代征服者多在此重建都城，有“七座德里城”之说。13世纪起德里苏丹国以此为都，当时修建的顾特卜塔至今屹立；1398年帖木儿攻陷德里并大肆屠掠。1648年沙贾汗迁都于此，营建沙贾汗纳巴德和红堡。1857年印度民族大起义以德里为中心。1911年英国决定迁都于此并兴建新德里，1947年起为印度首都。',
      en: 'An old capital on the Yamuna in northern India. The Tomara dynasty rose here in the 8th century, and conqueror after conqueror rebuilt it as a capital, giving rise to the "seven cities of Delhi". From the 13th century it was the seat of the Delhi Sultanate, whose Qutb Minar still stands; Timur sacked the city in 1398. Shah Jahan moved the Mughal capital here in 1648 and built Shahjahanabad and the Red Fort. Delhi was the centre of the Indian Rebellion of 1857. In 1911 Britain announced the transfer of its Indian capital here and built New Delhi, capital of independent India since 1947.',
    },
    lineage: 'india',
    wiki: { zh: '德里', en: 'Delhi' },
  },
  {
    id: 'agra', coord: [78.008, 27.176], rank: 2, founded: 1504,
    names: [{ from: 1504, name: { zh: '阿格拉', en: 'Agra' } }],
    capital: [
      { from: 1506, to: 1526, of: { zh: '德里苏丹国', en: 'Delhi Sultanate' } },
      { from: 1526, to: 1571, of: { zh: '莫卧儿帝国', en: 'Mughal Empire' } },
      { from: 1598, to: 1648, of: { zh: '莫卧儿帝国', en: 'Mughal Empire' } },
    ],
    summary: {
      zh: '亚穆纳河畔的城市。1504年德里苏丹西坎达尔·洛迪重建阿格拉，两年后迁都于此。1526年巴布尔建立莫卧儿帝国，阿格拉成为帝国最重要的都城，阿克巴在此修筑阿格拉堡，并在附近另建法塔赫布尔西格里城。沙贾汗为纪念亡妻穆塔兹·玛哈尔，于1632年起修建泰姬陵，1648年他迁都德里，阿格拉随之衰落。泰姬陵与阿格拉堡均列入世界遗产。',
      en: 'A city on the Yamuna. Sultan Sikandar Lodi of Delhi rebuilt Agra in 1504 and moved his court here two years later. After Babur founded the Mughal Empire in 1526, Agra became its foremost capital; Akbar built the Agra Fort and the new city of Fatehpur Sikri nearby. From 1632 Shah Jahan raised the Taj Mahal in memory of his wife Mumtaz Mahal, but in 1648 he moved the capital to Delhi and Agra declined. The Taj Mahal and the Agra Fort are both World Heritage sites.',
    },
    lineage: 'india',
    wiki: { zh: '阿格拉', en: 'Agra' },
  },
  {
    id: 'patna', coord: [85.137, 25.594], rank: 3, founded: -490, approx: true,
    names: [
      { from: -490, name: { zh: '华氏城', en: 'Pataliputra' } },
      { from: 1541, name: { zh: '巴特那', en: 'Patna' } },
    ],
    capital: [{ from: -322, to: -185, of: { zh: '孔雀王朝', en: 'Maurya Empire' } }],
    summary: {
      zh: '恒河南岸的古都，古称华氏城。公元前5世纪摩揭陀国王阿阇世在此筑城，此后它成为摩揭陀的都城。孔雀王朝时这里是南亚最大的城市，希腊使节麦加斯梯尼曾描述其木构城墙和宫殿，阿育王时第三次佛经结集在此举行。笈多王朝时仍很繁荣，东晋法显约405年到此，赞叹阿育王宫殿非人力所能建。1541年舍尔沙重建城市，改名巴特那。',
      en: 'An ancient capital on the south bank of the Ganges, known as Pataliputra. King Ajatashatru of Magadha fortified the site in the 5th century BCE, and it became the Magadhan capital. Under the Maurya Empire it was the greatest city of South Asia; the Greek envoy Megasthenes described its timber walls and palaces, and the Third Buddhist Council met here under Ashoka. It still flourished under the Guptas: the Chinese pilgrim Faxian, here around 405, thought Ashoka\'s palace too splendid to be the work of human hands. Sher Shah Suri refounded the city as Patna in 1541.',
    },
    lineage: 'india',
    wiki: { zh: '巴特那', en: 'Patna' },
  },
  {
    id: 'varanasi', coord: [83.004, 25.318], rank: 2, founded: -800, approx: true,
    names: [{ from: -800, name: { zh: '瓦拉纳西', en: 'Varanasi' } }],
    summary: {
      zh: '恒河西岸的圣城，世界上持续有人居住的最古老城市之一，古称迦尸，英国殖民时期称贝拿勒斯，1956年正式定名瓦拉纳西。印度教视其为湿婆之城，信徒沿河岸石阶沐浴，亡者在河边火葬。城北约10公里的鹿野苑是佛陀初转法轮之地，唐代玄奘曾到此巡礼。这里也是印地语文学与印度古典音乐的重镇。',
      en: 'A holy city on the west bank of the Ganges and one of the oldest continuously inhabited cities in the world. Anciently called Kashi and known to the British as Benares, it officially became Varanasi in 1956. Hindus revere it as the city of Shiva; pilgrims bathe from the stepped ghats and the dead are cremated by the river. Sarnath, about 10 km to the north, is where the Buddha preached his first sermon, and the Tang pilgrim Xuanzang came here to pay homage. The city is also a centre of Hindi literature and Hindustani music.',
    },
    lineage: 'india',
    wiki: { zh: '瓦拉纳西', en: 'Varanasi' },
  },
  {
    id: 'bodh-gaya', coord: [84.991, 24.696], rank: 1, founded: -250, approx: true,
    names: [{ from: -250, name: { zh: '菩提伽耶', en: 'Bodh Gaya' } }],
    summary: {
      zh: '佛教第一圣地。相传公元前5世纪乔达摩·悉达多在此的菩提树下证悟成佛。公元前3世纪阿育王在此建立最早的寺院，今天的摩诃菩提寺主体是5至6世纪的砖构建筑，为印度现存最古老的砖砌佛寺之一。法显、玄奘都曾到此礼拜，玄奘对寺塔有详细记载。2002年摩诃菩提寺列入世界遗产，至今吸引世界各地的佛教徒朝圣。',
      en: 'The holiest site of Buddhism. According to tradition, Siddhartha Gautama attained enlightenment here beneath the Bodhi tree in the 5th century BCE. Ashoka built the first shrine in the 3rd century BCE, and the present Mahabodhi Temple, a brick structure of the 5th to 6th centuries, is among the oldest brick temples still standing in India. The Chinese pilgrims Faxian and Xuanzang both worshipped here, and Xuanzang described its shrines in detail. The temple became a World Heritage site in 2002 and still draws pilgrims from across the Buddhist world.',
    },
    lineage: 'india',
    wiki: { zh: '菩提伽耶', en: 'Bodh Gaya' },
  },
  {
    id: 'nalanda', coord: [85.443, 25.137], rank: 1, founded: 427, approx: true, ruined: 1200,
    names: [{ from: 427, name: { zh: '那烂陀', en: 'Nalanda' } }],
    summary: {
      zh: '古印度最著名的佛教寺院和学术中心，约427年由笈多王朝的鸠摩罗笈多一世创建，鼎盛时有数千名僧侣在此研习佛学、因明、医学与天文。唐代玄奘在此师从戒贤法师学习约五年，义净也在此留学十年。约1200年遭穆罕默德·巴赫蒂亚尔·卡尔吉的军队焚掠，此后逐渐荒废。遗址2016年列入世界遗产。',
      en: 'The most famous Buddhist monastery and centre of learning in ancient India, founded around 427 by the Gupta emperor Kumaragupta I. At its height thousands of monks studied Buddhist philosophy, logic, medicine and astronomy here. The Tang pilgrim Xuanzang spent about five years studying under the master Silabhadra, and Yijing stayed for ten. Around 1200 the troops of Muhammad Bakhtiyar Khalji sacked and burned it, and it slowly fell into ruin. The site became a World Heritage site in 2016.',
    },
    lineage: 'india',
    wiki: { zh: '那烂陀寺', en: 'Nalanda mahavihara' },
  },
  {
    id: 'mohenjo-daro', coord: [68.139, 27.329], rank: 2, founded: -2500, approx: true, ruined: -1700,
    names: [{ from: -2500, name: { zh: '摩亨佐-达罗', en: 'Mohenjo-daro' } }],
    summary: {
      zh: '印度河文明最大的城市之一，位于今巴基斯坦信德省印度河西岸，约建于公元前2500年。城市按网格规划，用标准尺寸的烧砖建造，有完善的排水系统和著名的“大浴池”，人口可能达数万。约公元前1700年随着印度河文明衰落而被废弃，原名已不可考，今名在信德语中意为“死者之丘”。1920年代起发掘，1980年列入世界遗产。',
      en: 'One of the largest cities of the Indus Valley Civilisation, on the west bank of the Indus in Sindh, Pakistan, built around 2500 BCE. It was laid out on a grid in standard-sized baked brick, with an elaborate drainage system and the famous Great Bath, and may have housed tens of thousands of people. The city was abandoned around 1700 BCE as the civilisation declined; its original name is unknown, and the modern Sindhi name means "mound of the dead". Excavated from the 1920s, it became a World Heritage site in 1980.',
    },
    lineage: 'india',
    wiki: { zh: '摩亨佐-达罗', en: 'Mohenjo-daro' },
  },
  {
    id: 'harappa', coord: [72.864, 30.631], rank: 1, founded: -3300, approx: true, ruined: -1300,
    names: [{ from: -3300, name: { zh: '哈拉帕', en: 'Harappa' } }],
    summary: {
      zh: '印度河文明的代表性城市，位于今巴基斯坦旁遮普省拉维河故道旁。约公元前3300年已有聚落，公元前2600年至前1900年的成熟期城市面积约150公顷，人口或达2.3万。这里出土了大量刻有至今未能破译的文字的印章。19世纪修建铁路时大批古砖被挖去铺路基，1920年代正式发掘，印度河文明因此又称哈拉帕文明。',
      en: 'The type site of the Indus Valley Civilisation, beside an old course of the Ravi in Punjab, Pakistan. A settlement existed by about 3300 BCE, and in its mature phase from 2600 to 1900 BCE the city covered some 150 hectares with perhaps 23,500 people. Its finds include many seals inscribed in a script that has never been deciphered. Railway builders in the 19th century carted off much of its brick for ballast; formal excavation began in the 1920s, and the civilisation is also named after the site.',
    },
    lineage: 'india',
    wiki: { zh: '哈拉帕 (巴基斯坦)', en: 'Harappa' },
  },
  {
    id: 'taxila', coord: [72.82, 33.745], rank: 1, founded: -1000, approx: true, ruined: 500,
    names: [{ from: -1000, name: { zh: '塔克西拉', en: 'Taxila' } }],
    summary: {
      zh: '犍陀罗地区的古城，位于今巴基斯坦伊斯兰堡西北，约始建于公元前1000年，地处南亚通往中亚的交通要冲。公元前326年当地国王向亚历山大投降；相传阿育王即位前曾任此地总督。此后印度-希腊人、塞种人、贵霜人相继统治这里，它成为犍陀罗佛教艺术的中心，东晋法显称之为竺刹尸罗。5世纪遭嚈哒人摧毁，玄奘来时已经衰败。遗址今为世界遗产。',
      en: 'An ancient city of Gandhara, northwest of present-day Islamabad, founded perhaps around 1000 BCE at the crossroads between South and Central Asia. Its king submitted to Alexander in 326 BCE, and Ashoka is said to have governed it before becoming emperor. Indo-Greeks, Scythians and Kushans in turn ruled from it, and it became a centre of Gandharan Buddhist art; the Chinese pilgrim Faxian visited it. The Huns devastated it in the 5th century, and Xuanzang found it in decline. Its ruins are a World Heritage site.',
    },
    lineage: 'india',
    wiki: { zh: '塔克西拉', en: 'Taxila' },
  },
  {
    id: 'peshawar', coord: [71.578, 34.008], rank: 2, founded: -500, approx: true,
    names: [{ from: -500, name: { zh: '白沙瓦', en: 'Peshawar' } }],
    summary: {
      zh: '开伯尔山口东麓的古城，古称布路沙布逻，是犍陀罗的中心城市。2世纪贵霜帝国迦腻色伽王以此为都，修建了巨大的迦腻色伽佛塔，法显、玄奘都记述过这座当时极负盛名的高塔。1001年伽色尼王朝攻占此地，此后历代伊斯兰王朝统治这里；18世纪后期它是阿富汗杜兰尼帝国的冬都，1849年并入英属印度。',
      en: 'An old city at the foot of the Khyber Pass, known in antiquity as Purushapura and the chief city of Gandhara. In the 2nd century the Kushan king Kanishka made it his capital and built the huge Kanishka stupa, which both Faxian and Xuanzang described as one of the wonders of their journeys. The Ghaznavids took the city in 1001, and Muslim dynasties ruled it thereafter; in the late 18th century it was the winter capital of the Durrani Empire of Afghanistan, and in 1849 it passed to British India.',
    },
    wiki: { zh: '白沙瓦', en: 'Peshawar' },
  },
  {
    id: 'lahore', coord: [74.315, 31.58], rank: 2, founded: 1000, approx: true,
    names: [{ from: 1000, name: { zh: '拉合尔', en: 'Lahore' } }],
    capital: [
      { from: 1163, to: 1186, of: { zh: '伽色尼王朝', en: 'Ghaznavid Empire' } },
      { from: 1206, to: 1210, of: { zh: '德里苏丹国', en: 'Delhi Sultanate' } },
      { from: 1584, to: 1598, of: { zh: '莫卧儿帝国', en: 'Mughal Empire' } },
      { from: 1799, to: 1849, of: { zh: '锡克帝国', en: 'Sikh Empire' } },
    ],
    summary: {
      zh: '旁遮普地区的中心城市，10世纪后期兴起。12世纪成为伽色尼王朝的都城，德里苏丹国建立之初也以此为都。阿克巴在位时拉合尔一度是莫卧儿帝国的都城，后来的皇帝又修建了拉合尔堡、夏利玛尔花园和巴德夏希清真寺。1799年兰吉特·辛格攻取拉合尔，以此为锡克帝国都城，1849年英国吞并旁遮普。今为巴基斯坦第二大城市。',
      en: 'The chief city of the Punjab, which rose to prominence in the late 10th century. It became the capital of the Ghaznavid Empire in the 12th century and was the first seat of the Delhi Sultanate. Under Akbar it was for a time the Mughal capital, and later emperors adorned it with the Lahore Fort, the Shalimar Gardens and the Badshahi Mosque. Ranjit Singh took Lahore in 1799 and made it the capital of the Sikh Empire, until Britain annexed the Punjab in 1849. It is now Pakistan\'s second-largest city.',
    },
    lineage: 'india',
    wiki: { zh: '拉合尔', en: 'Lahore' },
  },
  {
    id: 'kolkata', coord: [88.348, 22.567], rank: 3, founded: 1690,
    names: [
      { from: 1690, name: { zh: '加尔各答', en: 'Calcutta' } },
      { from: 2001, name: { zh: '加尔各答', en: 'Kolkata' } },
    ],
    capital: [{ from: 1772, to: 1911, of: { zh: '英属印度', en: 'British India' } }],
    summary: {
      zh: '恒河三角洲胡格利河畔的港城。1690年英国东印度公司的代理人约伯·查诺克在此设立商站，随后修筑威廉堡。1757年普拉西战役后英国控制孟加拉，1772年起加尔各答成为英属印度的首府，直到1911年迁都德里，19世纪有“宫殿之城”之称。这里是孟加拉文艺复兴的发源地，诗人泰戈尔即生于此。2001年英文名按孟加拉语读音改为 Kolkata。',
      en: 'A port on the Hooghly in the Ganges delta. Job Charnock of the English East India Company set up a trading post here in 1690, soon guarded by Fort William. After the Battle of Plassey in 1757 gave Britain control of Bengal, Calcutta became the capital of British India in 1772 and remained so until the move to Delhi in 1911, earning the name "City of Palaces". It was the cradle of the Bengal Renaissance and the birthplace of the poet Rabindranath Tagore. Its English name was changed to Kolkata in 2001.',
    },
    lineage: 'india',
    wiki: { zh: '加尔各答', en: 'Kolkata' },
  },
  {
    id: 'mumbai', coord: [72.835, 18.94], rank: 2, founded: 1534,
    names: [
      { from: 1534, name: { zh: '孟买', en: 'Bombay' } },
      { from: 1995, name: { zh: '孟买', en: 'Mumbai' } },
    ],
    summary: {
      zh: '印度西海岸由七座岛屿连成的港城。1534年葡萄牙从古吉拉特苏丹手中取得这些岛屿，1661年作为葡萄牙公主凯瑟琳的嫁妆转归英王查理二世，1668年租给英国东印度公司。19世纪填海连岛，棉花贸易与铁路使孟买成为印度最大的港口和工商业中心，1853年印度第一条铁路由此通车。1995年英文名由 Bombay 改为 Mumbai。',
      en: 'A port on India\'s west coast, built by joining seven islands. Portugal acquired the islands from the Sultan of Gujarat in 1534, and in 1661 they passed to Charles II of England as part of the dowry of Catherine of Braganza; in 1668 he leased them to the East India Company. In the 19th century land reclamation joined the islands, and the cotton trade and the railways made Bombay India\'s greatest port and business centre; India\'s first railway opened from here in 1853. The city\'s English name became Mumbai in 1995.',
    },
    lineage: 'india',
    wiki: { zh: '孟买', en: 'Mumbai' },
  },
  {
    id: 'chennai', coord: [80.287, 13.08], rank: 2, founded: 1639,
    names: [
      { from: 1639, name: { zh: '马德拉斯', en: 'Madras' } },
      { from: 1996, name: { zh: '金奈', en: 'Chennai' } },
    ],
    summary: {
      zh: '印度东南部科罗曼德尔海岸的港城。1639年英国东印度公司从当地领主手中取得这片海滩，次年建成圣乔治堡，这是英国在印度的第一座要塞，马德拉斯由此发展起来，后为马德拉斯管区的首府。18世纪英法两国在此反复争夺，1746年至1749年法军一度占领该城。1996年改名金奈，今为泰米尔纳德邦首府和南印度的工业与文化中心。',
      en: 'A port on the Coromandel Coast of southeastern India. The English East India Company obtained this strip of beach from a local ruler in 1639 and completed Fort St George the next year, the first English fortress in India; the town of Madras grew around it and became the capital of the Madras Presidency. Britain and France fought over it repeatedly in the 18th century, and French forces held it from 1746 to 1749. Renamed Chennai in 1996, it is the capital of Tamil Nadu and an industrial and cultural centre of South India.',
    },
    lineage: 'india',
    wiki: { zh: '金奈', en: 'Chennai' },
  },
  {
    id: 'goa', coord: [73.912, 15.502], rank: 1, founded: 1490, approx: true,
    names: [{ from: 1490, name: { zh: '果阿', en: 'Goa' } }],
    capital: [{ from: 1510, to: 1843, of: { zh: '葡属印度', en: 'Portuguese India' } }],
    summary: {
      zh: '印度西海岸曼多维河畔的港城，今称旧果阿。15世纪由比贾布尔苏丹国兴建，1510年葡萄牙总督阿尔布克尔克攻占此城，此后作为葡属印度的首府，是葡萄牙在亚洲贸易和传教的中心，16世纪中叶人口约20万，号称“东方罗马”。耶稣会士方济各·沙勿略的遗体至今安放在仁慈耶稣大教堂。17世纪起疫病流行，城市衰落，1843年首府迁往帕纳吉。1961年印度收回果阿。',
      en: 'A port on the Mandovi River on India\'s west coast, now called Old Goa. Built by the Bijapur Sultanate in the 15th century, it was captured in 1510 by the Portuguese governor Afonso de Albuquerque and became the capital of Portuguese India and the hub of Portugal\'s trade and missions in Asia; by the mid-16th century it had some 200,000 people and was called "the Rome of the East". The body of the Jesuit Francis Xavier still lies in the Basilica of Bom Jesus. Epidemics emptied the city from the 17th century, and in 1843 the capital moved to Panaji. India took Goa from Portugal in 1961.',
    },
    lineage: 'portugal',
    wiki: { zh: '果阿旧城', en: 'Old Goa' },
  },
  {
    id: 'calicut', coord: [75.78, 11.258], rank: 1, founded: 1250, approx: true,
    names: [{ from: 1250, name: { zh: '卡利卡特', en: 'Calicut' } }],
    summary: {
      zh: '印度西南马拉巴尔海岸的港口，13世纪由扎莫林王室兴建，是中世纪印度洋香料贸易的枢纽，阿拉伯、波斯和中国商人云集。明朝称之为古里，郑和船队七下西洋每次都到此停泊，并在当地立碑纪事。1498年5月20日葡萄牙航海家达·伽马抵达卡利卡特，开辟了欧洲绕过好望角直达印度的新航路。今称科泽科德。',
      en: 'A port on the Malabar Coast of southwest India, founded in the 13th century by the Zamorin kings and a hub of the medieval Indian Ocean spice trade, where Arab, Persian and Chinese merchants met. The Ming called it Guli; Zheng He\'s fleets called here on every one of their seven voyages and set up a stone tablet in the town. On 20 May 1498 the Portuguese navigator Vasco da Gama landed at Calicut, opening the sea route from Europe round the Cape of Good Hope to India. The city is now called Kozhikode.',
    },
    lineage: 'india',
    wiki: { zh: '科泽科德', en: 'Kozhikode' },
  },
  {
    id: 'thanjavur', coord: [79.132, 10.787], rank: 1, founded: 850, approx: true,
    names: [{ from: 850, name: { zh: '坦贾武尔', en: 'Thanjavur' } }],
    capital: [{ from: 850, to: 1025, of: { zh: '朱罗王朝', en: 'Chola dynasty' } }],
    summary: {
      zh: '南印度高韦里河三角洲的古城。约850年朱罗王朝的维阇耶拉耶攻取此城，此后它成为朱罗王朝的都城，直到约1025年迁往甘加孔达朱罗补罗。罗阇罗阇一世在11世纪初建成布里哈迪希瓦拉神庙，塔高约66米，是泰米尔建筑的杰作，今为世界遗产。朱罗王朝曾多次遣使宋朝，并远征斯里兰卡和东南亚。后来这里又是马拉塔王国的都城和卡纳提克音乐的中心。',
      en: 'An old city in the Kaveri delta of South India. The Chola ruler Vijayalaya captured it around 850, and it was the Chola capital until the court moved to Gangaikonda Cholapuram around 1025. Rajaraja I completed the Brihadisvara Temple early in the 11th century; its tower, about 66 metres high, is a masterpiece of Tamil architecture and a World Heritage site. The Cholas sent several embassies to Song China and campaigned as far as Sri Lanka and Southeast Asia. Later the city was the capital of a Maratha kingdom and a centre of Carnatic music.',
    },
    lineage: 'india',
    wiki: { zh: '坦贾武尔', en: 'Thanjavur' },
  },
  {
    id: 'hampi', coord: [76.46, 15.335], rank: 2, founded: 1336, ruined: 1565,
    names: [{ from: 1336, name: { zh: '毗奢耶那伽罗', en: 'Vijayanagara' } }],
    capital: [{ from: 1336, to: 1565, of: { zh: '毗奢耶那伽罗帝国', en: 'Vijayanagara Empire' } }],
    summary: {
      zh: '南印度栋格珀德拉河畔的古城遗址，毗奢耶那伽罗帝国的都城。1336年诃里诃罗与布迦兄弟在此建都，此后两百多年这座城市以宏伟的神庙、宫殿和市场著称，波斯与葡萄牙旅行者都留下了赞叹的记述，据估计约1500年时其规模仅次于北京。1565年塔利科塔战役中帝国败于德干诸苏丹国联军，都城被洗劫焚烧数月，从此沦为废墟。遗址今称亨比，列入世界遗产。',
      en: 'The ruined capital of the Vijayanagara Empire on the Tungabhadra River in South India. The brothers Harihara and Bukka founded their capital here in 1336, and for two centuries the city was famed for its temples, palaces and bazaars, admired by Persian and Portuguese visitors; around 1500 it may have been second in size only to Beijing. After the empire\'s defeat by the Deccan sultanates at the Battle of Talikota in 1565, the city was looted and burned for months and left in ruins. The site, now called Hampi, is a World Heritage site.',
    },
    lineage: 'india',
    wiki: { zh: '亨比', en: 'Hampi' },
  },
  {
    id: 'hyderabad', coord: [78.475, 17.362], rank: 2, founded: 1591,
    names: [{ from: 1591, name: { zh: '海得拉巴', en: 'Hyderabad' } }],
    capital: [
      { from: 1591, to: 1687, of: { zh: '戈尔康达苏丹国', en: 'Golconda Sultanate' } },
      { from: 1769, to: 1948, of: { zh: '海得拉巴土邦', en: 'Hyderabad State' } },
    ],
    summary: {
      zh: '德干高原的城市。1591年戈尔康达苏丹国的穆罕默德·库利·库特卜沙为缓解戈尔康达城的缺水，在穆西河畔另建新城，并修建了标志性的查尔米纳尔门楼。附近的戈尔康达是当时著名的钻石集散地。1687年莫卧儿帝国攻陷戈尔康达。1724年阿萨夫·贾赫自立为尼扎姆，1769年起海得拉巴成为尼扎姆土邦的都城，1948年印度出兵将其并入。',
      en: 'A city on the Deccan plateau. In 1591 Muhammad Quli Qutb Shah of the Golconda Sultanate founded a new city on the Musi River to escape the water shortages of Golconda, and built the landmark Charminar gateway. Nearby Golconda was the great diamond market of the age. The Mughals took Golconda in 1687. Asaf Jah I made himself independent as Nizam in 1724, and from 1769 Hyderabad was the capital of the Nizams\' state until India annexed it in 1948.',
    },
    lineage: 'india',
    wiki: { zh: '海得拉巴 (印度)', en: 'Hyderabad' },
  },
  {
    id: 'anuradhapura', coord: [80.4, 8.345], rank: 2, founded: -437, approx: true,
    names: [{ from: -437, name: { zh: '阿努拉德普勒', en: 'Anuradhapura' } }],
    capital: [{ from: -377, to: 1017, of: { zh: '阿努拉德普勒王国', en: 'Anuradhapura Kingdom' } }],
    summary: {
      zh: '斯里兰卡北部的古都。据僧伽罗史书，公元前377年般度迦婆耶王正式定都于此，此后约1400年一直是僧伽罗王国的都城。公元前3世纪佛教传入后，这里兴建了巨大的佛塔和寺院；城中的圣菩提树相传由阿育王之女僧伽蜜多带来的枝条栽成，是有确切种植年代记载的最古老的人工栽种树木。东晋法显曾在无畏山寺居留两年。1017年朱罗王朝攻陷此城，都城迁往波隆纳鲁沃。',
      en: 'The ancient capital of northern Sri Lanka. According to the Sinhalese chronicles King Pandukabhaya made it his capital in 377 BCE, and it remained the seat of Sinhalese kings for some 1,400 years. After Buddhism arrived in the 3rd century BCE, great stupas and monasteries rose here; the sacred Bodhi tree, grown by tradition from a cutting brought by Ashoka\'s daughter Sanghamitta, is the oldest human-planted tree with a recorded planting date. The Chinese pilgrim Faxian spent two years at the Abhayagiri monastery. After the Cholas took the city in 1017 the capital moved to Polonnaruwa.',
    },
    wiki: { zh: '阿努拉德普勒', en: 'Anuradhapura' },
  },
  {
    id: 'kandy', coord: [80.635, 7.293], rank: 1, founded: 1357, approx: true,
    names: [{ from: 1357, name: { zh: '康提', en: 'Kandy' } }],
    capital: [{ from: 1469, to: 1815, of: { zh: '康提王国', en: 'Kingdom of Kandy' } }],
    summary: {
      zh: '斯里兰卡中部山地的城市，14世纪始建，1469年起为康提王国都城，是僧伽罗王朝的最后一座王都。供奉佛牙舍利的佛牙寺是佛教圣地，每年的佛牙节游行盛大。康提王国凭借山地屏障先后抵御葡萄牙人和荷兰人，直到1815年被英国吞并，斯里兰卡全岛自此沦为英国殖民地。1988年这座圣城列入世界遗产。',
      en: 'A city in the central highlands of Sri Lanka, founded in the 14th century and capital of the Kingdom of Kandy from 1469, the last seat of the Sinhalese monarchy. Its Temple of the Tooth, which houses a relic of the Buddha, is a great Buddhist shrine and the focus of a famous annual procession. Shielded by mountains, the kingdom held out against the Portuguese and the Dutch until Britain annexed it in 1815, bringing the whole island under British rule. The sacred city became a World Heritage site in 1988.',
    },
    wiki: { zh: '康提', en: 'Kandy' },
  },
  {
    id: 'colombo', coord: [79.85, 6.932], rank: 2, founded: 1517,
    names: [{ from: 1517, name: { zh: '科伦坡', en: 'Colombo' } }],
    capital: [
      { from: 1802, to: 1948, of: { zh: '英属锡兰', en: 'British Ceylon' } },
      { from: 1948, to: 2025, of: { zh: '斯里兰卡（1972 年前称锡兰）', en: 'Sri Lanka (Ceylon until 1972)' } },
    ],
    summary: {
      zh: '斯里兰卡西岸的港城，很早就有阿拉伯商人在此贸易。1517年葡萄牙人在此筑堡，1656年荷兰人攻取，1796年转入英国之手，作为英属锡兰的首府发展为印度洋航线上的重要转口港。1948年锡兰独立后为首都。1982年议会迁往郊区的斯里贾亚瓦德纳普拉科特，科伦坡仍是全国的行政与商业中心。',
      en: 'A port on the west coast of Sri Lanka, long frequented by Arab merchants. The Portuguese built a fort here in 1517, the Dutch took it in 1656 and the British in 1796; as the capital of British Ceylon it grew into a major entrepot on the Indian Ocean routes. It became the capital of independent Ceylon in 1948. Parliament moved to the suburb of Sri Jayawardenepura Kotte in 1982, but Colombo remains the country\'s executive and commercial capital.',
    },
    wiki: { zh: '科伦坡', en: 'Colombo' },
  },
  {
    id: 'kathmandu', coord: [85.307, 27.704], rank: 2, founded: 723, approx: true,
    names: [{ from: 723, name: { zh: '加德满都', en: 'Kathmandu' } }],
    capital: [{ from: 1768, to: 2025, of: { zh: '尼泊尔', en: 'Nepal' } }],
    summary: {
      zh: '喜马拉雅山南麓加德满都谷地的古城，相传723年由古那卡玛德瓦王建立，古称坎提普尔，今名源自城中一座古老的木构亭阁。马拉王朝后期谷地分立加德满都、帕坦、巴德冈等王国，竞相营造寺庙与宫殿广场。元初谷地出身的尼泊尔匠师阿尼哥入藏，再赴大都，主持修建了妙应寺白塔。1768年廓尔喀王普里特维·纳拉扬·沙阿攻取加德满都，统一尼泊尔并定都于此。',
      en: 'An old city in the Kathmandu Valley on the southern slopes of the Himalayas. According to tradition it was founded by King Gunakamadeva in 723 as Kantipur; its present name comes from the Kasthamandap, an ancient wooden pavilion in the city. Under the later Malla kings the valley was divided among the kingdoms of Kathmandu, Patan and Bhaktapur, which vied in building temples and palace squares. The Nepali craftsman Araniko went from the valley to Xizang and the Yuan capital, where he built the White Stupa of Miaoying Temple. In 1768 Prithvi Narayan Shah of Gorkha took the city and made it the capital of a unified Nepal.',
    },
    wiki: { zh: '加德满都', en: 'Kathmandu' },
  },
  {
    id: 'dhaka', coord: [90.4, 23.72], rank: 2, founded: 1608, approx: true,
    names: [{ from: 1608, name: { zh: '达卡', en: 'Dhaka' } }],
    capital: [{ from: 1971, to: 2025, of: { zh: '孟加拉国', en: 'Bangladesh' } }],
    summary: {
      zh: '恒河三角洲布里甘加河畔的城市。17世纪初莫卧儿帝国的孟加拉总督伊斯兰汗移驻于此，以皇帝贾汉吉尔之名称之为贾汉吉尔讷格尔，城市迅速成为孟加拉的首府和平纹细布贸易的中心，17世纪是南亚最富庶的城市之一。英国统治时期地位让给加尔各答。1947年印巴分治后为东巴基斯坦首府，1971年孟加拉国独立后为首都。',
      en: 'A city on the Buriganga River in the Ganges delta. Early in the 17th century the Mughal governor Islam Khan made it the capital of Bengal, naming it Jahangirnagar after the emperor Jahangir, and it grew into one of the richest cities of South Asia and the centre of the fine muslin trade. Under British rule it was eclipsed by Calcutta. After the partition of 1947 it became the capital of East Pakistan, and since 1971 it has been the capital of independent Bangladesh.',
    },
    wiki: { zh: '达卡', en: 'Dhaka' },
  },

  // 中亚
  {
    id: 'samarkand', coord: [66.975, 39.654], rank: 3, founded: -700, approx: true,
    names: [{ from: -700, name: { zh: '撒马尔罕', en: 'Samarkand' } }],
    capital: [
      { from: 819, to: 892, of: { zh: '萨曼王朝', en: 'Samanid Empire' } },
      { from: 1212, to: 1220, of: { zh: '花剌子模', en: 'Khwarazmian Empire' } },
      { from: 1370, to: 1405, of: { zh: '帖木儿帝国', en: 'Timurid Empire' } },
    ],
    summary: {
      zh: '泽拉夫尚河谷的古城，约建于公元前8至前7世纪，是粟特人的中心城市，古希腊人称马拉坎达，隋唐史书称康国。公元前329年被亚历山大攻占，712年阿拉伯人征服后逐渐伊斯兰化。1220年遭成吉思汗屠城。1370年帖木儿定都于此，大兴土木，雷吉斯坦广场、比比哈努姆清真寺与兀鲁伯天文台使其成为中亚最壮丽的城市，今为世界遗产。',
      en: 'An ancient city in the Zarafshan valley, founded around the 8th or 7th century BCE and the chief city of the Sogdians; the Greeks called it Marakanda, and the Sui and Tang histories call its state Kang. Alexander took it in 329 BCE, and after the Arab conquest of 712 it gradually became Muslim. Genghis Khan sacked it in 1220. Timur made it his capital in 1370 and rebuilt it lavishly, and the Registan, the Bibi-Khanym Mosque and Ulugh Beg\'s observatory made it the most splendid city in Central Asia. It is a World Heritage site.',
    },
    lineage: 'persia',
    wiki: { zh: '撒马尔罕', en: 'Samarkand' },
  },
  {
    id: 'bukhara', coord: [64.421, 39.775], rank: 3, founded: -500, approx: true,
    names: [{ from: -500, name: { zh: '布哈拉', en: 'Bukhara' } }],
    capital: [
      { from: 892, to: 999, of: { zh: '萨曼王朝', en: 'Samanid Empire' } },
      { from: 1533, to: 1920, of: { zh: '布哈拉汗国（1785 年起为埃米尔国）', en: 'Khanate of Bukhara (Emirate from 1785)' } },
    ],
    summary: {
      zh: '泽拉夫尚河下游的绿洲古城，隋唐史书称安国，是粟特商人的故乡之一。9至10世纪萨曼王朝以此为都，这里成为波斯语文学复兴和伊斯兰学术的中心，诗人鲁达基与医学家伊本·西那都活跃于此。1220年遭成吉思汗攻破焚毁。16世纪起为乌兹别克布哈拉汗国（后为埃米尔国）的都城，1920年被红军攻占。卡扬宣礼塔建于1127年，古城列入世界遗产。',
      en: 'An oasis city on the lower Zarafshan, called An in the Sui and Tang histories and one of the homes of the Sogdian merchants. As the capital of the Samanids in the 9th and 10th centuries it became a centre of the Persian literary revival and Islamic learning, where the poet Rudaki and the physician Ibn Sina (Avicenna) flourished. Genghis Khan stormed and burned it in 1220. From the 16th century it was the capital of the Uzbek Khanate, later Emirate, of Bukhara until the Red Army took it in 1920. The Kalyan Minaret dates from 1127, and the old city is a World Heritage site.',
    },
    lineage: 'persia',
    wiki: { zh: '布哈拉', en: 'Bukhara' },
  },
  {
    id: 'khiva', coord: [60.363, 41.378], rank: 1, founded: -500, approx: true,
    names: [{ from: -500, name: { zh: '希瓦', en: 'Khiva' } }],
    capital: [{ from: 1619, to: 1920, of: { zh: '希瓦汗国', en: 'Khanate of Khiva' } }],
    summary: {
      zh: '阿姆河下游花剌子模绿洲中的古城，号称已有2500年历史，10世纪的穆斯林游记中始见记载。17世纪初希瓦取代乌尔根奇成为希瓦汗国的都城，也是中亚著名的奴隶市场。1873年俄国攻占希瓦，汗国沦为其保护国。保存完好的内城伊钦卡拉有高大的土坯城墙和众多清真寺、经学院，是中亚第一处世界遗产。',
      en: 'An old city in the Khwarazm oasis on the lower Amu Darya. It claims a history of some 2,500 years and appears in Muslim travel accounts from the 10th century. Early in the 17th century it replaced Urgench as the capital of the Khanate of Khiva, which was also a notorious slave market of Central Asia. Russia took Khiva in 1873 and made the khanate a protectorate. Its well-preserved inner town, Itchan Kala, with tall mud-brick walls and many mosques and madrasas, was the first World Heritage site in Central Asia.',
    },
    wiki: { zh: '希瓦 (乌兹别克斯坦)', en: 'Khiva' },
  },
  {
    id: 'merv', coord: [62.19, 37.66], rank: 2, founded: -500, approx: true, ruined: 1789,
    names: [{ from: -500, name: { zh: '梅尔夫', en: 'Merv' } }],
    capital: [{ from: 1118, to: 1153, of: { zh: '塞尔柱帝国', en: 'Seljuk Empire' } }],
    summary: {
      zh: '今土库曼斯坦东南部穆尔加布河绿洲上的古城，中国古籍称木鹿，是丝绸之路上连接伊朗与中亚的要站，751年怛罗斯之战后被俘西行的唐人杜环在《经行记》中记述过此地。12世纪塞尔柱帝国以此为都，人口可能达二十万以上，一度是世界上最大的城市之一。1221年蒙古军攻破此城并大肆屠杀，此后再未恢复，1788年至1789年被布哈拉埃米尔彻底摧毁。',
      en: 'An ancient city in the Murghab oasis of southeastern Turkmenistan, called Mulu in Chinese sources and a key Silk Road station between Iran and Central Asia; the Tang captive Du Huan, taken west after the Battle of Talas in 751, described it. In the 12th century it was the capital of the Seljuk Empire and perhaps the largest city in the world, with 200,000 people or more. Mongol troops stormed it in 1221 and massacred its inhabitants, and it never recovered; the Emir of Bukhara razed what remained in 1788-1789.',
    },
    lineage: 'persia',
    wiki: { zh: '梅尔夫', en: 'Merv' },
  },
  {
    id: 'tashkent', coord: [69.24, 41.3], rank: 2, founded: -200, approx: true,
    names: [{ from: -200, name: { zh: '塔什干', en: 'Tashkent' } }],
    capital: [
      { from: 1867, to: 1917, of: { zh: '俄属突厥斯坦', en: 'Russian Turkestan' } },
      { from: 1930, to: 1991, of: { zh: '乌兹别克（苏联加盟共和国）', en: 'Uzbek SSR' } },
      { from: 1991, to: 2025, of: { zh: '乌兹别克斯坦', en: 'Uzbekistan' } },
    ],
    summary: {
      zh: '锡尔河支流奇尔奇克河畔的绿洲城市，古称赭时，隋唐史书称石国。750年唐朝安西节度使高仙芝攻破石国，次年引发与阿拉伯军队的怛罗斯之战。1219年城市被成吉思汗摧毁，后又重建。19世纪属浩罕汗国，1865年被俄国攻占，成为俄属突厥斯坦的首府。1930年起为乌兹别克的首都，1966年大地震后按苏联模式重建，今为中亚最大的城市。',
      en: 'An oasis city on the Chirchiq River, a tributary of the Syr Darya, anciently called Chach and known in the Sui and Tang histories as Shi. In 750 the Tang commander Gao Xianzhi attacked Shi, provoking the Battle of Talas with the Arabs the following year. Genghis Khan destroyed the city in 1219, but it was rebuilt. In the 19th century it belonged to the Khanate of Kokand until Russia took it in 1865 and made it the capital of Russian Turkestan. Capital of Uzbekistan since 1930 and rebuilt as a model Soviet city after the 1966 earthquake, it is the largest city in Central Asia.',
    },
    wiki: { zh: '塔什干', en: 'Tashkent' },
  },
  {
    id: 'otrar', coord: [68.3, 42.85], rank: 1, founded: 600, approx: true, ruined: 1800,
    names: [{ from: 600, name: { zh: '讹答剌', en: 'Otrar' } }],
    summary: {
      zh: '锡尔河中游的绿洲古城，又名法拉布，是丝绸之路上的商业重镇。1218年花剌子模守将杀害成吉思汗派来的四百多人的商队，成为蒙古西征的导火索，次年蒙古军围攻讹答剌，数月后破城。城市此后重建，1405年帖木儿在出征明朝途中病死于此。17至18世纪灌溉渠道废弃，城市逐渐荒废。哲学家法拉比被认为生于此地。',
      en: 'An oasis city on the middle Syr Darya, also called Farab, and a busy station on the Silk Road. In 1218 its Khwarazmian governor massacred a caravan of some 450 men sent by Genghis Khan, the spark for the Mongol invasion of Central Asia; the next year Mongol armies laid siege to Otrar and took it after several months. The town recovered, and in 1405 Timur died here while setting out on a campaign against Ming China. As its irrigation fell out of use in the 17th and 18th centuries the town was abandoned. The philosopher al-Farabi is thought to have been born here.',
    },
    wiki: { zh: '讹答剌', en: 'Otrar' },
  },
  {
    id: 'balkh', coord: [66.897, 36.758], rank: 2, founded: -500, approx: true,
    names: [{ from: -500, name: { zh: '巴尔赫', en: 'Balkh' } }],
    summary: {
      zh: '阿富汗北部的古城，古希腊人称巴克特拉，号称“众城之母”，是巴克特里亚（大夏）的中心，后为希腊-巴克特里亚王国的都城。约公元前128年张骞出使西域到达大夏，一般认为大夏都城蓝市城即此地。玄奘记述城中有纳缚僧伽蓝等众多佛寺。诗人鲁米一般认为生于此地。1220年成吉思汗攻破并屠城，14世纪伊本·白图泰来时仍是一片废墟。',
      en: 'An ancient city of northern Afghanistan, called Bactra by the Greeks and "the mother of cities", the heart of Bactria and later the capital of the Greco-Bactrian kingdom. Zhang Qian reached Daxia (Bactria) around 128 BCE, and its capital Lanshi is generally identified with Bactra. Xuanzang described its many Buddhist monasteries, including the great Nava Vihara. The poet Rumi is usually said to have been born here. Genghis Khan sacked the city in 1220, and Ibn Battuta found it still in ruins in the 1330s.',
    },
    lineage: 'persia',
    wiki: { zh: '巴尔赫', en: 'Balkh' },
  },
  {
    id: 'kabul', coord: [69.207, 34.555], rank: 2, founded: -500, approx: true,
    names: [{ from: -500, name: { zh: '喀布尔', en: 'Kabul' } }],
    capital: [{ from: 1776, to: 2025, of: { zh: '阿富汗', en: 'Afghanistan' } }],
    summary: {
      zh: '兴都库什山南麓喀布尔河谷的古城，扼守南亚通往中亚的山口要道，《汉书》中的高附一般认为在此一带。1504年帖木儿的后裔巴布尔夺取喀布尔，以此为基地南下印度，建立莫卧儿帝国，死后归葬于此。1776年杜兰尼王朝的帖木儿沙把都城从坎大哈迁到喀布尔，此后一直是阿富汗的首都。19世纪两次英阿战争中曾被英军占领。',
      en: 'An old city in the Kabul River valley below the Hindu Kush, guarding the passes between South and Central Asia; the Gaofu of the Han histories is usually placed in this area. In 1504 Babur, a descendant of Timur, seized Kabul and used it as his base for the conquest of India and the founding of the Mughal Empire; he was buried here. In 1776 Timur Shah of the Durrani dynasty moved his capital from Kandahar to Kabul, and it has been Afghanistan\'s capital ever since. British forces occupied it in both of the 19th-century Anglo-Afghan wars.',
    },
    wiki: { zh: '喀布尔', en: 'Kabul' },
  },
  {
    id: 'bamiyan', coord: [67.83, 34.82], rank: 1, founded: 300, approx: true,
    names: [{ from: 300, name: { zh: '巴米扬', en: 'Bamyan' } }],
    summary: {
      zh: '兴都库什山中巴米扬河谷的城镇，地处丝绸之路翻越山地的要道。河谷北侧崖壁上开凿了两尊大立佛和上千座石窟，是佛教艺术东传的重要遗迹。唐代玄奘约630年途经此地，称之为梵衍那国，详细记载了大佛的形制。12世纪这里是古尔王朝一支的都城；1221年成吉思汗因孙子在围城中战死，下令屠尽城中居民。两尊大佛2001年被塔利班炸毁，遗址今为世界遗产。',
      en: 'A town in the Bamyan valley of the Hindu Kush, on a Silk Road route across the mountains. Two colossal standing Buddhas and about a thousand caves were cut into the cliffs on the north side of the valley, landmarks in the eastward spread of Buddhist art. Xuanzang passed through around 630, calling the kingdom Fanyanna, and described the giant statues in detail. In the 12th century a branch of the Ghurid dynasty ruled from here; in 1221 Genghis Khan wiped out the inhabitants in revenge for a grandson killed in the siege. The Taliban blew up the Buddhas in 2001; the site is a World Heritage site.',
    },
    wiki: { zh: '巴米扬', en: 'Bamyan' },
  },
  {
    id: 'herat', coord: [62.2, 34.35], rank: 2, founded: -500, approx: true,
    names: [{ from: -500, name: { zh: '赫拉特', en: 'Herat' } }],
    capital: [{ from: 1405, to: 1507, of: { zh: '帖木儿帝国', en: 'Timurid Empire' } }],
    summary: {
      zh: '阿富汗西部哈里河谷的古城，号称“呼罗珊的明珠”。1380年帖木儿攻取赫拉特，其子沙哈鲁以此为都后，城市成为帖木儿帝国的政治与文化中心；速檀·忽辛·拜哈拉在位时（1469—1506），诗人纳瓦依、画家毕扎德云集于此，细密画与建筑盛极一时。明朝使臣陈诚曾到访，称之为哈烈。1507年乌兹别克人攻占赫拉特，此后它长期是萨法维王朝的重镇。',
      en: 'An old city in the Hari River valley of western Afghanistan, called "the pearl of Khorasan". Timur took Herat in 1380, and when his son Shah Rukh made it his capital it became the political and cultural centre of the Timurid Empire; under Sultan Husayn Bayqara (1469-1506) the poet Navai and the painter Behzad made its miniature painting and architecture famous. The Ming envoy Chen Cheng visited it, calling it Halie. The Uzbeks took Herat in 1507, and it then became a leading city of Safavid Iran.',
    },
    lineage: 'persia',
    wiki: { zh: '赫拉特', en: 'Herat' },
  },
  {
    id: 'almaty', coord: [76.946, 43.238], rank: 1, founded: 1854,
    names: [
      { from: 1855, name: { zh: '维尔内', en: 'Verny' } },
      { from: 1921, name: { zh: '阿拉木图', en: 'Alma-Ata' } },
      { from: 1993, name: { zh: '阿拉木图', en: 'Almaty' } },
    ],
    capital: [
      { from: 1929, to: 1991, of: { zh: '哈萨克（苏联时期）', en: 'Soviet Kazakhstan' } },
      { from: 1991, to: 1997, of: { zh: '哈萨克斯坦', en: 'Kazakhstan' } },
    ],
    summary: {
      zh: '外伊犁阿拉套山北麓的城市，中世纪这里已有名为阿拉木图的商贸聚落。1854年俄国在此修筑军事据点，次年命名为维尔内，作为向七河地区扩张的基地，1887年和1911年两度遭强烈地震破坏。1921年改称阿拉木图，1929年起为哈萨克的首府，1991年哈萨克斯坦独立后仍为首都，直到1997年迁都阿克莫拉（今阿斯塔纳）。今为全国最大城市和经济中心。',
      en: 'A city at the foot of the Trans-Ili Alatau, where a medieval trading settlement called Almatu once stood. In 1854 Russia built a military post on the site, named Verny the next year, as a base for its advance into Semirechye; strong earthquakes damaged the town in 1887 and 1911. Renamed Alma-Ata in 1921, it became the capital of Kazakhstan in 1929 and remained so after independence in 1991, until the capital moved to Akmola, now Astana, in 1997. It is still the country\'s largest city and business centre.',
    },
    wiki: { zh: '阿拉木图', en: 'Almaty' },
  },
  {
    id: 'astana', coord: [71.43, 51.128], rank: 1, founded: 1830,
    names: [
      { from: 1830, name: { zh: '阿克莫拉', en: 'Akmoly' } },
      { from: 1832, name: { zh: '阿克莫林斯克', en: 'Akmolinsk' } },
      { from: 1961, name: { zh: '切利诺格勒', en: 'Tselinograd' } },
      { from: 1991, name: { zh: '阿克莫拉', en: 'Akmola' } },
      { from: 1998, name: { zh: '阿斯塔纳', en: 'Astana' } },
      { from: 2019, name: { zh: '努尔苏丹', en: 'Nur-Sultan' } },
      { from: 2022, name: { zh: '阿斯塔纳', en: 'Astana' } },
    ],
    capital: [{ from: 1997, to: 2025, of: { zh: '哈萨克斯坦', en: 'Kazakhstan' } }],
    summary: {
      zh: '哈萨克草原北部伊希姆河畔的城市。1830年俄国在此建立阿克莫拉据点，1832年设镇，改称阿克莫林斯克。1950年代这里是苏联垦荒运动的中心，1961年改名切利诺格勒，意为“垦荒城”。1997年哈萨克斯坦把首都从阿拉木图迁来，次年改名阿斯塔纳（意为“首都”），新城由日本建筑师黑川纪章规划。2019年曾改名努尔苏丹，2022年恢复原名。',
      en: 'A city on the Ishim River in the northern Kazakh steppe. Russia founded the post of Akmoly here in 1830 and made it the town of Akmolinsk in 1832; in the 1950s it was a centre of the Soviet Virgin Lands campaign and in 1961 was renamed Tselinograd, "virgin lands city". In 1997 Kazakhstan moved its capital here from Almaty, and the next year the city was renamed Astana, "capital", with a master plan by the Japanese architect Kisho Kurokawa. It was called Nur-Sultan from 2019 until the old name returned in 2022.',
    },
    wiki: { zh: '阿斯塔纳', en: 'Astana' },
  },
  {
    id: 'kokand', coord: [70.94, 40.53], rank: 1, founded: 1732,
    names: [{ from: 1732, name: { zh: '浩罕', en: 'Kokand' } }],
    capital: [{ from: 1740, to: 1876, of: { zh: '浩罕汗国', en: 'Khanate of Kokand' } }],
    summary: {
      zh: '费尔干纳盆地西部的城市。费尔干纳即汉代史书中的大宛，汉武帝曾为求汗血马派李广利远征。1732年在旧堡址上筑城，1740年成为浩罕汗国的都城，汗国盛时控制塔什干与七河一带，与清朝有贸易和朝贡往来。1865年浩罕军官阿古柏入侵新疆。1876年俄国吞并浩罕汗国，次年左宗棠率领的清军击溃阿古柏势力。',
      en: 'A city in the western Fergana Valley, the Dayuan of the Han histories, against which Emperor Wu of Han sent Li Guangli to obtain its "blood-sweating" horses. A fort was built here in 1732 on the site of an older stronghold, and in 1740 Kokand became the capital of the Khanate of Kokand, which at its height ruled Tashkent and Semirechye and traded with and sent tribute to the Qing. In 1865 the Kokandi officer Yaqub Beg invaded Xinjiang. Russia annexed the khanate in 1876, and the following year Qing forces under Zuo Zongtang crushed Yaqub Beg\'s regime.',
    },
    wiki: { zh: '浩罕 (乌兹别克)', en: 'Kokand' },
  },
];
