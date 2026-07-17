import { RotateCcw, Sparkles, Skull, Mountain, Cloud } from "lucide-react";
import type { EndingResult, CharacterState } from "@/types";
import { ERAS } from "@/data/eras";
import { SPIRITS } from "@/data/spirits";
import { getRank } from "@/data/soulRanks";

interface EndingModalProps {
  ending: EndingResult;
  character: CharacterState;
  onRestart: () => void;
}

const ENDING_STYLE: Record<
  EndingResult["type"],
  { color: string; icon: React.ReactNode; bg: string }
> = {
  godhood: {
    color: "text-gold-100",
    icon: <Sparkles className="h-6 w-6" />,
    bg: "from-gold-300/20 to-gold-500/5 border-gold-300/60",
  },
  fallen: {
    color: "text-rose-300",
    icon: <Skull className="h-6 w-6" />,
    bg: "from-rose-500/20 to-rose-700/5 border-rose-500/60",
  },
  hermit: {
    color: "text-emerald-200",
    icon: <Mountain className="h-6 w-6" />,
    bg: "from-emerald-500/20 to-emerald-700/5 border-emerald-500/60",
  },
  darkgod: {
    color: "text-fuchsia-300",
    icon: <Cloud className="h-6 w-6" />,
    bg: "from-fuchsia-600/20 to-purple-900/5 border-fuchsia-500/60",
  },
};

export default function EndingModal({ ending, character, onRestart }: EndingModalProps) {
  const style = ENDING_STYLE[ending.type];
  const era = ERAS.find((e) => e.id === character.eraId);
  const spirit = SPIRITS.find((s) => s.id === character.spiritId);
  const rank = getRank(character.maxLevel);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/90 p-4 backdrop-blur-md">
      <div
        className={`relative max-w-2xl scroll-card animate-ink-bloom bg-gradient-to-br ${style.bg} p-8`}
        style={{ boxShadow: "0 0 80px rgba(212,175,55,0.4)" }}
      >
        {/* 装饰角 */}
        <Corner className="left-3 top-3" />
        <Corner className="right-3 top-3 rotate-90" />
        <Corner className="left-3 bottom-3 -rotate-90" />
        <Corner className="right-3 bottom-3 rotate-180" />

        {/* 顶部 */}
        <div className="mb-2 flex items-center justify-center gap-3 text-gold-300/70">
          <div className="ink-divider w-16" />
          <span className="font-title text-xs tracking-[0.4em]">天命已尽</span>
          <div className="ink-divider w-16" />
        </div>

        {/* 结局图标 */}
        <div className="mb-3 flex justify-center">
          <div
            className={`flex h-20 w-20 items-center justify-center rounded-full border-2 ${style.color}`}
            style={{
              borderColor: "currentColor",
              boxShadow: "0 0 30px currentColor, inset 0 0 20px currentColor",
              background: "rgba(10, 14, 39, 0.6)",
            }}
          >
            {style.icon}
          </div>
        </div>

        {/* 标题 */}
        <h2
          className={`mb-4 text-center font-display text-5xl ${style.color}`}
          style={{ textShadow: "0 0 30px currentColor" }}
        >
          {ending.title}
        </h2>

        <div className="ink-divider mb-5" />

        {/* 叙事 */}
        <p className="mb-6 text-center font-body text-base leading-loose text-gold-100/90">
          {ending.narrative}
        </p>

        {/* 墓志铭 */}
        <div className="mb-6 rounded-md border border-gold-300/30 bg-ink-900/60 p-4 text-center">
          <div className="mb-1 text-[10px] tracking-widest text-gold-100/50">
            墓志铭
          </div>
          <div className="font-brush text-xl text-gold-200">{ending.epitaph}</div>
        </div>

        {/* 统计 */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="最终境界" value={`${rank.title}`} sub={`Lv.${character.level}`} />
          <Stat label="最高境界" value={`Lv.${character.maxLevel}`} />
          <Stat label="命运回合" value={`${character.turn}`} />
          <Stat label="时代" value={era?.label.split("·")[0] ?? "——"} sub={spirit?.label ?? ""} />
        </div>

        {/* 重开 */}
        <div className="flex justify-center">
          <button
            onClick={onRestart}
            className="btn-gold px-10 py-3 text-base hover:scale-105"
          >
            <RotateCcw className="h-4 w-4" />
            再启天命
          </button>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-md border border-gold-300/20 bg-ink-900/40 p-3 text-center">
      <div className="text-[10px] text-gold-100/50">{label}</div>
      <div className="mt-0.5 font-title text-base text-gold-100">{value}</div>
      {sub && <div className="text-[10px] text-gold-100/60">{sub}</div>}
    </div>
  );
}

function Corner({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`absolute h-6 w-6 text-gold-300/60 ${className}`}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M2 2 L2 8 M2 2 L8 2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
