import type { Metadata } from "next"
import Link from "next/link"
import {
  AlertTriangle,
  BadgeCheck,
  Building2,
  Check,
  ChevronRight,
  ClipboardList,
  Database,
  FileText,
  Home,
  KeyRound,
  Pencil,
  Plus,
  ShieldCheck,
  Users,
  UserPlus,
  Wrench,
} from "lucide-react"
import { PortalShell } from "@/components/ee/portal-shell"
import { SettingsPanel } from "@/components/ee/settings-panel"
import { Avatar, Donut, IconBox, Metric, Panel, Pill, Progress } from "@/components/ee/ui"
import { IMG, etb } from "@/lib/ee-data"

export const metadata: Metadata = {
  title: "Owner Dashboard | EthioEstate",
  description: "Manage your properties, agents, verifications and listing health on EthioEstate.",
}

const ownerRows = [
  {
    title: "3 Bedroom Apartment",
    id: "ET-PR-10492",
    location: "Bole, Addis Ababa",
    type: "Sale",
    price: etb(18_500_000),
    freshness: "Updated 3 days ago",
    next: "Next update in 11 days",
    progress: 78,
    tone: "green" as const,
    status: "Published",
    image: IMG.apartment,
  },
  {
    title: "Luxury Villa",
    id: "ET-PR-10377",
    location: "Ayat, Addis Ababa",
    type: "Rent",
    price: "ETB 95,000 / month",
    freshness: "Updated 20 days ago",
    next: "Next update in 10 days",
    progress: 46,
    tone: "gold" as const,
    status: "Pending Review",
    image: IMG.villa,
  },
  {
    title: "3 Bedroom Apartment",
    id: "ET-PR-10501",
    location: "Bole, Addis Ababa",
    type: "Sale",
    price: etb(18_400_000),
    freshness: "No update for 34 days",
    next: "Needs proof-of-life",
    progress: 8,
    tone: "red" as const,
    status: "Action Required",
    image: IMG.townhouse,
  },
]

const quickActions = [
  { label: "Add Property", href: "/owner/add-property", icon: ClipboardList },
  { label: "Edit Property", href: "/owner/add-property", icon: Pencil },
  { label: "Invite Agent", href: "/owner#agents", icon: UserPlus },
  { label: "Manage Access", href: "/owner#agents", icon: ShieldCheck },
]

const agents = [
  { name: "Mekdes Tadesse", role: "Independent Agent", listings: 4, avatar: IMG.avatarAgent, status: "Active" },
  { name: "Samuel Tadesse", role: "Addis Prime Realty", listings: 3, avatar: IMG.avatarCustomer, status: "Active" },
  { name: "Hanna Mengesha", role: "Property Consultant", listings: 2, avatar: IMG.avatarAgent, status: "Invited" },
]

