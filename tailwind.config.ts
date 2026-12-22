import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        amharic: ["Noto Sans Ethiopic", "sans-serif"],
      },
      colors: {
        primary: "#0F766E",
        secondary: "#0F172A",
        accent: "#F59E0B",
        background: "#FFFFFF",
        surface: "#F8FAFC",
        border: "#E2E8F0",
        muted: "#64748B",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config