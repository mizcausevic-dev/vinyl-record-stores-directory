import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Warm analog / turntable palette: deep near-black vinyl, aged cream
        // sleeve paper, and a burnt-amber label accent with a deep burgundy
        // secondary, distinct from the board-game-cafes green/parchment set.
        ink: "#1a1410",
        cream: "#f3e9d8",
        amber: "#c1791a",
        amberDark: "#8a530f",
        burgundy: "#7a2338",
        sleeve: "#e8dcc2",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
