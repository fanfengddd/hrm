// 斗罗大陆·穿越转盘 类型定义

/** 转盘选项公共字段 */
export interface WheelOption {
  id: string;
  label: string;        // 显示名
  rarity?: Rarity;      // 稀有度
  desc?: string;        // 简介
  weight?: number;      // 抽取权重（默认 1）
}

export type Rarity = "common" | "rare" | "epic" | "legendary" | "mythic" | "cursed";

/** 时代 */
export interface EraOption extends WheelOption {
  year: string;         // 时间标记
  background: string;   // 时代背景描述
  features: string[];   // 时代特色
}

/** 种族 */
export interface RaceOption extends WheelOption {
  trait: string;        // 种族特性
  buff: Partial<CharacterDelta>; // 初始增益
}

/** 性别 */
export interface GenderOption extends WheelOption {}

/** 年龄 */
export interface AgeOption extends WheelOption {
  years: number;
  stage: string;        // 人生阶段
}

/** 武魂 */
export interface SpiritOption extends WheelOption {
  category: SpiritCategory;
  power: number;        // 武魂潜力 0-10
  ringSuggest?: string; // 魂环倾向描述
}

export type SpiritCategory =
  | "器武魂"
  | "兽武魂"
  | "植物武魂"
  | "食物系"
  | "本体武魂"
  | "双生武魂"
  | "神级武魂"
  | "废武魂";

/** 随机事件 */
export interface FateEvent extends WheelOption {
  type: "fortune" | "crisis" | "neutral";
  category: string;     // 大类：拜师/奇遇/魂兽/仇杀/神考/情劫...
  delta: CharacterDelta;
  narrative: (ctx: NarrativeContext) => string;
  /** 触发条件（不满足则该事件从池中过滤掉） */
  condition?: (ctx: NarrativeContext) => boolean;
  /** 是否为致命结局 */
  lethal?: boolean;
}

/** 角色状态变更 */
export interface CharacterDelta {
  level?: number;
  spiritRings?: number;
  spiritBones?: string[];
  abilities?: string[];
  darkValue?: number;
  fortune?: number;
  /** 标记一次性的永久改变（如换武魂） */
  spiritId?: string;
}

export interface NarrativeContext {
  character: CharacterState;
  era: EraOption;
  race: RaceOption;
  gender: GenderOption;
  age: AgeOption;
  spirit: SpiritOption;
}

/** 完整角色状态 */
export interface CharacterState {
  eraId: string;
  raceId: string;
  genderId: string;
  ageId: string;
  spiritId: string;
  innatePower: number;     // 0-10
  level: number;           // 0-100
  spiritRings: number;
  spiritBones: string[];
  abilities: string[];
  darkValue: number;       // 0-100 邪神值
  fortune: number;         // 气运值（开局 50）
  turn: number;            // 命运回合数
  maxLevel: number;        // 历史最高等级
}

export type GamePhase = "start" | "casting" | "fate" | "ending";

export type CastingStep =
  | "era"
  | "race"
  | "gender"
  | "age"
  | "spirit"
  | "innatePower";

/** 故事日志条目 */
export interface StoryEntry {
  id: string;
  phase: "casting" | "fate" | "ending";
  step: string;
  title: string;
  narrative: string;
  delta?: CharacterDelta;
  resultLabel?: string;
  rarity?: Rarity;
  timestamp: number;
}

export type EndingType = "godhood" | "fallen" | "hermit" | "darkgod";

export interface EndingResult {
  type: EndingType;
  title: string;
  narrative: string;
  epitaph: string;
}
