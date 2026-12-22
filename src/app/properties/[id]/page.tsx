"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { toast } from "sonner"
import {
  AlertTriangle,
  ArrowLeft,
  Bath,
  BedDouble,
  Building2,
  CalendarDays,
  Car,
  Check,
  CheckCircle2,
  Eye,
  Heart,
  Layers,
  Link2,
  MapPin,
  Maximize,
  MessageCircle,
  Phone,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { PropertyCard } from "@/components/ui/property-card"
import { PropertyMap } from "@/components/map/dynamic-map"
import { useTranslation } from "@/i18n-context"
import { useMarketplace } from "@/context/marketplace-context"
import { apiGet, apiSend } from "@/lib/api"
import { cn } from "@/lib/utils"
import { daysSince, formatEtb, formatEthiopianDate, formatUsd } from "@/lib/format"
import { PURPOSE_LABEL_KEYS, TIME_SLOTS } from "@/lib/constants"
import type { Property } from "@/lib/data-store"

const fieldClass =
  "w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-secondary outline-none placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20"

const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"

function SpecBox({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-white p-3.5">
      <Icon className="h-4 w-4 text-primary" />
      <p className="mt-2 text-sm font-extrabold text-secondary">{value}</p>
      <p className="text-[11px] font-medium text-muted">{label}</p>
    </div>
  )
}

export default function PropertyDetailsPage() {
  const { t, language } = useTranslation()
  const params = useParams()
  const rawId = params?.id
  const id = Array.isArray(rawId) ? rawId[0] : rawId || ""

  const { currency, formatPrice, token, user, isFavorite, toggleFavorite } = useMarketplace()

  const [property, setProperty] = useState<Property | null>(null)
  const [similar, setSimilar] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [activeImage, setActiveImage] = useState(0)
  const [copied, setCopied] = useState(false)

  const [contact, setContact] = useState({ name: "", email: "", phone: "" })
  const [inquiryMessage, setInquiryMessage] = useState("")
  const [inquiryBusy, setInquiryBusy] = useState(false)

  const [viewingDate, setViewingDate] = useState("")
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1])
  const [viewingType, setViewingType] = useState<"in-person" | "virtual-tour">("in-person")
  const [viewingBusy, setViewingBusy] = useState(false)
  const [viewingError, setViewingError] = useState("")
  const [appointmentSuccess, setAppointmentSuccess] = useState<{ date: string; timeSlot: string } | null>(null)

  const [calc, setCalc] = useState({ downPct: 20, months: 24, interest: 0 })

  const tomorrow = useMemo(() => {
    const d = new Date()
    d.setDate(d.getDate() + 1)
    return d.toISOString().slice(0, 10)
  }, [])

  const load = useCallback(async () => {
    if (!id) return
    setLoading(true)
    setNotFound(false)
    try {
      const data = await apiGet<{ property: Property }>(`/api/properties/${id}`)
      setProperty(data.property)
      setActiveImage(0)
      try {
        const query = new URLSearchParams({
          purpose: data.property.purpose,
          subcity: data.property.location.subcity,
          limit: "6",
        })
        const sim = await apiGet<{ properties: Property[] }>(`/api/properties?${query.toString()}`)
        setSimilar(sim.properties.filter((p) => p.id !== data.property.id).slice(0, 3))
      } catch {
        setSimilar([])
      }
    } catch {
      setNotFound(true)
      setProperty(null)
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

  const money = useCallback(
    (etb: number, usd: number) => (currency === "USD" ? formatUsd(usd) : formatEtb(etb)),
    [currency]
  )

  if (loading) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="h-5 w-28 animate-pulse rounded-full bg-slate-100" />
        <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px]">
          <div>
            <div className="aspect-[16/10] animate-pulse rounded-3xl bg-slate-100" />
            <div className="mt-5 h-8 w-2/3 animate-pulse rounded-full bg-slate-100" />
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="h-20 animate-pulse rounded-2xl bg-slate-100" />
              ))}
            </div>
          </div>
          <div className="h-[520px] animate-pulse rounded-3xl bg-slate-100" />
        </div>
      </main>
    )
  }

  if (notFound || !property) {
    return (
      <main className="mx-auto flex max-w-xl flex-col items-center gap-3 px-4 py-24 text-center sm:px-6">
        <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-amber-50 text-amber-600">
          <AlertTriangle className="h-6 w-6" />
        </span>
        <h1 className="text-2xl font-extrabold text-secondary">{t("propertyNotFound")}</h1>
        <p className="text-sm text-muted">{t("propertyNotFoundDesc")}</p>
        <Link
          href="/search"
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-primary-dark"
        >
          <ArrowLeft className="h-4 w-4" /> {t("backToSearch")}
        </Link>
      </main>
    )
  }

  const title = language === "am" && property.titleAm ? property.titleAm : property.title
  const description =
    language === "am" && property.descriptionAm ? property.descriptionAm : property.description
  const altTitle = language === "am" ? property.title : property.titleAm
  const altDescription = language === "am" ? property.descriptionAm : property.descriptionAm

  const purposeLabel = t(PURPOSE_LABEL_KEYS[property.purpose] || "forSale")
  const priceSuffix = property.purpose === "rent" ? ` ${t("perMonthShort")}` : ""
  const priceText =
    property.purpose === "off-plan"
      ? `${t("fromPrice")} ${formatPrice(property.priceEtb, property.priceUsd)}`
      : formatPrice(property.priceEtb, property.priceUsd, priceSuffix)

  const favorite = isFavorite(property.id)
  const ageDays = daysSince(property.createdAt)
  const isNew = property.status === "published" && ageDays <= 7
  const agent = property.agent

  const validateContact = () => {
    if (!contact.name.trim() || !contact.email.trim() || !contact.phone.trim()) {
      toast.error(t("requiredFields"))
      return false
    }
    return true
  }

  const submitInquiry = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!validateContact()) return
    if (!inquiryMessage.trim()) {
      toast.error(t("requiredFields"))
      return
    }
    setInquiryBusy(true)
    try {
      await apiSend(
        "/api/inquiries",
        "POST",
        {
          propertyId: property.id,
          name: contact.name.trim(),
          email: contact.email.trim(),
          phone: contact.phone.trim(),
          message: inquiryMessage.trim(),
        },
        token
      )
      toast.success(t("inquirySent"))
      setInquiryMessage("")
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("inquiryFailed"))
    } finally {
      setInquiryBusy(false)
    }
  }

  const submitViewing = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!validateContact()) return
    setViewingError("")
    const todayStr = new Date().toISOString().slice(0, 10)
    if (!viewingDate || viewingDate <= todayStr) {
      setViewingError(t("dateMustBeFuture"))
      return
    }
    setViewingBusy(true)
    try {
      await apiSend(
        "/api/appointments",
        "POST",
        {
          propertyId: property.id,
          name: contact.name.trim(),
          email: contact.email.trim(),
          phone: contact.phone.trim(),
          date: viewingDate,
          timeSlot,
          type: viewingType,
        },
        token
      )
      toast.success(t("viewingBooked"))
      setAppointmentSuccess({ date: viewingDate, timeSlot })
    } catch (err) {
      const message = err instanceof Error ? err.message : t("viewingFailed")
      setViewingError(message)
      toast.error(message)
    } finally {
      setViewingBusy(false)
    }
  }

  const share = async () => {
    const url = window.location.href
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({ title, url })
        return
      }
      await navigator.clipboard.writeText(url)
      setCopied(true)
      toast.success(t("linkCopied"))
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* share dismissed */
    }
  }

  /* installment / lease calculations */
  const basePrice = currency === "USD" ? property.priceUsd : property.priceEtb
  const downAmount = basePrice * (calc.downPct / 100)
  const principal = basePrice - downAmount
  const months = Math.max(1, Math.round(calc.months || 1))
  const monthlyRate = calc.interest / 100 / 12
  const monthlyPayment =
    monthlyRate === 0
      ? principal / months
      : (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months))
  const totalPayable = downAmount + monthlyPayment * months

  const whatsappHref = `https://wa.me/${agent.whatsapp}?text=${encodeURIComponent(
    `Hello ${agent.name}, I'm interested in "${property.title}" on EthioEstate.`
  )}`

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/search"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> {t("backToSearch")}
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={share}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-2 text-xs font-bold text-secondary transition-colors hover:border-primary hover:text-primary"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />} {t("share")}
          </button>
          <button
            type="button"
            onClick={() => toggleFavorite(property.id)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-colors",
              favorite
                ? "border-rose-200 bg-rose-50 text-rose-600"
                : "border-border bg-white text-secondary hover:border-primary hover:text-primary"
            )}
          >
            <Heart className={cn("h-3.5 w-3.5", favorite && "fill-current")} />
            {favorite ? t("removeFromFavorites") : t("saveToFavorites")}
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px]">
        {/* Left column */}
        <div>
          <div className="overflow-hidden rounded-3xl border border-border bg-slate-100 shadow-sm">
            <div className="relative aspect-[16/10]">
              <img
                src={property.images[activeImage] || property.images[0]}
                alt={title}
                className="h-full w-full object-cover"
              />
              <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm",
                    property.purpose === "rent"
                      ? "bg-sky-700"
                      : property.purpose === "off-plan"
                        ? "bg-accent text-secondary"
                        : "bg-primary"
                  )}
                >
                  {purposeLabel}
                </span>
                {property.cartaVerified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-primary shadow-sm">
                    <CheckCircle2 className="h-3.5 w-3.5" /> {t("cartaVerified")}
                  </span>
                )}
                {isNew && (
                  <span className="rounded-full bg-secondary px-3 py-1 text-[11px] font-bold text-white">
                    {t("badgeNew")}
                  </span>
                )}
              </div>
            </div>
            {property.images.length > 1 && (
              <div className="no-scrollbar flex gap-2 overflow-x-auto p-3">
                {property.images.map((image, index) => (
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
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h1 className="text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl">{title}</h1>
                {altTitle && altTitle !== title && (
                  <p className="mt-1 text-sm text-muted font-amharic">{altTitle}</p>
                )}
                <p className="mt-2 flex items-start gap-1.5 text-sm text-muted">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {property.location.address}, {property.location.neighborhood}, {property.location.subcity}
                </p>
              </div>
              <p className="text-2xl font-extrabold text-primary sm:text-3xl">{priceText}</p>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
              <span className="inline-flex items-center gap-1">
                <Eye className="h-3.5 w-3.5" /> {t("viewsLabel", { count: property.viewsCount })}
              </span>
              <span className="inline-flex items-center gap-1">
                <CalendarDays className="h-3.5 w-3.5" />
                {ageDays === 0 ? t("listedToday") : t("listedDaysAgo", { count: ageDays })}
              </span>
              <span>{formatEthiopianDate(property.createdAt, language)}</span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <SpecBox icon={BedDouble} label={t("bedrooms")} value={String(property.specs.bedrooms)} />
            <SpecBox icon={Bath} label={t("bathrooms")} value={String(property.specs.bathrooms)} />
            <SpecBox icon={Maximize} label={t("areaLabel")} value={`${property.specs.areaSqM} m²`} />
            {property.specs.floor !== undefined && (
              <SpecBox icon={Layers} label={t("floorLabel")} value={String(property.specs.floor)} />
            )}
            <SpecBox icon={Car} label={t("parking")} value={String(property.specs.parkingSpaces)} />
            <SpecBox icon={Building2} label={t("yearBuilt")} value={String(property.specs.yearBuilt)} />
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <section className="rounded-3xl border border-border bg-white p-6">
              <h2 className="text-lg font-bold text-secondary">{t("descriptionLabel")}</h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">{description}</p>
              {altDescription && altDescription !== description && (
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-500 font-amharic">
                  {altDescription}
                </p>
              )}
            </section>

            <section className="rounded-3xl border border-border bg-white p-6">
              <h2 className="text-lg font-bold text-secondary">{t("amenitiesLabel")}</h2>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {property.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-start gap-2 text-sm text-slate-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {amenity}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="mt-6 overflow-hidden rounded-3xl border border-border bg-white">
            <div className="flex items-center justify-between gap-3 p-5">
              <h2 className="text-lg font-bold text-secondary">{t("locationLabel")}</h2>
              <Link
                href="/map"
                className="text-xs font-bold text-primary transition-colors hover:underline"
              >
                {t("openInMap")}
              </Link>
            </div>
            <div className="h-[300px] px-3 pb-3">
              <PropertyMap
                properties={[property]}
                selectedId={property.id}
                center={[property.location.lat, property.location.lng]}
                zoom={14}
                className="h-full w-full"
              />
            </div>
          </section>

          <section className="mt-6 rounded-3xl border border-border bg-white p-6">
            {property.purpose === "rent" ? (
              <>
                <h2 className="text-lg font-bold text-secondary">{t("rentNoteTitle")}</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-primary-soft p-4">
                    <p className="text-xs font-semibold text-primary">{t("rentNoteMonthly")}</p>
                    <p className="mt-1 text-lg font-extrabold text-primary">
                      {formatPrice(property.priceEtb, property.priceUsd)}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-surface p-4">
                    <p className="text-xs font-semibold text-muted">{t("rentNoteYearly")}</p>
                    <p className="mt-1 text-lg font-extrabold text-secondary">
                      {formatPrice(property.priceEtb * 12, property.priceUsd * 12)}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <>
                <h2 className="text-lg font-bold text-secondary">{t("installmentTitle")}</h2>
                <p className="mt-1 text-sm text-muted">{t("installmentDesc")}</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <label className="block">
                    <span className={labelClass}>
                      {t("downPayment")} ({calc.downPct}%)
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={80}
                      step={5}
                      value={calc.downPct}
                      onChange={(e) => setCalc({ ...calc, downPct: Number(e.target.value) })}
                      className="w-full accent-teal-700"
                    />
                  </label>
                  <label className="block">
                    <span className={labelClass}>{t("monthsLabel")}</span>
                    <input
                      type="number"
                      min={1}
                      max={120}
                      value={calc.months}
                      onChange={(e) => setCalc({ ...calc, months: Number(e.target.value) })}
                      className={fieldClass}
                    />
                  </label>
                  <label className="block">
                    <span className={labelClass}>{t("interestLabel")}</span>
                    <input
                      type="number"
                      min={0}
                      max={30}
                      step={0.5}
                      value={calc.interest}
                      onChange={(e) => setCalc({ ...calc, interest: Number(e.target.value) })}
                      className={fieldClass}
                    />
                  </label>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-primary-soft p-4">
                    <p className="text-xs font-semibold text-primary">{t("monthlyPayment")}</p>
                    <p className="mt-1 text-lg font-extrabold text-primary">
                      {money(monthlyPayment, monthlyPayment)}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-surface p-4">
                    <p className="text-xs font-semibold text-muted">{t("downPayment")}</p>
                    <p className="mt-1 text-lg font-extrabold text-secondary">
                      {money(downAmount, downAmount)}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-surface p-4">
                    <p className="text-xs font-semibold text-muted">{t("totalPayable")}</p>
                    <p className="mt-1 text-lg font-extrabold text-secondary">
                      {money(totalPayable, totalPayable)}
                    </p>
                  </div>
                </div>
              </>
            )}
          </section>
        </div>

        {/* Right column */}
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-3xl border border-border bg-white p-5 shadow-card sm:p-6">
            <p className="text-2xl font-extrabold text-primary">{priceText}</p>
            <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-muted">
              {t("propertySpecs")}
            </p>

            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-surface p-3">
              <img
                src={agent.avatar || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80"}
                alt={agent.name}
                className="h-12 w-12 rounded-2xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-secondary">{agent.name}</p>
                <p className="truncate text-xs text-muted">{agent.agency}</p>
                {agent.licenseNo && (
                  <p className="truncate text-[11px] text-muted">
                    {t("licenseLabel")}: {agent.licenseNo}
                  </p>
                )}
              </div>
              {agent.verified && <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <a
                href={`tel:${agent.phone}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary-dark"
              >
                <Phone className="h-4 w-4" /> {t("call")}
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-bold text-secondary transition-colors hover:border-primary hover:text-primary"
              >
                <MessageCircle className="h-4 w-4" /> {t("whatsapp")}
              </a>
            </div>

            <div className="mt-5 border-t border-dashed border-border pt-5">
              <div className="grid gap-2.5">
                <input
                  value={contact.name}
                  onChange={(e) => setContact({ ...contact, name: e.target.value })}
                  placeholder={t("yourName")}
                  aria-label={t("yourName")}
                  className={fieldClass}
                />
                <div className="grid grid-cols-1 gap-2.5">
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
                </div>
              </div>
            </div>

            <form onSubmit={submitInquiry} className="mt-4">
              <h2 className="text-sm font-bold text-secondary">{t("inquireTitle")}</h2>
              <p className="mt-0.5 text-xs text-muted">{t("inquireDesc")}</p>
              <textarea
                rows={3}
                value={inquiryMessage}
                onChange={(e) => setInquiryMessage(e.target.value)}
                placeholder={t("messagePlaceholder")}
                aria-label={t("yourMessage")}
                className={cn(fieldClass, "mt-2.5 resize-none")}
              />
              <button
                type="submit"
                disabled={inquiryBusy}
                className="mt-2.5 w-full rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary-dark disabled:opacity-60"
              >
                {inquiryBusy ? t("saving") : t("sendInquiry")}
              </button>
            </form>

            <form onSubmit={submitViewing} className="mt-5 border-t border-dashed border-border pt-5">
              <h2 className="text-sm font-bold text-secondary">{t("scheduleTitle")}</h2>
              <p className="mt-0.5 text-xs text-muted">{t("scheduleDesc")}</p>
              <label className="mt-2.5 block">
                <span className={labelClass}>{t("viewingDate")}</span>
                <input
                  type="date"
                  min={tomorrow}
                  value={viewingDate}
                  onChange={(e) => setViewingDate(e.target.value)}
                  className={fieldClass}
                />
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                <label className="block">
                  <span className={labelClass}>{t("timeSlot")}</span>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className={fieldClass}
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className={labelClass}>{t("viewingType")}</span>
                  <select
                    value={viewingType}
                    onChange={(e) => setViewingType(e.target.value as "in-person" | "virtual-tour")}
                    className={fieldClass}
                  >
                    <option value="in-person">{t("inPerson")}</option>
                    <option value="virtual-tour">{t("virtualTour")}</option>
                  </select>
                </label>
              </div>
              {viewingError && <p className="mt-2 text-xs font-semibold text-red-600">{viewingError}</p>}
              <button
                type="submit"
                disabled={viewingBusy}
                className="mt-3 w-full rounded-full bg-secondary px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-secondary-light disabled:opacity-60"
              >
                {viewingBusy ? t("saving") : t("bookViewing")}
              </button>
              {appointmentSuccess && (
                <div className="mt-3 rounded-2xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
                  <p className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" /> {t("viewingBooked")}
                  </p>
                  <p className="mt-1 text-emerald-700">
                    {appointmentSuccess.date} · {appointmentSuccess.timeSlot} ·{" "}
                    {formatEthiopianDate(appointmentSuccess.date, language)}
                  </p>
                </div>
              )}
            </form>
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-extrabold tracking-tight text-secondary">{t("nearbyTitle")}</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((item) => (
              <PropertyCard key={item.id} property={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
