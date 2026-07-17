import { useEffect, useMemo, useRef, useState } from "react";
import type { WheelOption, Rarity } from "@/types";

interface RouletteWheelProps {
  options: WheelOption[];
  /** 旋转结束回调，返回被选中的 option 索引 */
  onResult: (option: WheelOption, index: number) => void;
  /** 是否禁用（旋转中或已结束） */
  disabled?: boolean;
  /** 中心标题 */
  centerTitle?: string;
  /** 强制重置 key（用于切换阶段时重置转盘） */
  resetKey?: string;
}

const RARITY_COLORS: Record<Rarity, { fill: string; text: string; border: string }> = {
  common: { fill: "#1a2347", text: "#cbd5e1", border: "#475569" },
  rare: { fill: "#0f3a3a", text: "#5fd4d4", border: "#0d9488" },
  epic: { fill: "#3a1a4d", text: "#c084fc", border: "#7e22ce" },
  legendary: { fill: "#4d3a0a", text: "#fde047", border: "#d4af37" },
  mythic: { fill: "#4d0a1a", text: "#fda4af", border: "#c0392b" },
  cursed: { fill: "#1a0a1a", text: "#a78bfa", border: "#581c87" },
};

const SIZE = 460;
const R = SIZE / 2;
const CENTER = R;
const LABEL_R = R * 0.62;

