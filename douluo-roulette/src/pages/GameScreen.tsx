import { useMemo } from "react";
import { Home, RotateCcw } from "lucide-react";
import RouletteWheel from "@/components/RouletteWheel";
import CharacterPanel from "@/components/CharacterPanel";
import StoryLog from "@/components/StoryLog";
import EventResult from "@/components/EventResult";
import EndingModal from "@/components/EndingModal";
import {
  useGameStore,
  getCurrentWheelOptions,
  getFateWheelOptions,
} from "@/store/gameStore";
import { getRank } from "@/data/soulRanks";
import type { CastingStep, WheelOption } from "@/types";

const STEP_TITLE: Record<CastingStep | "fate", string> = {
  era: "第一转 · 穿越时代",
  race: "第二转 · 种族血脉",
  gender: "第三转 · 性别之身",
  age: "第四转 · 觉醒年龄",
  spirit: "第五转 · 武魂觉醒",
  innatePower: "第六转 · 先天魂力",
  fate: "命运流转 · 天命无常",
};

const STEP_HINT: Record<CastingStep | "fate", string> = {
  era: "时空长河之中，你将落于何方？",
  race: "金光重塑肉身，你将成为何族？",
  gender: "阴阳分化，命运之秤将倾向哪一端？",
  age: "时光倒流，你将以何岁启程？",
  spirit: "武魂觉醒仪式即将开始——",
  innatePower: "测定石将映出你的天赋之数。",
  fate: "每一次转动，都是一次命运的对话。",
};

export default function GameScreen() {
  const phase = useGameStore((s) => s.phase);
  const castingStep = useGameStore((s) => s.castingStep);
  const character = useGameStore((s) => s.character);
  const story = useGameStore((s) => s.story);
  const lastResult = useGameStore((s) => s.lastResult);
  const ending = useGameStore((s) => s.ending);

  const commitCasting = useGameStore((s) => s.commitCasting);
  const commitFate = useGameStore((s) => s.commitFate);
  const nextStep = useGameStore((s) => s.nextStep);
  const resetGame = useGameStore((s) => s.resetGame);

  // 转盘选项
  const wheelOptions: WheelOption[] = useMemo(() => {
    if (phase === "casting") {
      const opts = getCurrentWheelOptions(castingStep);
      // 武魂步骤直接返回（先天魂力此时还未测定）
      return opts;
    }
    // 命运阶段
    const fateOpts = getFateWheelOptions(character);
    return fateOpts.map((f) => f.option);
  }, [phase, castingStep, character, character.turn]);

  const currentStep: CastingStep | "fate" = phase === "casting" ? castingStep : "fate";
  const rank = getRank(character.level);

  const handleResult = (option: WheelOption) => {
    if (phase === "casting") {
      commitCasting(option.id);
    } else if (phase === "fate") {
      commitFate(option.id);
    }
  };

  const handleContinue = () => {
    if (phase === "casting") {
      nextStep();
    } else {
      // 命运阶段：清掉结果继续转
      useGameStore.getState().clearLastResult();
    }
  };

  return (
    <div className="relative z-10 min-h-screen px-4 py-6 sm:px-6 lg:px-10">
      {/* 顶部条 */}
      <header className="mx-auto mb-6 flex max-w-7xl items-center justify-between">
        <button
          onClick={resetGame}
          className="flex items-center gap-2 rounded-md border border-gold-300/30 px-3 py-1.5 text-xs text-gold-200/80 transition hover:bg-gold-300/10"
        >
          <Home className="h-3.5 w-3.5" />
          重启天命
        </button>
        <div className="flex items-center gap-3">
          <div className="ink-divider w-12" />
          <h1 className="font-display text-2xl text-gold-200 sm:text-3xl">
            斗罗大陆·穿越转盘
          </h1>
          <div className="ink-divider w-12" />
        </div>
        <div className="flex items-center gap-2 text-xs text-gold-200/70">
          <span className={`font-title ${rank.color}`}>{rank.title}</span>
          <span className="rounded border border-gold-300/40 px-1.5 py-0.5">Lv.{character.level}</span>
        </div>
      </header>

      {/* 三栏布局 */}
      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-5 lg:grid-cols-[280px_1fr_360px]">
        {/* 左：状态面板 */}
        <aside className="order-2 lg:order-1">
          <CharacterPanel character={character} />
          <button
            onClick={resetGame}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-md border border-crimson-400/30 py-2 text-xs text-crimson-300/70 transition hover:bg-crimson-400/10"
          >
            <RotateCcw className="h-3 w-3" />
            放弃此生
          </button>
        </aside>

        {/* 中：转盘 */}
        <section className="order-1 flex flex-col items-center lg:order-2">
          <div className="mb-4 text-center">
            <div className="font-title text-2xl text-gold-200 sm:text-3xl">
              {STEP_TITLE[currentStep]}
            </div>
            <div className="mt-1 text-sm text-gold-100/60">{STEP_HINT[currentStep]}</div>
          </div>

          <RouletteWheel
            key={`${phase}-${currentStep}-${character.turn}`}
            options={wheelOptions}
            onResult={handleResult}
            disabled={!!lastResult}
            centerTitle={currentStep === "fate" ? "命运" : "天命"}
            resetKey={`${phase}-${currentStep}`}
          />

          {/* 进度提示 */}
          <div className="mt-6 flex items-center gap-1.5">
            {(["era", "race", "gender", "age", "spirit", "innatePower"] as CastingStep[]).map(
              (s, i) => {
                const active = phase === "casting" && castingStep === s;
                const done =
                  phase === "fate" ||
                  (phase === "casting" && CASTING_ORDER.indexOf(castingStep) > i);
                return (
                  <div
                    key={s}
                    className={`h-1.5 rounded-full transition-all ${
                      active
                        ? "w-10 bg-gold-300 shadow-gold"
                        : done
                        ? "w-6 bg-gold-300/60"
                        : "w-6 bg-gold-300/15"
                    }`}
                  />
                );
              }
            )}
            {phase === "fate" && (
              <div className="ml-2 text-xs text-gold-200/70">
                命运流转中…
              </div>
            )}
          </div>
        </section>

        {/* 右：故事卷轴 */}
        <aside className="order-3 max-h-[80vh] lg:max-h-[calc(100vh-180px)]">
          <StoryLog entries={story} />
        </aside>
      </main>

      {/* 事件结果弹窗 */}
      {lastResult && (
        <EventResult
          step={lastResult.step}
          label={lastResult.label}
          rarity={lastResult.rarity}
          narrative={lastResult.narrative}
          delta={lastResult.delta}
          onContinue={handleContinue}
          continueLabel={phase === "casting" ? "继续下一转" : "继续转动命运"}
        />
      )}

      {/* 结局弹窗 */}
      {ending && phase === "ending" && (
        <EndingModal ending={ending} character={character} onRestart={resetGame} />
      )}
    </div>
  );
}

const CASTING_ORDER: CastingStep[] = [
  "era",
  "race",
  "gender",
  "age",
  "spirit",
  "innatePower",
];
