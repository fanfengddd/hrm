import type {
  CharacterState,
  CharacterDelta,
  NarrativeContext,
  EraOption,
  RaceOption,
  GenderOption,
  AgeOption,
  SpiritOption,
} from "@/types";
import { ERAS } from "@/data/eras";
import { RACES } from "@/data/races";
import { GENDERS } from "@/data/genders";
import { AGES } from "@/data/ages";
import { SPIRITS } from "@/data/spirits";

/** 创建初始角色状态 */
export function createInitialCharacter(): CharacterState {
  return {
    eraId: "",
    raceId: "",
    genderId: "",
    ageId: "",
    spiritId: "",
    innatePower: 0,
    level: 0,
    spiritRings: 0,
    spiritBones: [],
    abilities: [],
    darkValue: 0,
    fortune: 50,
    turn: 0,
    maxLevel: 0,
  };
}

/** 应用 delta 到角色状态，返回新状态 */
export function applyDelta(
  char: CharacterState,
  delta: CharacterDelta
): CharacterState {
  const next: CharacterState = { ...char };

  if (typeof delta.level === "number") {
    next.level = Math.max(0, Math.min(100, next.level + delta.level));
    next.maxLevel = Math.max(next.maxLevel, next.level);
  }
  if (typeof delta.spiritRings === "number") {
    next.spiritRings = Math.max(0, Math.min(10, next.spiritRings + delta.spiritRings));
  }
  if (delta.spiritBones) {
    next.spiritBones = [...next.spiritBones, ...delta.spiritBones];
  }
  if (delta.abilities) {
    const set = new Set([...next.abilities, ...delta.abilities]);
    next.abilities = Array.from(set);
  }
  if (typeof delta.darkValue === "number") {
    next.darkValue = Math.max(0, Math.min(100, next.darkValue + delta.darkValue));
  }
  if (typeof delta.fortune === "number") {
    next.fortune = Math.max(0, Math.min(100, next.fortune + delta.fortune));
  }
  if (delta.spiritId) {
    next.spiritId = delta.spiritId;
  }
  next.turn = next.turn + 1;

  return next;
}

/** 根据角色状态构造叙事上下文 */
export function buildNarrativeContext(
  char: CharacterState
): NarrativeContext {
  const era = ERAS.find((e) => e.id === char.eraId) as EraOption;
  const race = RACES.find((r) => r.id === char.raceId) as RaceOption;
  const gender = GENDERS.find((g) => g.id === char.genderId) as GenderOption;
  const age = AGES.find((a) => a.id === char.ageId) as AgeOption;
  const spirit = SPIRITS.find((s) => s.id === char.spiritId) as SpiritOption;
  return { character: char, era, race, gender, age, spirit };
}

/** 生成铸造阶段叙事 */
export function castingNarrative(
  step: string,
  label: string,
  char: CharacterState
): string {
  const ctx = buildNarrativeContext(char);
  switch (step) {
    case "era":
      return `一道金光将你的灵魂拉入时空长河。再睁眼时，你已身处【${label}】。${ctx.era.background}`;
    case "race":
      return `你的肉身在金光中重塑，化身为【${label}】。${ctx.race.trait}`;
    case "gender":
      return `你低头审视这具新生之躯——${label}之身。命运的天平开始倾斜。`;
    case "age":
      return `时光如水倒流，你停在${label}之年。${ctx.age.desc}`;
    case "spirit":
      return `武魂觉醒仪式上，一缕光华自你掌心腾起——【${ctx.spirit.label}】！${ctx.spirit.desc}`;
    case "innatePower":
      return `先天魂力测定石上浮现数字：${char.innatePower}级。${
        char.innatePower >= 9
          ? "全场震动，神级天才降世！"
          : char.innatePower >= 7
          ? "百年难遇的天赋，前途无量。"
          : char.innatePower >= 5
          ? "优等生水准，可入学院。"
          : char.innatePower >= 1
          ? "勉强踏上魂师之路。"
          : "废魂力……命运多舛。"
      }`;
    default:
      return "";
  }
}

/** 等级变化的人类可读描述 */
export function deltaToText(delta?: CharacterDelta): string {
  if (!delta) return "";
  const parts: string[] = [];
  if (delta.level) parts.push(`等级${delta.level > 0 ? "+" : ""}${delta.level}`);
  if (delta.spiritRings) parts.push(`魂环${delta.spiritRings > 0 ? "+" : ""}${delta.spiritRings}`);
  if (delta.spiritBones?.length) parts.push(`获得魂骨×${delta.spiritBones.length}`);
  if (delta.abilities?.length) parts.push(`习得【${delta.abilities.join("、")}】`);
  if (delta.darkValue) parts.push(`邪神值${delta.darkValue > 0 ? "+" : ""}${delta.darkValue}`);
  if (delta.fortune) parts.push(`气运${delta.fortune > 0 ? "+" : ""}${delta.fortune}`);
  return parts.join("，");
}

/** 生成结局叙事 */
export function generateEnding(
  char: CharacterState
): import("@/types").EndingResult {
  const ctx = buildNarrativeContext(char);

  if (char.level >= 100) {
    return {
      type: "godhood",
      title: "百级成神·神位归位",
      narrative: `历经${char.turn}次命运流转，你的【${ctx.spirit.label}】终于突破百级大关。神光自天穹降下，将你的肉身淬炼为神躯。你成为了斗罗大陆新的神祇，名留星河。`,
      epitaph:
        char.darkValue >= 50
          ? "你以邪证道，神位之上染血犹温。"
          : "正道沧桑，终得神位。",
    };
  }

  if (char.darkValue >= 100) {
    return {
      type: "darkgod",
      title: "邪神归位·黑日当空",
      narrative: `当邪神值突破百点之限，你的肉身被黑暗彻底吞噬。你不是死了——你是成为了新的邪神。斗罗大陆的天空被黑日笼罩，万年安宁就此终结。`,
      epitaph: "神位之上，亦容得下至暗之心。",
    };
  }

  if (char.level <= 0 && char.turn > 0) {
    return {
      type: "fallen",
      title: "魂断斗罗·归于尘土",
      narrative: `第${char.turn}次命运流转，你的灵魂终是承受不住。一缕残魂飘向轮回之海，斗罗大陆再无你的名字。`,
      epitaph: `曾最高至${char.maxLevel}级，终未逃过命运反噬。`,
    };
  }

  return {
    type: "hermit",
    title: "归隐山林·尘缘已尽",
    narrative: `历经${char.turn}次命运流转，你看尽斗罗大陆的恩怨情仇。${char.maxLevel}级的修为已足以傲视群雄，但你选择归隐。云海深处，一壶浊酒，了此残生。`,
    epitaph: "功成身退，江湖再见。",
  };
}

/** 判定是否触发结局 */
export function checkEnding(
  char: CharacterState
): import("@/types").EndingResult | null {
  if (char.level >= 100) return generateEnding(char);
  if (char.darkValue >= 100) return generateEnding(char);
  if (char.level <= 0 && char.turn > 0) return generateEnding(char);
  if (char.turn >= 30) return generateEnding(char);
  return null;
}
