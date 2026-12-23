"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { ArrowRight, Heart, Search } from "lucide-react"
import { useMarketplace } from "@/context/marketplace-context"
import { Navbar } from "@/components/ui/navbar"
import { PropertyCard } from "@/components/ui/property-card"
import { apiGet } from "@/lib/api"
import type { Property } from "@/lib/data-store"

export default function SavedHomesPage() {
  const { favorites } = useMarketplace()
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    let active = true
    apiGet<{ properties: Property[] }>("/api/properties?status=published&limit=200")
      .then(({ properties: result }) => {
        if (active) setProperties(result)
      })
      .catch((requestError: unknown) => {
        if (active) setError(requestError instanceof Error ? requestError.message : "Unable to load saved homes.")
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [])

  const savedProperties = useMemo(
    () => properties.filter((property) => favorites.includes(property.id)),
    [favorites, properties]
  )

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="mx-auto max-w-7xl px-5 py-9 sm:px-8 sm:py-12 lg:px-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Your shortlist</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-secondary sm:text-4xl">Saved homes</h1>
            <p className="mt-2 text-sm text-muted">Keep the places you love together while you decide what feels right.</p>
          </div>
          <span className="hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-secondary shadow-sm sm:inline-flex">
            <Heart className="h-4 w-4 fill-rose-500 text-rose-500" /> {savedProperties.length} saved
          </span>
        </div>

        {error ? (
          <p role="alert" className="mt-8 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</p>
        ) : loading ? (
          <div aria-label="Loading saved homes" className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => <div className="h-80 animate-pulse rounded-3xl bg-slate-100" key={index} />)}
          </div>
        ) : savedProperties.length ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {savedProperties.map((property) => <PropertyCard key={property.id} property={property} />)}
          </div>
        ) : (
          <div className="mt-10 rounded-[2rem] border border-dashed border-border bg-white px-6 py-14 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary-soft text-primary"><Heart className="h-6 w-6" /></span>
            <h2 className="mt-5 text-xl font-semibold text-secondary">Your shortlist starts here</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">Tap the heart on a home to keep it close. Saved homes stay on this device.</p>
            <Link className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white hover:bg-primary/90" href="/search">
              <Search className="h-4 w-4" /> Explore homes <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </section>
    </main>
  )
}
