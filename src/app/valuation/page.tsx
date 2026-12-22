"use client"

import { useState } from "react"
import { Calculator, TrendingUp } from "lucide-react"
import { useTranslation } from "@/i18n-context"
import { useMarketplace } from "@/context/marketplace-context"
import { apiSend } from "@/lib/api"
import { formatEtb, formatUsd } from "@/lib/format"
import { PROPERTY_TYPE_VALUES, SUBCITIES, TYPE_LABEL_KEYS } from "@/lib/constants"

interface ValuationResult {
  subcity: string
  propertyType: string
  areaSqM: number
  pricePerSqm: number
  mid: number
  saleLow: number
  saleHigh: number
  monthlyRent: number
  usd: {
    pricePerSqm: number
    mid: number
    saleLow: number
    saleHigh: number
    monthlyRent: number
  }
}

const fieldClass =
  "w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-secondary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"

export default function ValuationPage() {
  const { t } = useTranslation()
  const { currency } = useMarketplace()

  const [subcity, setSubcity] = useState(SUBCITIES[0])
  const [propertyType, setPropertyType] = useState("apartment")
  const [area, setArea] = useState("120")
  const [bedrooms, setBedrooms] = useState("2")
  const [condition, setCondition] = useState("good")
  const [result, setResult] = useState<ValuationResult | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  const money = (etb: number, usd: number) => (currency === "USD" ? formatUsd(usd) : formatEtb(etb))

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError("")
    const areaNum = Number(area)
    if (!subcity || !Number.isFinite(areaNum) || areaNum < 10) {
      setError(t("valuationFailed"))
      return
    }
    setBusy(true)
    try {
      const data = await apiSend<{ valuation: ValuationResult }>("/api/valuation", "POST", {
        subcity,
        propertyType,
        areaSqM: areaNum,
        bedrooms: Number(bedrooms) || 0,
        condition,
      })
      setResult(data.valuation)
    } catch (err) {
      setError(err instanceof Error ? err.message : t("valuationFailed"))
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1.5 text-xs font-bold text-primary">
          <Calculator className="h-3.5 w-3.5" /> {t("navValuation")}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
          {t("valuationPageTitle")}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{t("valuationPageSubtitle")}</p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
        <form onSubmit={submit} className="rounded-3xl border border-border bg-white p-6 shadow-sm">
          <div className="grid gap-4">
            <label className="block">
              <span className={labelClass}>{t("valuationSubcity")}</span>
              <select value={subcity} onChange={(e) => setSubcity(e.target.value)} className={fieldClass}>
                {SUBCITIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className={labelClass}>{t("propertyTypeLabel")}</span>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className={fieldClass}
              >
                {PROPERTY_TYPE_VALUES.map((value) => (
                  <option key={value} value={value}>
                    {t(TYPE_LABEL_KEYS[value])}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className={labelClass}>{t("valuationArea")}</span>
                <input
                  type="number"
                  min={10}
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className={fieldClass}
                  required
                />
              </label>
              <label className="block">
                <span className={labelClass}>{t("bedrooms")}</span>
                <select value={bedrooms} onChange={(e) => setBedrooms(e.target.value)} className={fieldClass}>
                  <option value="0">0</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5+</option>
                </select>
              </label>
            </div>

            <label className="block">
              <span className={labelClass}>{t("valuationCondition")}</span>
              <select value={condition} onChange={(e) => setCondition(e.target.value)} className={fieldClass}>
                <option value="new">{t("condNew")}</option>
                <option value="good">{t("condGood")}</option>
                <option value="fair">{t("condFair")}</option>
              </select>
            </label>
          </div>

          {error && <p className="mt-3 text-xs font-semibold text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={busy}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-dark disabled:opacity-60"
          >
            <TrendingUp className="h-4 w-4" /> {busy ? t("saving") : t("calculateEstimate")}
          </button>
        </form>

        {result ? (
          <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-card">
            <div className="bg-primary px-6 py-6 text-white sm:px-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-100">
                {t("estimateTitle")}
              </p>
              <p className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {money(result.mid, result.usd.mid)}
              </p>
              <p className="mt-1.5 text-sm text-teal-50">
                {t("estimateRange", {
                  min: money(result.saleLow, result.usd.saleLow),
                  max: money(result.saleHigh, result.usd.saleHigh),
                })}
              </p>
            </div>
            <div className="grid gap-3 p-6 sm:grid-cols-2 sm:p-8">
              <div className="rounded-2xl bg-surface p-4">
                <p className="text-xs font-semibold text-muted">
                  {result.subcity} · {result.areaSqM} m²
                </p>
                <p className="mt-1 text-sm font-extrabold text-secondary">
                  {t("estimatePerSqm", { price: money(result.pricePerSqm, result.usd.pricePerSqm) })}
                </p>
              </div>
              <div className="rounded-2xl bg-surface p-4">
                <p className="text-xs font-semibold text-muted">{t("rentEstimate", { rent: money(result.monthlyRent, result.usd.monthlyRent) })}</p>
                <p className="mt-1 text-sm font-extrabold text-secondary">
                  {money(result.monthlyRent, result.usd.monthlyRent)}
                </p>
              </div>
              <p className="text-xs leading-relaxed text-muted sm:col-span-2">
                {t("valuationDisclaimer")}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-border bg-surface p-10 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-white text-primary shadow-soft">
              <Calculator className="h-6 w-6" />
            </span>
            <h2 className="text-lg font-bold text-secondary">{t("estimateTitle")}</h2>
            <p className="max-w-sm text-sm text-muted">{t("valuationSubtitle")}</p>
          </div>
        )}
      </div>
    </main>
  )
}
