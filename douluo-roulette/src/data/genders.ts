import type { GenderOption } from "@/types";

export const GENDERS: GenderOption[] = [
  {
    id: "gender-male",
    label: "男",
    rarity: "common",
    desc: "阳刚之躯，气血旺盛，于斗铠锻造有天赋。",
    weight: 5,
  },
  {
    id: "gender-female",
    label: "女",
    rarity: "common",
    desc: "阴柔灵动，魂力流转细腻，于治疗系武魂有天赋。",
    weight: 5,
  },
  {
    id: "gender-dual",
    label: "双性化身",
    rarity: "epic",
    desc: "天降异象，阴阳同体，可同时修炼阴阳两系武魂。",
    weight: 1,
  },
];
