import type { EraOption } from "@/types";

// 斗罗大陆五大时代
export const ERAS: EraOption[] = [
  {
    id: "era-tangsan",
    label: "斗罗大陆·唐三时代",
    year: "约一万年前",
    rarity: "common",
    background:
      "武魂殿统御天下，唐门暗器渐隐于世。十万年魂兽尚存于星斗大森林深处，海神岛静候有缘人。这是一切的开端。",
    features: ["武魂殿称霸", "唐门复兴", "海神九考", "杀戮之都"],
    weight: 3,
    desc: "经典初代时空，神位空缺最多，机遇与凶险并存。",
  },
  {
    id: "era-huoyuhao",
    label: "绝世唐门·雨浩时代",
    year: "万年后",
    rarity: "common",
    background:
      "武魂殿已成尘埃，日月帝国以魂导器崛起，唐门式微。本命武魂与第二武魂可双生，灵眸、冰帝、雪帝之传承隐于世。",
    features: ["魂导器时代", "唐门复兴", "日月帝国", "灵冰双魂"],
    weight: 3,
    desc: "魂导器与传统武魂碰撞，机遇多与魂灵缔约相关。",
  },
  {
    id: "era-wulin",
    label: "龙王传说·舞麟时代",
    year: "又万年后",
    rarity: "rare",
    background:
      "魂兽濒临灭绝，传灵塔主宰武魂分配，魂灵契约盛行。机甲与斗铠兴起，龙神血脉在金色雕纹中沉睡。",
    features: ["传灵塔", "魂灵契约", "机甲斗铠", "龙神血脉"],
    weight: 2,
    desc: "科技与武魂融合，强者需铸斗铠方能登顶。",
  },
  {
    id: "era-xuanyu",
    label: "终极斗罗·轩宇时代",
    year: "万年之后",
    rarity: "epic",
    background:
      "人类踏入星际联邦时代，斗罗星已非唯一舞台。龙神沉眠，海神承传于七怪一脉，宇宙深处暗藏古神余韵。",
    features: ["星际联邦", "战舰舰队", "龙神血脉", "古神遗迹"],
    weight: 1,
    desc: "格局最大，可触宇宙级势力，但需先突破星际封锁。",
  },
  {
    id: "era-falan",
    label: "斗罗V·重生唐三·法蓝星",
    year: "神祇时代·异界",
    rarity: "legendary",
    background:
      "唐三为寻小舞重生法蓝星，以妖族、精怪族之血脉为阶。神界之主尚空缺，功德与因果交织。",
    features: ["法蓝星", "妖精大陆", "重生修持", "神位空缺"],
    weight: 1,
    desc: "异界重生，所有规则重写，最易触及神位。",
  },
];
