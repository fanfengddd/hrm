import { useEffect } from "react";
import StartScreen from "@/components/StartScreen";
import GameScreen from "@/pages/GameScreen";
import ParticleBackground from "@/components/ParticleBackground";
import { useGameStore } from "@/store/gameStore";

export default function App() {
  const phase = useGameStore((s) => s.phase);
  const story = useGameStore((s) => s.story);
  const startGame = useGameStore((s) => s.startGame);
  const clearLastResult = useGameStore((s) => s.clearLastResult);

  // 启动游戏时清掉上次结果
  const handleStart = () => {
    clearLastResult();
    startGame();
  };

  // 续上次存档：如果有故事但 phase 是 start，直接进入
  const handleContinue = () => {
    if (story.length > 0) {
      useGameStore.setState({ phase: "fate" });
    } else {
      handleStart();
    }
  };

  // 防止持久化的 lastResult 在刷新后残留
  useEffect(() => {
    clearLastResult();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="starfield relative min-h-screen overflow-hidden">
      <ParticleBackground />
      {phase === "start" ? (
        <StartScreen
          onStart={handleStart}
          hasSave={story.length > 0}
          onContinue={handleContinue}
        />
      ) : (
        <GameScreen />
      )}
    </div>
  );
}