export default function OwnerDashboardPage() {
  return (
    <PortalShell active="Dashboard" portal="owner">
      <section className="relative mb-5 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="absolute inset-0 h-full w-full object-cover" src={IMG.hero} />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/92 to-white/40" />
        <div className="relative flex flex-wrap items-end justify-between gap-4 p-5 lg:p-6">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-golddeep">Owner Dashboard</p>
            <h1 className="mt-1.5 font-display text-[30px] font-extrabold leading-tight text-foreground sm:text-[34px]">
              Welcome back, Abebe
            </h1>
            <p className="mt-1.5 text-[13px] text-muted">
              Manage your properties, agents, verifications and operations in one place.
            </p>
          </div>
          <Link
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-4 text-[13px] font-bold text-cream shadow-pill transition hover:bg-deep"
            href="/owner/add-property"
          >
            <Plus className="h-4 w-4" /> Add Property
          </Link>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Metric icon={<Home className="h-5 w-5" />} label="Total Properties" tone="gold" value="12" />
        <Metric icon={<Check className="h-5 w-5" />} label="Published" tone="green" value="8" />
        <Metric icon={<ClipboardList className="h-5 w-5" />} label="Pending Review" tone="gold" value="2" />
        <Metric icon={<AlertTriangle className="h-5 w-5" />} label="Action Required" tone="red" value="1" />
        <Metric icon={<Users className="h-5 w-5" />} label="My Agents" tone="green" value="3" />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-3">
        <Panel id="verification" title="Verification & Compliance" icon={<BadgeCheck className="h-4 w-4 text-primary" />}>
          <ul className="space-y-4">
            <li>
              <div className="flex items-center gap-3">
                <IconBox tone="green"><ShieldCheck className="h-4 w-4" /></IconBox>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-bold">KYC Verification</p>
                  <p className="text-[11.5px] text-muted">Identity, business and address verification</p>
                </div>
                <Pill tone="green">Verified</Pill>
              </div>
              <Progress className="mt-2.5" value={100} />
            </li>
            <li>
              <div className="flex items-center gap-3">
                <IconBox tone="gold"><FileText className="h-4 w-4" /></IconBox>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-bold">Carta (Title Deed) Verification</p>
                  <p className="text-[11.5px] text-muted">Property ownership and title validation</p>
                </div>
                <Pill tone="gold">In Review</Pill>
              </div>
              <Progress className="mt-2.5" tone="#d6a441" value={80} />
            </li>
          </ul>
        </Panel>

        <Panel title="Listing Health & Freshness" icon={<Wrench className="h-4 w-4 text-primary" />}>
          <div className="flex items-center gap-5">
            <Donut ariaLabel="86 percent healthy listings" value={86}>
              <span>
                <span className="block font-display text-[19px] font-extrabold text-foreground">86%</span>
                <span className="block text-[10px] text-muted">Healthy Listings</span>
              </span>
            </Donut>
            <ul className="flex-1 space-y-2 text-[12.5px]">
              <li className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-ok" /> Fresh (≤ 14 days)
                <span className="ml-auto font-bold">8</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-gold" /> Due for Update (15 – 30 days)
                <span className="ml-auto font-bold">2</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-danger" /> Expired (&gt; 30 days)
                <span className="ml-auto font-bold">1</span>
              </li>
            </ul>
          </div>
        </Panel>

        <Panel title="Quick Actions" icon={<KeyRound className="h-4 w-4 text-primary" />}>
          <ul className="grid grid-cols-2 gap-3">
            {quickActions.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <Link
                  className="flex flex-col items-center gap-2 rounded-xl border border-line bg-surface/50 px-3 py-4 text-center text-[12px] font-semibold text-foreground/85 transition hover:border-primary/40 hover:bg-brandsoft"
                  href={href}
                >
                  <Icon className="h-5 w-5 text-golddeep" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Panel
          id="properties"
          className="scroll-mt-24"
          title="My Properties (12)"
          icon={<Building2 className="h-4 w-4 text-primary" />}
          action={
            <div className="flex flex-wrap items-center gap-1.5">
              {["My Properties (12)", "Drafts (1)", "Pending Approval (2)", "Rejected (0)"].map((tab, index) => (
                <span
                  className={`rounded-lg px-2.5 py-1 text-[11.5px] font-semibold ${
                    index === 0 ? "bg-primary text-cream" : "bg-surface text-foreground/70"
                  }`}
                  key={tab}
                >
                  {tab}
                </span>
              ))}
            </div>
          }
          bodyClassName="p-0"
        >
          <ul className="divide-y divide-line">
            {ownerRows.map((row) => (
              <li className="grid gap-4 p-4 lg:grid-cols-[minmax(0,1.6fr)_auto_minmax(0,1fr)_auto] lg:items-center" key={row.id}>
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt={row.title} className="h-16 w-20 rounded-xl object-cover" src={row.image} />
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-bold text-foreground">{row.title}</p>
                    <p className="text-[11.5px] text-muted">{row.location}</p>
                    <p className="text-[11px] text-muted/80">ID: {row.id}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <Pill tone={row.type === "Sale" ? "green" : "gold"}>{row.type}</Pill>
                  <span className="text-[13px] font-bold text-foreground">{row.price}</span>
                </div>
                <div>
                  <p className="text-[12px] font-semibold text-foreground/85">{row.freshness}</p>
                  <p className="text-[11.5px] text-muted">{row.next}</p>
                  <Progress className="mt-1.5" tone={row.tone === "red" ? "#c0392b" : row.tone === "gold" ? "#d6a441" : "#1f7a4d"} value={row.progress} />
                </div>
                <div className="flex items-center gap-2">
                  <Pill tone="green">KYC</Pill>
                  <Pill tone="green">Carta</Pill>
                  <Pill tone={row.tone === "green" ? "green" : row.tone === "gold" ? "gold" : "red"}>{row.status}</Pill>
                  <Link aria-label={`Open ${row.title}`} className="grid h-8 w-8 place-items-center rounded-lg border border-line text-muted hover:text-primary" href="/owner/add-property">
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <div className="space-y-5">
          <Panel title="Property Moderation" icon={<BadgeCheck className="h-4 w-4 text-primary" />}>
            <ul className="space-y-2.5 text-[13px]">
              {[
                ["Published", 8, "ok"],
                ["Pending Review", 2, "gold"],
                ["Action Required", 1, "danger"],
                ["Rejected", 0, "muted"],
              ].map(([label, count, tone]) => (
                <li className="flex items-center justify-between" key={String(label)}>
                  <span className="flex items-center gap-2 text-foreground/85">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        tone === "ok" ? "bg-ok" : tone === "gold" ? "bg-gold" : tone === "danger" ? "bg-danger" : "bg-muted/40"
                      }`}
                    />
                    {label}
                  </span>
                  <span className="font-display text-[14px] font-bold">{count}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel id="security" className="scroll-mt-24" title="Security & Backup" icon={<Database className="h-4 w-4 text-primary" />} action={<Pill tone="green">Healthy</Pill>}>
            <ul className="space-y-3 text-[12.5px]">
              {[
                ["Last Backup", "Dec 23, 2026 at 02:30 AM", true],
                ["Auto Backup", "Daily (02:00 AM)", true],
                ["Two-Factor Authentication (MFA)", "Enabled", true],
                ["Login Activity", "3 new logins (this week)", true],
                ["Data Security", "Encrypted & protected", true],
              ].map(([label, value, ok]) => (
                <li className="flex items-start gap-2.5" key={String(label)}>
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-oksoft text-ok">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-foreground">{label}</span>
                    <span className="block text-[11.5px] text-muted">{value}</span>
                  </span>
                  {ok && <Check className="ml-auto h-4 w-4 text-ok" />}
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4 rounded-2xl border border-danger/25 bg-dangersoft p-4">
        <AlertTriangle className="h-6 w-6 shrink-0 text-danger" />
        <div className="min-w-0 flex-1">
          <p className="font-display text-[15px] font-bold text-danger">Possible Duplicate Listing Detected</p>
          <p className="text-[12.5px] text-foreground/80">
            This property (ET-PR-10501) may be a duplicate of ET-PR-10492 (similar title, location, price and photos).
          </p>
        </div>
        <button className="inline-flex h-10 items-center rounded-xl bg-danger px-4 text-[12.5px] font-bold text-white" type="button">
          Review &amp; Resolve
        </button>
        <Link className="text-[12.5px] font-semibold text-danger underline" href="/admin/moderation">
          View Both Listings
        </Link>
      </div>

      <Panel id="agents" className="mt-5 scroll-mt-24" title="My Agents (3)" icon={<Users className="h-4 w-4 text-primary" />} action={<Link className="text-[12px] font-semibold text-primary" href="/owner/add-property">Invite Agent →</Link>}>
        <ul className="grid gap-3 sm:grid-cols-3">
          {agents.map((agent) => (
            <li className="flex items-center gap-3 rounded-xl border border-line bg-surface/50 p-3" key={agent.name}>
              <Avatar alt={agent.name} size={44} src={agent.avatar} ring={false} />
              <div className="min-w-0">
                <p className="truncate text-[13px] font-bold">{agent.name}</p>
                <p className="truncate text-[11.5px] text-muted">
                  {agent.role} · {agent.listings} listings
                </p>
              </div>
              <Pill className="ml-auto" tone={agent.status === "Active" ? "green" : "gold"}>
                {agent.status}
              </Pill>
            </li>
          ))}
        </ul>
      </Panel>

      <SettingsPanel className="mt-5" portalName="Property Owner" />
    </PortalShell>
  )
}
