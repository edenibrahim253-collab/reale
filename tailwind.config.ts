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
        sans: ["var(--font-inter)", "Inter", "Segoe UI", "sans-serif"],
        display: ["var(--font-jakarta)", "Inter", "Segoe UI", "sans-serif"],
        amharic: ["Noto Sans Ethiopic", "sans-serif"],
      },
      colors: {
        background: "#f7f6f2",
        cream: "#faf8f3",
        surface: "#f2f4ef",
        card: "#ffffff",
        foreground: "#13241d",
        secondary: "#13241d",
        primary: "#14523c",
        brand: "#14523c",
        deep: "#0e3b2c",
        forest: "#0a2f23",
        brandsoft: "#e7f1ea",
        brtint: "#f1f6f1",
        accent: "#d6a441",
        gold: "#d6a441",
        golddeep: "#b8862b",
        goldsoft: "#fbf1dd",
        border: "#e6e9e3",
        line: "#e6e9e3",
        muted: "#67766f",
        ok: "#1f7a4d",
        oksoft: "#e6f4ec",
        warn: "#b7791f",
        warnsoft: "#fdf3df",
        danger: "#c0392b",
        dangersoft: "#fdecea",
        info: "#2f6fb0",
        infosoft: "#eaf2fb",
      },
      borderRadius: {
        xl: "0.75rem",
        "2xl": "1rem",
        "3xl": "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,38,29,0.04), 0 10px 26px -18px rgba(16,38,29,0.22)",
        lift: "0 22px 48px -26px rgba(11,40,29,0.5)",
        pill: "0 6px 18px -8px rgba(20,82,60,0.45)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        sheen: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        rise: "rise 0.45s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
