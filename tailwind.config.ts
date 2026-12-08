import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#f7f1e8",
        pearl: "#fffdf9",
        sand: "#e7d7c1",
        blush: "#e7cfcb",
        gold: {
          50: "#f8f1df",
          100: "#f0e2bc",
          300: "#e2c98a",
          400: "#d4b36a",
          500: "#c4a15b",
          700: "#8c6a32",
        },
        maroon: {
          800: "#5c1826",
          900: "#3c1018",
          950: "#22080d",
        },
        emerald: {
          800: "#1c4638",
          900: "#14352b",
        },
        ink: "#2a1614",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        royal: ["var(--font-royal)", "Palatino", "serif"],
        script: ["var(--font-script)", "cursive"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 30px 70px -30px rgba(60, 16, 24, 0.45)",
        gold: "0 0 0 1px rgba(196, 161, 91, 0.45), 0 20px 50px -24px rgba(60, 16, 24, 0.55)",
      },
      backgroundImage: {
        grain:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.35  0 0 0 0 0.18  0 0 0 0 0.12  0 0 0 0.18 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      },
    },
  },
  plugins: [],
};

export default config;
