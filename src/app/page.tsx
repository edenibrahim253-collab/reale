"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowDownRight, ArrowUpRight, BadgeCheck, Building2, MapPin, Search, ShieldCheck, Sparkles } from "lucide-react"
import { Navbar } from "@/components/ui/navbar"
import { PropertyCard } from "@/components/ui/property-card"
import { apiGet } from "@/lib/api"
import type { Property } from "@/lib/data-store"

export default function HomePage() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const loadProperties = async () => {
    setLoading(true)
    setError("")
    try {
      const data = await apiGet<{ properties: Property[] }>("/api/properties?status=published&limit=3")
      setProperties(data.properties)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to load properties.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadProperties()
  }, [])

  return (
    <main className="min-h-screen overflow-hidden bg-background">
      <Navbar />

      <section className="relative px-5 pb-16 pt-8 sm:px-8 sm:pt-12 lg:px-12 lg:pb-24 lg:pt-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:gap-14">
          <div className="relative z-10 py-5 lg:py-12">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-white/80 px-3.5 py-2 text-xs font-semibold tracking-wide text-primary shadow-sm">
              <span className="h-2 w-2 rounded-full bg-accent" />
              A MORE THOUGHTFUL WAY TO FIND HOME
            </div>
            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.02] tracking-[-0.055em] text-secondary sm:text-6xl lg:text-[4.45rem]">
              Find a place
              <br />
              to <span className="font-serif font-medium italic text-primary">belong.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Explore homes, apartments, and new developments across Ethiopia—with the details and local insight to make your next move feel right.
            </p>

            <form action="/search" className="mt-9 rounded-[1.6rem] border border-border/80 bg-white p-3 shadow-[0_24px_70px_-35px_rgba(27,56,46,0.3)] sm:p-4">
              <div className="flex items-center gap-2 border-b border-border/70 px-2 pb-3">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">
                  <input className="accent-white" type="radio" name="purpose" value="sale" defaultChecked />
                  Buy
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-muted transition hover:bg-surface hover:text-secondary">
                  <input className="accent-primary" type="radio" name="purpose" value="rent" />
                  Rent
                </label>
                <span className="ml-auto hidden items-center gap-1.5 pr-2 text-xs font-medium text-muted sm:inline-flex">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  Local listings, clearer choices
                </span>
              </div>
              <div className="grid gap-3 pt-3 sm:grid-cols-[1fr_auto] sm:items-center">
                <label className="flex min-w-0 items-center gap-3 rounded-xl px-2 py-2.5">
                  <MapPin className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="sr-only">City, neighborhood, or property</span>
                  <input
                    className="w-full bg-transparent text-sm text-secondary outline-none placeholder:text-muted/70"
                    name="location"
                    placeholder="City, neighborhood, or property"
                  />
                </label>
                <button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-6 text-sm font-semibold text-secondary transition hover:-translate-y-0.5 hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" type="submit">
                  <Search className="h-4 w-4" />
                  Find a home
                </button>
              </div>
            </form>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-muted">
              <span className="inline-flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-primary" /> Verified listing details</span>
              <span className="inline-flex items-center gap-2"><Building2 className="h-4 w-4 text-primary" /> Homes across Ethiopia</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
            <div className="absolute -left-7 top-10 h-40 w-40 rounded-full bg-accent/25 blur-3xl" />
            <div className="absolute -bottom-8 right-0 h-48 w-48 rounded-full bg-primary/20 blur-3xl" />
            <div className="relative min-h-[430px] overflow-hidden rounded-[2rem] bg-[#d9e2d9] shadow-[0_35px_80px_-40px_rgba(15,35,28,0.48)] sm:min-h-[560px]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                role="img"
                aria-label="Contemporary home surrounded by greenery"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85')" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#132c24]/65 via-[#132c24]/5 to-transparent" />
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/40 bg-white/90 px-3.5 py-2 text-xs font-semibold text-secondary shadow-lg backdrop-blur sm:left-7 sm:top-7">
                <Sparkles className="h-4 w-4 text-accent" />
                A new perspective on home
              </div>
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-white sm:inset-x-8 sm:bottom-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">A place for your next chapter</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Made for the way you live.</p>
                </div>
                <Link
                  aria-label="Explore all homes"
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-secondary transition hover:-translate-y-1 hover:bg-accent"
                  href="/search"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
              </div>
            </div>
            <div className="absolute -bottom-6 left-5 hidden max-w-[230px] rounded-2xl border border-white/80 bg-white/95 p-4 shadow-xl backdrop-blur sm:block lg:-left-10">
              <p className="text-xs font-medium text-muted">A more human way to move</p>
              <p className="mt-1 text-sm font-semibold leading-5 text-secondary">Explore with confidence, at your own pace.</p>
              <ArrowDownRight className="mt-2 h-4 w-4 text-primary" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-24" id="homes">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5 sm:mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">A good place to start</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-secondary sm:text-4xl">Homes worth a closer look</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted sm:text-base">Thoughtfully selected spaces to help you picture what comes next.</p>
            </div>
            <div className="flex items-center gap-4">
              <Link className="group inline-flex items-center gap-2 text-sm font-semibold text-primary" href="/search">
                Explore all homes
                <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-semibold text-secondary transition hover:border-primary hover:text-primary" href="/search?view=map">
                <MapPin className="h-4 w-4" /> Map view
              </Link>
            </div>
          </div>

          {loading && (
            <div aria-label="Loading featured properties" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div className="h-[390px] animate-pulse rounded-3xl bg-surface" key={index} />
              ))}
            </div>
          )}
          {!loading && error && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800" role="alert">
              <p>{error}</p>
              <button className="mt-3 font-semibold underline" onClick={() => void loadProperties()} type="button">Try again</button>
            </div>
          )}
          {!loading && !error && properties.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border bg-surface px-6 py-12 text-center">
              <p className="font-semibold text-secondary">New homes are on their way.</p>
              <p className="mt-2 text-sm text-muted">Check back soon or explore all listings.</p>
              <Link className="mt-5 inline-flex font-semibold text-primary" href="/search">Explore listings <ArrowUpRight className="ml-1 h-4 w-4" /></Link>
            </div>
          )}
          {!loading && !error && properties.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {properties.map((property) => <PropertyCard key={property.id} property={property} />)}
            </div>
          )}
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] bg-primary px-7 py-10 text-white sm:px-12 sm:py-14 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/65">Your next move starts here</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">A little more clarity. A lot more possibility.</h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/75 sm:text-base">Whether you are searching for your first apartment or your next investment, start with a space that feels right.</p>
          </div>
          <Link className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-xl bg-white px-5 text-sm font-semibold text-primary transition hover:-translate-y-0.5 hover:bg-accent lg:self-center" href="/search">
            Start exploring <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-border/70 bg-white px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} EthioEstate. Find your place in Ethiopia.</p>
          <p>Thoughtful homes. Local perspective.</p>
        </div>
      </footer>
    </main>
  )
}
