import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        noir: "#0D0906",
        ocre: "#C8873A",
        or: "#D4A843",
        brun: "#3E1F0A",
        creme: "#F5ECD7",
        foret: "#2D4A2D",
        terra: "#A0522D",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-baskerville)", "serif"],
        mono: ["var(--font-space)", "monospace"],
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: { marquee: "marquee 30s linear infinite" },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
