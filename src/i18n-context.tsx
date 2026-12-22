"use client"

import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from "react"
import en from "./locales/en.json"
import am from "./locales/am.json"

export type Language = "en" | "am"

const dictionaries: Record<Language, Record<string, string>> = {
  en: en as Record<string, string>,
  am: am as Record<string, string>,
}

interface I18nContextType {
  language: Language
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
  t: (key: string, options?: Record<string, string | number>) => string
}

const I18nContext = createContext<I18nContextType>({
  language: "en",
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: (key: string) => key,
})

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ee_lang")
      if (saved === "am" || saved === "en") setLanguageState(saved)
    } catch {
      /* storage unavailable */
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem("ee_lang", language)
    } catch {
      /* storage unavailable */
    }
    document.documentElement.lang = language
    document.title =
      language === "am" ? "ኢትዮኤስቴት — በአዲስ የሚሰማህን ቦታ ፈልግ" : "EthioEstate — Find a place that feels like Addis"
  }, [language])

  const setLanguage = useCallback((lang: Language) => setLanguageState(lang), [])
  const toggleLanguage = useCallback(
    () => setLanguageState((prev) => (prev === "en" ? "am" : "en")),
    []
  )

  const t = useCallback(
    (key: string, options?: Record<string, string | number>) => {
      const raw = dictionaries[language][key] ?? dictionaries.en[key] ?? key
      if (!options) return raw
      return Object.entries(options).reduce(
        (acc, [optionKey, value]) => acc.split(`{{${optionKey}}}`).join(String(value)),
        raw
      )
    },
    [language]
  )

  return (
    <I18nContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useTranslation() {
  return useContext(I18nContext)
}
