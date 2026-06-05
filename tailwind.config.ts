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
        background: "#f4f1ec",
        surface: "#f8f6f2",
        "surface-elevated": "#f2eee8",
        "surface-bright": "#fcfaf7",
        border: "#d6d0c7",
        "text-primary": "#1f1e1d",
        "text-secondary": "#6a665f",
        accent: "#505f84",
        "accent-dim": "#3f4f73",
        destructive: "#b44545",
        success: "#3f7d4d",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      animation: {
        "scroll-hint": "scrollHint 2s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        scrollHint: {
          "0%, 100%": { transform: "translateY(0)", opacity: "1" },
          "50%": { transform: "translateY(8px)", opacity: "0.5" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
