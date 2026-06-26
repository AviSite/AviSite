import type { Config } from "tailwindcss";

/**
 * Design tokens mapped from the AVI Exteriors design references (see README.md).
 * The components port the original inline styles 1:1, so these tokens exist mainly
 * for any additional utility-class styling and to document the palette.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#15233a",
        "navy-step": "#1c3052",
        "navy-stripe": "#1b2d47",
        orange: "#EE6C12",
        "orange-hover": "#d85f0a",
        blue: "#15497E",
        body: "#5a6473",
        "muted-dark": "#9fb0c4",
        "card-offwhite": "#f8f9fc",
        "page-bg": "#f1f3f6",
        "page-wrap": "#e5e8ee",
      },
      fontFamily: {
        barlow: ["var(--font-barlow)", "sans-serif"],
        "barlow-condensed": ["var(--font-barlow-condensed)", "sans-serif"],
        grotesk: ["var(--font-space-grotesk)", "monospace"],
      },
      borderRadius: {
        pill: "100px",
      },
    },
  },
  plugins: [],
};

export default config;
