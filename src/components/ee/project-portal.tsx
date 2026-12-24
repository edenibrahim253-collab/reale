"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  Bath,
  BedDouble,
  Box,
  Building2,
  CalendarDays,
  Car,
  Check,
  CircleDot,
  Dumbbell,
  FileText,
  Grid2X2,
  Hammer,
  Layers,
  MapPin,
  Play,
  Ruler,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trees,
  Waves,
  Zap,
} from "lucide-react"
import { Card, Panel, Pill, Progress } from "@/components/ee/ui"
import { etb, type Project } from "@/lib/ee-data"
import { cn } from "@/lib/utils"

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "inventory", label: "Units & Inventory" },
  { id: "floorplans", label: "Floor Plans" },
  { id: "progress", label: "Construction Progress" },
  { id: "developer", label: "Developer" },
  { id: "location", label: "Location" },
]

const milestones = [
  { label: "Design Completed", value: "Complete", done: true, active: false },
  { label: "Foundation", value: "100%", done: true, active: false },
  { label: "Structure", value: "60% (Active)", done: true, active: true },
  { label: "Finishing", value: "0%", done: false, active: false },
  { label: "Handover", value: "Q2 2028", done: false, active: false },
]

const inventory = [
  { floor: "18F", one: "–", two: 2, three: 1, status: "Available" },
  { floor: "17F", one: 1, two: 3, three: 2, status: "Available" },
  { floor: "16F", one: 2, two: 4, three: 2, status: "Available" },
  { floor: "15F", one: "–", two: 1, three: "–", status: "Reserved" },
  { floor: "14F", one: 1, two: 2, three: 1, status: "Available" },
]

const unitPlans = [
  { label: "All", value: "all" },
  { label: "1 Bed", value: "1" },
  { label: "2 Beds", value: "2" },
  { label: "3 Beds", value: "3" },
  { label: "Penthouse", value: "penthouse" },
]

const amenities = [
  { icon: Waves, label: "Swimming Pool" },
  { icon: Dumbbell, label: "Gym & Fitness" },
  { icon: Sparkles, label: "Kids' Play Area" },
  { icon: ShoppingBag, label: "Retail & Café" },
  { icon: ShieldCheck, label: "24/7 Security & CCTV" },
  { icon: Zap, label: "Backup Power & Water" },
  { icon: Trees, label: "Landscaped Green Area" },
  { icon: Car, label: "Parking" },
]

const verification = [
  "Commercial Registration",
  "Tax Compliance (VAT/TIN)",
  "Title / Land (Carta)",
  "Project Permit",
]

