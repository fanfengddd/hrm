import { useEffect, useState } from "react";
import { Check, ChevronRight } from "lucide-react";
import type { WheelOption, Rarity, CharacterDelta } from "@/types";
import { deltaToText } from "@/utils/storyGen";

interface EventResultProps {
  step: string;
  label: string;
  rarity?: Rarity;
  narrative: string;
  delta?: CharacterDelta;
  onContinue: () => void;
  continueLabel?: string;
}

const RARITY_TITLE: Record<Rarity, { text: string; ring: string; label: string }> = {
  common: { text: "text-slate-200", ring: "border-slate-400/60", label: "凡品" },
  rare: { text: "text-emerald-200", ring: "border-emerald-400/60", label: "稀世" },
  epic: { text: "text-purple-200", ring: "border-purple-400/60", label: "史诗" },
  legendary: { text: "text-gold-100", ring: "border-gold-300/70", label: "传说" },
  mythic: { text: "text-rose-200", ring: "border-rose-400/70", label: "神话" },
  cursed: { text: "text-fuchsia-300", ring: "border-fuchsia-500/60", label: "邪异" },
};

const STEP_LABEL: Record<string, string> = {
  era: "穿越时代已定",
  race: "种族血脉已显",
  gender: "性别已定",
  age: "觉醒年龄已定",
  spirit: "武魂觉醒",
  innatePower: "先天魂力已测",
  fate: "命运流转",
};

export default function EventResult({
  step,
  label,
  rarity = "common",
  narrative,
  delta,
  onContinue,
  continueLabel = "继续天命",
}: EventResultProps) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  const r = RARITY_TITLE[rarity];

  return (
    <div
      className={`pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-ink-900/80 backdrop-blur-sm transition-opacity duration-500 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      onClick={onContinue}
    >
      <div
        className={`relative mx-4 max-w-lg scroll-card animate-ink-bloom p-6 ${r.ring}`}
        style={{ boxShadow: "0 0 60px rgba(212,175,55,0.3)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 装饰角 */}
        <Corner className="left-2 top-2" />
        <Corner className="right-2 top-2 rotate-90" />
        <Corner className="left-2 bottom-2 -rotate-90" />
        <Corner className="right-2 bottom-2 rotate-180" />

        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs tracking-widest text-gold-100/60">
            {STEP_LABEL[step] ?? step}
          </span>
          <span className={`text-xs ${r.text}`}>◆ {r.label}</span>
        </div>

        <div className={`mb-4 text-center font-display text-4xl ${r.text}`} style={{ textShadow: "0 0 20px currentColor" }}>
          {label}
        </div>

        <div className="ink-divider mb-4" />

        <p className="mb-4 text-sm leading-loose text-gold-100/90">
          {narrative}
        </p>

        {delta && (
          <div className="mb-4 rounded-md border border-gold-300/30 bg-ink-900/60 p-3 text-center">
            <div className="mb-1 text-[10px] tracking-widest text-gold-100/50">
              命途变化
            </div>
            <div className="font-title text-sm text-gold-200">
              {deltaToText(delta) || "气运微动"}
            </div>
          </div>
        )}

        <button
          onClick={onContinue}
          className="btn-gold mx-auto flex items-center gap-2 px-8 py-2.5 text-sm hover:scale-105"
        >
          <Check className="h-4 w-4" />
          {continueLabel}
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function Corner({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`absolute h-5 w-5 text-gold-300/60 ${className}`}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M2 2 L2 8 M2 2 L8 2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
