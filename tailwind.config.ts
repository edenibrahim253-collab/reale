import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Noto Sans Ethiopic", "system-ui", "sans-serif"],
        amharic: ["Noto Sans Ethiopic", "Inter", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#0F766E",
          dark: "#0B5C55",
          light: "#14B8A6",
          soft: "#E6F4F2",
        },
        secondary: {
          DEFAULT: "#0F172A",
          light: "#1E293B",
        },
        accent: {
          DEFAULT: "#F59E0B",
          soft: "#FEF3C7",
        },
        background: "#FFFFFF",
        surface: "#F8FAFC",
        border: "#E2E8F0",
        muted: "#64748B",
        ink: "#0F172A",
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(15, 23, 42, 0.18)",
        card: "0 24px 48px -24px rgba(15, 23, 42, 0.28)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.4s ease-out both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
