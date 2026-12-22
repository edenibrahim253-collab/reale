"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { AlertTriangle, ArrowRight, List, Map as MapIcon, RotateCcw, SlidersHorizontal, X } from "lucide-react"
import { PropertyCard } from "@/components/ui/property-card"
import { PropertyMap } from "@/components/map/dynamic-map"
import { useTranslation } from "@/i18n-context"
import { useMarketplace } from "@/context/marketplace-context"
import { apiGet } from "@/lib/api"
import { cn } from "@/lib/utils"
import { PROPERTY_TYPE_VALUES, SUBCITIES, TYPE_LABEL_KEYS } from "@/lib/constants"
import type { Property } from "@/lib/data-store"

interface Filters {
  purpose: string
  q: string
  type: string
  subcity: string
  bedrooms: string
  minPrice: string
  maxPrice: string
  sort: string
}

const EMPTY_FILTERS: Filters = {
  purpose: "",
  q: "",
  type: "",
  subcity: "",
  bedrooms: "",
  minPrice: "",
  maxPrice: "",
  sort: "newest",
}

function readFilters(params: { get: (key: string) => string | null }): Filters {
  return {
    purpose: params.get("purpose") || "",
    q: params.get("q") || "",
    type: params.get("type") || "",
    subcity: params.get("subcity") || "",
    bedrooms: params.get("bedrooms") || "",
    minPrice: params.get("minPrice") || "",
    maxPrice: params.get("maxPrice") || "",
    sort: params.get("sort") || "newest",
  }
}

const fieldClass =
  "w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm text-secondary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"

const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"

