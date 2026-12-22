"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import { AlertTriangle, ArrowRight, BadgeCheck } from "lucide-react"
import { AgentCard, type AgentCardData } from "@/components/ui/agent-card"
import { useTranslation } from "@/i18n-context"
import { apiGet } from "@/lib/api"

export default function AgentsPage() {
  const { t } = useTranslation()
  const [agents, setAgents] = useState<AgentCardData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError(false)
    try {
      const data = await apiGet<{ agents: AgentCardData[] }>("/api/agents")
      setAgents(data.agents)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1.5 text-xs font-bold text-primary">
          <BadgeCheck className="h-3.5 w-3.5" /> {t("navAgents")}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
          {t("agentsPageTitle")}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{t("agentsPageSubtitle")}</p>
      </div>

      {loading ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-[420px] animate-pulse rounded-3xl bg-slate-100" />
          ))}
        </div>
      ) : error ? (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-surface p-10 text-center">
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
      ) : agents.length === 0 ? (
        <p className="mt-8 rounded-3xl border border-dashed border-border bg-surface p-10 text-center text-sm text-muted">
          {t("noResultsTitle")}
        </p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      )}

      <section className="mt-14 rounded-[2rem] bg-secondary px-6 py-10 text-white sm:px-10 sm:py-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{t("joinAgentTitle")}</h2>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">{t("joinAgentDesc")}</p>
          </div>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 self-start rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-light"
          >
            {t("joinAgentCta")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  )
}
