import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#05080F",
        panel: "#0A1220",
        arc: "#00BFFF",
        cyan: "#00E5FF",
        deep: "#0875B9",
        ice: "#EAF6FF",
        steel: "#8294A8",
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "sans-serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 24px -6px rgba(0,229,255,.45)",
        "glow-lg": "0 0 60px -12px rgba(0,191,255,.55)",
      },
    },
  },
  plugins: [],
};

export default config;
