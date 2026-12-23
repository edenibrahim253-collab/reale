"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, BadgeCheck, Building2, Mail, Phone } from "lucide-react"
import { Navbar } from "@/components/ui/navbar"
import { apiGet } from "@/lib/api"
import type { Property, PropertyAgent } from "@/lib/data-store"

interface AgentSummary extends PropertyAgent {
  listingCount: number
  neighborhoods: string[]
}

export default function AgentsPage() {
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
        if (active) setError(requestError instanceof Error ? requestError.message : "Unable to load agents.")
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [])

  const agents = useMemo(() => {
    const summaries = new Map<string, AgentSummary>()
    for (const property of properties) {
      const current = summaries.get(property.agent.id)
      if (current) {
        current.listingCount += 1
        if (!current.neighborhoods.includes(property.location.neighborhood)) {
          current.neighborhoods.push(property.location.neighborhood)
        }
      } else {
        summaries.set(property.agent.id, {
          ...property.agent,
          listingCount: 1,
          neighborhoods: [property.location.neighborhood],
        })
      }
    }
    return [...summaries.values()]
  }, [properties])

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Local expertise</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-secondary sm:text-4xl">Meet the people behind the listings</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">Connect with agents attached to homes currently listed across Ethiopia.</p>
          </div>
          {!loading && <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-secondary shadow-sm">{agents.length} local agents</span>}
        </div>

        {error ? (
          <p role="alert" className="mt-8 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</p>
        ) : loading ? (
          <div aria-label="Loading agents" className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((item) => <div className="h-60 animate-pulse rounded-3xl bg-slate-100" key={item} />)}
          </div>
        ) : agents.length ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {agents.map((agent) => (
              <article className="rounded-3xl border border-border bg-white p-5 transition hover:-translate-y-1 hover:border-primary/20 hover:shadow-card sm:p-6" key={agent.id}>
                <div className="flex items-start gap-4">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-primary-soft text-xl font-bold text-primary">{agent.name.slice(0, 1)}</span>
                  <div className="min-w-0 pt-1">
                    <h2 className="truncate font-semibold text-secondary">{agent.name}</h2>
                    <p className="mt-1 flex items-center gap-1 text-xs text-muted"><Building2 className="h-3.5 w-3.5" />{agent.agency}</p>
                  </div>
                  <BadgeCheck aria-label="Agent with active listing" className="ml-auto h-5 w-5 shrink-0 text-primary" />
                </div>
                <div className="mt-5 rounded-2xl bg-surface p-4">
                  <p className="text-2xl font-bold text-secondary">{agent.listingCount}</p>
                  <p className="text-xs text-muted">{agent.listingCount === 1 ? "active listing" : "active listings"}</p>
                  <p className="mt-3 truncate text-xs font-medium text-secondary">{agent.neighborhoods.join(" · ")}</p>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <a className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-border px-3 text-xs font-semibold text-secondary hover:border-primary hover:text-primary" href={`mailto:${agent.email}`}><Mail className="h-3.5 w-3.5" /> Email</a>
                  <a className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-border px-3 text-xs font-semibold text-secondary hover:border-primary hover:text-primary" href={`tel:${agent.phone}`}><Phone className="h-3.5 w-3.5" /> Call</a>
                </div>
                <Link className="mt-2 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-primary px-3 text-xs font-semibold text-white hover:bg-primary/90" href={`/search?location=${encodeURIComponent(agent.neighborhoods[0] ?? "")}`}>
                  See agent listings <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-border bg-white p-10 text-center">
            <h2 className="font-semibold text-secondary">No active agent listings yet</h2>
            <p className="mt-2 text-sm text-muted">When agents publish homes, their contact details will appear here.</p>
            <Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary" href="/search">Explore homes <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        )}
      </section>
    </main>
  )
}
