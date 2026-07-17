import type { FateEvent } from "@/types";

// 命运流转事件池
// type: fortune(机缘) / crisis(危机) / neutral(中性)
// 每个事件有自己的叙事生成函数，会根据角色当前状态动态生成文本

export const FATE_EVENTS: FateEvent[] = [
  // ============ 拜师类 ============
  {
    id: "evt-master-tang",
    label: "拜师唐三",
    type: "fortune",
    category: "拜师",
    rarity: "legendary",
    weight: 1,
    desc: "千手斗罗唐三亲传暗器百解与紫极魔瞳。",
    condition: (c) => c.era.id === "era-tangsan" && c.character.level < 70,
    delta: {
      level: 15,
      abilities: ["紫极魔瞳", "暗器百解", "玄天功"],
      fortune: 10,
    },
    narrative: (c) =>
      `你在史莱克学院后山的紫竹林迷路，忽见一白衣青年静坐抚草。他抬眼便道："此子有缘。"一缕玄天功沁入你周身，你只觉魂力翻涌。自此，唐三亲传你暗器百解与紫极魔瞳——你的【${c.spirit.label}】在这位千手斗罗指点下，突破至${c.character.level + 15}级。`,
  },
  {
    id: "evt-master-zhilong",
    label: "拜师玉小刚",
    type: "fortune",
    category: "拜师",
    rarity: "epic",
    weight: 2,
    desc: "大师玉小刚的理论可补足资质之缺。",
    condition: (c) => c.character.level < 50,
    delta: {
      level: 8,
      abilities: ["魂师十大核心竞争力"],
      fortune: 5,
    },
    narrative: (c) =>
      `一封推荐信将你送至大师玉小刚门下。这位被武魂殿拒之门外的奇才，以满腹理论为你重塑修炼路径。"魂师之路，七分在脑，三分在力。"三个月闭关，你的【${c.spirit.label}】境界连破数级，等级升至${c.character.level + 8}。`,
  },
  {
    id: "evt-master-longxia",
    label: "海神岛拜师",
    type: "fortune",
    category: "拜师",
    rarity: "mythic",
    weight: 1,
    desc: "海神七大祭司亲传海神传承。",
    condition: (c) =>
      (c.era.id === "era-tangsan" || c.era.id === "era-huoyuhao") &&
      c.character.level >= 40,
    delta: {
      level: 18,
      abilities: ["海神之光", "潮汐法则"],
      fortune: 15,
    },
    narrative: (c) =>
      `紫兰花号破浪前行，海神岛在迷雾中浮现。七大祭司立于礁台之上，他们审视你良久，终于点头："海神大人，等了很久。"自那一刻起，你体内魂力如潮涌动，等级暴涨至${c.character.level + 18}，并掌握了【海神之光】。`,
  },

  // ============ 奇遇·药材/法宝 ============
  {
    id: "evt-immortal-herb",
    label: "奇遇仙草",
    type: "fortune",
    category: "奇遇",
    rarity: "epic",
    weight: 2,
    desc: "冰火两仪眼旁的奇草，可塑体增智。",
    delta: {
      level: 6,
      abilities: ["仙草塑体"],
      fortune: 5,
    },
    narrative: (c) =>
      `你误入冰火两仪眼，炽热与极寒在湖心交缠。一株奇草自动飞入你掌中，沁入经脉。剧痛过后，你的肉身被仙草之力重塑，魂力等级提升至${c.character.level + 6}，并得【仙草塑体】之效。`,
  },
  {
    id: "evt-spirit-bone",
    label: "获得魂骨",
    type: "fortune",
    category: "奇遇",
    rarity: "epic",
    weight: 2,
    desc: "击杀魂兽后惊现魂骨。",
    condition: (c) => c.character.level >= 20,
    delta: {
      level: 3,
      spiritBones: ["头部魂骨"],
    },
    narrative: (c) =>
      `一头百年魂兽在你剑下崩散，金光自血雾中凝出——竟是稀有的头部魂骨！你将它嵌入识海，魂力微涨3级，更得精神系魂骨加成，精神力倍增。`,
  },
  {
    id: "evt-soul-ring-millennium",
    label: "越阶吸收万年魂环",
    type: "fortune",
    category: "魂环",
    rarity: "legendary",
    weight: 1,
    desc: "实力未到，却强行吸收万年魂环。",
    condition: (c) => c.character.level >= 30 && c.character.spiritRings < 9,
    delta: {
      level: 12,
      spiritRings: 1,
      fortune: 5,
    },
    narrative: (c) =>
      `星斗大森林深处，一头万年魂兽被你以诡计击杀。黑红魂环轰然压下，你咬碎牙关强行吸收。剧痛三昼夜，醒来时你的【${c.spirit.label}】又添一环，等级飙升12级！`,
  },
  {
    id: "evt-soul-ring-red",
    label: "十万年红色魂环",
    type: "fortune",
    category: "魂环",
    rarity: "mythic",
    weight: 1,
    desc: "传说中的十万年魂环降临。",
    condition: (c) => c.character.level >= 60 && c.character.spiritRings < 9,
    delta: {
      level: 20,
      spiritRings: 1,
      fortune: 15,
    },
    narrative: (c) =>
      `海神三叉戟轻颤，猩红光柱冲天而起——十万年魂环主动投奔于你！这是泰坦巨猿与小舞一脉的余韵，亦是星斗大森林最后的馈赠。你的武魂添上红环，等级突破至${c.character.level + 20}！`,
  },

  // ============ 神考 ============
  {
    id: "evt-god-trial-sea",
    label: "海神九考·开启",
    type: "fortune",
    category: "神考",
    rarity: "mythic",
    weight: 1,
    desc: "海神三叉戟认主，九考开启。",
    condition: (c) =>
      c.spirit.id === "spirit-sea-trident" && c.character.level >= 50,
    delta: {
      level: 25,
      abilities: ["海神传承者"],
      fortune: 20,
    },
    narrative: (c) =>
      `三叉戟在你掌心炸响金光，海神虚影浮现于穹顶。"吾之传承者，九考已启。"金色神位自天而降，你的灵魂被神力淬炼，等级暴涨25级，成为海神传承者！`,
  },
  {
    id: "evt-god-trial-asura",
    label: "修罗神考·杀戮之都",
    type: "fortune",
    category: "神考",
    rarity: "mythic",
    weight: 1,
    desc: "杀戮之都地狱路开启。",
    condition: (c) =>
      (c.spirit.id === "spirit-asura-sword" || c.character.darkValue >= 40) &&
      c.character.level >= 55,
    delta: {
      level: 22,
      darkValue: -30,
      abilities: ["修罗神光"],
    },
    narrative: (c) =>
      `血色月下，杀戮之都地狱路在你脚下展开。修罗神剑嗡鸣，万年杀意凝聚。你以杀止杀，九十九关皆过，等级飙升22级，反将邪念压制，得【修罗神光】。`,
  },
  {
    id: "evt-god-trial-dragon",
    label: "龙神传承",
    type: "fortune",
    category: "神考",
    rarity: "mythic",
    weight: 1,
    desc: "龙神之位呼唤龙族血脉。",
    condition: (c) => c.race.id === "race-dragon" && c.character.level >= 70,
    delta: {
      level: 25,
      abilities: ["龙神化", "万龙臣服"],
      fortune: 15,
    },
    narrative: (c) =>
      `九彩龙吟响彻斗罗大陆，龙神虚影在你头顶凝形。"我等了你千年，孩子。"金龙恐爪化作九彩龙鳞覆身，你的等级暴涨25级，万龙之主归位！`,
  },

  // ============ 学院 ============
  {
    id: "evt-shrek",
    label: "入学史莱克",
    type: "fortune",
    category: "学院",
    rarity: "rare",
    weight: 3,
    desc: "只收怪物的学院。",
    condition: (c) => c.character.level >= 10 && c.character.level <= 30,
    delta: {
      level: 6,
      abilities: ["史莱克七怪候选"],
      fortune: 8,
    },
    narrative: (c) =>
      `一道"只收怪物，不收废物"的告示立在史莱克学院门口。你咬牙闯过五关，赵院长拍着你的肩大笑："好小子，留下吧！"五年学院生涯，你结识一生挚友，等级升至${c.character.level + 6}。`,
  },
  {
    id: "evt-tangmen-join",
    label: "加入唐门",
    type: "fortune",
    category: "学院",
    rarity: "rare",
    weight: 2,
    desc: "唐门暗器与玄天功的传承。",
    condition: (c) => c.era.id !== "era-tangsan" && c.character.level >= 20,
    delta: {
      level: 8,
      abilities: ["玄天功", "紫极魔瞳"],
    },
    narrative: (c) =>
      `唐门复兴会秘密招募新血。你以一招【${c.spirit.label}】技惊四座，被门主亲点入内门。三载潜心，玄天功与紫极魔瞳皆成，等级升至${c.character.level + 8}。`,
  },

  // ============ 魂兽袭击 ============
  {
    id: "evt-beast-attack",
    label: "魂兽袭击",
    type: "crisis",
    category: "魂兽",
    rarity: "common",
    weight: 4,
    desc: "星斗大森林的常客。",
    condition: (c) => c.character.level >= 5,
    delta: {
      level: -5,
    },
    narrative: (c) =>
      `夜半，一声兽吼撕裂帐幕。一头千年魂兽闯入营地，你仓促应战身受重伤。三日后方能行动，等级倒退5级。`,
  },
  {
    id: "evt-king-beast",
    label: "遭遇十万年魂兽",
    type: "crisis",
    category: "魂兽",
    rarity: "epic",
    weight: 1,
    desc: "泰坦巨猿、天青牛蟒...",
    condition: (c) => c.character.level >= 40 && c.character.level < 90,
    delta: {
      level: -15,
      fortune: 5,
    },
    narrative: (c) =>
      `星斗大森林核心区，巨影投天。泰坦巨猿一掌拍下，你呕血三升，竭力逃出。生死一线间竟悟得一丝武魂真意，虽损失15级，气运反而+5。`,
  },
  {
    id: "evt-spirit-beast-kill",
    label: "击杀魂兽·获魂环",
    type: "fortune",
    category: "魂兽",
    rarity: "rare",
    weight: 3,
    desc: "正合时宜的猎杀。",
    condition: (c) => c.character.level >= 20 && c.character.spiritRings < 9,
    delta: {
      level: 8,
      spiritRings: 1,
    },
    narrative: (c) =>
      `你在落日森林边缘撞上一头受伤的百年魂兽。一番苦战，魂环飘落嵌入【${c.spirit.label}】。你的武魂又添一环，等级提升8级。`,
  },

  // ============ 邪魂师 ============
  {
    id: "evt-dark-hunt",
    label: "邪魂师追杀",
    type: "crisis",
    category: "邪魂师",
    rarity: "rare",
    weight: 2,
    desc: "为你的魂力而来。",
    condition: (c) => c.character.level >= 30,
    delta: {
      level: -10,
      darkValue: 5,
    },
    narrative: (c) =>
      `三名邪魂师盯上了你。三日追杀，你以同伴之死为代价逃出生天。魂力损失10级，但那一缕黑雾，已悄然渗入你的识海……邪神值+5。`,
  },
  {
    id: "evt-dark-tempt",
    label: "邪神低语",
    type: "crisis",
    category: "邪魂师",
    rarity: "epic",
    weight: 2,
    desc: "献祭同伴可获力量。",
    condition: (c) => c.character.level >= 40,
    delta: {
      level: 20,
      darkValue: 25,
      abilities: ["邪神低语"],
    },
    narrative: (c) =>
      `你重伤垂死，邪神虚影浮现："献祭身边之人，便赐你20级。"你看着怀中昏迷的同伴，手颤了很久……最终，黑光吞没理智。等级+20，但邪神值暴涨25！`,
  },
  {
    id: "evt-dark-purge",
    label: "邪魂师净化",
    type: "fortune",
    category: "邪魂师",
    rarity: "rare",
    weight: 1,
    desc: "武魂殿圣女亲临净化。",
    condition: (c) => c.character.darkValue >= 20 && c.character.darkValue <= 70,
    delta: {
      darkValue: -30,
      level: 3,
    },
    narrative: () =>
      `武魂殿圣女路过此地，以神圣武魂为你净化体内邪气。三日的金色诵唱后，黑雾退散，邪神值-30。你虽损失一些气运，却保住了本心。`,
  },

  // ============ 情劫 ============
  {
    id: "evt-love-meet",
    label: "邂逅挚爱",
    type: "fortune",
    category: "情劫",
    rarity: "rare",
    weight: 3,
    desc: "斗罗大陆的缘分天注定。",
    delta: {
      level: 5,
      abilities: ["心心相印"],
      fortune: 10,
    },
    narrative: (c) =>
      `落日森林的夕阳下，你与一位${c.gender.id === "gender-male" ? "少女" : "少年"}并肩疗伤。眼神交汇的瞬间，武魂共鸣——这是上三宗才有的"心心相印"。自此两人修炼事半功倍，等级+5，气运+10。`,
  },
  {
    id: "evt-love-loss",
    label: "痛失挚爱",
    type: "crisis",
    category: "情劫",
    rarity: "epic",
    weight: 1,
    desc: "献祭，是斗罗大陆最沉重的词。",
    condition: (c) =>
      c.character.abilities.includes("心心相印") && c.character.level >= 50,
    delta: {
      level: 15,
      darkValue: 20,
      abilities: ["献祭之痛"],
    },
    narrative: () =>
      `围城之下，挚爱以献祭之礼将毕生魂力渡于你。金光散尽，徒留你怀中冰冷的躯壳。等级暴涨15级，但你的眼里再无光芒——邪神值+20。`,
  },

  // ============ 修炼 ============
  {
    id: "evt-seclusion",
    label: "闭关修炼",
    type: "neutral",
    category: "修炼",
    rarity: "common",
    weight: 4,
    desc: "十年闭关，魂力自涨。",
    delta: {
      level: 4,
    },
    narrative: (c) =>
      `你寻一山洞闭关数载。日出日落，魂力如溪水缓缓涨潮。出关之时，你的【${c.spirit.label}】境界稳固，等级+4。`,
  },
  {
    id: "evt-breakthrough",
    label: "瓶颈突破",
    type: "fortune",
    category: "修炼",
    rarity: "rare",
    weight: 2,
    desc: "多年瓶颈一朝破。",
    condition: (c) => c.character.level >= 30,
    delta: {
      level: 10,
    },
    narrative: (c) =>
      `修炼多年，瓶颈如磐石压顶。今晨你于山巅吐纳，灵光乍现——魂力轰然贯通！等级飙升10级，触及${c.character.level + 10}级之境。`,
  },
  {
    id: "evt-deviation",
    label: "走火入魔",
    type: "crisis",
    category: "修炼",
    rarity: "rare",
    weight: 2,
    desc: "急功近利反噬自身。",
    condition: (c) => c.character.level >= 30,
    delta: {
      level: -8,
      darkValue: 10,
    },
    narrative: () =>
      `为求速成，你强修禁术。经脉逆行，鲜血自七窍溢出。三日的魔气缠绕后才稳定心神，等级倒退8级，邪神值+10。`,
  },

  // ============ 战斗 ============
  {
    id: "evt-arena",
    label: "斗魂场连胜",
    type: "fortune",
    category: "战斗",
    rarity: "common",
    weight: 3,
    desc: "索托城大斗魂场的舞台。",
    condition: (c) => c.character.level >= 20,
    delta: {
      level: 5,
      fortune: 5,
    },
    narrative: () =>
      `索托城大斗魂场，你连胜七场，一金斗魂徽章入手。观众的呐喊震耳欲聋，你的等级+5，气运+5。`,
  },
  {
    id: "evt-war-empire",
    label: "卷入帝国大战",
    type: "crisis",
    category: "战斗",
    rarity: "rare",
    weight: 2,
    desc: "天斗与星罗的百年战争。",
    condition: (c) => c.character.level >= 40,
    delta: {
      level: -7,
      fortune: 8,
    },
    narrative: () =>
      `两军交锋的战场上，你被裹挟其间。一道流矢贯穿你的肩胛，你咬牙斩杀三名敌兵才突出重围。等级-7，但战功换来气运+8。`,
  },

  // ============ 中性事件 ============
  {
    id: "evt-travel",
    label: "游历天下",
    type: "neutral",
    category: "游历",
    rarity: "common",
    weight: 3,
    desc: "读万卷书不如行万里路。",
    delta: {
      fortune: 5,
      level: 2,
    },
    narrative: () =>
      `你背起行囊游历大陆。从索托城的喧嚣到星斗大森林的静谧，从海神岛的潮声到日月帝国的齿轮——你的眼界渐宽，气运+5，等级+2。`,
  },
  {
    id: "evt-strange-merchant",
    label: "神秘商人",
    type: "neutral",
    category: "游历",
    rarity: "rare",
    weight: 2,
    desc: "一件来历不明的宝物。",
    delta: {
      level: 4,
      fortune: -5,
      abilities: ["不明宝物"],
    },
    narrative: () =>
      `山道旁的神秘商人向你兜售一枚温润玉佩，要价不菲。你咬牙买下，触摸的瞬间魂力竟真有所感——等级+4，但气运似乎被借走了一些……`,
  },

  // ============ 时代专属 ============
  {
    id: "evt-soul-guide",
    label: "学习魂导器",
    type: "fortune",
    category: "时代专属",
    rarity: "rare",
    weight: 2,
    desc: "日月帝国魂导器技艺。",
    condition: (c) => c.era.id === "era-huoyuhao",
    delta: {
      level: 7,
      abilities: ["魂导器操控"],
    },
    narrative: (c) =>
      `你潜入日月帝国魂导学院，偷学得一级魂导器制作。这门新兴技艺让【${c.spirit.label}】如虎添翼，等级+7。`,
  },
  {
    id: "evt-soul-spirit-pact",
    label: "缔约魂灵",
    type: "fortune",
    category: "时代专属",
    rarity: "epic",
    weight: 2,
    desc: "传灵塔的魂灵契约。",
    condition: (c) =>
      (c.era.id === "era-wulin" || c.era.id === "era-xuanyu") &&
      c.character.spiritRings < 9,
    delta: {
      level: 10,
      spiritRings: 1,
      abilities: ["魂灵契约"],
    },
    narrative: (c) =>
      `传灵塔内，一只万年魂灵主动相投。缔约瞬间，你与魂灵心意相通，【${c.spirit.label}】添新一环，等级+10。这是新时代独有的机缘。`,
  },
  {
    id: "evt-battle-armor",
    label: "锻造一字斗铠",
    type: "fortune",
    category: "时代专属",
    rarity: "epic",
    weight: 1,
    desc: "斗铠师的入门礼。",
    condition: (c) => c.era.id === "era-wulin" && c.character.level >= 40,
    delta: {
      level: 12,
      abilities: ["一字斗铠"],
      fortune: 5,
    },
    narrative: () =>
      `你在斗铠师公会亲锻第一副一字斗铠。金属与魂力共鸣的瞬间，你明白：未来的强者，必须人铠合一。等级+12，得【一字斗铠】。`,
  },
  {
    id: "evt-federation-warship",
    label: "联邦战舰入伍",
    type: "fortune",
    category: "时代专属",
    rarity: "rare",
    weight: 1,
    desc: "星际联邦第七舰队。",
    condition: (c) => c.era.id === "era-xuanyu" && c.character.level >= 30,
    delta: {
      level: 10,
      abilities: ["星舰指挥"],
    },
    narrative: () =>
      `联邦第七舰队征兵，你以魂师之身被破格录取为见习舰长。星海浩瀚，你的眼界从此不再局限于斗罗一星。等级+10，得【星舰指挥】。`,
  },

  // ============ 危机·致命 ============
  {
    id: "evt-death-betray",
    label: "同门背叛",
    type: "crisis",
    category: "致命",
    rarity: "epic",
    weight: 1,
    desc: "至亲之刃，最是难防。",
    condition: (c) => c.character.level >= 60,
    delta: {
      level: -50,
    },
    lethal: true,
    narrative: () =>
      `月色下，与你称兄道弟的同门拔剑相向。"对不住了，魂骨归我。"利刃穿心，你眼前渐渐模糊……这是斗罗大陆最古老的剧本——身后之名，皆归他人。`,
  },
  {
    id: "evt-death-tribulation",
    label: "化形天劫",
    type: "crisis",
    category: "致命",
    rarity: "epic",
    weight: 1,
    desc: "化形魂兽的天劫不可逆。",
    condition: (c) => c.race.id === "race-beast-shift" && c.character.level >= 80,
    delta: {
      level: -99,
    },
    lethal: true,
    narrative: () =>
      `九重紫雷自天穹劈落，化形天劫降临！你以十万年修为硬扛三道，终是道基有损，第四道天雷将你化为齑粉。十载化形，终归尘埃。`,
  },
  {
    id: "evt-death-dark",
    label: "邪神反噬",
    type: "crisis",
    category: "致命",
    rarity: "epic",
    weight: 1,
    desc: "邪神要收回祂的礼物。",
    condition: (c) => c.character.darkValue >= 80,
    delta: {
      level: -99,
    },
    lethal: true,
    narrative: () =>
      `你吞下最后一个无辜者的魂力，黑暗骤然翻涌。邪神虚影自识海深处升起，祂向你低语："你已圆满，归来吧。"黑雾吞没意识——你成为祂，祂成为你。`,
  },

  // ============ 隐世结局触发 ============
  {
    id: "evt-hermit-tempt",
    label: "高人邀隐",
    type: "neutral",
    category: "隐世",
    rarity: "rare",
    weight: 1,
    desc: "归隐山林，淡出江湖。",
    condition: (c) => c.character.level >= 70 && c.character.turn >= 15,
    delta: {
      fortune: 15,
    },
    narrative: () =>
      `一位白须老者于云海深处向你招手："尘缘已尽，何不随我归去？"你望了望手中兵刃，又望了望云海，心中第一次生出退意……`,
  },

  // ============ 通用增益 ============
  {
    id: "evt-fortune-tide",
    label: "气运潮汐",
    type: "fortune",
    category: "气运",
    rarity: "rare",
    weight: 2,
    desc: "天降奇缘，气运暴涨。",
    delta: {
      fortune: 20,
      level: 3,
    },
    narrative: () =>
      `夜空星轨异动，一道金芒坠入你眉心。你只觉天地间一切机缘都在向你聚拢——气运+20，等级+3。`,
  },
  {
    id: "evt-misfortune",
    label: "黑云压顶",
    type: "crisis",
    category: "气运",
    rarity: "common",
    weight: 3,
    desc: "气运低落，诸事不顺。",
    delta: {
      fortune: -15,
      level: -2,
    },
    narrative: () =>
      `近来诸事不顺：魂兽逃、挚友离、修炼滞。黑云压顶，气运-15，等级-2。但江湖人都说，否极则泰来。`,
  },
];

/** 通用：根据上下文过滤可用事件 */
export function getAvailableEvents(
  ctx: import("@/types").NarrativeContext
): FateEvent[] {
  return FATE_EVENTS.filter((e) => !e.condition || e.condition(ctx));
}

/** 加权随机抽取 */
export function pickWeighted<T extends { weight?: number }>(list: T[]): T {
  if (list.length === 0) throw new Error("empty pick");
  const total = list.reduce((s, x) => s + (x.weight ?? 1), 0);
  let r = Math.random() * total;
  for (const item of list) {
    r -= item.weight ?? 1;
    if (r <= 0) return item;
  }
  return list[list.length - 1];
}
