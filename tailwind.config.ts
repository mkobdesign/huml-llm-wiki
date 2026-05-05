import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          base: "#100f0d",
          surface: "#181613",
          card: "#1e1b16",
          hover: "#252119",
          border: "#2e2a22",
        },
        brand: {
          amber: "#c07730",
          "amber-light": "#d4954d",
          "amber-dim": "#8b5522",
        },
        text: {
          primary: "#f2ebe0",
          secondary: "#a09080",
          muted: "#887868",
          dim: "#3e3830",
        },
      },
      fontFamily: {
        sans: ["Instrument Sans", "system-ui", "sans-serif"],
        serif: ["Source Serif 4", "Georgia", "serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      backgroundImage: {
        "gradient-card":
          "linear-gradient(135deg, rgba(192,119,48,0.07) 0%, rgba(192,119,48,0.03) 100%)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      typography: {
        invert: {
          css: {
            "--tw-prose-body": "#a09080",
            "--tw-prose-headings": "#f2ebe0",
            "--tw-prose-lead": "#a09080",
            "--tw-prose-links": "#d4954d",
            "--tw-prose-bold": "#f2ebe0",
            "--tw-prose-counters": "#887868",
            "--tw-prose-bullets": "#887868",
            "--tw-prose-hr": "#2e2a22",
            "--tw-prose-quotes": "#a09080",
            "--tw-prose-quote-borders": "#2e2a22",
            "--tw-prose-captions": "#887868",
            "--tw-prose-code": "#d4954d",
            "--tw-prose-pre-code": "#a09080",
            "--tw-prose-pre-bg": "#181613",
            "--tw-prose-th-borders": "#2e2a22",
            "--tw-prose-td-borders": "#2e2a22",
          },
        },
      },
    },
  },
  plugins: [typography],
};

export default config;
