import { useEffect, useRef } from "react";
import type { StoryEntry, Rarity } from "@/types";
import { deltaToText } from "@/utils/storyGen";

interface StoryLogProps {
  entries: StoryEntry[];
}

const RARITY_COLOR: Record<Rarity, string> = {
  common: "text-slate-300 border-slate-400/40",
  rare: "text-emerald-200 border-emerald-400/40",
  epic: "text-purple-200 border-purple-400/40",
  legendary: "text-gold-100 border-gold-300/60",
  mythic: "text-rose-200 border-rose-400/60",
  cursed: "text-fuchsia-300 border-fuchsia-500/40",
};

const RARITY_LABEL: Record<Rarity, string> = {
  common: "凡",
  rare: "稀",
  epic: "史",
  legendary: "传",
  mythic: "神",
  cursed: "邪",
};

const STEP_LABEL: Record<string, string> = {
  era: "穿越时代",
  race: "种族血脉",
  gender: "性别",
  age: "觉醒年龄",
  spirit: "武魂觉醒",
  innatePower: "先天魂力",
  fate: "命运流转",
};

export default function StoryLog({ entries }: StoryLogProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries.length]);

  if (entries.length === 0) {
    return (
      <div className="scroll-card flex h-full min-h-[400px] flex-col items-center justify-center gap-2 p-6 text-center">
        <div className="font-brush text-3xl text-gold-300/40">命途未启</div>
        <div className="text-xs text-gold-100/40">转动转盘，命运自会书写</div>
      </div>
    );
  }

  return (
    <div
      ref={scrollRef}
      className="scroll-card h-full min-h-[400px] overflow-y-auto p-4"
    >
      <div className="mb-3 flex items-center gap-2">
        <div className="ink-divider flex-1" />
        <span className="font-title text-xs tracking-widest text-gold-300/70">
          命途卷轴
        </span>
        <div className="ink-divider flex-1" />
      </div>

      <div className="relative pl-6">
        {/* 竖向时间线 */}
        <div
          className="absolute left-2 top-1 h-[calc(100%-1rem)] w-px"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(212,175,55,0.6) 10%, rgba(212,175,55,0.6) 90%, transparent 100%)",
          }}
        />

        <div className="space-y-4">
          {entries.map((entry, i) => {
            const rarity = entry.rarity ?? "common";
            const isLast = i === entries.length - 1;
            return (
              <div key={entry.id} className="relative fade-in">
                {/* 时间线节点 */}
                <div
                  className={`absolute -left-[18px] top-1 flex h-4 w-4 items-center justify-center rounded-full border bg-ink-900 ${RARITY_COLOR[rarity]}`}
                  style={{ boxShadow: "0 0 8px rgba(212,175,55,0.5)" }}
                >
                  <span className="text-[8px]">{RARITY_LABEL[rarity]}</span>
                </div>

                <div
                  className={`rounded-md border bg-ink-900/40 p-3 ${RARITY_COLOR[rarity]} ${
                    isLast ? "shadow-gold" : ""
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-[10px] text-gold-100/50">
                      {STEP_LABEL[entry.step] ?? entry.step} · 第{i + 1}章
                    </span>
                    {entry.rarity && (
                      <span className={`text-[10px] ${RARITY_COLOR[entry.rarity].split(" ")[0]}`}>
                        ◆ {entry.rarity}
                      </span>
                    )}
                  </div>
                  <div className="font-title text-sm text-gold-100">
                    {entry.title}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-gold-100/80">
                    {entry.narrative}
                  </p>
                  {entry.delta && (
                    <div className="mt-2 border-t border-gold-300/20 pt-1.5 text-[10px] text-gold-300/80">
                      ✦ {deltaToText(entry.delta)}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
