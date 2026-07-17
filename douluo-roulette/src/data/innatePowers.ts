import type { WheelOption } from "@/types";

// 先天魂力（武魂觉醒时的初始魂力等级，决定修炼速度）
export const INNATE_POWERS: WheelOption[] = [
  { id: "ip-0", label: "0级·无魂力", rarity: "cursed", weight: 3, desc: "无法成为魂师，只能平庸一生——但命运自有转折。" },
  { id: "ip-1", label: "1级", rarity: "common", weight: 4, desc: "勉强入魂士门槛，修炼速度极慢。" },
  { id: "ip-2", label: "2级", rarity: "common", weight: 4, desc: "平民魂师起点。" },
  { id: "ip-3", label: "3级", rarity: "common", weight: 4, desc: "中等家族子弟水准。" },
  { id: "ip-5", label: "5级", rarity: "rare", weight: 3, desc: "学院优等生起点。" },
  { id: "ip-7", label: "7级·天才", rarity: "epic", weight: 2, desc: "百年难得一见的天才，可入上三宗。" },
  { id: "ip-9", label: "9级·绝世", rarity: "legendary", weight: 1, desc: "千载难逢的绝世天才，先天几乎满魂力。" },
  { id: "ip-10", label: "10级·先天满魂力", rarity: "mythic", weight: 1, desc: "传说之姿，唐三、霍雨浩同款开局。" },
];

export const INNATE_LEVEL_MAP: Record<string, number> = {
  "ip-0": 0,
  "ip-1": 1,
  "ip-2": 2,
  "ip-3": 3,
  "ip-5": 5,
  "ip-7": 7,
  "ip-9": 9,
  "ip-10": 10,
};
