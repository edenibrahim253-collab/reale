"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Check, LocateFixed, X } from "lucide-react"
import { PropertyMap } from "@/components/map/dynamic-map"
import { useTranslation } from "@/i18n-context"
import { useMarketplace } from "@/context/marketplace-context"
import { apiSend } from "@/lib/api"
import { cn } from "@/lib/utils"
import {
  PROPERTY_TYPE_VALUES,
  STOCK_IMAGES,
  SUBCITIES,
  TYPE_LABEL_KEYS,
} from "@/lib/constants"
import type { Property } from "@/lib/data-store"

const inputClass =
  "w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-secondary outline-none placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"

interface ListingFormProps {
  initial?: Property | null
  onSaved: () => void
  onCancel: () => void
}

export function ListingForm({ initial, onSaved, onCancel }: ListingFormProps) {
  const { t } = useTranslation()
  const { token } = useMarketplace()

  const [title, setTitle] = useState(initial?.title || "")
  const [titleAm, setTitleAm] = useState(initial?.titleAm || "")
  const [description, setDescription] = useState(initial?.description || "")
  const [descriptionAm, setDescriptionAm] = useState(initial?.descriptionAm || "")
  const [purpose, setPurpose] = useState<"sale" | "rent" | "off-plan">(initial?.purpose || "sale")
  const [propertyType, setPropertyType] = useState(initial?.propertyType || "apartment")
  const [priceEtb, setPriceEtb] = useState(initial ? String(initial.priceEtb) : "")
  const [priceUsd, setPriceUsd] = useState(initial ? String(initial.priceUsd) : "")
  const [city, setCity] = useState(initial?.location.city || "Addis Ababa")
  const [subcity, setSubcity] = useState(initial?.location.subcity || "Bole")
  const [neighborhood, setNeighborhood] = useState(initial?.location.neighborhood || "")
  const [address, setAddress] = useState(initial?.location.address || "")
  const [lat, setLat] = useState(initial ? initial.location.lat : 9.005)
  const [lng, setLng] = useState(initial ? initial.location.lng : 38.78)
  const [bedrooms, setBedrooms] = useState(initial ? String(initial.specs.bedrooms) : "2")
  const [bathrooms, setBathrooms] = useState(initial ? String(initial.specs.bathrooms) : "2")
  const [areaSqM, setAreaSqM] = useState(initial ? String(initial.specs.areaSqM) : "")
  const [parkingSpaces, setParkingSpaces] = useState(initial ? String(initial.specs.parkingSpaces) : "1")
  const [yearBuilt, setYearBuilt] = useState(initial ? String(initial.specs.yearBuilt) : String(new Date().getFullYear()))
  const [floor, setFloor] = useState(initial?.specs.floor !== undefined ? String(initial.specs.floor) : "")
  const [amenities, setAmenities] = useState(initial ? initial.amenities.join(", ") : "")
  const [images, setImages] = useState<string[]>(initial ? initial.images : [])
  const [customImage, setCustomImage] = useState("")
  const [cartaId, setCartaId] = useState(initial?.cartaId || "")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  const toggleImage = (url: string) => {
    setImages((prev) => (prev.includes(url) ? prev.filter((item) => item !== url) : [...prev, url]))
  }

  const addCustomImage = () => {
    const url = customImage.trim()
    if (!url) return
    try {
      const parsed = new URL(url)
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") throw new Error("invalid")
    } catch {
      setError(t("requiredError"))
      return
    }
    if (!images.includes(url)) setImages((prev) => [...prev, url])
    setCustomImage("")
    setError("")
  }

  const useGps = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      toast.error(t("formGpsFailed"))
      return
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLat(Number(position.coords.latitude.toFixed(6)))
        setLng(Number(position.coords.longitude.toFixed(6)))
      },
      () => toast.error(t("formGpsFailed"))
    )
  }

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError("")

    const priceEtbNum = Number(priceEtb)
    const priceUsdNum = Number(priceUsd)
    const areaNum = Number(areaSqM)

    if (
      !title.trim() ||
      description.trim().length < 20 ||
      !priceEtbNum ||
      !priceUsdNum ||
      !areaNum ||
      images.length === 0 ||
      !neighborhood.trim() ||
      !address.trim()
    ) {
      setError(t("requiredError"))
      return
    }

    const payload = {
      title: title.trim(),
      titleAm: titleAm.trim() || undefined,
      description: description.trim(),
      descriptionAm: descriptionAm.trim() || undefined,
      purpose,
      propertyType,
      priceEtb: priceEtbNum,
      priceUsd: priceUsdNum,
      rentFrequency: purpose === "rent" ? "month" : undefined,
      location: {
        city: city.trim() || "Addis Ababa",
        subcity,
        neighborhood: neighborhood.trim(),
        address: address.trim(),
        lat: Number(lat),
        lng: Number(lng),
      },
      specs: {
        bedrooms: Number(bedrooms) || 0,
        bathrooms: Number(bathrooms) || 0,
        areaSqM: areaNum,
        parkingSpaces: Number(parkingSpaces) || 0,
        yearBuilt: Number(yearBuilt) || new Date().getFullYear(),
        floor: floor === "" ? undefined : Number(floor),
      },
      amenities: amenities
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      images,
      cartaId: cartaId.trim() || undefined,
    }

    setBusy(true)
    try {
      if (initial) {
        await apiSend(`/api/properties/${initial.id}`, "PATCH", { content: payload }, token)
        toast.success(t("listingSaved"))
      } else {
        await apiSend("/api/properties", "POST", payload, token)
        toast.success(t("listingSubmitted"))
      }
      onSaved()
    } catch (err) {
      const message = err instanceof Error ? err.message : t("saveFailed")
      setError(message)
      toast.error(message)
    } finally {
      setBusy(false)
    }
  }

  const customImages = images.filter((url) => !STOCK_IMAGES.some((img) => img.url === url))

  return (
    <form onSubmit={submit} className="rounded-3xl border border-border bg-white p-5 shadow-card sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-secondary">
            {initial ? t("editListing") : t("newListing")}
          </h2>
          <p className="mt-1 text-xs text-muted">{t("listingStatusNote")}</p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-border p-2 text-slate-500 transition-colors hover:text-secondary"
          aria-label={t("cancel")}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {error && (
        <p className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
          {error}
        </p>
      )}

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className={labelClass}>{t("formTitle")}</span>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} />
        </label>
        <label className="block">
          <span className={labelClass}>{t("formTitleAm")}</span>
          <input
            value={titleAm}
            onChange={(e) => setTitleAm(e.target.value)}
            className={cn(inputClass, "font-amharic")}
          />
        </label>
        <label className="block">
          <span className={labelClass}>{t("formDescription")}</span>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={cn(inputClass, "resize-none")}
          />
        </label>
        <label className="block">
          <span className={labelClass}>{t("formDescriptionAm")}</span>
          <textarea
            rows={4}
            value={descriptionAm}
            onChange={(e) => setDescriptionAm(e.target.value)}
            className={cn(inputClass, "resize-none font-amharic")}
          />
        </label>
      </div>

      <div className="mt-5">
        <span className={labelClass}>{t("formPurpose")}</span>
        <div className="inline-flex flex-wrap rounded-full bg-surface p-1">
          {(
            [
              { value: "sale", key: "forSale" },
              { value: "rent", key: "forRent" },
              { value: "off-plan", key: "offPlanBadge" },
            ] as { value: "sale" | "rent" | "off-plan"; key: string }[]
          ).map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setPurpose(item.value)}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-bold transition-colors",
                purpose === item.value ? "bg-primary text-white shadow-sm" : "text-slate-600 hover:text-secondary"
              )}
            >
              {t(item.key)}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <label className="block">
          <span className={labelClass}>{t("formType")}</span>
          <select value={propertyType} onChange={(e) => setPropertyType(e.target.value as Property["propertyType"])} className={inputClass}>
            {PROPERTY_TYPE_VALUES.map((value) => (
              <option key={value} value={value}>
                {t(TYPE_LABEL_KEYS[value])}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={labelClass}>{t("formPriceEtb")}</span>
          <input
            type="number"
            min={0}
            inputMode="numeric"
            value={priceEtb}
            onChange={(e) => setPriceEtb(e.target.value)}
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className={labelClass}>{t("formPriceUsd")}</span>
          <input
            type="number"
            min={0}
            inputMode="numeric"
            value={priceUsd}
            onChange={(e) => setPriceUsd(e.target.value)}
            className={inputClass}
          />
        </label>
      </div>
      {purpose === "rent" && <p className="mt-2 text-xs text-muted">{t("formRentNote")}</p>}

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className={labelClass}>{t("formCity")}</span>
          <input value={city} onChange={(e) => setCity(e.target.value)} className={inputClass} />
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
          <span className={labelClass}>{t("formAddress")}</span>
          <input value={address} onChange={(e) => setAddress(e.target.value)} className={inputClass} />
        </label>
      </div>

      <div className="mt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {t("formPickHint")}
          </span>
          <button
            type="button"
            onClick={useGps}
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-bold text-primary transition-colors hover:border-primary"
          >
            <LocateFixed className="h-3.5 w-3.5" /> {t("formUseGps")}
          </button>
        </div>
        <PropertyMap
          properties={[]}
          pickMode
          picked={{ lat, lng }}
          onPickCoordinate={(newLat, newLng) => {
            setLat(newLat)
            setLng(newLng)
          }}
          center={[lat, lng]}
          zoom={13}
          className="mt-2 h-[280px] w-full"
        />
        <div className="mt-2 grid grid-cols-2 gap-3">
          <label className="block">
            <span className={labelClass}>{t("formLat")}</span>
            <input
              type="number"
              step="0.000001"
              value={lat}
              onChange={(e) => setLat(Number(e.target.value))}
              className={inputClass}
            />
          </label>
          <label className="block">
            <span className={labelClass}>{t("formLng")}</span>
            <input
              type="number"
              step="0.000001"
              value={lng}
              onChange={(e) => setLng(Number(e.target.value))}
              className={inputClass}
            />
          </label>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        <label className="block">
          <span className={labelClass}>{t("formBeds")}</span>
          <input type="number" min={0} value={bedrooms} onChange={(e) => setBedrooms(e.target.value)} className={inputClass} />
        </label>
        <label className="block">
          <span className={labelClass}>{t("formBaths")}</span>
          <input type="number" min={0} value={bathrooms} onChange={(e) => setBathrooms(e.target.value)} className={inputClass} />
        </label>
        <label className="block">
          <span className={labelClass}>{t("formArea")}</span>
          <input type="number" min={5} value={areaSqM} onChange={(e) => setAreaSqM(e.target.value)} className={inputClass} />
        </label>
        <label className="block">
          <span className={labelClass}>{t("formParking")}</span>
          <input type="number" min={0} value={parkingSpaces} onChange={(e) => setParkingSpaces(e.target.value)} className={inputClass} />
        </label>
        <label className="block">
          <span className={labelClass}>{t("formYear")}</span>
          <input type="number" value={yearBuilt} onChange={(e) => setYearBuilt(e.target.value)} className={inputClass} />
        </label>
        <label className="block">
          <span className={labelClass}>{t("formFloor")}</span>
          <input type="number" value={floor} onChange={(e) => setFloor(e.target.value)} className={inputClass} />
        </label>
      </div>

      <div className="mt-4">
        <label className="block">
          <span className={labelClass}>{t("formAmenities")}</span>
          <input value={amenities} onChange={(e) => setAmenities(e.target.value)} className={inputClass} />
        </label>
      </div>

      <div className="mt-5">
        <span className={labelClass}>{t("formImages")}</span>
        <p className="mb-2 text-xs text-muted">{t("formImagesHint")}</p>
        <div className="grid grid-cols-4 gap-2 md:grid-cols-8">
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

        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input
            value={customImage}
            onChange={(e) => setCustomImage(e.target.value)}
            placeholder={t("formImageUrlPlaceholder")}
            aria-label={t("formImageUrlPlaceholder")}
            className={inputClass}
          />
          <button
            type="button"
            onClick={addCustomImage}
            className="shrink-0 rounded-xl border border-border px-4 py-2.5 text-xs font-bold text-secondary transition-colors hover:border-primary hover:text-primary"
          >
            {t("formAddImage")}
          </button>
        </div>

        {customImages.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {customImages.map((url) => (
              <span
                key={url}
                className="inline-flex max-w-full items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-xs text-slate-600"
              >
                <span className="max-w-[220px] truncate">{url}</span>
                <button type="button" onClick={() => toggleImage(url)} aria-label={t("removeImage")}>
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-5">
        <label className="block">
          <span className={labelClass}>{t("formCartaId")}</span>
          <input value={cartaId} onChange={(e) => setCartaId(e.target.value)} className={inputClass} />
          <span className="mt-1 block text-xs text-muted">{t("formCartaHint")}</span>
        </label>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={busy}
          className="rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary-dark disabled:opacity-60"
        >
          {busy ? t("saving") : t("saveListing")}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-border px-6 py-2.5 text-sm font-bold text-secondary transition-colors hover:border-primary hover:text-primary"
        >
          {t("cancel")}
        </button>
      </div>
    </form>
  )
}
