import type { RaceOption } from "@/types";

// 种族血脉
export const RACES: RaceOption[] = [
  {
    id: "race-human",
    label: "人类·凡骨",
    rarity: "common",
    trait: "基础四族中最平庸，亦最自由。无血脉枷锁，可塑一切。",
    buff: { fortune: 5 },
    weight: 5,
    desc: "无buff无debuff，气运微增。",
  },
  {
    id: "race-beast-shift",
    label: "化形魂兽",
    rarity: "rare",
    trait: "十万年魂兽化形为人，肉身强悍，魂力浑厚，但需渡劫化神。",
    buff: { level: 5, abilities: ["兽魂真身", "万载寿元"] },
    weight: 2,
    desc: "起始等级+5，但天劫随时降临。",
  },
  {
    id: "race-dark",
    label: "邪魂师血脉",
    rarity: "cursed",
    trait: "以邪法吞噬他人魂力修炼，进境极快，却失人心。",
    buff: { level: 8, darkValue: 30, abilities: ["噬魂术"] },
    weight: 2,
    desc: "等级+8，但邪神值起手30，需以血还血。",
  },
  {
    id: "race-divine",
    label: "神界遗族",
    rarity: "legendary",
    trait: "神界后裔，血脉中蕴含神性火花，等级突破极限可承神位。",
    buff: { level: 10, fortune: 20, abilities: ["神性残留"] },
    weight: 1,
    desc: "起始+10级与20气运，最易成神。",
  },
  {
    id: "race-dragon",
    label: "龙神血脉",
    rarity: "mythic",
    trait: "龙神后裔，黄金龙纹自幼显现，承载龙族千年宿命。",
    buff: { level: 15, abilities: ["龙化", "金龙恐爪", "龙吟"] },
    weight: 1,
    desc: "起始+15级，三系武魂亲和，龙神位候选。",
  },
  {
    id: "race-spirit-fusion",
    label: "魂灵共生体",
    rarity: "epic",
    trait: "出生即与魂灵共生，武魂觉醒必有伴生魂灵，禁忌是分离。",
    buff: { level: 6, abilities: ["伴生魂灵", "魂灵共鸣"] },
    weight: 1,
    desc: "起始+6级，每环皆可缔约魂灵。",
  },
];
