import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
          950: "#052e16",
        },
        gold: {
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
        },
        ramadan: {
          dark: "#0d1b2a",
          navy: "#1b2a3b",
          teal: "#0e7c7b",
          gold: "#c9a84c",
          cream: "#f8f4e3",
        },
      },
      fontFamily: {
        arabic: ["Noto Naskh Arabic", "serif"],
        sans: ["Inter", "sans-serif"],
      },
      animation: {
        "moon-glow": "moonGlow 3s ease-in-out infinite",
        "star-twinkle": "starTwinkle 2s ease-in-out infinite",
      },
      keyframes: {
        moonGlow: {
          "0%, 100%": { filter: "drop-shadow(0 0 8px #c9a84c)" },
          "50%": { filter: "drop-shadow(0 0 20px #c9a84c)" },
        },
        starTwinkle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
