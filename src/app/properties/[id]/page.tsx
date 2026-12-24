import type { Metadata } from "next"
import Link from "next/link"
import {
  BadgeCheck,
  Bath,
  BedDouble,
  Box,
  Building2,
  CalendarCheck,
  Check,
  ChevronRight,
  Clock,
  FileText,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Ruler,
  ShieldCheck,
  Sparkles,
  Star,
  Trees,
  Wifi,
  Zap,
} from "lucide-react"
import { SiteHeader } from "@/components/ee/site-header"
import { SiteFooter } from "@/components/ee/site-footer"
import { ContactActions } from "@/components/ee/contact-actions"
import { ListingCard } from "@/components/ee/listing-card"
import { MarketplaceMap } from "@/components/ee/marketplace-map"
import { Avatar, Card, IconBox, Panel, Pill } from "@/components/ee/ui"
import { IMG, etb, listings } from "@/lib/ee-data"

type Params = Promise<{ id: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params
  const listing = listings.find((item) => item.slug === id) ?? listings[0]
  return {
    title: `${listing.title} — ${etb(listing.price)} | EthioEstate`,
    description: `${listing.title} in ${listing.location}. ${listing.beds} beds, ${listing.baths} baths, ${listing.area} m². KYC and Carta verified listing on EthioEstate.`,
  }
}

const gallery = [IMG.interior, IMG.apartment, IMG.townhouse, IMG.villa, IMG.tower]

const stats = [
  { icon: BedDouble, label: "Bedrooms", value: "3" },
  { icon: Bath, label: "Bathrooms", value: "2" },
  { icon: Ruler, label: "Area", value: "158 m²" },
  { icon: Building2, label: "Floor", value: "5 of 12" },
  { icon: Zap, label: "Parking", value: "1" },
  { icon: CalendarCheck, label: "Built", value: "2023" },
]

const amenities = [
  { icon: Building2, label: "Elevator" },
  { icon: ShieldCheck, label: "Security (24/7)" },
  { icon: Zap, label: "Generator Backup" },
  { icon: Trees, label: "Water Backup" },
  { icon: Wifi, label: "Fiber Internet" },
  { icon: Sparkles, label: "Gym" },
  { icon: Building2, label: "Parking" },
  { icon: ShieldCheck, label: "CCTV" },
  { icon: Trees, label: "Swimming Pool" },
  { icon: Trees, label: "Children's Play Area" },
  { icon: Trees, label: "Green Area" },
  { icon: Building2, label: "Balcony" },
]

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "tour", label: "360° Tour" },
  { id: "3d", label: "3D Walkthrough" },
  { id: "floorplan", label: "Floor Plan" },
  { id: "location", label: "Location" },
  { id: "documents", label: "Documents" },
]

