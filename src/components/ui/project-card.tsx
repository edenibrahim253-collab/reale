"use client"

import Link from "next/link"
import { ArrowRight, MapPin } from "lucide-react"
import type { DeveloperProject } from "@/lib/data-store"
import { useMarketplace } from "@/context/marketplace-context"
import { useTranslation } from "@/i18n-context"

export function ProjectCard({ project }: { project: DeveloperProject }) {
  const { t } = useTranslation()
  const { formatPrice } = useMarketplace()

  return (
    <Link
      href={`/off-plan/${project.id}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
        <img
          src={project.images[0]}
          alt={project.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-secondary">
          {t("offPlanBadge")}
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-secondary">
          {project.developerName}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-bold text-secondary transition-colors group-hover:text-primary">
          {project.name}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-muted">
          <MapPin className="h-3.5 w-3.5 text-primary" />
          {project.neighborhood}, {project.subcity}
        </p>

        <div className="mt-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
            <span>{t("completionLabel")}</span>
            <span className="text-primary">{project.completionPercentage}%</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${Math.min(100, Math.max(0, project.completionPercentage))}%` }}
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="rounded-full bg-primary-soft px-2.5 py-1 font-semibold text-primary">
            {t("unitsAvailableLabel", { available: project.availableUnits, total: project.totalUnits })}
          </span>
          <span className="text-muted">{project.handoverDate}</span>
        </div>

        <div className="mt-4 flex items-end justify-between gap-2 border-t border-dashed border-border pt-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
              {t("startingPriceLabel")}
            </p>
            <p className="text-lg font-extrabold text-secondary">
              {formatPrice(project.startingPriceEtb, project.startingPriceUsd)}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-primary">
            {t("viewProject")} <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  )
}
