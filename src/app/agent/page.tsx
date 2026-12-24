import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Flag,
  Handshake,
  MapPin,
  MessageSquare,
  MoreVertical,
  Navigation,
  Phone,
  Plus,
  Radio,
  Search,
  Sparkles,
  TrendingUp,
  UserRound,
  Users,
  X,
} from "lucide-react"
import { PortalShell } from "@/components/ee/portal-shell"
import { SettingsPanel } from "@/components/ee/settings-panel"
import { MarketplaceMap } from "@/components/ee/marketplace-map"
import { Avatar, Card, IconBox, Metric, Panel, Pill } from "@/components/ee/ui"
import { IMG } from "@/lib/ee-data"

export const metadata: Metadata = {
  title: "Hybrid Agent Operations | EthioEstate Agent Workspace",
  description: "Manage independent agents, owner approvals, collaborations, leads, dispatch and field activities.",
}

const applications = [
  { name: "Mulugeta Tesfaye", role: "Independent Agent", applied: "Applied 2 hours ago", status: "Pending Review", avatar: IMG.avatarOwner },
  { name: "Hana Belay", role: "Independent Agent", applied: "Applied 5 hours ago", status: "Pending Review", avatar: IMG.avatarAgent },
  { name: "Dejene Worku", role: "Freelance Agent", applied: "Applied 1 day ago", status: "Verify & Approve", avatar: IMG.avatarCustomer },
]

const approvals = [
  { title: "Bole Apartment", applicant: "Hana Belay", tags: ["For Sale", "Owner Approval"], image: IMG.apartment },
  { title: "Ayat Villa", applicant: "Mulugeta T.", tags: ["For Rent", "Pending"], image: IMG.villa },
]

const dispatchSteps = [
  { label: "New Lead", time: "10:24 AM", done: true },
  { label: "Dispatching", time: "10:26 AM", done: true },
  { label: "Assigned", time: "10:27 AM", done: true },
  { label: "On-site", time: "11:05 AM", active: true },
  { label: "Completed", time: "—", done: false },
]

const availability = [
  { name: "Samuel Kebede", distance: "2.3 km · Bole", status: "Available", avatar: IMG.avatarCustomer, tone: "green" as const },
  { name: "Lidiya Tadesse", distance: "3.1 km · CMC", status: "Available", avatar: IMG.avatarAgent, tone: "green" as const },
  { name: "Bereket Assefa", distance: "4.5 km · Yeka", status: "On Viewing", avatar: IMG.avatarOwner, tone: "gold" as const },
  { name: "Ruth Mengistu", distance: "6.2 km · Bisrate", status: "Available", avatar: IMG.avatarAgent, tone: "green" as const },
]

const timeline = [
  { title: "Lead Created", time: "Today, 10:24 AM" },
  { title: "Agent Assigned (Samuel K.)", time: "Today, 10:27 AM" },
  { title: "GPS Check-in (On-site)", time: "Today, 11:05 AM", highlight: true },
  { title: "Follow-up Scheduled", time: "Tomorrow, 2:00 PM" },
]

const referrals = [
  { ref: "Ref-1042", by: "Hana Belay", amount: "ETB 72,000", status: "Pending", tone: "gold" as const },
  { ref: "Ref-1039", by: "Samuel K.", amount: "ETB 48,000", status: "Approved", tone: "green" as const },
  { ref: "Ref-1036", by: "Mulugeta T.", amount: "ETB 96,000", status: "Paid", tone: "green" as const },
]

