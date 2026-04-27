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
          base: "#020817",
          surface: "#0a1628",
          card: "#0f1e35",
          hover: "#152542",
          border: "#1e3a5f",
        },
        brand: {
          blue: "#3b82f6",
          "blue-light": "#60a5fa",
          "blue-glow": "#1d4ed8",
          purple: "#8b5cf6",
          "purple-light": "#a78bfa",
          "purple-glow": "#6d28d9",
          teal: "#06b6d4",
          "teal-light": "#67e8f9",
        },
        text: {
          primary: "#f0f6ff",
          secondary: "#94b4d4",
          muted: "#4a6fa5",
          dim: "#2d4a6e",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      backgroundImage: {
        "aurora-1":
          "radial-gradient(ellipse 800px 600px at 20% 10%, rgba(59,130,246,0.12) 0%, transparent 70%)",
        "aurora-2":
          "radial-gradient(ellipse 600px 800px at 80% 20%, rgba(139,92,246,0.10) 0%, transparent 70%)",
        "aurora-3":
          "radial-gradient(ellipse 400px 400px at 60% 80%, rgba(6,182,212,0.06) 0%, transparent 70%)",
        "gradient-brand":
          "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)",
        "gradient-card":
          "linear-gradient(135deg, rgba(59,130,246,0.08) 0%, rgba(139,92,246,0.05) 100%)",
        "gradient-border":
          "linear-gradient(135deg, rgba(59,130,246,0.3), rgba(139,92,246,0.3))",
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
            "--tw-prose-body": "#94b4d4",
            "--tw-prose-headings": "#f0f6ff",
            "--tw-prose-lead": "#94b4d4",
            "--tw-prose-links": "#60a5fa",
            "--tw-prose-bold": "#f0f6ff",
            "--tw-prose-counters": "#4a6fa5",
            "--tw-prose-bullets": "#4a6fa5",
            "--tw-prose-hr": "#1e3a5f",
            "--tw-prose-quotes": "#94b4d4",
            "--tw-prose-quote-borders": "#1e3a5f",
            "--tw-prose-captions": "#4a6fa5",
            "--tw-prose-code": "#a78bfa",
            "--tw-prose-pre-code": "#94b4d4",
            "--tw-prose-pre-bg": "#0a1628",
            "--tw-prose-th-borders": "#1e3a5f",
            "--tw-prose-td-borders": "#1e3a5f",
          },
        },
      },
    },
  },
  plugins: [typography],
};

export default config;
