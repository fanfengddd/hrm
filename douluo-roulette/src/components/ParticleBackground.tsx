import { useEffect, useRef } from "react";

/** 星空粒子背景：金粉飘落 + 远景星辰 */
export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    interface P {
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      a: number;
      hue: "gold" | "purple" | "white";
      twinkle: number;
    }

    const particles: P[] = [];
    const count = Math.min(80, Math.floor((w * h) / 18000));
    for (let i = 0; i < count; i++) {
      const hues: P["hue"][] = ["gold", "purple", "white"];
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.15,
        vy: Math.random() * 0.3 + 0.05,
        a: Math.random() * 0.6 + 0.2,
        hue: hues[Math.floor(Math.random() * hues.length)],
        twinkle: Math.random() * Math.PI * 2,
      });
    }

    const colorMap: Record<P["hue"], string> = {
      gold: "212, 175, 55",
      purple: "155, 89, 182",
      white: "255, 255, 255",
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.twinkle += 0.02;
        if (p.y > h) {
          p.y = -5;
          p.x = Math.random() * w;
        }
        if (p.x > w) p.x = 0;
        if (p.x < 0) p.x = w;
        const alpha = p.a * (0.6 + 0.4 * Math.sin(p.twinkle));
        ctx.beginPath();
        ctx.fillStyle = `rgba(${colorMap[p.hue]}, ${alpha})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        // glow
        if (p.r > 1) {
          ctx.beginPath();
          ctx.fillStyle = `rgba(${colorMap[p.hue]}, ${alpha * 0.15})`;
          ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      style={{ opacity: 0.85 }}
    />
  );
}
