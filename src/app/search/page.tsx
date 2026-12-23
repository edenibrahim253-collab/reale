"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Grid2X2, Map as MapIcon, MapPin, Search, SlidersHorizontal } from "lucide-react"
import { Navbar } from "@/components/ui/navbar"
import { PropertyCard } from "@/components/ui/property-card"
import { PropertyMap } from "@/components/ui/property-map"
import { apiGet } from "@/lib/api"
import type { Property } from "@/lib/data-store"

const fieldClass = "h-12 w-full rounded-xl border border-border bg-white px-3.5 text-sm text-secondary outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"

export default function SearchPage() {
  const [properties, setProperties] = useState<Property[]>([])
  const [filters, setFilters] = useState({
    location: "",
    purpose: "",
    propertyType: "",
    minPrice: "",
    maxPrice: "",
    minBedrooms: "",
  })
  const [view, setView] = useState<"grid" | "map">("grid")
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const loadProperties = async (search: string) => {
    setLoading(true)
    setError("")
    const query = new URLSearchParams(search)
    query.set("status", "published")
    query.set("limit", "100")
    query.delete("view")
    try {
      const data = await apiGet<{ properties: Property[] }>(`/api/properties?${query.toString()}`)
      setProperties(data.properties)
      setSelectedId((current) => current && data.properties.some((property) => property.id === current)
        ? current
        : data.properties[0]?.id ?? null)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to load properties.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const query = new URLSearchParams(window.location.search)
    setFilters({
      location: query.get("location") ?? "",
      purpose: query.get("purpose") ?? "",
      propertyType: query.get("propertyType") ?? "",
      minPrice: query.get("minPrice") ?? "",
      maxPrice: query.get("maxPrice") ?? "",
      minBedrooms: query.get("minBedrooms") ?? "",
    })
    if (query.get("view") === "map") setView("map")
    void loadProperties(query.toString())
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="border-b border-border/70 bg-white px-5 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-14 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Find your next chapter</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-secondary sm:text-4xl">Explore homes across Ethiopia</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">Search local listings and find the details that matter for your next move.</p>
          </div>

          <form action="/search" className="grid gap-3 rounded-2xl border border-border bg-surface/80 p-3 sm:grid-cols-2 sm:p-4 lg:grid-cols-4 xl:grid-cols-7 xl:items-end" method="get">
            {view === "map" && <input name="view" type="hidden" value="map" />}
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-secondary">Location</span>
              <span className="relative block">
                <Search aria-hidden="true" className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input className={`${fieldClass} pl-10`} name="location" onChange={(event) => setFilters({ ...filters, location: event.target.value })} placeholder="City, neighborhood, or title" value={filters.location} />
              </span>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-secondary">Listing type</span>
              <select className={fieldClass} name="purpose" onChange={(event) => setFilters({ ...filters, purpose: event.target.value })} value={filters.purpose}>
                <option value="">Buy or rent</option>
                <option value="sale">For sale</option>
                <option value="rent">For rent</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-secondary">Property type</span>
              <select className={fieldClass} name="propertyType" onChange={(event) => setFilters({ ...filters, propertyType: event.target.value })} value={filters.propertyType}>
                <option value="">Any property</option>
                <option value="house">House</option>
                <option value="apartment">Apartment</option>
                <option value="condo">Condo</option>
                <option value="land">Land</option>
                <option value="commercial">Commercial</option>
                <option value="villa">Villa</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-secondary">Minimum price (ETB)</span>
              <input className={fieldClass} inputMode="numeric" min="0" name="minPrice" onChange={(event) => setFilters({ ...filters, minPrice: event.target.value })} placeholder="Any" type="number" value={filters.minPrice} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-secondary">Maximum price (ETB)</span>
              <input className={fieldClass} inputMode="numeric" min="0" name="maxPrice" onChange={(event) => setFilters({ ...filters, maxPrice: event.target.value })} placeholder="Any" type="number" value={filters.maxPrice} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-secondary">Bedrooms</span>
              <select className={fieldClass} name="minBedrooms" onChange={(event) => setFilters({ ...filters, minBedrooms: event.target.value })} value={filters.minBedrooms}>
                <option value="">Any</option>
                <option value="1">1+</option>
                <option value="2">2+</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
              </select>
            </label>
            <button className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" type="submit">
              <SlidersHorizontal className="h-4 w-4" /> Search
            </button>
          </form>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-secondary">Homes to explore</h2>
              {!loading && !error && <p className="mt-1 text-sm text-muted">{properties.length} {properties.length === 1 ? "home" : "homes"} found</p>}
            </div>
            <div className="flex items-center gap-3">
              {Object.values(filters).some(Boolean) && (
                <Link className="text-sm font-semibold text-primary hover:underline" href="/search">Clear filters</Link>
              )}
              <div aria-label="Choose listing view" className="inline-flex rounded-xl border border-border bg-white p-1" role="group">
                <button
                  aria-pressed={view === "grid"}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition ${view === "grid" ? "bg-primary text-white" : "text-muted hover:text-secondary"}`}
                  onClick={() => setView("grid")}
                  type="button"
                >
                  <Grid2X2 className="h-3.5 w-3.5" /> List
                </button>
                <button
                  aria-pressed={view === "map"}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition ${view === "map" ? "bg-primary text-white" : "text-muted hover:text-secondary"}`}
                  onClick={() => setView("map")}
                  type="button"
                >
                  <MapIcon className="h-3.5 w-3.5" /> Map
                </button>
              </div>
            </div>
          </div>

          {loading && (
            <div aria-label="Loading properties" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => <div className="h-[390px] animate-pulse rounded-3xl bg-white" key={index} />)}
            </div>
          )}
          {!loading && error && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800" role="alert">
              <p>{error}</p>
              <button className="mt-3 font-semibold underline" onClick={() => void loadProperties(new URLSearchParams(window.location.search).toString())} type="button">Try again</button>
            </div>
          )}
          {!loading && !error && properties.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-14 text-center">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-surface text-primary"><Search className="h-5 w-5" /></div>
              <h3 className="mt-4 font-semibold text-secondary">No homes match those filters yet</h3>
              <p className="mt-2 text-sm text-muted">Try another area or broaden your search.</p>
              <Link className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary" href="/search">See all homes <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
          )}
          {!loading && !error && properties.length > 0 && (
            view === "grid" ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {properties.map((property) => <PropertyCard key={property.id} property={property} />)}
              </div>
            ) : (
              <div className="grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(310px,0.7fr)]">
                <div className="h-[62vh] min-h-[440px] overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
                  <PropertyMap properties={properties} selectedId={selectedId} onSelect={setSelectedId} />
                </div>
                <aside aria-label="Mapped property listings" className="max-h-[62vh] min-h-[440px] space-y-3 overflow-y-auto rounded-2xl border border-border bg-white p-3">
                  <div className="sticky top-0 z-10 -mx-1 -mt-1 flex items-center justify-between rounded-xl bg-white/95 px-2 py-2 backdrop-blur">
                    <p className="text-xs font-semibold text-secondary">{properties.length} homes</p>
                    <p className="inline-flex items-center gap-1 text-[10px] text-muted"><MapPin className="h-3 w-3 text-primary" /> Approximate areas</p>
                  </div>
                  {properties.map((property, index) => (
                    <button
                      aria-pressed={selectedId === property.id}
                      className={`flex w-full gap-3 rounded-xl border p-2 text-left transition hover:border-primary/40 hover:bg-surface/60 ${selectedId === property.id ? "border-primary/40 bg-primary/[0.04]" : "border-border/70"}`}
                      key={property.id}
                      onClick={() => setSelectedId(property.id)}
                      type="button"
                    >
                      <span className="relative h-[86px] w-[100px] shrink-0 overflow-hidden rounded-lg bg-surface">
                        <img alt="" className="h-full w-full object-cover" loading="lazy" src={property.images[0] || "/property-placeholder.svg"} />
                        <span className="absolute left-1.5 top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">{index + 1}</span>
                      </span>
                      <span className="min-w-0 flex-1 self-center">
                        <span className="block truncate text-xs font-semibold text-secondary">{property.title}</span>
                        <span className="mt-1 block truncate text-[10px] text-muted">{property.location.neighborhood}, {property.location.city}</span>
                        <span className="mt-2 block truncate text-sm font-bold text-primary">
                          {new Intl.NumberFormat("en-ET", { style: "currency", currency: "ETB", maximumFractionDigits: 0 }).format(property.priceEtb)}
                          {property.purpose === "rent" ? <span className="font-medium text-muted"> / month</span> : null}
                        </span>
                      </span>
                    </button>
                  ))}
                </aside>
              </div>
            )
          )}
        </div>
      </section>
    </main>
  )
}
