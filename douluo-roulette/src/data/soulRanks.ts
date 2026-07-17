// 魂师等级头衔映射
export interface SoulRank {
  min: number;
  max: number;
  title: string;
  color: string; // tailwind text class
  glow: string;  // shadow class
}

export const SOUL_RANKS: SoulRank[] = [
  { min: 0, max: 10, title: "魂士", color: "text-slate-300", glow: "shadow-slate-500/30" },
  { min: 11, max: 20, title: "魂师", color: "text-emerald-200", glow: "shadow-emerald-500/30" },
  { min: 21, max: 30, title: "大魂师", color: "text-teal-200", glow: "shadow-teal-500/30" },
  { min: 31, max: 40, title: "魂尊", color: "text-cyan-200", glow: "shadow-cyan-500/40" },
  { min: 41, max: 50, title: "魂宗", color: "text-sky-200", glow: "shadow-sky-500/40" },
  { min: 51, max: 60, title: "魂王", color: "text-indigo-200", glow: "shadow-indigo-500/40" },
  { min: 61, max: 70, title: "魂帝", color: "text-violet-200", glow: "shadow-violet-500/50" },
  { min: 71, max: 80, title: "魂圣", color: "text-purple-200", glow: "shadow-purple-500/50" },
  { min: 81, max: 90, title: "魂斗罗", color: "text-fuchsia-200", glow: "shadow-fuchsia-500/50" },
  { min: 91, max: 95, title: "封号斗罗", color: "text-amber-200", glow: "shadow-amber-500/60" },
  { min: 96, max: 98, title: "超级斗罗", color: "text-orange-200", glow: "shadow-orange-500/60" },
  { min: 99, max: 99, title: "极限斗罗", color: "text-rose-200", glow: "shadow-rose-500/70" },
  { min: 100, max: 100, title: "百级成神", color: "text-gold-100", glow: "shadow-gold-300/80" },
];

export function getRank(level: number): SoulRank {
  const clamped = Math.max(0, Math.min(100, level));
  return (
    SOUL_RANKS.find((r) => clamped >= r.min && clamped <= r.max) ??
    SOUL_RANKS[0]
  );
}

export function getRingCount(level: number): number {
  // 每 10 级一个魂环，最多 9 个 + 1 神环
  if (level >= 100) return 10;
  return Math.floor(level / 10);
}