export default async function PropertyDetailPage({ params }: { params: Params }) {
  const { id } = await params
  const listing = listings.find((item) => item.slug === id) ?? listings[0]
  const similar = listings.filter((item) => item.slug !== listing.slug && item.type === listing.type).slice(0, 3)
  const pins = [{ slug: listing.slug, label: listing.neighborhood, lat: listing.lat, lng: listing.lng }]

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[12px] text-muted">
          <Link className="hover:text-primary" href="/">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link className="hover:text-primary" href="/search">Properties</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link className="hover:text-primary" href={`/search?propertyType=${listing.type.toLowerCase()}`}>{listing.type}</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-foreground">{listing.title}</span>
        </nav>

        <div className="mt-4 grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div>
            <div className="relative overflow-hidden rounded-2xl border border-line bg-slate-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={`${listing.title} living room with panoramic city view`} className="h-[300px] w-full object-cover sm:h-[420px]" src={gallery[0]} />
              <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-deep/85 px-2.5 py-1 text-[11.5px] font-bold text-cream backdrop-blur">
                  <BadgeCheck className="h-3.5 w-3.5 text-gold" /> Verified Listing
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-gold px-2.5 py-1 text-[11.5px] font-bold text-deep">
                  Fresh (12 days)
                </span>
              </div>
              <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                <a className="inline-flex h-9 items-center gap-2 rounded-full bg-black/60 px-3.5 text-[12px] font-semibold text-white backdrop-blur transition hover:bg-black/75" href="#tour">
                  <Play className="h-3.5 w-3.5" /> 360° Virtual Tour
                </a>
                <a className="inline-flex h-9 items-center gap-2 rounded-full bg-black/60 px-3.5 text-[12px] font-semibold text-white backdrop-blur transition hover:bg-black/75" href="#3d">
                  <Box className="h-3.5 w-3.5" /> 3D Walkthrough
                </a>
                <a className="inline-flex h-9 items-center gap-2 rounded-full bg-black/60 px-3.5 text-[12px] font-semibold text-white backdrop-blur transition hover:bg-black/75" href="#floorplan">
                  <FileText className="h-3.5 w-3.5" /> View Floor Plan
                </a>
              </div>
              <span className="absolute bottom-4 right-4 rounded-full bg-black/65 px-3 py-1 text-[12px] font-semibold text-white backdrop-blur">
                1 / 24
              </span>
            </div>

            <div className="mt-3 hidden gap-3 sm:flex">
              {gallery.slice(0, 4).map((image, index) => (
                <div className="relative h-[74px] flex-1 overflow-hidden rounded-xl border-2 border-line" key={index}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" className="h-full w-full object-cover" src={image} />
                </div>
              ))}
              <div className="grid h-[74px] w-[110px] place-items-center rounded-xl bg-forest text-[12px] font-bold text-cream">
                +19 More Photos
              </div>
            </div>

            <nav aria-label="Listing sections" className="no-scrollbar mt-5 flex gap-1 overflow-x-auto border-b border-line pb-0">
              {tabs.map((tab, index) => (
                <a
                  className={`inline-flex h-11 shrink-0 items-center gap-2 border-b-2 px-4 text-[13px] font-semibold transition ${
                    index === 0 ? "border-primary text-primary" : "border-transparent text-muted hover:text-foreground"
                  }`}
                  href={`#${tab.id}`}
                  key={tab.id}
                >
                  {tab.label}
                </a>
              ))}
            </nav>

            <section className="mt-6 scroll-mt-24" id="overview">
              <h2 className="font-display text-[20px] font-extrabold">Property Overview</h2>
              <p className="mt-2 max-w-3xl text-[13.5px] leading-7 text-foreground/80">
                A modern and spacious {listing.beds} bedroom apartment located in the heart of {listing.neighborhood}, one
                of Addis Ababa&apos;s most sought-after areas. The property offers high-quality finishes, excellent natural
                light, and easy access to business centers, schools, shopping and international amenities.
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {stats.map(({ icon: Icon, label, value }) => (
                  <div className="rounded-xl border border-line bg-white px-3 py-3 text-center shadow-card" key={label}>
                    <Icon className="mx-auto h-5 w-5 text-golddeep" />
                    <dt className="mt-1.5 text-[11px] text-muted">{label}</dt>
                    <dd className="font-display text-[15px] font-extrabold text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>

              <h3 className="mt-7 font-display text-[17px] font-extrabold">Key Features &amp; Amenities</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {amenities.map(({ icon: Icon, label }) => (
                  <li className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-1.5 text-[12.5px] font-medium text-foreground/85" key={label}>
                    <Icon className="h-4 w-4 text-golddeep" /> {label}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-8 grid scroll-mt-24 gap-5 lg:grid-cols-2" id="tour">
              <Card className="overflow-hidden">
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="360 degree virtual tour preview" className="h-56 w-full object-cover" src={IMG.interior} />
                  <div className="absolute inset-0 grid place-items-center bg-forest/35">
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-cream/90 text-deep shadow-lift">
                      <Play className="h-7 w-7" />
                    </span>
                  </div>
                  <span className="absolute left-4 top-4 rounded-md bg-gold px-2 py-0.5 text-[11px] font-bold text-deep">360° TOUR</span>
                </div>
                <div className="p-4">
                  <h3 className="font-display text-[15px] font-bold">360° Virtual Tour</h3>
                  <p className="mt-1 text-[12.5px] leading-6 text-muted">
                    Walk through the living room, kitchen and bedrooms from anywhere. Book a guided live video tour with the
                    listing agent if you would like a walkthrough in real time.
                  </p>
                </div>
              </Card>

              <Card className="overflow-hidden scroll-mt-24" >
                <div className="relative" id="3d">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="3D walkthrough preview of the apartment" className="h-56 w-full object-cover" src={IMG.apartment} />
                  <span className="absolute left-4 top-4 rounded-md bg-deep px-2 py-0.5 text-[11px] font-bold text-cream">3D WALKTHROUGH</span>
                </div>
                <div className="p-4">
                  <h3 className="font-display text-[15px] font-bold">3D Walkthrough</h3>
                  <p className="mt-1 text-[12.5px] leading-6 text-muted">
                    Explore the apartment layout in interactive 3D and compare room sizes before you schedule your visit.
                  </p>
                </div>
              </Card>
            </section>

            <section className="mt-8 scroll-mt-24" id="floorplan">
              <Panel title="Floor Plan — 3 Bedroom Apartment" icon={<FileText className="h-4 w-4 text-primary" />} action={<Pill tone="green">158 m² total</Pill>}>
                <div className="grid gap-5 sm:grid-cols-[1.4fr_1fr]">
                  <ul className="grid grid-cols-2 gap-3">
                    {[
                      ["Living & Dining", "28.6 m²"],
                      ["Bedroom 1", "15.0 m²"],
                      ["Bedroom 2", "13.2 m²"],
                      ["Bedroom 3", "11.4 m²"],
                      ["Kitchen", "9.4 m²"],
                      ["Bathrooms (2)", "8.4 m²"],
                      ["Balcony", "7.0 m²"],
                      ["Parking", "1 bay"],
                    ].map(([room, size]) => (
                      <li className="rounded-xl border border-line bg-surface/70 px-3 py-2" key={room}>
                        <p className="text-[11.5px] text-muted">{room}</p>
                        <p className="font-display text-[14px] font-bold text-foreground">{size}</p>
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-xl border border-line bg-surface p-4">
                    <p className="text-[12px] font-semibold uppercase tracking-wide text-muted">Layout preview</p>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] font-semibold">
                      <div className="col-span-2 rounded-lg bg-brandsoft p-4 text-primary">Living &amp; Dining</div>
                      <div className="rounded-lg bg-goldsoft p-4 text-golddeep">Balcony</div>
                      <div className="rounded-lg bg-white p-3 text-foreground/80 shadow-card">Bed 1</div>
                      <div className="rounded-lg bg-white p-3 text-foreground/80 shadow-card">Bed 2</div>
                      <div className="rounded-lg bg-white p-3 text-foreground/80 shadow-card">Bed 3</div>
                      <div className="rounded-lg bg-white p-3 text-foreground/80 shadow-card">Kitchen</div>
                      <div className="rounded-lg bg-white p-3 text-foreground/80 shadow-card">Bath</div>
                      <div className="rounded-lg bg-white p-3 text-foreground/80 shadow-card">Bath</div>
                    </div>
                  </div>
                </div>
              </Panel>
            </section>

            <section className="mt-8 grid scroll-mt-24 gap-5 lg:grid-cols-2" id="location">
              <div>
                <h2 className="font-display text-[20px] font-extrabold">Location</h2>
                <p className="mt-2 text-[13px] leading-6 text-muted">
                  {listing.location}. Approximate map location — exact address is shared by the agent once a viewing is
                  confirmed.
                </p>
                <div className="relative mt-4 h-[260px] overflow-hidden rounded-2xl border border-line bg-surface">
                  <MarketplaceMap center={[listing.lng, listing.lat]} className="absolute inset-0" pins={pins} selected={listing.slug} zoom={13.5} />
                </div>
              </div>
              <div id="documents" className="scroll-mt-24">
                <h2 className="font-display text-[20px] font-extrabold">Documents &amp; Verification</h2>
                <ul className="mt-4 space-y-3">
                  {[
                    ["Title Deed (Carta)", "Verified by EthioEstate Carta check"],
                    ["Owner Identity (KYC)", "National ID matched to title holder"],
                    ["Ownership Check", "No disputes or duplicate listings found"],
                    ["Listing Freshness", "Confirmed by owner 3 days ago"],
                  ].map(([title, body]) => (
                    <li className="flex items-start gap-3 rounded-xl border border-line bg-white p-3.5 shadow-card" key={title}>
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-oksoft text-ok">
                        <Check className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-[13px] font-bold text-foreground">{title}</span>
                        <span className="block text-[12px] text-muted">{body}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          <aside className="space-y-4">
            <div className="xl:sticky xl:top-[84px] xl:space-y-4">
              <Card className="p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Pill tone="green">{listing.purpose === "rent" ? "For Rent" : "For Sale"}</Pill>
                  <Pill tone="grey">{listing.type}</Pill>
                  {listing.tag && <Pill tone="gold">{listing.tag}</Pill>}
                </div>
                <h1 className="mt-3 font-display text-[24px] font-extrabold leading-tight text-foreground">{listing.title}</h1>
                <p className="mt-2 flex items-center gap-1.5 text-[13px] text-muted">
                  <MapPin className="h-4 w-4" /> {listing.location}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-[12.5px] text-muted">
                  <span className="inline-flex items-center gap-1 font-semibold text-golddeep">
                    <Star className="h-3.5 w-3.5 fill-gold text-gold" /> 4.8
                    <span className="font-normal text-muted">(126 reviews)</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5" /> 3,942 views
                  </span>
                </div>
                <p className="mt-4 font-display text-[30px] font-extrabold leading-none text-primary">
                  {etb(listing.price)}
                  {listing.purpose === "rent" && <span className="text-[14px] font-semibold text-muted"> /mo</span>}
                </p>
                <p className="mt-1 text-[12.5px] text-muted">≈ USD {listing.priceUsd.toLocaleString("en-US")}</p>

                <div className="mt-4 flex items-center gap-3 rounded-xl border border-gold/40 bg-goldsoft px-3.5 py-3">
                  <Clock className="h-5 w-5 shrink-0 text-golddeep" />
                  <div>
                    <p className="text-[12px] font-semibold text-golddeep">Listing Freshness</p>
                    <p className="text-[12.5px] font-bold text-foreground">12 days remaining (Auto-renew in 18 days)</p>
                  </div>
                </div>

                <div className="mt-4">
                  <ContactActions agentPhone="+251 911 234 567" propertyId={listing.slug} propertyTitle={listing.title} />
                </div>
              </Card>

              <Card className="p-4">
                <p className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wide text-muted">
                  <BadgeCheck className="h-4 w-4 text-ok" /> Verified Owner
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <Avatar alt="Habtamu Lemma" size={56} src={IMG.avatarOwner} ring={false} />
                  <div>
                    <p className="flex items-center gap-1 font-display text-[15px] font-bold text-foreground">
                      Habtamu Lemma <BadgeCheck className="h-4 w-4 text-ok" />
                    </p>
                    <p className="text-[12px] text-muted">Property Owner</p>
                    <p className="mt-1 flex items-center gap-1 text-[12px] font-semibold text-golddeep">
                      <Star className="h-3.5 w-3.5 fill-gold text-gold" /> 4.9 <span className="font-normal text-muted">(32 reviews)</span>
                    </p>
                  </div>
                </div>
                <Link className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-line text-[12.5px] font-semibold hover:border-primary/40" href="/customer">
                  <Heart className="h-4 w-4" /> View Owner Profile
                </Link>
              </Card>

              <Card className="p-4">
                <p className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wide text-muted">
                  <MessageCircle className="h-4 w-4 text-primary" /> Listing Agent
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <Avatar alt="Tsion Bekele" size={56} src={IMG.avatarAgent} ring={false} />
                  <div className="min-w-0">
                    <p className="flex items-center gap-1 font-display text-[15px] font-bold text-foreground">
                      Tsion Bekele <BadgeCheck className="h-4 w-4 text-ok" />
                    </p>
                    <p className="text-[12px] text-muted">Certified Real Estate Agent</p>
                    <p className="mt-1 flex items-center gap-1 text-[12px] font-semibold text-golddeep">
                      <Star className="h-3.5 w-3.5 fill-gold text-gold" /> 4.8 <span className="font-normal text-muted">(74 reviews)</span>
                    </p>
                  </div>
                  <div className="ml-auto flex gap-1.5">
                    <a aria-label="Call agent" className="grid h-9 w-9 place-items-center rounded-lg border border-line text-primary hover:bg-brandsoft" href="tel:+251911234567">
                      <Phone className="h-4 w-4" />
                    </a>
                    <Link aria-label="Chat with agent" className="grid h-9 w-9 place-items-center rounded-lg border border-line text-primary hover:bg-brandsoft" href="/messages">
                      <MessageCircle className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Link className="inline-flex h-10 items-center justify-center rounded-xl border border-line text-[12.5px] font-semibold" href="/agents">
                    View Profile
                  </Link>
                  <Link className="inline-flex h-10 items-center justify-center rounded-xl border border-line text-[12.5px] font-semibold" href="/search">
                    All Listings (56)
                  </Link>
                </div>
              </Card>

              <Card className="p-4">
                <p className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wide text-muted">
                  <ShieldCheck className="h-4 w-4 text-ok" /> Verification &amp; Compliance
                </p>
                <ul className="mt-3 space-y-2.5 text-[13px]">
                  {["KYC Verification", "Title (Carta) Verification", "Ownership Check"].map((item) => (
                    <li className="flex items-center justify-between" key={item}>
                      <span className="flex items-center gap-2 text-foreground/85">
                        <IconBox className="h-7 w-7" tone="green">
                          <ShieldCheck className="h-3.5 w-3.5" />
                        </IconBox>
                        {item}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[12px] font-bold text-ok">
                        <Check className="h-3.5 w-3.5" /> Verified
                      </span>
                    </li>
                  ))}
                </ul>
                <Link className="mt-3 inline-flex h-10 w-full items-center justify-between rounded-xl border border-line px-3.5 text-[12.5px] font-semibold hover:border-primary/40" href="#documents">
                  View Verification Documents <ChevronRight className="h-4 w-4" />
                </Link>
              </Card>
            </div>
          </aside>
        </div>

        {similar.length > 0 && (
          <section className="mt-12">
            <div className="mb-4 flex items-end justify-between">
              <h2 className="font-display text-[22px] font-extrabold">Similar Properties in {listing.neighborhood}</h2>
              <Link className="text-[12.5px] font-semibold text-primary hover:text-deep" href="/search">View All →</Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((item) => (
                <ListingCard key={item.slug} listing={item} />
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  )
}
