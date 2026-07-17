import { useState } from "react";
import { Sparkles, ScrollText, HelpCircle, Play } from "lucide-react";

interface StartScreenProps {
  onStart: () => void;
  hasSave: boolean;
  onContinue?: () => void;
}

export default function StartScreen({ onStart, hasSave, onContinue }: StartScreenProps) {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-12">
      {/* 顶部装饰 */}
      <div className="mb-2 flex items-center gap-3 text-gold-300/70">
        <div className="ink-divider w-20" />
        <Sparkles className="h-4 w-4" />
        <span className="font-title text-xs tracking-[0.4em]">DOULUO ROULETTE</span>
        <Sparkles className="h-4 w-4" />
        <div className="ink-divider w-20" />
      </div>

      {/* 主标题 */}
      <h1
        className="text-center font-display text-7xl leading-tight text-transparent sm:text-8xl"
        style={{
          backgroundImage:
            "linear-gradient(180deg, #fdf6e3 0%, #d4af37 40%, #8a6f12 80%, #d4af37 100%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          filter: "drop-shadow(0 0 30px rgba(212,175,55,0.5))",
        }}
      >
        斗罗大陆
      </h1>
      <div className="my-2 flex items-center gap-2 text-gold-300/60">
        <div className="ink-divider w-12" />
        <span className="font-brush text-2xl text-gold-200">穿越·转盘</span>
        <div className="ink-divider w-12" />
      </div>
      <p className="mt-3 max-w-xl text-center font-body text-sm leading-loose text-gold-100/70">
        一道金光将你拉入时空长河，再睁眼已是斗罗大陆。
        <br />
        转动天命之盘，从时代到种族，从武魂到魂力，
        <br />
        每一次旋转都是一段无法回头的命运。
        <br />
        <span className="text-gold-300/80">是百级成神，还是命陨魂兽之爪？</span>
      </p>

      {/* 按钮 */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={onStart}
          className="btn-gold group px-10 py-4 text-lg hover:scale-105"
        >
          <Play className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
          开始穿越
        </button>
        {hasSave && onContinue && (
          <button
            onClick={onContinue}
            className="btn-crimson px-8 py-4 text-base hover:scale-105"
          >
            <ScrollText className="h-5 w-5" />
            续上次天命
          </button>
        )}
        <button
          onClick={() => setShowHelp(true)}
          className="rounded-md border border-gold-300/40 px-6 py-4 text-sm text-gold-200 transition hover:bg-gold-300/10"
        >
          <HelpCircle className="mr-1 inline h-4 w-4" />
          玩法说明
        </button>
      </div>

      {/* 底部规则提示 */}
      <div className="mt-16 grid max-w-2xl grid-cols-1 gap-3 text-center text-xs text-gold-100/50 sm:grid-cols-3">
        <RuleCard num="一" title="铸造天命" desc="六轮转盘定你的时代、种族、性别、年龄、武魂与先天魂力" />
        <RuleCard num="二" title="命运流转" desc="每转一次便是机缘或危机，等级、魂环、邪神值皆会变" />
        <RuleCard num="三" title="四类结局" desc="成神、邪神、陨落、归隐——你的选择写在卷轴上" />
      </div>

      {showHelp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/90 p-4 backdrop-blur-md"
          onClick={() => setShowHelp(false)}
        >
          <div
            className="scroll-card gold-border-glow max-h-[80vh] max-w-xl overflow-y-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 text-center font-display text-3xl text-gold-200">
              天命之书
            </div>
            <div className="space-y-3 text-sm leading-loose text-gold-100/80">
              <p>
                <span className="text-gold-300">【铸造阶段】</span>
                依次转动 6 个转盘：穿越时代 → 种族血脉 → 性别 → 觉醒年龄 → 武魂 → 先天魂力。每个结果都会塑造你的初始状态。
              </p>
              <p>
                <span className="text-gold-300">【命运阶段】</span>
                每一回合转动命运之盘，结果可能是机缘（拜师、奇遇、魂环）、危机（魂兽袭击、邪魂师追杀）、或中性事件（游历、修炼）。每次事件都会影响你的等级、魂环、魂骨、邪神值与气运。
              </p>
              <p>
                <span className="text-gold-300">【结局】</span>
                等级达到 100 → <span className="text-gold-100">百级成神</span>；邪神值达到 100 → <span className="text-fuchsia-300">邪神归位</span>；等级归零 → <span className="text-rose-300">魂断斗罗</span>；30 回合后 → <span className="text-emerald-200">归隐山林</span>。
              </p>
              <p>
                <span className="text-gold-300">【稀有度】</span>
                <span className="text-slate-300">凡</span> ·{" "}
                <span className="text-emerald-200">稀</span> ·{" "}
                <span className="text-purple-200">史</span> ·{" "}
                <span className="text-gold-100">传</span> ·{" "}
                <span className="text-rose-200">神</span> ·{" "}
                <span className="text-fuchsia-300">邪</span>
                。越稀有越罕见，但未必越好——邪异之力反噬尤甚。
              </p>
              <p>
                <span className="text-gold-300">【存档】</span>
                你的天命全程自动保存于本地。可随时续上次穿越。
              </p>
            </div>
            <button
              onClick={() => setShowHelp(false)}
              className="btn-gold mx-auto mt-5 px-8 py-2 text-sm"
            >
              知晓
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function RuleCard({ num, title, desc }: { num: string; title: string; desc: string }) {
  return (
    <div className="rounded-md border border-gold-300/20 bg-ink-900/40 p-3">
      <div className="mb-1 flex items-center gap-2">
        <span className="flex h-5 w-5 items-center justify-center rounded-full border border-gold-300/50 font-title text-xs text-gold-200">
          {num}
        </span>
        <span className="font-title text-sm text-gold-100">{title}</span>
      </div>
      <div className="text-[11px] leading-relaxed text-gold-100/60">{desc}</div>
    </div>
  );
}
