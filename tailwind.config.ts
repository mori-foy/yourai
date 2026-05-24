import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        black: "#080808",
        "off-black": "#0e0e0e",
        charcoal: "#1a1a1a",
        dim: "#2e2e2e",
        muted: "#5a5a5a",
        silver: "#9a9a9a",
        light: "#d8d4cc",
        cream: "#f0ebe0",
        gold: "#c8a96e",
        "gold-dim": "#8a6e40",
        "red-accent": "#c0392b",
      },
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "serif"],
        space: ["var(--font-space)", "monospace"],
        noto: ["var(--font-noto)", "serif"],
      },
      animation: {
        "fade-up": "fadeUp 1s ease both",
        "fade-down": "fadeDown 1s ease both",
        "fade-in": "fadeIn 1s ease both",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeDown: {
          from: { opacity: "0", transform: "translateY(-16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
