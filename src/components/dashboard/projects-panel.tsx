"use client"

import { useState } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { ArrowRight, Check, Plus, X } from "lucide-react"
import { useTranslation } from "@/i18n-context"
import { useMarketplace } from "@/context/marketplace-context"
import { apiSend } from "@/lib/api"
import { cn } from "@/lib/utils"
import { STOCK_IMAGES, SUBCITIES } from "@/lib/constants"
import type { DeveloperProject } from "@/lib/data-store"

const inputClass =
  "w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-secondary outline-none placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"

export function ProjectsPanel({
  projects,
  developerName,
  onChanged,
}: {
  projects: DeveloperProject[]
  developerName: string
  onChanged: () => void
}) {
  const { t } = useTranslation()
  const { token } = useMarketplace()
  const [showForm, setShowForm] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  const [name, setName] = useState("")
  const [devName, setDevName] = useState(developerName)
  const [subcity, setSubcity] = useState(SUBCITIES[0])
  const [neighborhood, setNeighborhood] = useState("")
  const [completion, setCompletion] = useState("10")
  const [handover, setHandover] = useState("")
  const [totalUnits, setTotalUnits] = useState("100")
  const [availableUnits, setAvailableUnits] = useState("100")
  const [priceEtb, setPriceEtb] = useState("")
  const [priceUsd, setPriceUsd] = useState("")
  const [description, setDescription] = useState("")
  const [images, setImages] = useState<string[]>([])
  const [tour, setTour] = useState(false)

  const toggleImage = (url: string) =>
    setImages((prev) => (prev.includes(url) ? prev.filter((item) => item !== url) : [...prev, url]))

  const create = async (event: React.FormEvent) => {
    event.preventDefault()
    setError("")
    if (
      name.trim().length < 4 ||
      description.trim().length < 20 ||
      !Number(priceEtb) ||
      !Number(priceUsd) ||
      images.length === 0 ||
      !neighborhood.trim() ||
      !handover.trim()
    ) {
      setError(t("projectSaveFailed"))
      return
    }
    setBusy(true)
    try {
      await apiSend(
        "/api/projects",
        "POST",
        {
          name: name.trim(),
          developerName: devName.trim() || developerName,
          subcity,
          neighborhood: neighborhood.trim(),
          completionPercentage: Number(completion) || 0,
          handoverDate: handover.trim(),
          totalUnits: Number(totalUnits) || 1,
          availableUnits: Number(availableUnits) || 0,
          startingPriceEtb: Number(priceEtb),
          startingPriceUsd: Number(priceUsd),
          description: description.trim(),
          images,
          virtualTourAvailable: tour,
        },
        token
      )
      toast.success(t("projectSaved"))
      setShowForm(false)
      setName("")
      setNeighborhood("")
      setHandover("")
      setPriceEtb("")
      setPriceUsd("")
      setDescription("")
      setImages([])
      setTour(false)
      onChanged()
    } catch (err) {
      const message = err instanceof Error ? err.message : t("projectSaveFailed")
      setError(message)
      toast.error(message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-secondary">{t("tabProjects")}</h2>
        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-primary-dark"
        >
          {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />} {t("newProject")}
        </button>
      </div>

      {showForm && (
        <form onSubmit={create} className="rounded-3xl border border-border bg-white p-5 shadow-card sm:p-6">
          {error && (
            <p className="mb-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
              {error}
            </p>
          )}
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className={labelClass}>{t("projectName")}</span>
              <input value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>{t("projectDeveloper")}</span>
              <input value={devName} onChange={(e) => setDevName(e.target.value)} className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>{t("formSubcity")}</span>
              <select value={subcity} onChange={(e) => setSubcity(e.target.value)} className={inputClass}>
                {SUBCITIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className={labelClass}>{t("formNeighborhood")}</span>
              <input value={neighborhood} onChange={(e) => setNeighborhood(e.target.value)} className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>{t("projectCompletion")}</span>
              <input type="number" min={0} max={100} value={completion} onChange={(e) => setCompletion(e.target.value)} className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>{t("projectHandover")}</span>
              <input value={handover} onChange={(e) => setHandover(e.target.value)} className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>{t("projectTotalUnits")}</span>
              <input type="number" min={1} value={totalUnits} onChange={(e) => setTotalUnits(e.target.value)} className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>{t("projectAvailableUnits")}</span>
              <input type="number" min={0} value={availableUnits} onChange={(e) => setAvailableUnits(e.target.value)} className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>{t("projectPriceEtb")}</span>
              <input type="number" min={0} value={priceEtb} onChange={(e) => setPriceEtb(e.target.value)} className={inputClass} />
            </label>
            <label className="block">
              <span className={labelClass}>{t("projectPriceUsd")}</span>
              <input type="number" min={0} value={priceUsd} onChange={(e) => setPriceUsd(e.target.value)} className={inputClass} />
            </label>
            <label className="block md:col-span-2">
              <span className={labelClass}>{t("projectDescription")}</span>
              <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className={cn(inputClass, "resize-none")} />
            </label>
          </div>

          <div className="mt-4">
            <span className={labelClass}>{t("formImages")}</span>
            <div className="mt-2 grid grid-cols-4 gap-2 md:grid-cols-8">
              {STOCK_IMAGES.map((image) => {
                const selected = images.includes(image.url)
                return (
                  <button
                    key={image.url}
                    type="button"
                    onClick={() => toggleImage(image.url)}
                    className={cn(
                      "relative aspect-[4/3] overflow-hidden rounded-xl border-2 transition-all",
                      selected ? "border-primary" : "border-transparent opacity-75 hover:opacity-100"
                    )}
                    aria-label={image.label}
                  >
                    <img src={image.url} alt={image.label} className="h-full w-full object-cover" loading="lazy" />
                    {selected && (
                      <span className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          <label className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-600">
            <input type="checkbox" checked={tour} onChange={(e) => setTour(e.target.checked)} className="h-4 w-4 accent-teal-700" />
            {t("tourAvailable")}
          </label>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={busy}
              className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary-dark disabled:opacity-60"
            >
              {busy ? t("saving") : t("saveListing")}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-full border border-border px-5 py-2.5 text-sm font-bold text-secondary transition-colors hover:border-primary hover:text-primary"
            >
              {t("cancel")}
            </button>
          </div>
        </form>
      )}

      {projects.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-border bg-surface p-8 text-center text-sm text-muted">
          {t("noProjectListings")}
        </p>
      ) : (
        <div className="space-y-4">
          {projects.map((project) => (
            <ProjectProgressRow key={project.id} project={project} onChanged={onChanged} />
          ))}
        </div>
      )}
    </div>
  )
}

function ProjectProgressRow({
  project,
  onChanged,
}: {
  project: DeveloperProject
  onChanged: () => void
}) {
  const { t } = useTranslation()
  const { token, formatPrice } = useMarketplace()
  const [completion, setCompletion] = useState(String(project.completionPercentage))
  const [available, setAvailable] = useState(String(project.availableUnits))
  const [busy, setBusy] = useState(false)

  const update = async (event: React.FormEvent) => {
    event.preventDefault()
    setBusy(true)
    try {
      await apiSend(
        `/api/projects/${project.id}`,
        "PATCH",
        { completionPercentage: Number(completion), availableUnits: Number(available) },
        token
      )
      toast.success(t("progressUpdated"))
      onChanged()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("projectSaveFailed"))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="rounded-3xl border border-border bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <img
          src={project.images[0]}
          alt={project.name}
          className="h-24 w-full rounded-2xl object-cover sm:w-36"
        />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wide text-primary">{project.developerName}</p>
          <h3 className="text-base font-bold text-secondary">{project.name}</h3>
          <p className="text-xs text-muted">
            {project.neighborhood}, {project.subcity} · {project.handoverDate}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-primary-soft px-2.5 py-1 font-bold text-primary">
              {project.completionPercentage}%
            </span>
            <span className="rounded-full bg-surface px-2.5 py-1 font-semibold text-slate-600">
              {t("unitsAvailableLabel", { available: project.availableUnits, total: project.totalUnits })}
            </span>
            <span className="font-extrabold text-secondary">
              {formatPrice(project.startingPriceEtb, project.startingPriceUsd)}
            </span>
          </div>
        </div>
        <Link
          href={`/off-plan/${project.id}`}
          className="inline-flex items-center gap-1.5 self-start rounded-full border border-border px-4 py-2 text-xs font-bold text-secondary transition-colors hover:border-primary hover:text-primary"
        >
          {t("viewProject")} <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <form onSubmit={update} className="mt-4 flex flex-wrap items-end gap-3 border-t border-dashed border-border pt-4">
        <label className="block w-36">
          <span className={labelClass}>{t("projectCompletion")}</span>
          <input
            type="number"
            min={0}
            max={100}
            value={completion}
            onChange={(e) => setCompletion(e.target.value)}
            className={inputClass}
          />
        </label>
        <label className="block w-36">
          <span className={labelClass}>{t("projectAvailableUnits")}</span>
          <input
            type="number"
            min={0}
            value={available}
            onChange={(e) => setAvailable(e.target.value)}
            className={inputClass}
          />
        </label>
        <button
          type="submit"
          disabled={busy}
          className="rounded-full bg-secondary px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-secondary-light disabled:opacity-60"
        >
          {busy ? t("saving") : t("updateProgress")}
        </button>
      </form>
    </div>
  )
}
