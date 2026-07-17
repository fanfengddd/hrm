import { Sparkles, Skull, Heart, Star, Flame } from "lucide-react";
import type { CharacterState } from "@/types";
import { ERAS } from "@/data/eras";
import { RACES } from "@/data/races";
import { GENDERS } from "@/data/genders";
import { AGES } from "@/data/ages";
import { SPIRITS } from "@/data/spirits";
import { getRank } from "@/data/soulRanks";

interface CharacterPanelProps {
  character: CharacterState;
  compact?: boolean;
}

export default function CharacterPanel({ character, compact }: CharacterPanelProps) {
  const era = ERAS.find((e) => e.id === character.eraId);
  const race = RACES.find((r) => r.id === character.raceId);
  const gender = GENDERS.find((g) => g.id === character.genderId);
  const age = AGES.find((a) => a.id === character.ageId);
  const spirit = SPIRITS.find((s) => s.id === character.spiritId);
  const rank = getRank(character.level);

  const levelPercent = character.level;

  return (
    <div className={`scroll-card gold-border-glow ${compact ? "p-4" : "p-5"} flex flex-col gap-4`}>
      {/* 头部 */}
      <div className="flex items-center gap-3">
        <div
          className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-gold-300/60 bg-ink-900"
          style={{ boxShadow: "0 0 20px rgba(212,175,55,0.4) inset" }}
        >
          <span className="font-display text-2xl text-gold-200">
            {gender?.id === "gender-female" ? "妗" : "主"}
          </span>
          <Sparkles className="absolute -right-1 -top-1 h-4 w-4 text-gold-200" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className={`font-title text-lg ${rank.color} drop-shadow`}>
              {rank.title}
            </span>
            <span className="rounded border border-gold-300/40 px-1.5 py-0.5 text-[10px] text-gold-200">
              Lv.{character.level}
            </span>
          </div>
          <div className="truncate text-xs text-gold-100/60">
            {race?.label ?? "——"} · {gender?.label ?? "——"}
          </div>
        </div>
      </div>

      {/* 等级条 */}
      <div>
        <div className="mb-1 flex items-center justify-between text-[10px] text-gold-100/70">
          <span>魂力境界</span>
          <span>{character.maxLevel > character.level ? `峰值 ${character.maxLevel}` : "稳定"}</span>
        </div>
        <div className="relative h-2.5 overflow-hidden rounded-full border border-gold-300/30 bg-ink-900">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${levelPercent}%`,
              background:
                "linear-gradient(90deg, #475569 0%, #0d9488 25%, #7e22ce 50%, #d4af37 75%, #c0392b 100%)",
              boxShadow: "0 0 12px rgba(212,175,55,0.6)",
            }}
          />
          {/* 100 级标志 */}
          <div className="absolute right-0 top-0 h-full w-0.5 bg-gold-200/60" />
        </div>
      </div>

      {/* 基本信息 */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <Info label="时代" value={era?.label ?? "——"} />
        <Info label="种族" value={race?.label ?? "——"} />
        <Info label="年龄" value={age?.label ?? "——"} />
        <Info label="先天魂力" value={`${character.innatePower}级`} />
      </div>

      {/* 武魂 */}
      {spirit && (
        <div className="rounded-md border border-gold-300/30 bg-ink-900/60 p-3">
          <div className="mb-1 flex items-center gap-2 text-[10px] text-gold-100/60">
            <Flame className="h-3 w-3 text-crimson-400" />
            <span>武魂</span>
          </div>
          <div className="font-title text-base text-gold-100">
            {spirit.label}
            <span className="ml-2 text-[10px] text-gold-100/50">[{spirit.category}]</span>
          </div>
          {spirit.ringSuggest && (
            <div className="mt-0.5 text-[10px] text-gold-100/40">{spirit.ringSuggest}</div>
          )}
        </div>
      )}

      {/* 魂环 / 魂骨 */}
      <div className="flex gap-2">
        <div className="flex-1 rounded-md border border-gold-300/30 bg-ink-900/60 p-2 text-center">
          <div className="text-[10px] text-gold-100/60">魂环</div>
          <div className="mt-0.5 flex items-center justify-center gap-0.5">
            {Array.from({ length: Math.max(character.spiritRings, 0) }).map((_, i) => (
              <span
                key={i}
                className="inline-block h-2.5 w-2.5 rounded-full border border-gold-200/60"
                style={{
                  background:
                    i >= 9
                      ? "radial-gradient(circle, #fde047, #d4af37)"
                      : i >= 6
                      ? "radial-gradient(circle, #fda4af, #c0392b)"
                      : i >= 3
                      ? "radial-gradient(circle, #a78bfa, #581c87)"
                      : "radial-gradient(circle, #5fd4d4, #0d9488)",
                  boxShadow: "0 0 6px rgba(212,175,55,0.6)",
                }}
              />
            ))}
            {character.spiritRings === 0 && (
              <span className="text-[10px] text-gold-100/40">无</span>
            )}
          </div>
        </div>
        <div className="flex-1 rounded-md border border-gold-300/30 bg-ink-900/60 p-2 text-center">
          <div className="text-[10px] text-gold-100/60">魂骨</div>
          <div className="font-title text-lg text-gold-100">{character.spiritBones.length}</div>
        </div>
      </div>

      {/* 邪神值 / 气运 */}
      <div className="grid grid-cols-2 gap-2">
        <Bar
          icon={<Skull className="h-3 w-3" />}
          label="邪神值"
          value={character.darkValue}
          color="linear-gradient(90deg, #581c87, #c0392b)"
        />
        <Bar
          icon={<Heart className="h-3 w-3" />}
          label="气运"
          value={character.fortune}
          color="linear-gradient(90deg, #d4af37, #fde047)"
        />
      </div>

      {/* 能力 */}
      {character.abilities.length > 0 && (
        <div>
          <div className="mb-1.5 flex items-center gap-1 text-[10px] text-gold-100/60">
            <Star className="h-3 w-3" /> 神通绝学
          </div>
          <div className="flex flex-wrap gap-1">
            {character.abilities.map((a) => (
              <span
                key={a}
                className="rounded border border-purple-400/30 bg-purple-900/30 px-1.5 py-0.5 text-[10px] text-purple-200"
              >
                {a}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* 回合 */}
      <div className="border-t border-gold-300/20 pt-2 text-center text-[10px] text-gold-100/50">
        命运流转第 <span className="font-title text-gold-200">{character.turn}</span> 回合
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded border border-gold-300/20 bg-ink-900/40 px-2 py-1.5">
      <div className="text-[9px] text-gold-100/50">{label}</div>
      <div className="truncate text-xs text-gold-100">{value}</div>
    </div>
  );
}

function Bar({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="rounded-md border border-gold-300/20 bg-ink-900/60 p-2">
      <div className="mb-1 flex items-center justify-between text-[10px] text-gold-100/60">
        <span className="flex items-center gap-1">
          {icon}
          {label}
        </span>
        <span>{value}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-ink-900">
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${value}%`, background: color }} />
      </div>
    </div>
  );
}
