import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0E1512",
        surface: "#141D19",
        raised: "#1A2621",
        line: "#25332D",
        ink: "#E4EBE7",
        muted: "#8A9A92",
        accent: "#3FB67A",
        amber: "#D2A24C",
        loss: "#D26A5E",
      },
      fontFamily: {
        sans: ['ui-sans-serif', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
