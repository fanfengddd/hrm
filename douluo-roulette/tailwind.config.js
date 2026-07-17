/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        ink: {
          900: "#05071a",
          800: "#0a0e27",
          700: "#11163a",
          600: "#1a1f3a",
          500: "#262c54",
          400: "#3a4170",
        },
        gold: {
          50: "#fdf6e3",
          100: "#f5e6b8",
          200: "#ecd079",
          300: "#d4af37",
          400: "#b8941f",
          500: "#8a6f12",
        },
        crimson: {
          300: "#e85d4a",
          400: "#c0392b",
          500: "#8e2418",
        },
        soul: {
          purple: "#9b59b6",
          cyan: "#5fd4d4",
          jade: "#3fb27f",
        },
      },
      fontFamily: {
        display: ['"Ma Shan Zheng"', '"ZCOOL XiaoWei"', "serif"],
        title: ['"ZCOOL XiaoWei"', "serif"],
        body: ['"Noto Serif SC"', "serif"],
        brush: ['"Long Cang"', '"Ma Shan Zheng"', "cursive"],
      },
      boxShadow: {
        gold: "0 0 24px rgba(212, 175, 55, 0.35), inset 0 0 12px rgba(212, 175, 55, 0.15)",
        soul: "0 0 32px rgba(155, 89, 182, 0.45)",
        deep: "0 24px 60px -20px rgba(0, 0, 0, 0.85)",
      },
      keyframes: {
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        floatUp: {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "20%": { opacity: "1" },
          "100%": { transform: "translateY(-40px)", opacity: "0" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(212, 175, 55, 0.4)" },
          "50%": { boxShadow: "0 0 40px rgba(212, 175, 55, 0.8)" },
        },
        inkBloom: {
          "0%": { opacity: "0", filter: "blur(8px)" },
          "100%": { opacity: "1", filter: "blur(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
      animation: {
        "spin-slow": "spinSlow 60s linear infinite",
        "float-up": "floatUp 2.4s ease-out forwards",
        "glow-pulse": "glowPulse 2.8s ease-in-out infinite",
        "ink-bloom": "inkBloom 0.7s ease-out forwards",
        shimmer: "shimmer 3s linear infinite",
      },
      backgroundImage: {
        "ink-radial":
          "radial-gradient(ellipse at 20% 10%, rgba(155, 89, 182, 0.18), transparent 55%), radial-gradient(ellipse at 85% 80%, rgba(212, 175, 55, 0.12), transparent 55%)",
      },
    },
  },
  plugins: [],
};
