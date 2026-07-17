import type { SpiritOption } from "@/types";

// 武魂觉醒转盘（首次觉醒的武魂）
export const SPIRITS: SpiritOption[] = [
  // 废武魂
  {
    id: "spirit-grass",
    label: "蓝银草",
    category: "植物武魂",
    power: 1,
    rarity: "common",
    desc: "千年被视为废武魂，谁曾想它能进化为蓝银皇？",
    weight: 6,
    ringSuggest: "倾向吸收控制系魂环",
  },
  {
    id: "spirit-farm",
    label: "锄头",
    category: "器武魂",
    power: 1,
    rarity: "common",
    desc: "祖辈务农传承的器武魂，开荒一流，杀敌乏力。",
    weight: 5,
  },
  // 普通兽武魂
  {
    id: "spirit-wolf",
    label: "疾风狼",
    category: "兽武魂",
    power: 4,
    rarity: "common",
    desc: "敏攻系兽武魂，速度极快，团队尖刀。",
    weight: 4,
  },
  {
    id: "spirit-tiger",
    label: "猛虎",
    category: "兽武魂",
    power: 5,
    rarity: "common",
    desc: "强攻系兽武魂，一拳一爪皆有山崩之势。",
    weight: 3,
  },
  // 普通器武魂
  {
    id: "spirit-sword",
    label: "寒霜剑",
    category: "器武魂",
    power: 5,
    rarity: "common",
    desc: "攻伐凌厉的器武魂，剑意可凝霜雪。",
    weight: 3,
  },
  {
    id: "spirit-hammer",
    label: "昊天锤",
    category: "器武魂",
    power: 9,
    rarity: "legendary",
    desc: "上三派之首昊天宗的传承武魂，天下第一器武魂。",
    weight: 1,
    ringSuggest: "强攻系，配力量型魂环",
  },
  // 植物 / 食物
  {
    id: "spirit-sausage",
    label: "香肠",
    category: "食物系",
    power: 3,
    rarity: "common",
    desc: "史莱克七怪的大香肠武魂，可恢复魂力体力。",
    weight: 3,
  },
  {
    id: "spirit-blue-silver-emperor",
    label: "蓝银皇",
    category: "植物武魂",
    power: 8,
    rarity: "epic",
    desc: "蓝银草血脉觉醒至皇者，藤蔓成林可缚神兽。",
    weight: 1,
  },
  // 本体武魂
  {
    id: "spirit-eye",
    label: "灵眸",
    category: "本体武魂",
    power: 7,
    rarity: "epic",
    desc: "霍雨浩传承的本体武魂，精神系之祖。",
    weight: 1,
    ringSuggest: "精神系魂环优先",
  },
  {
    id: "spirit-body",
    label: "本体·自身",
    category: "本体武魂",
    power: 6,
    rarity: "rare",
    desc: "以自身为武魂，每一寸血肉皆可觉醒。",
    weight: 2,
  },
  // 双生武魂
  {
    id: "spirit-dual",
    label: "双生武魂",
    category: "双生武魂",
    power: 9,
    rarity: "legendary",
    desc: "万中无一的双生武魂，可同修两路。但身负双魂反噬之险。",
    weight: 1,
    ringSuggest: "双系魂环需平衡",
  },
  // 神级武魂
  {
    id: "spirit-sea-trident",
    label: "海神三叉戟",
    category: "神级武魂",
    power: 10,
    rarity: "mythic",
    desc: "海神承传之物，得之可入海神九考。",
    weight: 1,
    ringSuggest: "海神岛专属",
  },
  {
    id: "spirit-asura-sword",
    label: "修罗神剑",
    category: "神级武魂",
    power: 10,
    rarity: "mythic",
    desc: "杀戮之都传承神剑，杀意凝聚，可承修罗神位。",
    weight: 1,
  },
  {
    id: "spirit-ice-fire",
    label: "极北冰火",
    category: "神级武魂",
    power: 9,
    rarity: "legendary",
    desc: "极北之地与火山之心融合的奇武魂，水火不侵。",
    weight: 1,
  },
];

/** 普通化简：根据先天魂力修正 - 高先天魂力时低武魂被压制 */
export function filterSpiritsByInnate(
  innate: number,
  list: SpiritOption[] = SPIRITS
): SpiritOption[] {
  // 先天满魂力时低潜力武魂几乎不出现
  if (innate >= 9) return list.filter((s) => s.power >= 7 || s.rarity === "legendary" || s.rarity === "mythic");
  if (innate >= 7) return list.filter((s) => s.power >= 4);
  return list;
}
