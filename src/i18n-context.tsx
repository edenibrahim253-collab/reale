"use client"

import { createContext, useContext, useState, ReactNode } from "react"
import en from "./locales/en.json"
import am from "./locales/am.json"

type Translation = typeof en

interface I18nContextType {
  language: "en" | "am"
  setLanguage: (lang: "en" | "am") => void
  t: (key: string, options?: Record<string, string | number>) => string
}

const I18nContext = createContext<I18nContextType>({
  language: "en",
  setLanguage: () => {},
  t: (key: string) => key,
})

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<"en" | "am">("en")
  const translations: Record<"en" | "am", Partial<Translation>> = { en, am }

  const t = (key: string, options?: Record<string, string | number>) => {
    let text = translations[language][key as keyof Translation] || en[key as keyof Translation] || key
    if (options) {
      Object.entries(options).forEach(([k, v]) => {
        text = text.replace(`{{${k}}}`, String(v))
      })
    }
    return text
  }

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useTranslation() {
  return useContext(I18nContext)
}