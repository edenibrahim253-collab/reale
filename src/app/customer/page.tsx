import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  Bell,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Handshake,
  Heart,
  MessageSquare,
  Phone,
  Star,
  Users,
  Video,
  Wallet,
} from "lucide-react"
import { PortalShell } from "@/components/ee/portal-shell"
import { SettingsPanel } from "@/components/ee/settings-panel"
import { Avatar, Card, IconBox, Metric, Panel, Pill } from "@/components/ee/ui"
import { IMG, etb, listings, notifications } from "@/lib/ee-data"

export const metadata: Metadata = {
  title: "My Dashboard | EthioEstate",
  description: "Track favorites, viewings, negotiations, reservations and transactions in one place.",
}

const favorites = [
  { slug: "luxury-villa-ayat", title: "4 Bedroom House", location: "Lebu, Addis Ababa", price: etb(28_500_000), image: IMG.villa },
  { slug: "3-bedroom-apartment-bole", title: "2 Bedroom Apartment", location: "Bole, Addis Ababa", price: etb(15_800_000), image: IMG.apartment },
  { slug: "modern-apartment-gerji", title: "Luxury Villa", location: "Gerji, Addis Ababa", price: etb(48_000_000), image: IMG.interior },
  { slug: "ethiotower-residence-offplan", title: "Off-plan Apartment", location: "Ayat, Addis Ababa", price: "From ETB 9,500,000", image: IMG.tower },
]

const leads = [
  { id: "LD-1056 – 3BR Apartment (Bole)", status: "Interested", tone: "green" as const, next: "Dec 24, 2026" },
  { id: "LD-1049 – Villa (Gerji)", status: "Follow-up", tone: "gold" as const, next: "Dec 26, 2026" },
  { id: "LD-1042 – Off-plan Unit (Ayat)", status: "Qualified", tone: "green" as const, next: "Dec 27, 2026" },
]

const transactions = [
  { label: "Reservation – Unit A-504", amount: etb(500_000), status: "Confirmed", tone: "green" as const, date: "Dec 18, 2026" },
  { label: "Offer Deposit – Bole Apt.", amount: etb(1_000_000), status: "Paid", tone: "green" as const, date: "Dec 10, 2026" },
  { label: "Commission Payment", amount: etb(120_000), status: "Completed", tone: "blue" as const, date: "Nov 28, 2026" },
]

