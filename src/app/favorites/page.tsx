"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import { Heart } from "lucide-react"
import { PropertyCard } from "@/components/ui/property-card"
import { useMarketplace } from "@/context/marketplace-context"
import { useTranslation } from "@/i18n-context"
import { apiGet } from "@/lib/api"
import type { Property } from "@/lib/data-store"

export default function FavoritesPage() {
  const { t } = useTranslation()
  const { favorites, authReady } = useMarketplace()
  const favoritesKey = favorites.join(",")

  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const load = useCallback(async () => {
    if (!authReady) return
    if (!favoritesKey) {
      setProperties([])
      setLoading(false)
      setError(false)
      return
    }
    setLoading(true)
    setError(false)
    try {
      const data = await apiGet<{ properties: Property[] }>(
        `/api/properties?ids=${encodeURIComponent(favoritesKey)}&limit=100`
      )
      setProperties(data.properties)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [authReady, favoritesKey])

  useEffect(() => {
    load()
  }, [load])

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-600">
          <Heart className="h-3.5 w-3.5" /> {t("navSaved")}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
          {t("favoritesTitle")}
        </h1>
        <p className="mt-2 text-sm text-muted sm:text-base">{t("favoritesSubtitle")}</p>
      </div>

      {loading ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-80 animate-pulse rounded-3xl bg-slate-100" />
          ))}
        </div>
      ) : error ? (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-surface p-10 text-center">
          <p className="text-sm text-muted">{t("errorLoad")}</p>
          <button
            type="button"
            onClick={load}
            className="rounded-full bg-primary px-5 py-2 text-sm font-bold text-white hover:bg-primary-dark"
          >
            {t("tryAgain")}
          </button>
        </div>
      ) : properties.length === 0 ? (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-surface px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-white text-rose-500 shadow-soft">
            <Heart className="h-6 w-6" />
          </span>
          <h2 className="text-lg font-bold text-secondary">{t("favoritesEmptyTitle")}</h2>
          <p className="max-w-sm text-sm text-muted">{t("favoritesEmptyDesc")}</p>
          <Link
            href="/search"
            className="mt-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-primary-dark"
          >
            {t("browseProperties")}
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </main>
  )
}
