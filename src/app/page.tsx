"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Building2,
  Calculator,
  Home as HomeIcon,
  KeyRound,
  Map as MapIcon,
  ShieldCheck,
  Store,
  AlertTriangle,
} from "lucide-react"
import { SearchBar } from "@/components/ui/search-bar"
import { PropertyCard } from "@/components/ui/property-card"
import { ProjectCard } from "@/components/ui/project-card"
import { AgentCard, type AgentCardData } from "@/components/ui/agent-card"
import { useTranslation } from "@/i18n-context"
import { apiGet } from "@/lib/api"
import { cn } from "@/lib/utils"
import { SUBCITIES } from "@/lib/constants"
import type { Property, DeveloperProject } from "@/lib/data-store"

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80"

export default function HomePage() {
  const { t } = useTranslation()
  const [featured, setFeatured] = useState<Property[]>([])
  const [projects, setProjects] = useState<DeveloperProject[]>([])
  const [agents, setAgents] = useState<AgentCardData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError(false)
    try {
      const [propRes, projRes, agentRes] = await Promise.all([
        apiGet<{ properties: Property[] }>("/api/properties?featured=true&limit=6"),
        apiGet<{ projects: DeveloperProject[] }>("/api/projects"),
        apiGet<{ agents: AgentCardData[] }>("/api/agents"),
      ])
      setFeatured(propRes.properties)
      setProjects(projRes.projects.slice(0, 2))
      setAgents(agentRes.agents.slice(0, 3))
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const categories = [
    {
      title: t("catBuyTitle"),
      desc: t("catBuyDesc"),
      href: "/search?purpose=sale",
      icon: HomeIcon,
      tint: "bg-primary-soft text-primary",
    },
    {
      title: t("catRentTitle"),
      desc: t("catRentDesc"),
      href: "/search?purpose=rent",
      icon: KeyRound,
      tint: "bg-sky-50 text-sky-700",
    },
    {
      title: t("catOffPlanTitle"),
      desc: t("catOffPlanDesc"),
      href: "/off-plan",
      icon: Building2,
      tint: "bg-amber-50 text-amber-700",
    },
    {
      title: t("catCommercialTitle"),
      desc: t("catCommercialDesc"),
      href: "/search?type=commercial",
      icon: Store,
      tint: "bg-violet-50 text-violet-700",
    },
    {
      title: t("catLandTitle"),
      desc: t("catLandDesc"),
      href: "/search?type=land",
      icon: MapIcon,
      tint: "bg-emerald-50 text-emerald-700",
    },
  ]

  const steps = [
    { number: "01", title: t("how1Title"), desc: t("how1Desc") },
    { number: "02", title: t("how2Title"), desc: t("how2Desc") },
    { number: "03", title: t("how3Title"), desc: t("how3Desc") },
  ]

  const heroChips = [t("heroChipAgents"), t("heroChipCurrency"), t("heroChipLanguage")]

  return (
    <main>
      {/* Hero */}
      <section className="px-4 pt-4 sm:px-6 sm:pt-6">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-secondary shadow-card">
          <img src={HERO_IMAGE} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-secondary/75" />
          <div className="relative grid gap-8 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-10 lg:px-12 lg:py-16">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20">
                <ShieldCheck className="h-3.5 w-3.5 text-accent" /> {t("heroChipCarta")}
              </span>
              <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                {t("heroTitle")}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {t("heroSubtitle")}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {heroChips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/15"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
            <div className="animate-fade-up [animation-delay:120ms]">
              <SearchBar defaultPurpose="sale" />
            </div>
          </div>
        </div>
      </section>

      {/* Browse by goal */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-16">
        <h2 className="text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl">{t("browseTitle")}</h2>
        <p className="mt-1.5 text-sm text-muted">{t("browseSubtitle")}</p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Link
                key={category.href + category.title}
                href={category.href}
                className="group flex flex-col gap-3 rounded-3xl border border-border bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-soft"
              >
                <span className={cn("flex h-11 w-11 items-center justify-center rounded-2xl", category.tint)}>
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-bold text-secondary transition-colors group-hover:text-primary">
                  {category.title}
                </span>
                <span className="text-xs leading-relaxed text-muted">{category.desc}</span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Featured properties */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 sm:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl">
              {t("featuredTitle")}
            </h2>
            <p className="mt-1.5 text-sm text-muted">{t("featuredSubtitle")}</p>
          </div>
          <Link
            href="/search"
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-semibold text-secondary transition-colors hover:border-primary hover:text-primary"
          >
            {t("viewAllProperties")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="h-80 animate-pulse rounded-3xl bg-slate-100" />
            ))}
          </div>
        ) : error ? (
          <div className="mt-6 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-surface p-10 text-center">
            <AlertTriangle className="h-6 w-6 text-amber-500" />
            <p className="text-sm text-muted">{t("errorLoad")}</p>
            <button
              type="button"
              onClick={load}
              className="rounded-full bg-primary px-5 py-2 text-sm font-bold text-white hover:bg-primary-dark"
            >
              {t("tryAgain")}
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </section>

      {/* Off-plan projects */}
      {projects.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl">
                {t("projectsTitle")}
              </h2>
              <p className="mt-1.5 text-sm text-muted">{t("projectsSubtitle")}</p>
            </div>
            <Link
              href="/off-plan"
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-semibold text-secondary transition-colors hover:border-primary hover:text-primary"
            >
              {t("exploreProjects")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      )}

      {/* Subcities */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 sm:pt-20">
        <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl">
            {t("subcitiesTitle")}
          </h2>
          <p className="mt-1.5 text-sm text-muted">{t("subcitiesSubtitle")}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {SUBCITIES.map((subcity) => (
              <Link
                key={subcity}
                href={`/search?subcity=${encodeURIComponent(subcity)}`}
                className="rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-secondary transition-colors hover:border-primary hover:text-primary"
              >
                {subcity}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20">
        <h2 className="text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl">{t("howTitle")}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="rounded-3xl border border-border bg-white p-6 shadow-sm">
              <span className="text-xs font-extrabold tracking-[0.22em] text-primary">{step.number}</span>
              <h3 className="mt-3 text-base font-bold text-secondary">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Valuation banner */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20">
        <div className="flex flex-col items-start gap-6 rounded-[2rem] bg-primary px-6 py-9 text-white shadow-card sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
              <Calculator className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">{t("valuationTitle")}</h2>
            <p className="mt-2 text-sm leading-relaxed text-teal-50 sm:text-base">{t("valuationSubtitle")}</p>
          </div>
          <Link
            href="/valuation"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-primary shadow-soft transition-colors hover:bg-primary-soft"
          >
            {t("valuationButton")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Agents */}
      {agents.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl">
                {t("agentsTitle")}
              </h2>
              <p className="mt-1.5 text-sm text-muted">{t("agentsSubtitle")}</p>
            </div>
            <Link
              href="/agents"
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-semibold text-secondary transition-colors hover:border-primary hover:text-primary"
            >
              {t("allAgents")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {agents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="rounded-[2rem] bg-secondary px-6 py-10 text-white sm:px-10 sm:py-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{t("ctaTitle")}</h2>
              <p className="mt-2 text-sm text-slate-300 sm:text-base">{t("ctaSubtitle")}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-light"
              >
                {t("ctaList")}
              </Link>
              <Link
                href="/register"
                className="rounded-full border border-white/25 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                {t("ctaJoin")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
