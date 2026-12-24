"use client"

import { useState } from "react"
import Link from "next/link"
import {
  BadgeCheck,
  Building2,
  Camera,
  Check,
  ChevronRight,
  CloudUpload,
  FileText,
  Film,
  Home,
  Image as ImageIcon,
  MapPin,
  Plus,
  RotateCw,
  Save,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react"
import { PortalShell } from "@/components/ee/portal-shell"
import { MarketplaceMap } from "@/components/ee/marketplace-map"
import { Card, Panel, Pill, Progress, inputClass } from "@/components/ee/ui"
import { IMG, etb } from "@/lib/ee-data"
import { cn } from "@/lib/utils"

const steps = ["Property Details", "Media & Tour", "Location", "Documents & Verification", "Review & Submit"]
const listingTypes = ["Sale", "Rent", "Off-plan"]
const featureOptions = [
  "Parking",
  "Elevator",
  "Security (24/7)",
  "Generator",
  "Balcony",
  "Furnished",
  "Pet Friendly",
  "Garden",
  "Swimming Pool",
]

const label = "mb-1.5 block text-[12px] font-semibold text-foreground"

export default function AddPropertyPage() {
  const [listingType, setListingType] = useState("Sale")
  const [title, setTitle] = useState("3 Bedroom Apartment in Bole")
  const [category, setCategory] = useState("Apartment")
  const [beds, setBeds] = useState("3")
  const [baths, setBaths] = useState("2")
  const [area, setArea] = useState("135")
  const [condition, setCondition] = useState("New")
  const [price, setPrice] = useState("18500000")
  const [currency, setCurrency] = useState("ETB")
  const [city, setCity] = useState("Addis Ababa")
  const [subcity, setSubcity] = useState("Bole")
  const [street, setStreet] = useState("Near Edna Mall, Bole")
  const [features, setFeatures] = useState<string[]>(["Parking", "Elevator", "Security (24/7)"])
  const [status, setStatus] = useState<"idle" | "draft" | "submitted">("idle")

  const numericPrice = Number(price.replace(/[^\d]/g, "")) || 0
  const usd = Math.round(numericPrice / 57.3)

  const toggleFeature = (feature: string) =>
    setFeatures((current) => (current.includes(feature) ? current.filter((item) => item !== feature) : [...current, feature]))

  return (
    <PortalShell active="Add Property" portal="owner">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-muted">
            <Link className="hover:text-primary" href="/owner">My Properties</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-foreground">Add Property</span>
          </nav>
          <h1 className="mt-1.5 font-display text-[28px] font-extrabold leading-tight">Add / Edit Property</h1>
          <p className="mt-1 text-[13px] text-muted">
            Create a detailed and verified listing for faster approval and better visibility.
          </p>
        </div>
        <Link
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-4 text-[13px] font-bold text-cream transition hover:bg-deep"
          href="/owner/add-property"
        >
          <Plus className="h-4 w-4" /> List New Property
        </Link>
      </div>

      <Card className="mb-5 p-4">
        <ol className="flex items-center gap-1 overflow-x-auto sm:gap-2">
          {steps.map((step, index) => {
            const active = index === 0
            return (
              <li className="flex min-w-fit flex-1 items-center gap-2" key={step}>
                <span
                  className={cn(
                    "grid h-7 w-7 shrink-0 place-items-center rounded-full text-[12px] font-bold",
                    active ? "bg-primary text-cream" : "bg-surface text-muted ring-1 ring-line"
                  )}
                >
                  {index + 1}
                </span>
                <span className={cn("hidden text-[11.5px] font-semibold sm:block", active ? "text-foreground" : "text-muted")}>
                  {step}
                </span>
                {index < steps.length - 1 && <span className="h-px min-w-[16px] flex-1 bg-line" aria-hidden="true" />}
              </li>
            )
          })}
        </ol>
      </Card>

      {status === "submitted" && (
        <div className="mb-5 flex flex-wrap items-center gap-3 rounded-2xl border border-ok/25 bg-oksoft px-4 py-3 text-[13px] text-ok" role="status">
          <Check className="h-5 w-5" />
          <p className="font-semibold">“{title}” was submitted to moderation. Average review time is 2 hours.</p>
          <Link className="ml-auto font-bold underline" href="/owner">Back to dashboard</Link>
        </div>
      )}
      {status === "draft" && (
        <div className="mb-5 rounded-2xl border border-line bg-white px-4 py-3 text-[13px] text-foreground/80" role="status">
          Draft saved. You can finish the listing whenever you are ready.
        </div>
      )}

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="grid gap-5 lg:grid-cols-2">
          <Panel title="Property Details" icon={<Home className="h-4 w-4 text-primary" />}>
            <fieldset>
              <legend className={label}>Listing Type <span className="text-danger">*</span></legend>
              <div className="flex flex-wrap gap-2">
                {listingTypes.map((type) => (
                  <button
                    aria-pressed={listingType === type}
                    className={cn(
                      "inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-[12.5px] font-semibold transition",
                      listingType === type ? "border-primary bg-primary text-cream" : "border-line bg-white text-foreground/75 hover:border-primary/40"
                    )}
                    key={type}
                    onClick={() => setListingType(type)}
                    type="button"
                  >
                    {type}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="mt-4 block">
              <span className={label}>Property Title <span className="text-danger">*</span></span>
              <input className={inputClass} onChange={(event) => setTitle(event.target.value)} value={title} />
            </label>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <label className="block">
                <span className={label}>Category <span className="text-danger">*</span></span>
                <select className={inputClass} onChange={(event) => setCategory(event.target.value)} value={category}>
                  {["Apartment", "Villa", "House", "Commercial", "Land"].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className={label}>Property Condition</span>
                <select className={inputClass} onChange={(event) => setCondition(event.target.value)} value={condition}>
                  {["New", "Excellent", "Good", "Needs Renovation"].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className={label}>Bedrooms <span className="text-danger">*</span></span>
                <select className={inputClass} onChange={(event) => setBeds(event.target.value)} value={beds}>
                  {["1", "2", "3", "4", "5+"].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className={label}>Bathrooms <span className="text-danger">*</span></span>
                <select className={inputClass} onChange={(event) => setBaths(event.target.value)} value={baths}>
                  {["1", "2", "3", "4", "5+"].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className={label}>Area (m²) <span className="text-danger">*</span></span>
                <input className={inputClass} inputMode="numeric" onChange={(event) => setArea(event.target.value)} value={area} />
              </label>
            </div>

            <div className="mt-4">
              <span className={label}>Pricing <span className="text-danger">*</span></span>
              <div className="flex flex-wrap gap-2">
                <input
                  aria-label="Price"
                  className={cn(inputClass, "min-w-[160px] flex-1 font-semibold")}
                  inputMode="numeric"
                  onChange={(event) => setPrice(event.target.value.replace(/[^\d]/g, ""))}
                  value={price}
                />
                <div className="flex rounded-lg border border-line p-1">
                  {["ETB", "USD"].map((item) => (
                    <button
                      aria-pressed={currency === item}
                      className={cn(
                        "h-8 rounded-md px-3 text-[12px] font-bold",
                        currency === item ? "bg-primary text-cream" : "text-muted"
                      )}
                      key={item}
                      onClick={() => setCurrency(item)}
                      type="button"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <p className="mt-1.5 text-[11.5px] text-muted">
                {currency === "ETB" ? `≈ USD ${usd.toLocaleString("en-US")} (1 USD = 57.3 ETB)` : "≈ ETB equivalent shown to buyers"}
              </p>
            </div>
          </Panel>

          <div className="grid gap-5">
            <Panel title="Media & Virtual Tour" icon={<Camera className="h-4 w-4 text-primary" />} action={<span className="text-[11.5px] text-muted">5 / 20 files</span>}>
              <div className="grid gap-3 sm:grid-cols-[minmax(0,160px)_minmax(0,1fr)]">
                <div className="relative overflow-hidden rounded-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="Listing cover" className="h-28 w-full object-cover" src={IMG.interior} />
                  <span className="absolute left-2 top-2 rounded-md bg-ok px-2 py-0.5 text-[10.5px] font-bold text-white">Cover</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[IMG.apartment, IMG.townhouse, IMG.villa, IMG.tower].map((image, index) => (
                    <div className="relative h-[54px] overflow-hidden rounded-lg" key={index}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img alt="" className="h-full w-full object-cover" src={image} />
                    </div>
                  ))}
                  <div className="grid h-[54px] place-items-center rounded-lg bg-deep text-[11px] font-bold text-cream">360°</div>
                  <button
                    className="col-span-2 inline-flex h-[54px] items-center justify-center gap-1.5 rounded-lg border border-dashed border-line text-[11.5px] font-semibold text-muted hover:border-primary/40"
                    type="button"
                  >
                    <FileText className="h-4 w-4" /> Floor plan
                  </button>
                  <button
                    className="col-span-2 inline-flex h-[54px] items-center justify-center gap-1.5 rounded-lg border border-dashed border-line text-[11.5px] font-semibold text-muted hover:border-primary/40"
                    type="button"
                  >
                    <Film className="h-4 w-4" /> Video tour
                  </button>
                </div>
              </div>
              <label className="mt-3 flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-line bg-surface/60 px-4 py-4 text-center">
                <CloudUpload className="h-5 w-5 text-primary" />
                <span className="text-[12.5px] font-semibold">Upload Photos &amp; Videos</span>
                <span className="text-[11px] text-muted">Drag &amp; drop or click — JPG, PNG, MP4 (Max 50 MB)</span>
                <input accept="image/*,video/*" className="sr-only" multiple type="file" />
              </label>
            </Panel>

            <Panel title="Location" icon={<MapPin className="h-4 w-4 text-primary" />}>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className={label}>City <span className="text-danger">*</span></span>
                  <select className={inputClass} onChange={(event) => setCity(event.target.value)} value={city}>
                    {["Addis Ababa", "Bahir Dar", "Hawassa", "Dire Dawa", "Adama"].map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className={label}>Sub-city <span className="text-danger">*</span></span>
                  <select className={inputClass} onChange={(event) => setSubcity(event.target.value)} value={subcity}>
                    {["Bole", "Yeka", "Kirkos", "Lideta", "Nifas Silk-Lafto", "Gullele"].map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="mt-3 block">
                <span className={label}>Specific Location <span className="text-danger">*</span></span>
                <input className={inputClass} onChange={(event) => setStreet(event.target.value)} value={street} />
              </label>
              <div className="relative mt-3 h-[130px] overflow-hidden rounded-xl border border-line bg-surface">
                <MarketplaceMap
                  center={[38.79, 8.995]}
                  className="absolute inset-0"
                  pins={[{ slug: "draft", label: `${subcity}, ${city}`, lat: 8.995, lng: 38.79 }]}
                  selected="draft"
                  zoom={13}
                />
              </div>
            </Panel>
          </div>

          <Panel className="lg:col-span-2" title="Additional Features" icon={<Sparkles className="h-4 w-4 text-primary" />}>
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
              {featureOptions.map((feature) => {
                const active = features.includes(feature)
                return (
                  <li key={feature}>
                    <label className="flex cursor-pointer items-center gap-2 text-[12.5px] text-foreground/85">
                      <input
                        checked={active}
                        className="h-4 w-4 rounded border-line accent-[#14523c]"
                        onChange={() => toggleFeature(feature)}
                        type="checkbox"
                      />
                      {feature}
                    </label>
                  </li>
                )
              })}
            </ul>
          </Panel>
        </div>

        <aside className="space-y-5">
          <Panel title="Ownership & Verification" icon={<ShieldCheck className="h-4 w-4 text-primary" />}>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-oksoft text-ok">
                  <Check className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-bold">Identity (KYC)</p>
                  <p className="text-[11.5px] text-muted">National ID – ET-1234567890</p>
                </div>
                <Pill tone="green">Verified</Pill>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-oksoft text-ok">
                  <Check className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-bold">Property Ownership (Carta)</p>
                  <p className="text-[11.5px] text-muted">Carta_Bole_Apt.pdf (2.4 MB)</p>
                </div>
                <Pill tone="green">Verified</Pill>
              </li>
            </ul>
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-dashed border-line bg-surface/60 px-3 py-3">
              <FileText className="h-5 w-5 shrink-0 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12.5px] font-semibold">Carta_Bole_Apt.pdf</p>
                <p className="text-[11px] text-muted">2.4 MB · uploaded Dec 22, 2026</p>
              </div>
              <button aria-label="Remove document" className="text-muted hover:text-danger" type="button">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </Panel>

          <Panel title="Duplicate Listing Check" icon={<ImageIcon className="h-4 w-4 text-primary" />}>
            <div className="flex items-start gap-3 rounded-xl bg-oksoft p-3">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-ok" />
              <div>
                <p className="text-[13px] font-bold text-ok">No Duplicate Found</p>
                <p className="text-[11.5px] text-ok/80">This property is unique in our system. Last checked: Dec 23, 2026, 10:24 AM.</p>
              </div>
              <RotateCw className="ml-auto h-4 w-4 shrink-0 text-ok" />
            </div>
          </Panel>

          <Panel title="Listing Freshness (Proof-of-Life)" icon={<BadgeCheck className="h-4 w-4 text-primary" />} action={<Pill tone="green">Active</Pill>}>
            <p className="text-[12.5px] text-muted">Keep your listing active with a recent proof-of-life.</p>
            <Progress className="mt-3" tone="#d6a441" value={64} />
            <p className="mt-2 text-[11.5px] text-muted">Next confirmation due in 14 days (Jan 6, 2027)</p>
            <button
              className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-line text-[12.5px] font-semibold hover:border-primary/40"
              type="button"
            >
              <Camera className="h-4 w-4" /> Upload Proof (Photo / Visit)
            </button>
          </Panel>

          <Panel title="Schedule & Calendar" icon={<Building2 className="h-4 w-4 text-primary" />}>
            <div className="flex items-center justify-between">
              <span className="text-[12.5px] font-semibold">Available for viewing</span>
              <span className="flex h-5 w-9 items-center rounded-full bg-primary px-0.5" aria-hidden="true">
                <span className="ml-auto h-4 w-4 rounded-full bg-white" />
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div>
                <p className="text-[10.5px] uppercase tracking-wide text-muted">Ethiopian Calendar</p>
                <p className="font-display text-[13px] font-bold">ጥር 12, 2019 ዓ.ም</p>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-wide text-muted">Gregorian</p>
                <p className="font-display text-[13px] font-bold">Jan 20, 2027</p>
              </div>
            </div>
          </Panel>
        </aside>
      </div>

      <div className="sticky bottom-0 z-20 mt-5 flex flex-wrap items-center justify-end gap-3 rounded-2xl border border-line bg-white/95 p-3 shadow-lift backdrop-blur">
        <span className="mr-auto hidden text-[12.5px] text-muted sm:block">
          {etb(numericPrice)} · {category} · {street}, {subcity}
        </span>
        <button
          className="inline-flex h-11 items-center gap-2 rounded-xl border border-line px-4 text-[13px] font-bold text-foreground hover:border-primary/40"
          onClick={() => setStatus("draft")}
          type="button"
        >
          <Save className="h-4 w-4" /> Save as Draft
        </button>
        <Link
          className="inline-flex h-11 items-center gap-2 rounded-xl border border-line px-4 text-[13px] font-bold text-foreground hover:border-primary/40"
          href="/properties/3-bedroom-apartment-bole"
        >
          <Camera className="h-4 w-4" /> Preview Listing
        </Link>
        <button
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-[13px] font-bold text-cream transition hover:bg-deep"
          onClick={() => setStatus("submitted")}
          type="button"
        >
          <Send className="h-4 w-4" /> Submit for Moderation
        </button>
      </div>
    </PortalShell>
  )
}