export default function AgentOperationsPage() {
  return (
    <PortalShell active="Dashboard" portal="agent">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-muted">
            <span>Agents</span>
            <span>/</span>
            <span className="font-medium text-foreground">Hybrid Agent Operations</span>
          </nav>
          <h1 className="mt-1.5 font-display text-[28px] font-extrabold leading-tight">Hybrid Agent Operations</h1>
          <p className="mt-1 text-[13px] text-muted">
            Manage independent agents, owner approvals, collaborations, leads, dispatch and field activities.
          </p>
        </div>
        <Link
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-4 text-[13px] font-bold text-cream transition hover:bg-deep"
          href="/agent/finance"
        >
          <Plus className="h-4 w-4" /> Finance &amp; Rentals
        </Link>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Metric icon={<Users className="h-5 w-5" />} label="Total Agents" value="128" hint="+12% vs last 30 days" />
        <Metric icon={<BadgeCheck className="h-5 w-5" />} label="Verified" tone="green" value="102" />
        <Metric icon={<Clock className="h-5 w-5" />} label="Pending Approval" tone="gold" value="7" />
        <Metric icon={<Handshake className="h-5 w-5" />} label="Active Collaborations" tone="gold" value="14" />
        <Metric icon={<TrendingUp className="h-5 w-5" />} label="Referral Leads" value="38" hint="+9 this week" />
      </div>

      <nav aria-label="Operations sections" className="no-scrollbar mt-5 flex gap-1.5 overflow-x-auto rounded-2xl border border-line bg-white p-2 shadow-card">
        {["Overview", "Applications", "Approvals", "Collaboration", "Dispatch & Field", "Leads & CRM", "Referrals", "Availability"].map((tab, index) => (
          <span
            className={`inline-flex h-10 shrink-0 items-center rounded-xl px-3.5 text-[12.5px] font-semibold ${
              index === 0 ? "bg-primary text-cream" : "text-foreground/75 hover:bg-surface"
            }`}
            key={tab}
          >
            {tab}
          </span>
        ))}
      </nav>

      <div className="mt-5 grid gap-5 xl:grid-cols-3">
        <div className="space-y-5">
          <Panel title="Agent Applications (7)" icon={<UserRound className="h-4 w-4 text-primary" />} action={<Link className="text-[12px] font-semibold text-primary" href="/agent#leads">View All →</Link>}>
            <ul className="space-y-3">
              {applications.map((applicant) => (
                <li className="flex items-center gap-3" key={applicant.name}>
                  <Avatar alt={applicant.name} size={44} src={applicant.avatar} ring={false} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-bold">{applicant.name}</p>
                    <p className="text-[11.5px] text-muted">{applicant.role}</p>
                    <p className="text-[11px] text-muted/80">{applicant.applied}</p>
                  </div>
                  <Pill tone={applicant.status === "Pending Review" ? "gold" : "green"}>{applicant.status}</Pill>
                  <MoreVertical className="h-4 w-4 shrink-0 text-muted" />
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Owner Approvals (5)" icon={<CheckCircle2 className="h-4 w-4 text-primary" />} action={<Link className="text-[12px] font-semibold text-primary" href="/admin/moderation">View All →</Link>}>
            <ul className="space-y-4">
              {approvals.map((item) => (
                <li key={item.title}>
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img alt={item.title} className="h-14 w-20 rounded-xl object-cover" src={item.image} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-bold">{item.title}</p>
                      <p className="text-[11.5px] text-muted">Applied by: {item.applicant}</p>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <Pill key={tag} tone={tag === "Owner Approval" || tag === "Pending" ? "gold" : "green"}>
                            {tag}
                          </Pill>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 flex gap-2">
                    <button className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary text-[12px] font-bold text-cream" type="button">
                      <Check className="h-3.5 w-3.5" /> Approve
                    </button>
                    <button className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-danger/30 text-[12px] font-bold text-danger" type="button">
                      <X className="h-3.5 w-3.5" /> Reject
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Collaboration Deals (14)" icon={<Handshake className="h-4 w-4 text-primary" />}>
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="h-14 w-20 rounded-xl object-cover" src={IMG.townhouse} />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-bold">Cross-Company Deal</p>
                <p className="text-[11.5px] text-muted">EthioHomes ↔ Skyline Properties</p>
                <p className="text-[11.5px] text-muted">3 Bedroom Apartment · Bole</p>
              </div>
              <div className="text-right">
                <Pill tone="green">Active</Pill>
                <button className="mt-1.5 inline-flex h-8 items-center rounded-lg border border-line px-2.5 text-[11.5px] font-semibold" type="button">
                  View Details
                </button>
              </div>
            </div>
          </Panel>
        </div>

        <div className="space-y-5">
          <Panel id="dispatch" className="scroll-mt-24" title="Dispatch & Live Operations" icon={<Radio className="h-4 w-4 text-primary" />}>
            <div className="flex flex-wrap gap-2">
              {["Auto Dispatch", "Manual Dispatch", "Fallback Queue"].map((mode, index) => (
                <span
                  className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-[12px] font-semibold ${
                    index === 0 ? "bg-primary text-cream" : "border border-line text-foreground/75"
                  }`}
                  key={mode}
                >
                  {index === 0 && <Sparkles className="h-3.5 w-3.5" />}
                  {mode}
                </span>
              ))}
            </div>

            <ol className="mt-4 flex items-center gap-1">
              {dispatchSteps.map((step, index) => (
                <li className="flex flex-1 items-start" key={step.label}>
                  <div className="text-center">
                    <span
                      className={`mx-auto grid h-7 w-7 place-items-center rounded-full ${
                        step.active ? "bg-gold text-deep" : step.done ? "bg-ok text-white" : "bg-surface text-muted ring-1 ring-line"
                      }`}
                    >
                      {step.done ? <Check className="h-3.5 w-3.5" /> : <Navigation className="h-3.5 w-3.5" />}
                    </span>
                    <p className="mt-1 text-[10.5px] font-semibold leading-3.5">{step.label}</p>
                    <p className="text-[10px] text-muted">{step.time}</p>
                  </div>
                  {index < dispatchSteps.length - 1 && <span className="mt-3.5 h-px flex-1 bg-line" aria-hidden="true" />}
                </li>
              ))}
            </ol>

            <div className="relative mt-4 h-[190px] overflow-hidden rounded-xl border border-line bg-surface">
              <MarketplaceMap
                center={[38.79, 8.995]}
                className="absolute inset-0"
                pins={[{ slug: "lead", label: "On-site · Bole", lat: 8.995, lng: 38.79 }]}
                selected="lead"
                zoom={13}
              />
              <span className="absolute bottom-3 left-3 rounded-lg bg-white/95 px-3 py-1.5 text-[11px] font-semibold shadow">
                Samuel K. · On-site · 11:05 AM
              </span>
            </div>

            <div className="mt-4 rounded-xl border border-line p-3">
              <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Active Field Assignment</p>
              <div className="mt-2 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" className="h-14 w-20 rounded-xl object-cover" src={IMG.apartment} />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-bold">3 Bedroom Apartment – Bole</p>
                  <p className="text-[11.5px] text-muted">Lead: L-7862 · Assigned Agent: Samuel K.</p>
                  <Pill tone="green" icon={<Check className="h-3 w-3" />}>
                    On-site (Checked-in)
                  </Pill>
                </div>
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-[11.5px] text-muted">
                <li className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> Estimated Response: 15 min</li>
                <li className="flex items-center gap-1.5"><CalendarClock className="h-3.5 w-3.5" /> Fallback In: 10 min</li>
              </ul>
            </div>
          </Panel>

          <Panel id="leads" className="scroll-mt-24" title="Lead Details & Follow-up (L-7862)" icon={<Flag className="h-4 w-4 text-primary" />} action={<Pill tone="green">Active</Pill>}>
            <div className="flex flex-wrap gap-5">
              <div className="min-w-[150px] flex-1">
                <div className="flex items-center gap-3">
                  <Avatar alt="Abel Tesfaye" size={44} src={IMG.avatarCustomer} ring={false} />
                  <div>
                    <p className="text-[13px] font-bold">Abel Tesfaye</p>
                    <p className="text-[11.5px] text-ok">✓ Buyer · Verified</p>
                  </div>
                </div>
                <ul className="mt-3 space-y-1.5 text-[11.5px] text-muted">
                  <li className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> +251 912 345 678</li>
                  <li className="flex items-center gap-1.5"><MessageSquare className="h-3.5 w-3.5" /> abel.t@ethionet.et</li>
                  <li>Preferred: Buy</li>
                  <li>Budget: ETB 18,000,000</li>
                  <li className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Location: Bole, Addis Ababa</li>
                </ul>
              </div>
              <ul className="min-w-[180px] flex-1 space-y-3">
                {timeline.map((item) => (
                  <li className="flex gap-2.5" key={item.title}>
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ok text-white">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>
                      <span className="block text-[12px] font-semibold">{item.title}</span>
                      <span className="block text-[10.5px] text-muted">{item.time}</span>
                      {item.highlight && <Pill className="mt-1" tone="gold">View Check-in</Pill>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-3.5 text-[12px] font-bold text-cream" type="button">
                <FileText className="h-4 w-4" /> Log Follow-up
              </button>
              <button className="inline-flex h-10 items-center gap-2 rounded-xl border border-line px-3.5 text-[12px] font-semibold" type="button">
                <CalendarClock className="h-4 w-4" /> Schedule Visit
              </button>
              <button className="inline-flex h-10 items-center gap-2 rounded-xl border border-line px-3.5 text-[12px] font-semibold" type="button">
                <Plus className="h-4 w-4" /> Add Note
              </button>
            </div>
          </Panel>
        </div>

        <div className="space-y-5">
          <Panel title="Real-time Agent Availability" icon={<Radio className="h-4 w-4 text-primary" />} action={<Link className="text-[12px] font-semibold text-primary" href="/search">View Map ↗</Link>}>
            <div className="flex flex-wrap gap-1.5">
              {["Nearby (12)", "Available (36)", "Busy (18)"].map((tab, index) => (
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
            <ul className="mt-3 space-y-3">
              {availability.map((agent) => (
                <li className="flex items-center gap-3" key={agent.name}>
                  <Avatar alt={agent.name} size={40} src={agent.avatar} ring={false} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12.5px] font-bold">{agent.name}</p>
                    <p className="text-[11px] text-muted">{agent.distance}</p>
                  </div>
                  <Pill tone={agent.tone}>{agent.status}</Pill>
                  <div className="flex gap-1">
                    <a aria-label={`Call ${agent.name}`} className="grid h-8 w-8 place-items-center rounded-lg border border-line text-primary" href="tel:+251911234567">
                      <Phone className="h-3.5 w-3.5" />
                    </a>
                    <Link aria-label={`Message ${agent.name}`} className="grid h-8 w-8 place-items-center rounded-lg border border-line text-primary" href="/messages">
                      <MessageSquare className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Referral Management" icon={<TrendingUp className="h-4 w-4 text-primary" />} action={<Link className="text-[12px] font-semibold text-primary" href="/agent#referrals">View All →</Link>}>
            <ul className="grid grid-cols-3 gap-2 text-center">
              {[
                ["38", "Referral Leads", "green"],
                ["ETB 945,000", "Commission (Pipeline)", "gold"],
                ["ETB 312,000", "Commission (Paid)", "green"],
              ].map(([value, label, tone]) => (
                <li className={`rounded-xl px-2 py-3 ${tone === "gold" ? "bg-goldsoft" : "bg-brandsoft"}`} key={label}>
                  <p className="font-display text-[15px] font-extrabold text-foreground">{value}</p>
                  <p className="mt-0.5 text-[10.5px] leading-3.5 text-muted">{label}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[12px] font-bold">Recent Referrals</p>
            <ul className="mt-2 divide-y divide-line text-[12px]">
              {referrals.map((item) => (
                <li className="flex items-center gap-2 py-2.5" key={item.ref}>
                  <span className="font-semibold">{item.ref}</span>
                  <span className="text-muted">by {item.by}</span>
                  <span className="ml-auto font-bold">{item.amount}</span>
                  <Pill tone={item.tone}>{item.status}</Pill>
                </li>
              ))}
            </ul>
          </Panel>

          <Card className="bg-gradient-to-r from-deep to-forest p-5 text-cream">
            <div className="flex items-center gap-3">
              <IconBox className="bg-cream/10 text-gold"><Briefcase className="h-5 w-5" /></IconBox>
              <div>
                <p className="font-display text-[15px] font-bold">Grow your agency</p>
                <p className="text-[12px] text-cream/70">Invite agents, collaborate and close more deals.</p>
              </div>
            </div>
            <Link
              className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-gold text-[12.5px] font-bold text-deep"
              href="/agency"
            >
              Invite Agents <ArrowRight className="h-4 w-4" />
            </Link>
          </Card>
        </div>
      </div>

      <SettingsPanel className="mt-5" portalName="Agent Workspace" />
    </PortalShell>
  )
}
