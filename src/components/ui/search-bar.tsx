"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { MapPin, Search } from "lucide-react"
import { useTranslation } from "@/i18n-context"
import { cn } from "@/lib/utils"
import { PROPERTY_TYPE_VALUES, TYPE_LABEL_KEYS } from "@/lib/constants"

type Purpose = "sale" | "rent" | "off-plan"

export function SearchBar({
  defaultPurpose = "sale",
  className,
}: {
  defaultPurpose?: Purpose
  className?: string
}) {
  const { t } = useTranslation()
  const router = useRouter()
  const [purpose, setPurpose] = useState<Purpose>(defaultPurpose)
  const [q, setQ] = useState("")
  const [type, setType] = useState("")
  const [price, setPrice] = useState("")

  const priceOptions: Record<Purpose, { value: string; label: string }[]> = {
    sale: [
      { value: "", label: t("anyPrice") },
      { value: "0-10000000", label: "< 10M ETB" },
      { value: "10000000-30000000", label: "10M – 30M ETB" },
      { value: "30000000-60000000", label: "30M – 60M ETB" },
      { value: "60000000-", label: "60M+ ETB" },
    ],
    rent: [
      { value: "", label: t("anyPrice") },
      { value: "0-50000", label: "< 50K ETB" },
      { value: "50000-150000", label: "50K – 150K ETB" },
      { value: "150000-300000", label: "150K – 300K ETB" },
      { value: "300000-", label: "300K+ ETB" },
    ],
    "off-plan": [
      { value: "", label: t("anyPrice") },
      { value: "0-12000000", label: "< 12M ETB" },
      { value: "12000000-20000000", label: "12M – 20M ETB" },
      { value: "20000000-", label: "20M+ ETB" },
    ],
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    params.set("purpose", purpose)
    if (q.trim()) params.set("q", q.trim())
    if (type) params.set("type", type)
    if (price) {
      const [min, max] = price.split("-")
      if (min) params.set("minPrice", min)
      if (max) params.set("maxPrice", max)
    }
    router.push(`/search?${params.toString()}`)
  }

  const tabs: { value: Purpose; label: string }[] = [
    { value: "sale", label: t("navBuy") },
    { value: "rent", label: t("navRent") },
    { value: "off-plan", label: t("navOffPlan") },
  ]

  return (
    <form
      onSubmit={submit}
      className={cn("rounded-3xl border border-white/60 bg-white p-4 shadow-card sm:p-5", className)}
    >
      <div className="inline-flex rounded-full bg-surface p-1">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            onClick={() => {
              setPurpose(tab.value)
              setPrice("")
            }}
            className={cn(
              "rounded-full px-3.5 py-2 text-sm font-bold transition-colors sm:px-4",
              purpose === tab.value
                ? "bg-primary text-white shadow-sm"
                : "text-slate-600 hover:text-secondary"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr]">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            {t("locationLabel")}
          </span>
          <span className="flex items-center gap-2 rounded-2xl border border-border bg-white px-3.5 py-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
            <MapPin className="h-4 w-4 shrink-0 text-primary" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t("searchPlaceholder")}
              className="w-full bg-transparent text-sm text-secondary outline-none placeholder:text-slate-400"
            />
          </span>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            {t("propertyTypeLabel")}
          </span>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full rounded-2xl border border-border bg-white px-3.5 py-3 text-sm font-medium text-secondary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            <option value="">{t("anyType")}</option>
            {PROPERTY_TYPE_VALUES.map((value) => (
              <option key={value} value={value}>
                {t(TYPE_LABEL_KEYS[value])}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            {t("priceRangeLabel")}
          </span>
          <select
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full rounded-2xl border border-border bg-white px-3.5 py-3 text-sm font-medium text-secondary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            {priceOptions[purpose].map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button
        type="submit"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3.5 text-sm font-bold text-white shadow-soft transition-colors hover:bg-primary-dark"
      >
        <Search className="h-4 w-4" /> {t("searchButton")}
      </button>
    </form>
  )
}
