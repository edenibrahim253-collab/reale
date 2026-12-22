"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { toast } from "sonner"
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  CheckCircle2,
  Clock,
  Layers,
  MapPin,
  Percent,
} from "lucide-react"
import { useTranslation } from "@/i18n-context"
import { useMarketplace } from "@/context/marketplace-context"
import { apiGet, apiSend } from "@/lib/api"
import { cn } from "@/lib/utils"
import { formatEtb, formatUsd } from "@/lib/format"
import { EXCHANGE_RATE_ETB_PER_USD } from "@/lib/constants"
import type { DeveloperProject } from "@/lib/data-store"

const fieldClass =
  "w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-secondary outline-none placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"

const UNIT_STATUS_STYLES: Record<string, string> = {
  available: "bg-emerald-50 text-emerald-700",
  reserved: "bg-amber-50 text-amber-700",
  sold: "bg-slate-100 text-slate-500",
}
const UNIT_STATUS_KEYS: Record<string, string> = {
  available: "unitAvailable",
  reserved: "unitReserved",
  sold: "unitSold",
}

export default function ProjectDetailsPage() {
  const { t } = useTranslation()
  const params = useParams()
  const rawId = params?.id
  const id = Array.isArray(rawId) ? rawId[0] : rawId || ""
  const { currency, formatPrice, token, user } = useMarketplace()

  const [project, setProject] = useState<DeveloperProject | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [activeImage, setActiveImage] = useState(0)

  const [contact, setContact] = useState({ name: "", email: "", phone: "" })
  const [message, setMessage] = useState("")
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)

  const money = useCallback(
    (etb: number, usd: number) => (currency === "USD" ? formatUsd(usd) : formatEtb(etb)),
    [currency]
  )

  const load = useCallback(async () => {
    if (!id) return
    setLoading(true)
    setNotFound(false)
    try {
      const data = await apiGet<{ project: DeveloperProject }>(`/api/projects/${id}`)
      setProject(data.project)
      setActiveImage(0)
    } catch {
      setNotFound(true)
      setProject(null)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    load()
  }, [load])

  useEffect(() => {
    if (!user) return
    setContact((prev) => ({
      name: prev.name || user.name,
      email: prev.email || user.email,
      phone: prev.phone || user.phone,
    }))
  }, [user])

  const submitInquiry = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!project) return
    if (!contact.name.trim() || !contact.email.trim() || !contact.phone.trim() || !message.trim()) {
      toast.error(t("requiredFields"))
      return
    }
    setBusy(true)
    try {
      await apiSend(
        "/api/inquiries",
        "POST",
        {
          projectId: project.id,
          name: contact.name.trim(),
          email: contact.email.trim(),
          phone: contact.phone.trim(),
          message: message.trim(),
        },
        token
      )
      toast.success(t("projectInquirySent"))
      setSent(true)
      setMessage("")
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("inquiryFailed"))
    } finally {
      setBusy(false)
    }
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="h-5 w-28 animate-pulse rounded-full bg-slate-100" />
        <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="aspect-[16/10] animate-pulse rounded-3xl bg-slate-100" />
          <div className="h-[440px] animate-pulse rounded-3xl bg-slate-100" />
        </div>
      </main>
    )
  }

  if (notFound || !project) {
    return (
      <main className="mx-auto flex max-w-xl flex-col items-center gap-3 px-4 py-24 text-center sm:px-6">
        <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-amber-50 text-amber-600">
          <AlertTriangle className="h-6 w-6" />
        </span>
        <h1 className="text-2xl font-extrabold text-secondary">{t("projectNotFound")}</h1>
        <Link
          href="/off-plan"
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-primary-dark"
        >
          <ArrowLeft className="h-4 w-4" /> {t("navOffPlan")}
        </Link>
      </main>
    )
  }

  const startEtb = project.startingPriceEtb
  const startUsd = project.startingPriceUsd
  const units = project.units || []
  const whatsappNumber = "251911000000"

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <Link
        href="/off-plan"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" /> {t("navOffPlan")}
      </Link>

      <div className="mt-4 grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div>
          <div className="overflow-hidden rounded-3xl border border-border bg-slate-100 shadow-sm">
            <div className="relative aspect-[16/10]">
              <img
                src={project.images[activeImage] || project.images[0]}
                alt={project.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-accent px-3 py-1 text-[11px] font-bold text-secondary shadow-sm">
                  {t("offPlanBadge")}
                </span>
                {project.virtualTourAvailable && (
                  <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-primary shadow-sm">
                    {t("tourAvailable")}
                  </span>
                )}
              </div>
            </div>
            {project.images.length > 1 && (
              <div className="no-scrollbar flex gap-2 overflow-x-auto p-3">
                {project.images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    className={cn(
                      "h-16 w-24 shrink-0 overflow-hidden rounded-2xl border-2 transition-all",
                      index === activeImage ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"
                    )}
                    aria-label={`${t("galleryTitle")} ${index + 1}`}
                  >
                    <img src={image} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mt-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
              {project.developerName}
            </p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl">
              {project.name}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
              <MapPin className="h-4 w-4 text-primary" /> {project.neighborhood}, {project.subcity}, Addis Ababa
            </p>
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-600">
              {project.description}
            </p>
          </div>

          {/* Blocks */}
          <section className="mt-8 overflow-hidden rounded-3xl border border-border bg-white">
            <div className="flex items-center gap-2 border-b border-border p-5">
              <Layers className="h-4 w-4 text-primary" />
              <h2 className="text-lg font-bold text-secondary">{t("blocksTitle")}</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-surface text-xs font-bold uppercase tracking-wide text-muted">
                  <tr>
                    <th className="px-5 py-3">{t("blockName")}</th>
                    <th className="px-5 py-3">{t("floorsLabel")}</th>
                    <th className="px-5 py-3">{t("unitTypesLabel")}</th>
                    <th className="px-5 py-3">{t("constructionStatusLabel")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {project.blocks.map((block) => (
                    <tr key={block.name}>
                      <td className="px-5 py-3 font-semibold text-secondary">{block.name}</td>
                      <td className="px-5 py-3 text-slate-600">{block.floors}</td>
                      <td className="px-5 py-3 text-slate-600">{block.unitTypes}</td>
                      <td className="px-5 py-3">
                        <span className="rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-bold text-primary">
                          {block.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Unit inventory */}
          {units.length > 0 && (
            <section className="mt-6 overflow-hidden rounded-3xl border border-border bg-white">
              <div className="flex items-center gap-2 border-b border-border p-5">
                <Building2 className="h-4 w-4 text-primary" />
                <h2 className="text-lg font-bold text-secondary">{t("inventoryTitle")}</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="bg-surface text-xs font-bold uppercase tracking-wide text-muted">
                    <tr>
                      <th className="px-5 py-3">{t("unitColumn")}</th>
                      <th className="px-5 py-3">{t("blockColumn")}</th>
                      <th className="px-5 py-3">{t("typeColumn")}</th>
                      <th className="px-5 py-3">{t("areaColumn")}</th>
                      <th className="px-5 py-3">{t("priceColumn")}</th>
                      <th className="px-5 py-3">{t("statusColumn")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {units.map((unit) => (
                      <tr key={unit.id}>
                        <td className="px-5 py-3 font-bold text-secondary">{unit.id}</td>
                        <td className="px-5 py-3 text-slate-600">{unit.block}</td>
                        <td className="px-5 py-3 text-slate-600">{unit.type}</td>
                        <td className="px-5 py-3 text-slate-600">{unit.areaSqM} m²</td>
                        <td className="px-5 py-3 font-semibold text-secondary">
                          {formatPrice(unit.priceEtb, Math.round(unit.priceEtb / EXCHANGE_RATE_ETB_PER_USD))}
                        </td>
                        <td className="px-5 py-3">
                          <span
                            className={cn(
                              "rounded-full px-2.5 py-1 text-[11px] font-bold",
                              UNIT_STATUS_STYLES[unit.status]
                            )}
                          >
                            {t(UNIT_STATUS_KEYS[unit.status])}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Installment plan */}
          <section className="mt-6 overflow-hidden rounded-3xl border border-border bg-white">
            <div className="flex items-center gap-2 border-b border-border p-5">
              <Percent className="h-4 w-4 text-primary" />
              <h2 className="text-lg font-bold text-secondary">{t("installmentPlanTitle")}</h2>
              <span className="ml-auto text-xs text-muted">
                {t("startingPriceLabel")}: {formatPrice(startEtb, startUsd)}
              </span>
            </div>
            <div className="divide-y divide-border">
              {project.installmentPlan.map((step, index) => {
                const amountEtb = Math.round((startEtb * step.percentage) / 100)
                const amountUsd = Math.round((startUsd * step.percentage) / 100)
                return (
                  <div key={`${step.milestone}-${index}`} className="flex flex-wrap items-center gap-3 px-5 py-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-extrabold text-primary">
                      {step.percentage}%
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-secondary">{step.milestone}</p>
                      <p className="text-xs text-muted">{step.dueDescription}</p>
                    </div>
                    <p className="text-sm font-extrabold text-primary">
                      {money(amountEtb, amountUsd)}
                    </p>
                  </div>
                )
              })}
            </div>
          </section>
        </div>

        {/* Right column */}
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-3xl border border-border bg-white p-5 shadow-card sm:p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                {t("startingPriceLabel")}
              </p>
              <p className="mt-1 text-2xl font-extrabold text-primary">{formatPrice(startEtb, startUsd)}</p>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                <span>{t("completionLabel")}</span>
                <span className="text-primary">{project.completionPercentage}%</span>
              </div>
              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${Math.min(100, Math.max(0, project.completionPercentage))}%` }}
                />
              </div>
            </div>

            <div className="mt-4 grid gap-2.5 text-sm">
              <div className="flex items-center gap-2 rounded-2xl bg-surface px-3.5 py-3">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                    {t("handoverLabel")}
                  </p>
                  <p className="text-sm font-bold text-secondary">{project.handoverDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-2xl bg-surface px-3.5 py-3">
                <Building2 className="h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                    {t("developerLabel")}
                  </p>
                  <p className="text-sm font-bold text-secondary">{project.developerName}</p>
                </div>
              </div>
              <div className="rounded-2xl bg-primary-soft px-3.5 py-3 text-sm font-bold text-primary">
                {t("unitsAvailableLabel", { available: project.availableUnits, total: project.totalUnits })}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  `Hello, I'm interested in ${project.name} on EthioEstate.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-border px-4 py-2.5 text-xs font-bold text-secondary transition-colors hover:border-primary hover:text-primary"
              >
                {t("whatsapp")}
              </a>
              <Link
                href="#project-inquiry"
                className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-primary-dark"
              >
                {t("sendInquiry")}
              </Link>
            </div>

            <form id="project-inquiry" onSubmit={submitInquiry} className="mt-5 border-t border-dashed border-border pt-5">
              <h2 className="text-sm font-bold text-secondary">{t("projectInquiryTitle")}</h2>
              <p className="mt-0.5 text-xs text-muted">{t("projectInquiryDesc")}</p>
              <div className="mt-3 grid gap-2.5">
                <input
                  value={contact.name}
                  onChange={(e) => setContact({ ...contact, name: e.target.value })}
                  placeholder={t("yourName")}
                  aria-label={t("yourName")}
                  className={fieldClass}
                />
                <input
                  type="email"
                  value={contact.email}
                  onChange={(e) => setContact({ ...contact, email: e.target.value })}
                  placeholder={t("yourEmail")}
                  aria-label={t("yourEmail")}
                  className={fieldClass}
                />
                <input
                  value={contact.phone}
                  onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                  placeholder={t("yourPhone")}
                  aria-label={t("yourPhone")}
                  className={fieldClass}
                />
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t("messagePlaceholder")}
                  aria-label={t("yourMessage")}
                  className={cn(fieldClass, "resize-none")}
                />
              </div>
              {sent && (
                <p className="mt-3 flex items-center gap-1.5 rounded-2xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" /> {t("projectInquirySent")}
                </p>
              )}
              <button
                type="submit"
                disabled={busy}
                className="mt-3 w-full rounded-full bg-secondary px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-secondary-light disabled:opacity-60"
              >
                {busy ? t("saving") : t("sendInquiry")}
              </button>
            </form>
          </div>
        </aside>
      </div>
    </main>
  )
}
