import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  CharacterState,
  GamePhase,
  CastingStep,
  StoryEntry,
  EndingResult,
  WheelOption,
  EraOption,
  RaceOption,
  GenderOption,
  AgeOption,
  SpiritOption,
  CharacterDelta,
  NarrativeContext,
} from "@/types";
import { ERAS } from "@/data/eras";
import { RACES } from "@/data/races";
import { GENDERS } from "@/data/genders";
import { AGES } from "@/data/ages";
import { SPIRITS, filterSpiritsByInnate } from "@/data/spirits";
import { INNATE_POWERS, INNATE_LEVEL_MAP } from "@/data/innatePowers";
import { FATE_EVENTS, getAvailableEvents, pickWeighted } from "@/data/events";
import {
  applyDelta,
  buildNarrativeContext,
  castingNarrative,
  checkEnding,
} from "@/utils/storyGen";

const CASTING_ORDER: CastingStep[] = [
  "era",
  "race",
  "gender",
  "age",
  "spirit",
  "innatePower",
];

interface GameState {
  phase: GamePhase;
  castingStep: CastingStep;
  character: CharacterState;
  story: StoryEntry[];
  ending: EndingResult | null;
  /** 当前转盘已确定的结果（用于显示确认页） */
  lastResult: {
    step: CastingStep | "fate";
    label: string;
    rarity?: WheelOption["rarity"];
    narrative: string;
    delta?: CharacterDelta;
  } | null;
  /** 转盘是否正在旋转 */
  spinning: boolean;

  // 动作
  startGame: () => void;
  resetGame: () => void;
  /** 提交铸造结果，写入角色状态 */
  commitCasting: (optionId: string) => void;
  /** 提交命运事件结果 */
  commitFate: (eventId: string) => void;
  /** 跳到下一步 */
  nextStep: () => void;
  /** 进入命运流转阶段 */
  enterFate: () => void;
  setSpinning: (v: boolean) => void;
  clearLastResult: () => void;
}

