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
        primary: {
          DEFAULT: "#0B1F3A",
          dark: "#071629",
          light: "#0F2A4C",
        },
        accent: {
          DEFAULT: "#C8A96A",
          light: "#D4B885",
          dark: "#B59654",
        },
        background: {
          DEFAULT: "#FFFFFF",
          light: "#F8F9FA",
          grey: "#E9ECEF",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