export default function CustomerDashboardPage() {
  return (
    <PortalShell active="Dashboard" portal="customer">
      <section className="relative mb-5 overflow-hidden rounded-2xl text-cream">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="absolute inset-0 h-full w-full object-cover" src={IMG.hero} />
        <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/85 to-forest/25" />
        <div className="relative flex flex-wrap items-end justify-between gap-4 p-6">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-gold">Welcome to</p>
            <h1 className="mt-1 font-display text-[34px] font-extrabold leading-tight">EthioEstate</h1>
            <p className="mt-1.5 max-w-md text-[13.5px] leading-6 text-cream/80">
              Find, view and secure your next property anywhere in Ethiopia.
            </p>
          </div>
          <Link
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-gold px-4 text-[13px] font-bold text-deep transition hover:bg-[#e2b053]"
            href="/search"
          >
            Search properties <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_330px]">
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
            <Metric icon={<Heart className="h-5 w-5" />} label="Favorites" tone="red" value="12" />
            <Metric icon={<Users className="h-5 w-5" />} label="Active Leads" tone="green" value="6" />
            <Metric icon={<CalendarDays className="h-5 w-5" />} label="Upcoming Viewings" tone="gold" value="3" />
            <Metric icon={<Handshake className="h-5 w-5" />} label="Negotiations" tone="gold" value="2" />
            <Metric icon={<Wallet className="h-5 w-5" />} label="Reservation" tone="green" value="1" />
            <Metric icon={<Wallet className="h-5 w-5" />} label="Transactions" tone="green" value="4" />
          </div>

          <div className="grid gap-5 lg:grid-cols-2" id="viewings">
            <Panel title="Upcoming Viewing" icon={<CalendarDays className="h-4 w-4 text-primary" />} action={<Link className="text-[12px] font-semibold text-primary" href="/customer#viewings">View All →</Link>}>
              <div className="flex flex-wrap gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="3 Bedroom Apartment in Bole" className="h-28 w-40 rounded-xl object-cover" src={IMG.apartment} />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[16px] font-extrabold">3 Bedroom Apartment</p>
                  <p className="text-[12px] text-muted">Bole, Addis Ababa</p>
                  <ul className="mt-2 space-y-1 text-[12px] text-foreground/80">
                    <li className="flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5 text-muted" /> Tue, Dec 29, 2026</li>
                    <li className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-muted" /> 10:00 AM – 11:00 AM</li>
                  </ul>
                  <div className="mt-2 flex items-center gap-2">
                    <Avatar alt="Mekdes T." size={28} src={IMG.avatarAgent} ring={false} />
                    <span>
                      <span className="block text-[12px] font-bold">Mekdes T.</span>
                      <span className="block text-[10.5px] text-ok">Verified Agent</span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <Link className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary text-[12.5px] font-bold text-cream" href="/messages">
                  <Video className="h-4 w-4" /> Join Video Tour
                </Link>
                <button className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-line text-[12.5px] font-bold" type="button">
                  <CalendarDays className="h-4 w-4" /> Reschedule
                </button>
              </div>
            </Panel>

            <Panel id="negotiation" className="scroll-mt-24" title="Active Negotiation" icon={<Handshake className="h-4 w-4 text-primary" />} action={<Link className="text-[12px] font-semibold text-primary" href="/messages">View All →</Link>}>
              <div className="flex flex-wrap gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="Luxury Apartment in Kazanchis" className="h-28 w-40 rounded-xl object-cover" src={IMG.interior} />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[16px] font-extrabold">Luxury Apartment</p>
                  <p className="text-[12px] text-muted">Kazanchis, Addis Ababa</p>
                  <dl className="mt-2 space-y-1 text-[12px]">
                    <div className="flex justify-between gap-3">
                      <dt className="text-muted">Your Offer:</dt>
                      <dd className="font-bold">{etb(34_000_000)}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-muted">Seller Counter:</dt>
                      <dd className="font-bold">{etb(36_500_000)}</dd>
                    </div>
                  </dl>
                  <Pill className="mt-2" tone="gold">In Negotiation</Pill>
                </div>
              </div>
              <ol className="mt-4 grid grid-cols-4 gap-1 text-center text-[10.5px] font-semibold">
                {["Offer", "Counter", "Discussion", "Agreement"].map((step, index) => (
                  <li key={step}>
                    <span className={`mx-auto grid h-6 w-6 place-items-center rounded-full text-[10px] ${index < 2 ? "bg-ok text-white" : "bg-surface text-muted ring-1 ring-line"}`}>
                      {index < 2 ? <Check className="h-3 w-3" /> : index + 1}
                    </span>
                    <p className="mt-1 text-foreground/80">{step}</p>
                  </li>
                ))}
              </ol>
              <Link className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-primary text-[12.5px] font-bold text-cream" href="/messages">
                Continue Negotiation
              </Link>
            </Panel>
          </div>

          <Panel
            id="favorites"
            className="scroll-mt-24"
            title="My Favorites (12)"
            icon={<Heart className="h-4 w-4 text-danger" />}
            action={<Link className="text-[12px] font-semibold text-primary" href="/saved">View All →</Link>}
          >
            <div className="relative">
              <button aria-label="Scroll favorites left" className="absolute -left-2 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-line bg-white shadow-card lg:grid" type="button">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <ul className="no-scrollbar flex gap-4 overflow-x-auto pb-1">
                {favorites.map((item) => (
                  <li className="w-[200px] shrink-0" key={item.slug}>
                    <Link className="group block" href={`/properties/${item.slug}`}>
                      <span className="relative block overflow-hidden rounded-xl">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img alt={item.title} className="h-28 w-full object-cover transition group-hover:scale-[1.03]" src={item.image} />
                        <span className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-white/95 text-danger">
                          <Heart className="h-3.5 w-3.5 fill-danger" />
                        </span>
                      </span>
                      <span className="mt-2 block text-[12.5px] font-bold text-foreground">{item.title}</span>
                      <span className="block text-[11px] text-muted">{item.location}</span>
                      <span className="block text-[12.5px] font-extrabold text-primary">{item.price}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <button aria-label="Scroll favorites right" className="absolute -right-2 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-line bg-white shadow-card lg:grid" type="button">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </Panel>

          <div className="grid gap-5 lg:grid-cols-2" id="leads">
            <Panel title="Lead Details & Follow-up" icon={<Users className="h-4 w-4 text-primary" />}>
              <ul className="divide-y divide-line text-[12px]">
                {leads.map((lead) => (
                  <li className="flex items-center gap-2 py-2.5" key={lead.id}>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{lead.id}</span>
                      <span className="block text-[11px] text-muted">Next follow-up: {lead.next}</span>
                    </span>
                    <Pill tone={lead.tone}>{lead.status}</Pill>
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-line text-primary">
                      <Phone className="h-3.5 w-3.5" />
                    </span>
                  </li>
                ))}
              </ul>
            </Panel>

            <Panel id="transactions" className="scroll-mt-24" title="Transaction History" icon={<Wallet className="h-4 w-4 text-primary" />}>
              <ul className="divide-y divide-line text-[12px]">
                {transactions.map((item) => (
                  <li className="flex items-center gap-2 py-2.5" key={item.label}>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{item.label}</span>
                      <span className="block text-[11px] text-muted">{item.date}</span>
                    </span>
                    <span className="font-bold whitespace-nowrap">{item.amount}</span>
                    <Pill tone={item.tone}>{item.status}</Pill>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        </div>

        <aside className="space-y-5">
          <Panel title="Messages & Calls (Masked)" icon={<Phone className="h-4 w-4 text-primary" />} action={<Link className="text-[12px] font-semibold text-primary" href="/messages">View All →</Link>}>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Avatar alt="Mekdes T." size={38} src={IMG.avatarAgent} ring={false} />
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-bold">Agent – Mekdes T.</p>
                  <p className="truncate text-[11.5px] text-muted">The owner is open to a counter offer …</p>
                </div>
                <div className="text-right">
                  <p className="text-[10.5px] text-muted">10:24 AM</p>
                  <span className="mt-1 inline-grid h-5 w-5 place-items-center rounded-full bg-ok text-[10px] font-bold text-white">2</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Avatar alt="Sunrise Real Estate" size={38} src={IMG.avatarOwner} ring={false} />
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-bold">Owner – Sunrise Real Estate</p>
                  <p className="truncate text-[11.5px] text-muted">Viewing confirmed for Dec 29, 10:00 AM.</p>
                </div>
                <p className="text-[10.5px] text-muted">Yesterday</p>
              </li>
            </ul>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <Link className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-primary text-[11.5px] font-bold text-cream" href="/messages">
                Chat
              </Link>
              <Link className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-line text-[11.5px] font-semibold" href="/messages">
                <Phone className="h-3.5 w-3.5" /> Audio
              </Link>
              <Link className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-line text-[11.5px] font-semibold" href="/messages">
                <Video className="h-3.5 w-3.5" /> Video
              </Link>
            </div>
          </Panel>

          <Panel id="cotour" className="scroll-mt-24" title="Live Video Co-Touring" icon={<Video className="h-4 w-4 text-primary" />} action={<Link className="text-[12px] font-semibold text-primary" href="/messages">Start Tour →</Link>}>
            <p className="text-[11.5px] text-muted">Virtual Co-Tour with Agent</p>
            <div className="relative mt-2 overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="Live video co-tour with an agent" className="h-40 w-full object-cover" src={IMG.interior} />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md bg-danger px-2 py-0.5 text-[10.5px] font-bold text-white">● LIVE</span>
              <div className="absolute right-3 top-3 flex flex-col gap-2">
                <Avatar alt="Agent" size={34} src={IMG.avatarOwner} ring />
                <Avatar alt="Agent" size={34} src={IMG.avatarAgent} ring />
              </div>
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
                {[Phone, Video, MessageSquare].map((Icon, index) => (
                  <span className={`grid h-8 w-8 place-items-center rounded-full ${index === 2 ? "bg-danger text-white" : "bg-black/60 text-white"}`} key={index}>
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                ))}
              </div>
            </div>
          </Panel>

          <Panel id="notifications" className="scroll-mt-24" title="Notifications" icon={<Bell className="h-4 w-4 text-primary" />} action={<span className="text-[11.5px] text-muted">View All →</span>}>
            <ul className="space-y-3">
              {notifications.slice(0, 3).map((item) => (
                <li className="flex gap-2.5" key={item.title}>
                  <IconBox className="h-8 w-8" tone={item.tone}>
                    <Bell className="h-3.5 w-3.5" />
                  </IconBox>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-bold">{item.title}</span>
                    <span className="block text-[11px] leading-4 text-muted">{item.body}</span>
                  </span>
                  <span className="text-[10.5px] whitespace-nowrap text-muted">{item.time}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Reviews & Ratings" icon={<Star className="h-4 w-4 text-golddeep" />} action={<span className="text-[11.5px] text-muted">Write a Review →</span>}>
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="Bole Skyline Residence" className="h-14 w-20 rounded-xl object-cover" src={IMG.apartment} />
              <div className="min-w-0">
                <p className="text-[12.5px] font-bold">Bole Skyline Residence</p>
                <p className="text-[11px] text-muted">Your rating:</p>
                <p className="flex items-center gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star className="h-3.5 w-3.5 fill-gold" key={index} />
                  ))}
                  <span className="ml-1 text-[11px] font-bold text-foreground">5.0</span>
                </p>
              </div>
            </div>
            <p className="mt-2 text-[11.5px] leading-5 text-muted">
              “Great location, professional agent and smooth process.”
            </p>
          </Panel>
        </aside>
      </div>

      <SettingsPanel className="mt-5" portalName="Customer Account" />

      <p className="mt-5 text-center text-[11.5px] text-muted">
        Explore {listings.length}+ verified listings on the{" "}
        <Link className="font-semibold text-primary underline" href="/mobile">
          mobile app experience
        </Link>
        .
      </p>
    </PortalShell>
  )
}