function FilterPanel({
  filters,
  onChange,
  onReset,
  onClose,
}: {
  filters: Filters
  onChange: (next: Filters) => void
  onReset: () => void
  onClose?: () => void
}) {
  const { t } = useTranslation()
  const purposes = [
    { value: "", label: t("allPurposes") },
    { value: "sale", label: t("navBuy") },
    { value: "rent", label: t("navRent") },
    { value: "off-plan", label: t("navOffPlan") },
  ]

  return (
    <div className="rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-bold text-secondary">
          <SlidersHorizontal className="h-4 w-4 text-primary" /> {t("filters")}
        </h2>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-border p-1.5 text-slate-500 lg:hidden"
            aria-label={t("closeMap")}
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mt-4">
        <span className={labelClass}>{t("purpose")}</span>
        <div className="grid grid-cols-2 gap-1.5">
          {purposes.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => onChange({ ...filters, purpose: item.value })}
              className={cn(
                "rounded-xl border px-2 py-2 text-xs font-bold transition-colors",
                filters.purpose === item.value
                  ? "border-primary bg-primary-soft text-primary"
                  : "border-border text-slate-600 hover:border-primary/40"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <label className="block">
          <span className={labelClass}>{t("locationLabel")}</span>
          <input
            value={filters.q}
            onChange={(e) => onChange({ ...filters, q: e.target.value })}
            placeholder={t("searchPlaceholder")}
            className={fieldClass}
          />
        </label>
      </div>

      <div className="mt-4">
        <label className="block">
          <span className={labelClass}>{t("propertyTypeLabel")}</span>
          <select
            value={filters.type}
            onChange={(e) => onChange({ ...filters, type: e.target.value })}
            className={fieldClass}
          >
            <option value="">{t("anyType")}</option>
            {PROPERTY_TYPE_VALUES.map((value) => (
              <option key={value} value={value}>
                {t(TYPE_LABEL_KEYS[value])}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4">
        <label className="block">
          <span className={labelClass}>{t("formSubcity")}</span>
          <select
            value={filters.subcity}
            onChange={(e) => onChange({ ...filters, subcity: e.target.value })}
            className={fieldClass}
          >
            <option value="">{t("allPurposes")}</option>
            {SUBCITIES.map((subcity) => (
              <option key={subcity} value={subcity}>
                {subcity}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <label className="block">
          <span className={labelClass}>{t("minPriceEtb")}</span>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            value={filters.minPrice}
            onChange={(e) => onChange({ ...filters, minPrice: e.target.value })}
            className={fieldClass}
          />
        </label>
        <label className="block">
          <span className={labelClass}>{t("maxPriceEtb")}</span>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            value={filters.maxPrice}
            onChange={(e) => onChange({ ...filters, maxPrice: e.target.value })}
            className={fieldClass}
          />
        </label>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <label className="block">
          <span className={labelClass}>{t("minBedsLabel")}</span>
          <select
            value={filters.bedrooms}
            onChange={(e) => onChange({ ...filters, bedrooms: e.target.value })}
            className={fieldClass}
          >
            <option value="">{t("anyType")}</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
          </select>
        </label>
        <label className="block">
          <span className={labelClass}>{t("sortLabel")}</span>
          <select
            value={filters.sort}
            onChange={(e) => onChange({ ...filters, sort: e.target.value })}
            className={fieldClass}
          >
            <option value="newest">{t("sortNewest")}</option>
            <option value="price_asc">{t("sortPriceAsc")}</option>
            <option value="price_desc">{t("sortPriceDesc")}</option>
          </select>
        </label>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-xl border border-border px-4 py-2.5 text-xs font-bold text-secondary transition-colors hover:border-primary hover:text-primary"
      >
        <RotateCcw className="h-3.5 w-3.5" /> {t("resetFilters")}
      </button>
    </div>
  )
}

function SelectedPreview({ property, onClose }: { property: Property; onClose?: () => void }) {
  const { t, language } = useTranslation()
  const { formatPrice } = useMarketplace()
  const title = language === "am" && property.titleAm ? property.titleAm : property.title
  const suffix = property.purpose === "rent" ? ` ${t("perMonthShort")}` : ""

  return (
    <div className="absolute inset-x-3 bottom-3 z-[1000] rounded-3xl border border-white/60 bg-white/95 p-3 shadow-card backdrop-blur">
      <div className="flex gap-3">
        <img
          src={property.images[0]}
          alt={title}
          className="h-20 w-24 shrink-0 rounded-2xl object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-extrabold text-secondary">
            {formatPrice(property.priceEtb, property.priceUsd, suffix)}
          </p>
          <p className="mt-0.5 truncate text-xs font-semibold text-secondary">{title}</p>
          <p className="truncate text-[11px] text-muted">
            {property.location.neighborhood}, {property.location.subcity}
          </p>
          <Link
            href={`/properties/${property.id}`}
            className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
          >
            {t("viewListing")} <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={t("closeMap")}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface text-slate-500 hover:text-secondary"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  )
}

function MapPanel({
  properties,
  selectedId,
  hoveredId,
  onSelect,
  onHover,
}: {
  properties: Property[]
  selectedId: string | null
  hoveredId: string | null
  onSelect: (id: string | null) => void
  onHover: (id: string | null) => void
}) {
  const { t } = useTranslation()
  const selected = properties.find((p) => p.id === selectedId) || null

  return (
    <div className="relative h-full w-full">
      <PropertyMap
        properties={properties}
        selectedId={selectedId}
        hoveredId={hoveredId}
        onSelect={(property) => onSelect(property.id)}
        className="h-full w-full"
      />
      {selected ? (
        <SelectedPreview property={selected} onClose={() => onSelect(null)} />
      ) : (
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-[1000] flex justify-center px-4">
          <span className="rounded-full bg-secondary/90 px-4 py-2 text-xs font-semibold text-white shadow-soft">
            {t("selectToView")}
          </span>
        </div>
      )}
    </div>
  )
}

export function SearchClient({
  defaultView = "list",
  syncUrl = true,
}: {
  defaultView?: "list" | "map"
  syncUrl?: boolean
}) {
  const { t } = useTranslation()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [filters, setFilters] = useState<Filters>(() => readFilters(searchParams))
  const [properties, setProperties] = useState<Property[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [view, setView] = useState<"list" | "map">(defaultView)
  const [showFilters, setShowFilters] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  useEffect(() => {
    if (!syncUrl) return
    const params = new URLSearchParams()
    if (filters.purpose) params.set("purpose", filters.purpose)
    if (filters.q.trim()) params.set("q", filters.q.trim())
    if (filters.type) params.set("type", filters.type)
    if (filters.subcity) params.set("subcity", filters.subcity)
    if (filters.bedrooms) params.set("bedrooms", filters.bedrooms)
    if (filters.minPrice) params.set("minPrice", filters.minPrice)
    if (filters.maxPrice) params.set("maxPrice", filters.maxPrice)
    if (filters.sort && filters.sort !== "newest") params.set("sort", filters.sort)
    const query = params.toString()
    router.replace(query ? `/search?${query}` : "/search", { scroll: false })
  }, [filters, router, syncUrl])

  const fetchProperties = useCallback(async () => {
    setLoading(true)
    setError(false)
    try {
      const params = new URLSearchParams()
      if (filters.purpose) params.set("purpose", filters.purpose)
      if (filters.q.trim()) params.set("q", filters.q.trim())
      if (filters.type) params.set("type", filters.type)
      if (filters.subcity) params.set("subcity", filters.subcity)
      if (filters.bedrooms) params.set("bedrooms", filters.bedrooms)
      if (filters.minPrice) params.set("minPrice", filters.minPrice)
      if (filters.maxPrice) params.set("maxPrice", filters.maxPrice)
      if (filters.sort) params.set("sort", filters.sort)
      params.set("limit", "100")
      const data = await apiGet<{ properties: Property[]; total: number }>(
        `/api/properties?${params.toString()}`
      )
      setProperties(data.properties)
      setTotal(data.total)
      setSelectedId((prev) => (prev && data.properties.some((p) => p.id === prev) ? prev : null))
    } catch {
      setError(true)
      setProperties([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => {
    const timer = setTimeout(fetchProperties, filters.q ? 220 : 0)
    return () => clearTimeout(timer)
  }, [fetchProperties, filters.q])

  const resetFilters = () => setFilters({ ...EMPTY_FILTERS })
  const selectedCount = useMemo(
    () => Object.entries(filters).filter(([key, value]) => key !== "sort" && value !== "").length,
    [filters]
  )

  const resultsGrid =
    loading ? (
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="h-80 animate-pulse rounded-3xl bg-slate-100" />
        ))}
      </div>
    ) : error ? (
      <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-surface p-10 text-center">
        <AlertTriangle className="h-6 w-6 text-amber-500" />
        <p className="text-sm text-muted">{t("errorLoad")}</p>
        <button
          type="button"
          onClick={fetchProperties}
          className="rounded-full bg-primary px-5 py-2 text-sm font-bold text-white hover:bg-primary-dark"
        >
          {t("tryAgain")}
        </button>
      </div>
    ) : properties.length === 0 ? (
      <div className="flex flex-col items-center gap-2 rounded-3xl border border-dashed border-border bg-surface p-10 text-center">
        <p className="text-base font-bold text-secondary">{t("noResultsTitle")}</p>
        <p className="max-w-md text-sm text-muted">{t("noResultsDesc")}</p>
        <button
          type="button"
          onClick={resetFilters}
          className="mt-2 rounded-full bg-primary px-5 py-2 text-sm font-bold text-white hover:bg-primary-dark"
        >
          {t("clearFilters")}
        </button>
      </div>
    ) : (
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {properties.map((property) => (
          <div
            key={property.id}
            onMouseEnter={() => setHoveredId(property.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <PropertyCard property={property} />
          </div>
        ))}
      </div>
    )

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
            {t("searchTitle")}
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            {loading ? t("loading") : t("resultsFound", { count: total })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowFilters((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-2 text-xs font-bold text-secondary lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            {showFilters ? t("hideFilters") : t("showFilters")}
            {selectedCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                {selectedCount}
              </span>
            )}
          </button>
          <div className="inline-flex rounded-full border border-border bg-surface p-0.5">
            <button
              type="button"
              onClick={() => setView("list")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                view === "list" ? "bg-white text-secondary shadow-sm" : "text-slate-500 hover:text-secondary"
              )}
            >
              <List className="h-3.5 w-3.5" /> {t("listView")}
            </button>
            <button
              type="button"
              onClick={() => setView("map")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                view === "map" ? "bg-white text-secondary shadow-sm" : "text-slate-500 hover:text-secondary"
              )}
            >
              <MapIcon className="h-3.5 w-3.5" /> {t("mapView")}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className={cn(showFilters ? "block" : "hidden lg:block")}>
          <div className="lg:sticky lg:top-20">
            <FilterPanel
              filters={filters}
              onChange={setFilters}
              onReset={resetFilters}
              onClose={() => setShowFilters(false)}
            />
          </div>
        </aside>

        <section>
          {view === "list" ? (
            resultsGrid
          ) : (
            <>
              {/* Desktop split-screen map + list */}
              <div className="hidden xl:grid xl:grid-cols-[380px_minmax(0,1fr)] xl:gap-4">
                <div className="max-h-[calc(100vh-11rem)] space-y-3 overflow-y-auto pr-1">
                  {loading ? (
                    [1, 2, 3].map((item) => <div key={item} className="h-52 animate-pulse rounded-3xl bg-slate-100" />)
                  ) : properties.length === 0 ? (
                    <p className="rounded-3xl border border-dashed border-border bg-surface p-6 text-center text-sm text-muted">
                      {t("noResultsTitle")}
                    </p>
                  ) : (
                    properties.map((property) => (
                      <div
                        key={property.id}
                        onClick={() => setSelectedId(property.id)}
                        onMouseEnter={() => setHoveredId(property.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        className={cn(
                          "cursor-pointer rounded-3xl transition-all",
                          selectedId === property.id && "ring-2 ring-primary ring-offset-2"
                        )}
                      >
                        <PropertyCard property={property} compact />
                      </div>
                    ))
                  )}
                </div>
                <div className="sticky top-20 h-[calc(100vh-11rem)]">
                  <MapPanel
                    properties={properties}
                    selectedId={selectedId}
                    hoveredId={hoveredId}
                    onSelect={setSelectedId}
                    onHover={setHoveredId}
                  />
                </div>
              </div>

              {/* Mobile & tablet list */}
              <div className="xl:hidden">{resultsGrid}</div>
            </>
          )}
        </section>
      </div>

      {/* Mobile full-screen map */}
      {view === "map" && (
        <div className="fixed inset-0 z-[70] flex flex-col bg-white xl:hidden">
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
            <p className="text-sm font-bold text-secondary">
              {loading ? t("loading") : t("resultsFound", { count: total })}
            </p>
            <button
              type="button"
              onClick={() => setView("list")}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-white"
            >
              <X className="h-3.5 w-3.5" /> {t("closeMap")}
            </button>
          </div>
          <div className="relative flex-1">
            <MapPanel
              properties={properties}
              selectedId={selectedId}
              hoveredId={hoveredId}
              onSelect={setSelectedId}
              onHover={setHoveredId}
            />
          </div>
        </div>
      )}
    </main>
  )
}
