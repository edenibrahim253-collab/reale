"use client"

import Link from "next/link"
import { Bath, BedDouble, CheckCircle2, Heart, MapPin, Maximize } from "lucide-react"
import type { Property } from "@/lib/data-store"
import { useMarketplace } from "@/context/marketplace-context"
import { useTranslation } from "@/i18n-context"
import { cn } from "@/lib/utils"
import { daysSince } from "@/lib/format"
import { PURPOSE_LABEL_KEYS } from "@/lib/constants"

const AGENT_FALLBACK_AVATAR =
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80"

export function PropertyCard({ property, compact = false }: { property: Property; compact?: boolean }) {
  const { t, language } = useTranslation()
  const { formatPrice, isFavorite, toggleFavorite } = useMarketplace()

  const favorite = isFavorite(property.id)
  const title = language === "am" && property.titleAm ? property.titleAm : property.title
  const purposeLabel = t(PURPOSE_LABEL_KEYS[property.purpose] || "forSale")
  const priceSuffix = property.purpose === "rent" ? ` ${t("perMonthShort")}` : ""
  const priceText =
    property.purpose === "off-plan"
      ? `${t("fromPrice")} ${formatPrice(property.priceEtb, property.priceUsd)}`
      : formatPrice(property.priceEtb, property.priceUsd, priceSuffix)
  const isNew = property.status === "published" && daysSince(property.createdAt) <= 7

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card">
      <Link
        href={`/properties/${property.id}`}
        className="relative block aspect-[16/11] overflow-hidden bg-slate-100"
        aria-label={title}
      >
        <img
          src={property.images[0]}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 flex flex-wrap gap-1.5 p-3">
          <span
            className={cn(
              "rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm",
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
            <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-primary shadow-sm">
              <CheckCircle2 className="h-3 w-3" /> {t("cartaVerified")}
            </span>
          )}
          {isNew && (
            <span className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-bold text-white">
              {t("badgeNew")}
            </span>
          )}
        </div>
      </Link>

      <button
        type="button"
        onClick={() => toggleFavorite(property.id)}
        aria-label={favorite ? t("removeFromFavorites") : t("saveToFavorites")}
        className={cn(
          "absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full shadow-soft transition-all",
          favorite ? "bg-rose-500 text-white" : "bg-white/95 text-slate-600 hover:text-rose-500"
        )}
      >
        <Heart className={cn("h-4 w-4", favorite && "fill-current")} />
      </button>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-lg font-extrabold tracking-tight text-secondary">{priceText}</p>
        <Link
          href={`/properties/${property.id}`}
          className="mt-1.5 line-clamp-2 text-sm font-semibold leading-snug text-secondary transition-colors hover:text-primary"
        >
          {title}
        </Link>
        <p className="mt-1.5 flex items-center gap-1 text-xs text-muted">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
          {property.location.neighborhood}, {property.location.subcity}
        </p>

        <div className="mt-3 flex items-center gap-3 border-t border-dashed border-border pt-3 text-xs font-medium text-slate-600 sm:gap-4">
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 text-primary" /> {property.specs.bedrooms} {t("beds")}
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="h-4 w-4 text-primary" /> {property.specs.bathrooms} {t("baths")}
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize className="h-4 w-4 text-primary" /> {property.specs.areaSqM} m²
          </span>
        </div>

        {!compact && (
          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <img
                src={property.agent.avatar || AGENT_FALLBACK_AVATAR}
                alt={property.agent.name}
                loading="lazy"
                className="h-7 w-7 rounded-full object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-secondary">{property.agent.name}</p>
                <p className="truncate text-[11px] text-muted">{property.agent.agency}</p>
              </div>
            </div>
            {property.agent.verified && <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />}
          </div>
        )}

        {compact && (
          <Link
            href={`/properties/${property.id}`}
            className="mt-3 inline-flex items-center justify-center rounded-full bg-primary-soft px-4 py-2 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            {t("viewDetails")}
          </Link>
        )}
      </div>
    </article>
  )
}
