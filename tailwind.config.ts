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
        primary: "#1F5C47",
        secondary: "#172B25",
        accent: "#E4B06F",
        background: "#F7F7F3",
        surface: "#F0F2EC",
        border: "#E1E6DE",
        muted: "#697871",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config