export function ProjectPortal({ project }: { project: Project }) {
  const [unitPlan, setUnitPlan] = useState("all")
  const [block, setBlock] = useState("Block A")
  const [downPct, setDownPct] = useState(20)
  const [months, setMonths] = useState(36)
  const [showingUnits, setShowingUnits] = useState(false)

  const unitPrice = 18_500_000
  const downPayment = (unitPrice * downPct) / 100
  const monthly = Math.round((unitPrice - downPayment) / months)

  const availableUnits = useMemo(() => {
    const base = { all: 136, "1": 42, "2": 58, "3": 28, penthouse: 8 } as Record<string, number>
    return base[unitPlan] ?? 136
  }, [unitPlan])

  return (
    <>
      <section className="relative overflow-hidden text-cream">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={`${project.name} architectural render`} className="absolute inset-0 h-full w-full object-cover" src={project.image} />
        <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/85 to-forest/10" />
        <div className="relative mx-auto grid max-w-[1400px] gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_290px] lg:px-8 lg:py-14">
          <div>
            <span className="inline-flex rounded-full bg-gold px-3 py-1 text-[11.5px] font-extrabold text-deep">{project.status}</span>
            <h1 className="mt-4 max-w-xl font-display text-[42px] font-extrabold leading-[1.03] sm:text-[54px]">{project.name}</h1>
            <p className="mt-3 flex items-center gap-1.5 text-[13.5px] font-semibold text-gold">
              <MapPin className="h-4 w-4" /> {project.location}
            </p>
            <p className="mt-3 max-w-lg text-[14px] leading-7 text-cream/80">{project.description}</p>

            <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-4">
              {[
                { icon: Building2, value: `${project.towers} Towers` },
                { icon: Layers, value: `${project.floors} Floors` },
                { icon: Grid2X2, value: `${project.units} Units` },
                { icon: Trees, value: "Green Area" },
              ].map(({ icon: Icon, value }) => (
                <li className="flex items-center gap-2 text-[13px] font-semibold" key={value}>
                  <Icon className="h-5 w-5 text-gold" /> {value}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link className="inline-flex h-12 items-center gap-2 rounded-xl bg-gold px-5 text-[13.5px] font-extrabold text-deep transition hover:bg-[#e2b053]" href="#inventory">
                Reserve a Unit <ArrowRight className="h-4 w-4" />
              </Link>
              <a className="inline-flex h-12 items-center gap-2 rounded-xl border border-cream/40 px-5 text-[13.5px] font-bold text-cream transition hover:bg-cream/10" href="#progress">
                <Play className="h-4 w-4" /> 3D Tour / 360°
              </a>
            </div>
          </div>

          <div className="hidden flex-col gap-3 lg:flex">
            {[
              { icon: Play, label: "360° Virtual Tour", image: project.image, tag: "" },
              { icon: Box, label: "3D Walkthrough", image: "/images/interior.png", tag: "" },
              { icon: Grid2X2, label: "Gallery (24)", image: "/images/townhouse.png", tag: "" },
            ].map(({ icon: Icon, label, image }) => (
              <div className="relative h-[104px] overflow-hidden rounded-xl border border-cream/20" key={label}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" className="h-full w-full object-cover" src={image} />
                <div className="absolute inset-0 bg-forest/45" />
                <span className="absolute inset-0 grid place-items-center text-[12.5px] font-bold">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-black/45 px-3 py-1.5 backdrop-blur">
                    <Icon className="h-4 w-4" /> {label}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sticky top-[68px] z-30 border-b border-line bg-white/95 backdrop-blur">
        <nav aria-label="Project sections" className="no-scrollbar mx-auto flex max-w-[1400px] gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8">
          {tabs.map((tab, index) => (
            <a
              className={cn(
                "inline-flex h-12 shrink-0 items-center gap-2 border-b-2 px-4 text-[13px] font-semibold",
                index === 0 ? "border-primary text-primary" : "border-transparent text-muted hover:text-foreground"
              )}
              href={`#${tab.id}`}
              key={tab.id}
            >
              {tab.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-5 px-4 py-6 sm:px-6 lg:grid-cols-3 lg:px-8">
        <Panel className="scroll-mt-36" id="overview" title="Project Overview">
          <p className="text-[13px] leading-7 text-foreground/80">{project.description}</p>
          <dl className="mt-4 grid grid-cols-2 gap-3">
            {[
              ["Project Type", "Residential"],
              ["Total Units", `${project.units} Units`],
              ["Unit Size", "65 – 220 m²"],
              ["Price per m²", "From ETB 185,000"],
              ["Completion", "Q2 2028"],
              ["Sales Type", "Off-Plan"],
            ].map(([label, value]) => (
              <div className="rounded-xl border border-line bg-surface/60 px-3 py-2.5" key={label}>
                <dt className="text-[11px] text-muted">{label}</dt>
                <dd className="font-display text-[13.5px] font-bold text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </Panel>

        <Panel className="scroll-mt-36" id="progress" title="Construction Progress" action={<span className="text-[11.5px] text-muted">Updated: Dec 20, 2026</span>}>
          <div className="flex items-end gap-3">
            <p className="font-display text-[40px] font-extrabold leading-none text-primary">{project.progress}%</p>
            <p className="pb-1 text-[12.5px] text-muted">Overall Progress</p>
          </div>
          <Progress className="mt-3" value={project.progress} />
          <ol className="mt-5 grid grid-cols-5 gap-2 text-center">
            {milestones.map((milestone) => (
              <li key={milestone.label}>
                <span
                  className={cn(
                    "mx-auto grid h-7 w-7 place-items-center rounded-full text-[11px] font-bold",
                    milestone.active ? "bg-gold text-deep" : milestone.done ? "bg-ok text-white" : "bg-surface text-muted ring-1 ring-line"
                  )}
                >
                  {milestone.done && !milestone.active ? <Check className="h-3.5 w-3.5" /> : <CircleDot className="h-3.5 w-3.5" />}
                </span>
                <p className="mt-1.5 text-[10.5px] font-semibold leading-4 text-foreground/80">{milestone.label}</p>
                <p className="text-[10.5px] text-muted">{milestone.value}</p>
              </li>
            ))}
          </ol>
          <div className="relative mt-5 overflow-hidden rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Construction site progress" className="h-40 w-full object-cover" src="/images/apartment.png" />
            <span className="absolute bottom-3 left-3 rounded-lg bg-forest/80 px-2.5 py-1 text-[11px] font-semibold text-cream">
              Structure works · 60% complete
            </span>
          </div>
        </Panel>

        <Panel title="Unit Search & Filter" icon={<Search className="h-4 w-4 text-primary" />}>
          <div className="flex flex-wrap gap-1.5">
            {unitPlans.map((plan) => (
              <button
                aria-pressed={unitPlan === plan.value}
                className={cn(
                  "h-8 rounded-lg px-3 text-[12px] font-semibold transition",
                  unitPlan === plan.value ? "bg-primary text-cream" : "bg-surface text-foreground/75 hover:bg-brandsoft"
                )}
                key={plan.value}
                onClick={() => setUnitPlan(plan.value)}
                type="button"
              >
                {plan.label}
              </button>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <select aria-label="Block" className="h-10 rounded-lg border border-line px-2.5 text-[12.5px] font-medium" value={block} onChange={(event) => setBlock(event.target.value)}>
              <option>Block A</option>
              <option>Block B</option>
              <option>Block C</option>
            </select>
            <select aria-label="Floor" className="h-10 rounded-lg border border-line px-2.5 text-[12.5px] font-medium" defaultValue="All Floors">
              <option>All Floors</option>
              <option>14F – 18F</option>
              <option>8F – 13F</option>
              <option>1F – 7F</option>
            </select>
            <select aria-label="Size" className="h-10 rounded-lg border border-line px-2.5 text-[12.5px] font-medium" defaultValue="Any Size">
              <option>Any Size</option>
              <option>65 – 100 m²</option>
              <option>100 – 160 m²</option>
              <option>160 – 220 m²</option>
            </select>
            <select aria-label="Price range" className="h-10 rounded-lg border border-line px-2.5 text-[12.5px] font-medium" defaultValue="Any Price">
              <option>Any Price</option>
              <option>Under ETB 15M</option>
              <option>ETB 15M – 30M</option>
              <option>Above ETB 30M</option>
            </select>
          </div>
          <button
            className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-[13px] font-bold text-cream transition hover:bg-deep"
            onClick={() => setShowingUnits(true)}
            type="button"
          >
            <Search className="h-4 w-4" /> Show Available Units ({availableUnits})
          </button>
          {showingUnits && (
            <p aria-live="polite" className="mt-2 rounded-lg bg-brandsoft px-3 py-2 text-[12px] font-semibold text-primary">
              {availableUnits} available units in {block} match your filters.
            </p>
          )}
        </Panel>

        <Panel className="scroll-mt-36 lg:col-span-2" id="inventory" title="Blocks & Unit Inventory" action={<Link className="text-[12px] font-semibold text-primary" href="#floorplans">View Full Inventory →</Link>}>
          <div className="flex flex-wrap gap-1.5">
            {["Block A (120)", "Block B (120)", "Block C (120)"].map((item, index) => (
              <span
                className={cn(
                  "rounded-lg px-3 py-1.5 text-[12px] font-semibold",
                  index === 0 ? "bg-primary text-cream" : "bg-surface text-foreground/75"
                )}
                key={item}
              >
                {item}
              </span>
            ))}
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-[12.5px]">
              <thead className="text-[11px] uppercase tracking-wide text-muted">
                <tr>
                  <th className="py-2 font-semibold">Floor</th>
                  <th className="py-2 font-semibold">1 Bed</th>
                  <th className="py-2 font-semibold">2 Beds</th>
                  <th className="py-2 font-semibold">3 Beds</th>
                  <th className="py-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {inventory.map((row) => (
                  <tr key={row.floor}>
                    <td className="py-2.5 font-bold">{row.floor}</td>
                    <td className="py-2.5">{row.one}</td>
                    <td className="py-2.5">{row.two}</td>
                    <td className="py-2.5">{row.three}</td>
                    <td className="py-2.5">
                      <Pill tone={row.status === "Available" ? "green" : "gold"}>{row.status}</Pill>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title="Installment Calculator" icon={<CalendarDays className="h-4 w-4 text-primary" />}>
          <dl className="space-y-2.5 text-[13px]">
            <div className="flex justify-between">
              <dt className="text-muted">Unit Price</dt>
              <dd className="font-bold">{etb(unitPrice)}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-muted">Down Payment</dt>
              <dd className="flex items-center gap-2">
                <select aria-label="Down payment percentage" className="h-8 rounded-lg border border-line px-2 text-[12px] font-semibold" value={downPct} onChange={(event) => setDownPct(Number(event.target.value))}>
                  <option value={10}>10%</option>
                  <option value={20}>20%</option>
                  <option value={30}>30%</option>
                </select>
                <span className="font-bold">{etb(downPayment)}</span>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-muted">Installment Period</dt>
              <dd>
                <select aria-label="Installment period" className="h-8 rounded-lg border border-line px-2 text-[12px] font-semibold" value={months} onChange={(event) => setMonths(Number(event.target.value))}>
                  <option value={24}>24 Months</option>
                  <option value={36}>36 Months</option>
                  <option value={48}>48 Months</option>
                  <option value={60}>60 Months</option>
                </select>
              </dd>
            </div>
          </dl>
          <div className="mt-3 rounded-xl bg-goldsoft px-4 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-golddeep">Monthly Installment</p>
            <p className="font-display text-[22px] font-extrabold text-foreground">{etb(monthly)}</p>
          </div>
          <Link className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-[13px] font-bold text-cream transition hover:bg-deep" href="/register">
            Reserve This Unit Now <ArrowRight className="h-4 w-4" />
          </Link>
        </Panel>

        <Panel className="scroll-mt-36 lg:col-span-2" id="floorplans" title="Sample Floor Plan — 2 Bedroom (118 m²)" icon={<Ruler className="h-4 w-4 text-primary" />}>
          <div className="grid gap-5 sm:grid-cols-[1.5fr_1fr]">
            <div className="rounded-xl border border-line bg-surface p-3">
              <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-semibold">
                <div className="rounded-lg bg-brandsoft p-5 text-primary">Bedroom 1<br />15.0 m²</div>
                <div className="rounded-lg bg-brandsoft p-5 text-primary">Bedroom 2<br />13.2 m²</div>
                <div className="rounded-lg bg-goldsoft p-5 text-golddeep">Balcony<br />7.0 m²</div>
                <div className="col-span-2 row-span-2 rounded-lg bg-white p-8 text-foreground/80 shadow-card">Living &amp; Dining<br />28.6 m²</div>
                <div className="row-span-2 grid gap-2">
                  <div className="rounded-lg bg-white p-4 text-foreground/80 shadow-card">Kitchen<br />9.4 m²</div>
                  <div className="rounded-lg bg-white p-4 text-foreground/80 shadow-card">Bath<br />4.2 m²</div>
                </div>
                <div className="rounded-lg bg-white p-4 text-foreground/80 shadow-card">Bath<br />4.2 m²</div>
              </div>
            </div>
            <div>
              <ul className="space-y-2 text-[13px]">
                {[
                  ["Total Area", "118 m²"],
                  ["Price per m²", "ETB 185,000"],
                  ["Total Price", "ETB 21,830,000"],
                ].map(([label, value]) => (
                  <li className="flex justify-between border-b border-line pb-2" key={label}>
                    <span className="text-muted">{label}</span>
                    <span className="font-bold">{value}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-[12px] font-medium text-foreground/80">
                <li className="inline-flex items-center gap-1.5"><BedDouble className="h-4 w-4 text-muted" /> 2 Bedrooms</li>
                <li className="inline-flex items-center gap-1.5"><Bath className="h-4 w-4 text-muted" /> 2 Bathrooms</li>
                <li className="inline-flex items-center gap-1.5"><Trees className="h-4 w-4 text-muted" /> Balcony</li>
                <li className="inline-flex items-center gap-1.5"><Car className="h-4 w-4 text-muted" /> 1 Parking</li>
              </ul>
              <Link className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-line text-[12.5px] font-semibold hover:border-primary/40" href="#inventory">
                <FileText className="h-4 w-4" /> Download Floor Plan (PDF)
              </Link>
            </div>
          </div>
        </Panel>

        <Panel className="scroll-mt-36" id="developer" title="Developer & Verification" icon={<BadgeCheck className="h-4 w-4 text-primary" />}>
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-goldsoft text-golddeep">
              <Building2 className="h-6 w-6" />
            </span>
            <div>
              <p className="flex items-center gap-1.5 font-display text-[15px] font-bold">
                {project.developer} <BadgeCheck className="h-4 w-4 text-ok" />
              </p>
              <p className="text-[12px] text-muted">A registered Ethiopian real estate developer with 10+ years of experience.</p>
            </div>
          </div>
          <ul className="mt-4 grid gap-2 text-[12.5px]">
            {verification.map((item) => (
              <li className="flex items-center justify-between" key={item}>
                <span className="flex items-center gap-2 text-foreground/85">
                  <Check className="h-4 w-4 text-ok" /> {item}
                </span>
                <span className="font-bold text-ok">Verified</span>
              </li>
            ))}
          </ul>
          <Link className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-xl border border-line text-[12.5px] font-semibold hover:border-primary/40" href="/projects">
            View Developer Profile
          </Link>
        </Panel>

        <Panel title="Key Amenities" icon={<Sparkles className="h-4 w-4 text-primary" />}>
          <ul className="grid grid-cols-2 gap-2.5 text-[12.5px] font-medium text-foreground/85">
            {amenities.map(({ icon: Icon, label }) => (
              <li className="inline-flex items-center gap-2" key={label}>
                <Icon className="h-4 w-4 text-golddeep" /> {label}
              </li>
            ))}
          </ul>
        </Panel>

        <Card className="flex flex-col justify-between gap-4 bg-gradient-to-r from-deep to-forest p-6 text-cream lg:col-span-3 lg:flex-row lg:items-center" id="location">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold">Site &amp; showroom</p>
            <h2 className="mt-1.5 font-display text-[22px] font-extrabold">Visit the {project.name} sales gallery</h2>
            <p className="mt-1.5 text-[13px] text-cream/75">
              {project.location} · Open Monday to Saturday, 9:00 AM – 6:00 PM. Bring your ID for a guided tour of the show unit.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className="inline-flex h-11 items-center gap-2 rounded-xl bg-gold px-4 text-[13px] font-bold text-deep" href="/search">
              Explore Nearby <ArrowRight className="h-4 w-4" />
            </Link>
            <Link className="inline-flex h-11 items-center gap-2 rounded-xl border border-cream/40 px-4 text-[13px] font-bold text-cream hover:bg-cream/10" href="/messages">
              <Hammer className="h-4 w-4" /> Book a Site Visit
            </Link>
          </div>
        </Card>
      </div>
    </>
  )
}
