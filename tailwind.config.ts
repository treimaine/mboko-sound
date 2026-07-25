import type { Config } from "tailwindcss";

/**
 * Design system Mboko Sound — la config lit les tokens définis dans
 * app/globals.css (:root). Ne PAS coder de valeurs hex ici : pour changer
 * l'identité, éditez les variables CSS. Cette couche ne fait que les exposer
 * aux utilitaires Tailwind (avec support des modificateurs d'opacité).
 */
const withOpacity = (v: string) => `rgb(var(${v}) / <alpha-value>)`;

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Palette de marque (rétro-compatible avec l'existant)
        noir: withOpacity("--noir"),
        ocre: withOpacity("--ocre"),
        "signal-dark": withOpacity("--signal-dark"),
        or: withOpacity("--or"),
        brun: withOpacity("--brun"),
        creme: withOpacity("--creme"),
        foret: withOpacity("--foret"),
        terra: withOpacity("--terra"),
        // Alias sémantiques (à préférer dans le nouveau code)
        bg: withOpacity("--bg"),
        surface: withOpacity("--surface"),
        accent: withOpacity("--accent"),
        "accent-hi": withOpacity("--accent-hi"),
        line: withOpacity("--line"),
        danger: withOpacity("--danger"),
      },
      fontFamily: {
        display: ["var(--font-anton)", "sans-serif"],
        body: ["var(--font-barlow)", "sans-serif"],
        poster: ["var(--font-bebas)", "sans-serif"],
        editorial: ["var(--font-baskerville)", "serif"],
        mono: ["var(--font-space)", "monospace"],
      },
      fontSize: {
        // Échelle typographique nommée du design system
        eyebrow: ["0.6875rem", { lineHeight: "1" }], // 11px sur-titre
        label: ["0.625rem", { lineHeight: "1.1" }], // 10px libellés
        "display-1": ["clamp(3.5rem, 12vw, 9rem)", { lineHeight: "0.9" }], // hero
        "display-2": ["clamp(2.2rem, 5vw, 3.8rem)", { lineHeight: "1.1" }], // sections
        "display-3": ["clamp(1.8rem, 3.5vw, 2.6rem)", { lineHeight: "1.15" }],
      },
      letterSpacing: {
        eyebrow: "0.35em",
        label: "0.22em",
        wide: "0.2em",
      },
      spacing: {
        gutter: "var(--gutter)", // px-gutter → marge latérale unifiée
        section: "var(--section-y)", // py-section → rythme vertical unifié
        "section-tight": "var(--section-y-tight)", // variante resserrée
        heading: "var(--heading-gap)", // mb-heading → espace sous un titre
      },
      transitionTimingFunction: {
        brand: "var(--ease-brand)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "signal-pulse": {
          "0%, 100%": { transform: "scaleX(.35)", opacity: ".45" },
          "50%": { transform: "scaleX(1)", opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee 24s linear infinite",
        "signal-pulse": "signal-pulse 2.8s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
