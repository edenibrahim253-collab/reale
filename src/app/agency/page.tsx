import type { Metadata } from "next"
import Link from "next/link"
import {
  BadgeCheck,
  ChevronRight,
  Clock,
  Crown,
  Eye,
  Handshake,
  MessageSquare,
  Phone,
  Rocket,
  Send,
  Star,
  TrendingUp,
  Users,
  Video,
  Eye as ViewsIcon,
} from "lucide-react"
import { PortalShell } from "@/components/ee/portal-shell"
import { SettingsPanel } from "@/components/ee/settings-panel"
import { LeadsChart } from "@/components/ee/charts"
import { Avatar, Card, Donut, IconBox, Metric, Panel, Pill, Progress } from "@/components/ee/ui"
import { IMG, etb, leadConversionSeries } from "@/lib/ee-data"

export const metadata: Metadata = {
  title: "Monetization & Growth | EthioEstate Agency Workspace",
  description: "Grow your agency with subscriptions, property boosts, lead credits and premium tools.",
}

const plans = [
  {
    name: "Starter",
    price: 1990,
    audience: "For individual agents",
    features: ["Up to 10 listings", "50 lead credits / month", "Standard visibility", "Basic reports"],
    cta: "Choose Plan",
    current: false,
  },
  {
    name: "Professional",
    price: 4990,
    audience: "For growing agencies",
    features: ["Up to 50 listings", "200 lead credits / month", "Featured boost (5 properties)", "Advanced reports & analytics", "Priority support"],
    cta: "Current Plan",
    current: true,
  },
  {
    name: "Enterprise",
    price: 9990,
    audience: "For large agencies",
    features: ["Unlimited listings", "500+ lead credits / month", "Featured boosts (20 properties)", "Team & role management", "Custom reports & API access"],
    cta: "Contact Sales",
    current: false,
  },
]

const boosts = [
  { name: "Featured", price: "ETB 2,500 / 7 days", detail: "Show on homepage" },
  { name: "Priority", price: "ETB 5,000 / 14 days", detail: "Top of search" },
  { name: "Super Boost", price: "ETB 10,000 / 30 days", detail: "All channels + banner" },
]

const clients = [
  { name: "Tigist M.", preview: "3 Bedroom Apartment · 2 min ago", unread: 2, avatar: IMG.avatarAgent, active: true },
  { name: "Henok D.", preview: "Villa – Gelan · 15 min ago", unread: 0, avatar: IMG.avatarCustomer, active: false },
  { name: "Meklam A.", preview: "Office Space · 1 hour ago", unread: 0, avatar: IMG.avatarOwner, active: false },
]

const topProperties = [
  { title: "3 Bedroom Apartment – Bole", price: etb(18_500_000), views: 2840, inquiries: 42, image: IMG.apartment },
  { title: "Luxury Villa – Gelan", price: etb(45_000_000), views: 1960, inquiries: 28, image: IMG.villa },
  { title: "Office Space – Kazanchis", price: etb(28_000_000), views: 1420, inquiries: 19, image: IMG.office },
]

const ratings = [
  { stars: 5, pct: 75 },
  { stars: 4, pct: 18 },
  { stars: 3, pct: 5 },
  { stars: 2, pct: 1 },
  { stars: 1, pct: 1 },
]