function emptyCharacter(): CharacterState {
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

function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      phase: "start",
      castingStep: "era",
      character: emptyCharacter(),
      story: [],
      ending: null,
      lastResult: null,
      spinning: false,

      startGame: () => {
        set({
          phase: "casting",
          castingStep: "era",
          character: emptyCharacter(),
          story: [],
          ending: null,
          lastResult: null,
          spinning: false,
        });
      },

      resetGame: () => {
        set({
          phase: "start",
          castingStep: "era",
          character: emptyCharacter(),
          story: [],
          ending: null,
          lastResult: null,
          spinning: false,
        });
      },

      commitCasting: (optionId: string) => {
        const state = get();
        const step = state.castingStep;
        let char = { ...state.character };
        let option: WheelOption | null = null;
        let delta: CharacterDelta = {};
        let label = "";

        switch (step) {
          case "era": {
            const o = ERAS.find((e) => e.id === optionId) as EraOption;
            char.eraId = o.id;
            option = o;
            label = o.label;
            break;
          }
          case "race": {
            const o = RACES.find((r) => r.id === optionId) as RaceOption;
            char.raceId = o.id;
            option = o;
            label = o.label;
            // 应用种族 buff
            if (o.buff.level) char.level = Math.min(100, char.level + o.buff.level);
            if (o.buff.darkValue) char.darkValue = Math.min(100, char.darkValue + o.buff.darkValue);
            if (o.buff.fortune) char.fortune = Math.min(100, char.fortune + o.buff.fortune);
            if (o.buff.abilities) char.abilities = [...char.abilities, ...o.buff.abilities];
            delta = o.buff;
            break;
          }
          case "gender": {
            const o = GENDERS.find((g) => g.id === optionId) as GenderOption;
            char.genderId = o.id;
            option = o;
            label = o.label;
            break;
          }
          case "age": {
            const o = AGES.find((a) => a.id === optionId) as AgeOption;
            char.ageId = o.id;
            option = o;
            label = o.label;
            // 年龄带来的初始等级微调
            const ageBonus = Math.floor(o.years / 4);
            char.level = Math.max(char.level, ageBonus);
            delta = { level: ageBonus };
            break;
          }
          case "spirit": {
            const o = SPIRITS.find((s) => s.id === optionId) as SpiritOption;
            char.spiritId = o.id;
            option = o;
            label = `${o.label}·${o.category}`;
            break;
          }
          case "innatePower": {
            const o = INNATE_POWERS.find((i) => i.id === optionId);
            if (!o) break;
            option = o;
            label = o.label;
            char.innatePower = INNATE_LEVEL_MAP[o.id] ?? 0;
            // 先天魂力直接加到当前等级
            char.level = Math.min(100, char.level + char.innatePower);
            char.maxLevel = Math.max(char.maxLevel, char.level);
            delta = { level: char.innatePower };
            break;
          }
        }

        char.turn = char.turn + 1;
        const narrative = castingNarrative(step, label, char);

        const entry: StoryEntry = {
          id: uid(),
          phase: "casting",
          step,
          title: option?.label ?? "",
          narrative,
          delta,
          resultLabel: label,
          rarity: option?.rarity,
          timestamp: Date.now(),
        };

        const idx = CASTING_ORDER.indexOf(step);
        const isLast = idx === CASTING_ORDER.length - 1;

        set({
          character: char,
          story: [...state.story, entry],
          lastResult: {
            step,
            label,
            rarity: option?.rarity,
            narrative,
            delta,
          },
        });

        if (isLast) {
          // 自动延迟进入命运阶段（由 UI 触发 nextStep）
        }
      },

      commitFate: (eventId: string) => {
        const state = get();
        const evt = FATE_EVENTS.find((e) => e.id === eventId);
        if (!evt) return;
        const ctx: NarrativeContext = buildNarrativeContext(state.character);
        const narrative = evt.narrative(ctx);
        const newChar = applyDelta(state.character, evt.delta);

        const entry: StoryEntry = {
          id: uid(),
          phase: "fate",
          step: "fate",
          title: evt.label,
          narrative,
          delta: evt.delta,
          resultLabel: evt.label,
          rarity: evt.rarity,
          timestamp: Date.now(),
        };

        const ending = checkEnding(newChar);

        set({
          character: newChar,
          story: [...state.story, entry],
          lastResult: {
            step: "fate",
            label: evt.label,
            rarity: evt.rarity,
            narrative,
            delta: evt.delta,
          },
          ending,
          phase: ending ? "ending" : "fate",
        });
      },

      nextStep: () => {
        const state = get();
        if (state.phase !== "casting") return;
        const idx = CASTING_ORDER.indexOf(state.castingStep);
        if (idx < CASTING_ORDER.length - 1) {
          set({
            castingStep: CASTING_ORDER[idx + 1],
            lastResult: null,
          });
        } else {
          set({ phase: "fate", lastResult: null });
        }
      },

      enterFate: () => set({ phase: "fate", lastResult: null }),

      setSpinning: (v) => set({ spinning: v }),

      clearLastResult: () => set({ lastResult: null }),
    }),
    {
      name: "douluo-roulette-save",
      partialize: (s) => ({
        phase: s.phase,
        castingStep: s.castingStep,
        character: s.character,
        story: s.story,
        ending: s.ending,
      }),
    }
  )
);

/** 根据当前铸造步骤获取转盘选项 */
export function getCurrentWheelOptions(step: CastingStep): WheelOption[] {
  switch (step) {
    case "era":
      return ERAS;
    case "race":
      return RACES;
    case "gender":
      return GENDERS;
    case "age":
      return AGES;
    case "spirit":
      return SPIRITS;
    case "innatePower":
      return INNATE_POWERS;
  }
}

/** 命运事件转盘的选项（取可用事件作为转盘扇区） */
export function getFateWheelOptions(
  char: CharacterState
): { option: WheelOption; eventId: string }[] {
  const ctx = buildNarrativeContext(char);
  const events = getAvailableEvents(ctx);
  // 限制最多 12 个扇区，加权采样
  const pool = [...events];
  const chosen: typeof pool = [];
  while (chosen.length < 10 && pool.length > 0) {
    const idx = pool.indexOf(pickWeighted(pool));
    chosen.push(pool[idx]);
    pool.splice(idx, 1);
  }
  return chosen.map((e) => ({
    option: {
      id: e.id,
      label: e.label,
      rarity: e.rarity,
      desc: e.desc,
      weight: e.weight,
    },
    eventId: e.id,
  }));
}