/** 加权随机抽取索引 */
function pickWeightedIndex(options: WheelOption[]): number {
  const total = options.reduce((s, o) => s + (o.weight ?? 1), 0);
  let r = Math.random() * total;
  for (let i = 0; i < options.length; i++) {
    r -= options[i].weight ?? 1;
    if (r <= 0) return i;
  }
  return options.length - 1;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

function arcPath(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? "0" : "1";
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

export default function RouletteWheel({
  options,
  onResult,
  disabled,
  centerTitle = "天命",
  resetKey,
}: RouletteWheelProps) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const prevKeyRef = useRef(resetKey);

  // 切换阶段时重置
  useEffect(() => {
    if (prevKeyRef.current !== resetKey) {
      prevKeyRef.current = resetKey;
      setRotation(0);
      setSpinning(false);
      setSelectedIndex(null);
    }
  }, [resetKey]);

  const sliceAngle = 360 / options.length;

  const handleSpin = () => {
    if (spinning || disabled) return;
    setSpinning(true);
    setSelectedIndex(null);

    const idx = pickWeightedIndex(options);
    // 计算扇区中心角度
    const sliceCenter = idx * sliceAngle + sliceAngle / 2;
    // 指针在顶部（0度），需要将选中扇区旋转到顶部
    // 旋转方向：顺时针
    const extraTurns = 5 + Math.floor(Math.random() * 3); // 5-7 圈
    const targetRotation = 360 * extraTurns - sliceCenter + 360 * 10; // 加大圈数确保正向

    // 归一化当前旋转角度
    const currentNorm = rotation % 360;
    const finalRotation = rotation - currentNorm + targetRotation;

    setRotation(finalRotation);

    // 旋转时长 4.2s
    window.setTimeout(() => {
      setSpinning(false);
      setSelectedIndex(idx);
      onResult(options[idx], idx);
    }, 4300);
  };

  const sectors = useMemo(() => {
    return options.map((opt, i) => {
      const startAngle = i * sliceAngle;
      const endAngle = (i + 1) * sliceAngle;
      const rarity = opt.rarity ?? "common";
      const colors = RARITY_COLORS[rarity];
      // 标签位置
      const labelAngle = startAngle + sliceAngle / 2;
      const labelPos = polarToCartesian(CENTER, CENTER, LABEL_R, labelAngle);
      // 文字旋转角度（让文字沿径向）
      const textRotation = labelAngle;
      return { opt, startAngle, endAngle, colors, labelPos, textRotation, idx: i };
    });
  }, [options, sliceAngle]);

  return (
    <div className="flex flex-col items-center gap-6">
      <div
        className="relative"
        style={{ width: SIZE + 40, height: SIZE + 40 }}
      >
        {/* 外圈金边装饰 */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "conic-gradient(from 0deg, #8a6f12, #d4af37, #fdf6e3, #d4af37, #8a6f12, #d4af37, #fdf6e3, #d4af37, #8a6f12)",
            boxShadow:
              "0 0 60px rgba(212, 175, 55, 0.5), inset 0 0 30px rgba(0, 0, 0, 0.5)",
          }}
        />
        <div
          className="absolute rounded-full bg-ink-900"
          style={{ inset: 8 }}
        />

        {/* 指针 */}
        <div
          className={`absolute left-1/2 top-0 z-30 -translate-x-1/2 ${spinning ? "pointer-shake" : ""}`}
          style={{ top: -2 }}
        >
          <svg width="44" height="56" viewBox="0 0 44 56">
            <defs>
              <linearGradient id="pointerGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fdf6e3" />
                <stop offset="50%" stopColor="#d4af37" />
                <stop offset="100%" stopColor="#8a6f12" />
              </linearGradient>
            </defs>
            <path
              d="M22 54 L4 16 Q22 4 40 16 Z"
              fill="url(#pointerGrad)"
              stroke="#fdf6e3"
              strokeWidth="1.5"
              style={{ filter: "drop-shadow(0 0 8px rgba(212,175,55,0.8))" }}
            />
            <circle cx="22" cy="18" r="4" fill="#0a0e27" stroke="#d4af37" strokeWidth="1" />
          </svg>
        </div>

        {/* 转盘 SVG */}
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="absolute rounded-full"
          style={{
            top: 20,
            left: 20,
            transform: `rotate(${rotation}deg)`,
            transition: spinning
              ? "transform 4.2s cubic-bezier(0.17, 0.67, 0.12, 0.99)"
              : "none",
            filter: "drop-shadow(0 0 20px rgba(0,0,0,0.6))",
          }}
        >
          <defs>
            <radialGradient id="centerGrad">
              <stop offset="0%" stopColor="#fdf6e3" />
              <stop offset="60%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#8a6f12" />
            </radialGradient>
            <filter id="sectorGlow">
              <feGaussianBlur stdDeviation="2" />
            </filter>
          </defs>

          {sectors.map(({ opt, startAngle, endAngle, colors, labelPos, textRotation, idx }) => {
            const path = arcPath(CENTER, CENTER, R - 4, startAngle, endAngle);
            const isSelected = selectedIndex === idx && !spinning;
            return (
              <g key={opt.id}>
                <path
                  d={path}
                  fill={colors.fill}
                  stroke={colors.border}
                  strokeWidth={1.5}
                  className={isSelected ? "sector-pulse" : ""}
                  style={{
                    opacity: selectedIndex !== null && !isSelected ? 0.35 : 1,
                    transition: "opacity 0.4s",
                  }}
                />
                {/* 标签 */}
                <g transform={`translate(${labelPos.x}, ${labelPos.y}) rotate(${textRotation})`}>
                  <text
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={colors.text}
                    fontSize={opt.label.length > 6 ? 12 : 14}
                    fontFamily='"ZCOOL XiaoWei", serif'
                    style={{
                      paintOrder: "stroke",
                      stroke: "rgba(0,0,0,0.6)",
                      strokeWidth: 0.6,
                      fontWeight: 600,
                    }}
                  >
                    {opt.label}
                  </text>
                </g>
              </g>
            );
          })}

          {/* 中心装饰 */}
          <circle cx={CENTER} cy={CENTER} r={48} fill="url(#centerGrad)" stroke="#fdf6e3" strokeWidth="2" />
          <circle cx={CENTER} cy={CENTER} r={40} fill="#0a0e27" stroke="#d4af37" strokeWidth="1" />
          <text
            x={CENTER}
            y={CENTER - 6}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#d4af37"
            fontSize={20}
            fontFamily='"Ma Shan Zheng", serif'
          >
            {centerTitle}
          </text>
          <text
            x={CENTER}
            y={CENTER + 14}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#8a6f12"
            fontSize={10}
            fontFamily='"ZCOOL XiaoWei", serif'
            letterSpacing="2"
          >
            DOULUO
          </text>
        </svg>
      </div>

      {/* 旋转按钮 */}
      <button
        onClick={handleSpin}
        disabled={spinning || disabled}
        className={`btn-gold px-10 py-4 text-xl ${spinning ? "opacity-60 cursor-not-allowed" : "hover:scale-105"}`}
      >
        {spinning ? "天命流转中..." : selectedIndex !== null ? "再转一次" : "转动天命"}
      </button>
    </div>
  );
}