export default function AgencyPage() {
  return (
    <PortalShell active="Monetization" portal="agency">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-muted">
            <span>Home</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span>Agency</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-foreground">Monetization &amp; Growth</span>
          </nav>
          <h1 className="mt-1.5 font-display text-[28px] font-extrabold leading-tight">Monetization &amp; Growth</h1>
          <p className="mt-1 text-[13px] text-muted">
            Grow your business with subscriptions, property boosts, leads, and premium tools.
          </p>
        </div>
        <div className="grid w-full gap-3 sm:w-auto sm:grid-cols-2 xl:grid-cols-4">
          <Metric hint="+24%" icon={<Users className="h-5 w-5" />} label="Total Leads" value="342" />
          <Metric icon={<BadgeCheck className="h-5 w-5" />} label="Active Listings" tone="gold" value="28" />
          <Metric hint="+62%" icon={<Eye className="h-5 w-5" />} label="Total Views" value="18,460" />
          <Metric hint="+37%" icon={<MessageSquare className="h-5 w-5" />} label="Inquiries" tone="gold" value="114" />
        </div>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-3">
        <div className="space-y-5">
          <Panel id="plans" className="scroll-mt-24" title="Agency Subscription" icon={<Crown className="h-4 w-4 text-primary" />} action={<span className="flex rounded-lg border border-line p-0.5 text-[11px] font-semibold"><span className="rounded-md px-2 py-0.5 text-muted">Monthly</span><span className="rounded-md bg-primary px-2 py-0.5 text-cream">Annual · Save 20%</span></span>}>
            <ul className="grid gap-3 sm:grid-cols-3">
              {plans.map((plan) => (
                <li
                  className={`relative flex flex-col rounded-2xl border p-3.5 ${
                    plan.current ? "border-primary bg-brandsoft/60 shadow-card" : "border-line bg-white"
                  }`}
                  key={plan.name}
                >
                  {plan.current && (
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-gold px-2 py-0.5 text-[9.5px] font-extrabold text-deep">
                      Most Popular
                    </span>
                  )}
                  <p className="text-[13px] font-extrabold">{plan.name}</p>
                  <p className="text-[10.5px] text-muted">{plan.audience}</p>
                  <p className="mt-2 font-display text-[18px] font-extrabold text-foreground">
                    ETB {plan.price.toLocaleString("en-US")}
                    <span className="text-[10.5px] font-medium text-muted"> /month</span>
                  </p>
                  <p className="text-[10px] text-muted">Billed annually</p>
                  <ul className="mt-2 flex-1 space-y-1 text-[10.5px] text-foreground/80">
                    {plan.features.map((feature) => (
                      <li className="flex gap-1.5" key={feature}>
                        <span className="text-ok">✓</span> {feature}
                      </li>
                    ))}
                  </ul>
                  <button
                    className={`mt-3 inline-flex h-9 items-center justify-center rounded-xl text-[11.5px] font-bold ${
                      plan.current ? "bg-primary text-cream" : "border border-line text-foreground"
                    }`}
                    type="button"
                  >
                    {plan.cta}
                  </button>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel id="boosts" className="scroll-mt-24" title="Featured Property Boosts" icon={<Rocket className="h-4 w-4 text-primary" />}>
            <p className="text-[11.5px] text-muted">Increase visibility and get more inquiries.</p>
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-line p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="h-14 w-20 rounded-xl object-cover" src={IMG.apartment} />
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-bold">3 Bedroom Apartment</p>
                <p className="text-[11px] text-muted">Bole, Addis Ababa</p>
                <p className="text-[12px] font-bold text-primary">{etb(18_500_000)}</p>
                <p className="mt-0.5 flex items-center gap-3 text-[10.5px] text-muted">
                  <span className="inline-flex items-center gap-1"><ViewsIcon className="h-3 w-3" /> 2,840</span>
                  <span className="inline-flex items-center gap-1"><MessageSquare className="h-3 w-3" /> 42</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> 7 days left</span>
                </p>
              </div>
              <span className="flex flex-col items-end gap-1">
                <Pill tone="green">Boost Active</Pill>
              </span>
            </div>
            <ul className="mt-3 grid grid-cols-3 gap-2">
              {boosts.map((boost, index) => (
                <li
                  className={`rounded-xl border px-2.5 py-2.5 ${index === 0 ? "border-primary bg-brandsoft/60" : "border-line"}`}
                  key={boost.name}
                >
                  <p className="flex items-center justify-between text-[11.5px] font-bold">
                    {boost.name}
                    {index === 0 && <span className="text-ok">✓</span>}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-muted">{boost.detail}</p>
                  <p className="mt-1 text-[11px] font-bold text-primary">{boost.price}</p>
                </li>
              ))}
            </ul>
            <button className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-primary text-[12.5px] font-bold text-cream" type="button">
              <Rocket className="h-4 w-4" /> Boost Property Now
            </button>
          </Panel>
        </div>

        <div className="space-y-5">
          <Panel id="credits" className="scroll-mt-24" title="Lead Credit Management" icon={<Star className="h-4 w-4 text-primary" />}>
            <p className="text-[11.5px] text-muted">Use credits to view leads, contact clients and access premium inquiries.</p>
            <div className="mt-3 flex items-center gap-5">
              <Donut ariaLabel="350 of 500 credits available" color="#14523c" size={104} stroke={12} value={70}>
                <span>
                  <span className="block font-display text-[19px] font-extrabold">350</span>
                  <span className="block text-[10px] text-muted">Credits</span>
                </span>
              </Donut>
              <ul className="flex-1 space-y-2 text-[12px]">
                <li className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" /> Available
                  <span className="ml-auto font-bold">350</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-gold" /> Used (This Month)
                  <span className="ml-auto font-bold">150</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#cfe3d7]" /> Total (Monthly)
                  <span className="ml-auto font-bold">500</span>
                </li>
              </ul>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button className="inline-flex h-10 items-center justify-center rounded-xl bg-primary text-[12.5px] font-bold text-cream" type="button">
                Buy Credits
              </button>
              <button className="inline-flex h-10 items-center justify-center rounded-xl border border-line text-[12.5px] font-semibold" type="button">
                Credit Transactions
              </button>
            </div>
          </Panel>

          <Panel id="comms" className="scroll-mt-24" title="Client Communication" icon={<MessageSquare className="h-4 w-4 text-primary" />}>
            <p className="text-[11.5px] text-muted">Connect with clients securely using masked chat, calls and live tours.</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["Masked Chat", "Masked Call", "Live Co-Touring"].map((tab, index) => (
                <span
                  className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[11.5px] font-semibold ${
                    index === 0 ? "bg-primary text-cream" : "border border-line text-foreground/75"
                  }`}
                  key={tab}
                >
                  {tab}
                </span>
              ))}
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-[170px_1fr]">
              <ul className="space-y-2">
                {clients.map((client) => (
                  <li
                    className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 ${client.active ? "border-primary/40 bg-brandsoft/60" : "border-line"}`}
                    key={client.name}
                  >
                    <Avatar alt={client.name} size={32} src={client.avatar} ring={false} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[12px] font-bold">{client.name}</span>
                      <span className="block truncate text-[10.5px] text-muted">{client.preview}</span>
                    </span>
                    {client.unread > 0 && (
                      <span className="grid h-4 w-4 place-items-center rounded-full bg-danger text-[9px] font-bold text-white">{client.unread}</span>
                    )}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col rounded-xl border border-line">
                <div className="flex items-center gap-2 border-b border-line px-3 py-2">
                  <Avatar alt="Tigist M." size={28} src={IMG.avatarAgent} ring={false} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12px] font-bold">Tigist M.</span>
                    <span className="block truncate text-[10px] text-muted">Viewing request · Masked ID: C-4827</span>
                  </span>
                  <Phone className="h-3.5 w-3.5 text-primary" />
                  <Video className="h-3.5 w-3.5 text-primary" />
                </div>
                <div className="space-y-2.5 p-3 text-[11.5px]">
                  <p className="max-w-[90%] rounded-2xl rounded-bl-md bg-surface px-3 py-2">
                    I&apos;m interested in the 3 bedroom apartment in Bole. Can we schedule a viewing?
                    <span className="mt-1 block text-[10px] text-muted">10:24 AM</span>
                  </p>
                  <p className="ml-auto max-w-[90%] rounded-2xl rounded-br-md bg-brandsoft px-3 py-2">
                    Of course. We can arrange a viewing tomorrow at 11:00 AM. Shall I confirm?
                    <span className="mt-1 block text-right text-[10px] text-muted">10:31 AM ✓✓</span>
                  </p>
                </div>
                <div className="mt-auto flex items-center gap-2 border-t border-line px-3 py-2">
                  <label className="sr-only" htmlFor="agency-chat">Type a message</label>
                  <input className="w-full bg-transparent text-[11.5px] outline-none" id="agency-chat" placeholder="Type a message..." />
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-cream"><Send className="h-3.5 w-3.5" /></span>
                </div>
              </div>
            </div>
          </Panel>

          <Panel id="cotour" className="scroll-mt-24" title="Live Video Co-Touring" icon={<Video className="h-4 w-4 text-primary" />}>
            <div className="relative overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="Live co-touring session with a client" className="h-44 w-full object-cover" src={IMG.interior} />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-danger px-2 py-0.5 text-[10.5px] font-bold text-white">
                ● LIVE
              </span>
              <span className="absolute right-3 top-3 rounded-md bg-black/60 px-2 py-0.5 text-[10.5px] font-semibold text-white">12:36</span>
              <div className="absolute bottom-3 left-3 flex gap-2">
                <Avatar alt="Agent" size={30} src={IMG.avatarOwner} ring />
                <Avatar alt="Client" size={30} src={IMG.avatarAgent} ring />
              </div>
              <div className="absolute bottom-3 right-3 flex gap-1.5">
                {[Phone, Video, MessageSquare].map((Icon, index) => (
                  <span className={`grid h-8 w-8 place-items-center rounded-full ${index === 1 ? "bg-danger text-white" : "bg-black/60 text-white"}`} key={index}>
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-2 text-[11.5px] text-muted">Show properties in real time with clients on a shared live tour.</p>
          </Panel>
        </div>

        <div className="space-y-5">
          <Panel id="reports" className="scroll-mt-24" title="Reports & Analytics" icon={<TrendingUp className="h-4 w-4 text-primary" />} action={<span className="rounded-lg border border-line px-2.5 py-1 text-[11px] font-semibold">Last 30 Days</span>}>
            <ul className="grid grid-cols-2 gap-2">
              {[
                ["Leads", "342", "+24%"],
                ["Inquiries", "114", "+37%"],
                ["Listings Views", "18,460", "+62%"],
                ["Conversions", "21", "+40%"],
              ].map(([label, value, change]) => (
                <li className="flex items-center gap-2.5 rounded-xl border border-line bg-surface/60 px-3 py-2.5" key={label}>
                  <IconBox className="h-8 w-8"><TrendingUp className="h-4 w-4" /></IconBox>
                  <span>
                    <span className="block text-[10.5px] text-muted">{label}</span>
                    <span className="block font-display text-[14px] font-extrabold">{value}</span>
                    <span className="block text-[10px] font-semibold text-ok">↗ {change}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[12px] font-bold">Leads &amp; Conversions</p>
            <LeadsChart data={leadConversionSeries} />
            <p className="mt-1 flex items-center justify-end gap-4 text-[10.5px] text-muted">
              <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-3 bg-primary" /> Leads</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-3 bg-gold" /> Conversions</span>
            </p>
          </Panel>

          <Panel title="Top Performing Properties" icon={<Star className="h-4 w-4 text-primary" />}>
            <ul className="space-y-3">
              {topProperties.map((property) => (
                <li className="flex items-center gap-3" key={property.title}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" className="h-12 w-16 rounded-lg object-cover" src={property.image} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] font-bold">{property.title}</p>
                    <p className="text-[11.5px] font-semibold text-primary">{property.price}</p>
                  </div>
                  <div className="text-right text-[10.5px] text-muted">
                    <p className="inline-flex items-center gap-1"><Eye className="h-3 w-3" /> {property.views.toLocaleString("en-US")}</p>
                    <p className="inline-flex items-center gap-1"><MessageSquare className="h-3 w-3" /> {property.inquiries}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel id="reviews" className="scroll-mt-24" title="Reviews & Ratings" icon={<Star className="h-4 w-4 text-primary" />}>
            <div className="flex gap-5">
              <div className="shrink-0">
                <p className="font-display text-[30px] font-extrabold leading-none">4.8<span className="text-[14px] text-muted">/5</span></p>
                <p className="text-[11px] text-muted">(216 reviews)</p>
                <p className="mt-1 flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star className="h-3.5 w-3.5 fill-gold" key={index} />
                  ))}
                </p>
              </div>
              <ul className="flex-1 space-y-1.5">
                {ratings.map((rating) => (
                  <li className="flex items-center gap-2 text-[11px]" key={rating.stars}>
                    <span className="w-10 text-muted">{rating.stars} ★</span>
                    <Progress className="h-1.5 flex-1" tone="#d6a441" value={rating.pct} />
                    <span className="w-8 text-right text-muted">{rating.pct}%</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-3 rounded-xl border border-line bg-surface/60 p-3">
              <div className="flex items-center gap-2">
                <Avatar alt="Selam A." size={30} src={IMG.avatarAgent} ring={false} />
                <p className="text-[12px] font-bold">Selam A.</p>
                <span className="text-gold">★★★★★</span>
                <span className="ml-auto text-[10.5px] text-muted">2 days ago</span>
              </div>
              <p className="mt-2 text-[11.5px] leading-5 text-foreground/80">
                “Professional and responsive team. They helped me find a great apartment in Bole. Highly recommended!”
              </p>
              <Pill className="mt-2" tone="green">✓ Verified Client</Pill>
            </div>
          </Panel>

          <Card className="border-gold/40 bg-goldsoft/60 p-4">
            <div className="flex items-center gap-3">
              <IconBox className="h-11 w-11" tone="gold"><Crown className="h-5 w-5" /></IconBox>
              <div>
                <p className="font-display text-[15px] font-extrabold">SuperAgent Status</p>
                <p className="text-[11.5px] text-muted">Stand out, get more leads and higher trust.</p>
              </div>
            </div>
            <ul className="mt-3 grid grid-cols-2 gap-1.5 text-[11.5px] text-foreground/80">
              {["Higher listing visibility", "Priority in lead distribution", "SuperAgent badge on profile", "Access to premium leads"].map((item) => (
                <li className="flex items-center gap-1.5" key={item}>
                  <span className="text-ok">✓</span> {item}
                </li>
              ))}
            </ul>
            <Link
              className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-gold text-[12.5px] font-bold text-deep"
              href="/agency#plans"
            >
              <Handshake className="h-4 w-4" /> You are a SuperAgent
            </Link>
          </Card>
        </div>
      </div>

      <SettingsPanel className="mt-5" portalName="Agency Account" />
    </PortalShell>
  )
}
