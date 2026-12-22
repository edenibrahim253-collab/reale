"use client"

import { BadgeCheck, MapPin, Phone, Star } from "lucide-react"
import type { Agent } from "@/lib/data-store"
import { useTranslation } from "@/i18n-context"
import { cn } from "@/lib/utils"

export type AgentCardData = Agent & { verified?: boolean }

const STATUS_STYLES: Record<Agent["status"], string> = {
  available: "bg-emerald-50 text-emerald-700",
  busy: "bg-amber-50 text-amber-700",
  offline: "bg-slate-100 text-slate-500",
}

const STATUS_KEYS: Record<Agent["status"], string> = {
  available: "statusAvailable",
  busy: "statusBusy",
  offline: "statusOffline",
}

export function AgentCard({ agent }: { agent: AgentCardData }) {
  const { t } = useTranslation()
  const phoneDigits = agent.phone.replace(/[^0-9]/g, "")
  const verified = agent.verified !== false

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card">
      <div className="relative bg-surface p-6">
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <img
              src={agent.avatar}
              alt={agent.name}
              loading="lazy"
              className="h-16 w-16 rounded-2xl object-cover ring-2 ring-white shadow-soft"
            />
            <span
              className={cn(
                "absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-white",
                agent.status === "available"
                  ? "bg-emerald-500"
                  : agent.status === "busy"
                    ? "bg-amber-500"
                    : "bg-slate-400"
              )}
            />
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-base font-bold text-secondary">{agent.name}</h3>
            <p className="mt-0.5 text-xs font-semibold text-primary">{agent.role}</p>
            <p className="mt-0.5 truncate text-xs text-muted">{agent.agency}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {verified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-bold text-primary">
              <BadgeCheck className="h-3.5 w-3.5" /> {t("verifiedAgent")}
            </span>
          )}
          <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-bold", STATUS_STYLES[agent.status])}>
            {t(STATUS_KEYS[agent.status])}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 pt-5">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-2xl bg-surface px-2 py-2.5">
            <p className="flex items-center justify-center gap-1 text-sm font-extrabold text-secondary">
              <Star className="h-3.5 w-3.5 fill-accent text-accent" /> {agent.rating}
            </p>
            <p className="mt-0.5 text-[10px] font-medium text-muted">{t("reviewsLabel", { count: agent.reviewCount })}</p>
          </div>
          <div className="rounded-2xl bg-surface px-2 py-2.5">
            <p className="text-sm font-extrabold text-secondary">{agent.experienceYears}</p>
            <p className="mt-0.5 text-[10px] font-medium text-muted">
              {t("experienceLabel", { count: agent.experienceYears })}
            </p>
          </div>
          <div className="rounded-2xl bg-surface px-2 py-2.5">
            <p className="text-sm font-extrabold text-secondary">{agent.activeListingsCount}</p>
            <p className="mt-0.5 text-[10px] font-medium text-muted">
              {t("listingsLabel", { count: agent.activeListingsCount })}
            </p>
          </div>
        </div>

        <p className="mt-4 flex items-start gap-1.5 text-xs text-muted">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
          {agent.subcities.join(" · ")}
        </p>
        <p className="mt-1.5 text-[11px] text-muted">
          {t("licenseLabel")}: <span className="font-semibold text-slate-600">{agent.licenseNo}</span>
        </p>

        <div className="mt-auto flex gap-2 pt-5">
          <a
            href={`tel:${agent.phone}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-primary-dark"
          >
            <Phone className="h-3.5 w-3.5" /> {t("call")}
          </a>
          <a
            href={`https://wa.me/${phoneDigits}?text=${encodeURIComponent(
              "Hello, I found your profile on EthioEstate and would like to talk about a property."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center rounded-full border border-border px-4 py-2.5 text-xs font-bold text-secondary transition-colors hover:border-primary hover:text-primary"
          >
            {t("whatsapp")}
          </a>
        </div>
      </div>
    </article>
  )
}
