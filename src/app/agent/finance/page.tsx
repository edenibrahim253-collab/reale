import type { Metadata } from "next"
import Link from "next/link"
import {
  BadgeCheck,
  CalendarDays,
  Check,
  Crown,
  FileSignature,
  Handshake,
  KeyRound,
  MessageSquare,
  Plus,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Wallet,
} from "lucide-react"
import { PortalShell } from "@/components/ee/portal-shell"
import { Card, IconBox, Metric, Panel, Pill, Progress } from "@/components/ee/ui"
import { IMG, etb } from "@/lib/ee-data"

export const metadata: Metadata = {
  title: "Finance & Rental Management | EthioEstate Agent Workspace",
  description: "Reservations, payments, commissions, leases and rental operations for agents.",
}

const tabs = ["Reservation Wallet", "Commissions", "Leases & Rentals", "Payments & Schedules", "Subscriptions & Boosts", "Lead Credits"]

const methods = ["Telebirr", "CBE Birr", "Chapa", "SantimPay"]

const commissionSteps = [
  { label: "Reservation", pct: "10%", amount: 48_000, done: true, active: false },
  { label: "Contract", pct: "30%", amount: 144_000, done: true, active: true },
  { label: "Handover", pct: "40%", amount: 192_000, done: false, active: false },
  { label: "Final Settlement", pct: "20%", amount: 96_000, done: false, active: false },
]

const distribution = [
  { label: "Owner", amount: 192_000, pct: "40%" },
  { label: "Listing Agent", amount: 96_000, pct: "20%" },
  { label: "Buyer Agent", amount: 96_000, pct: "20%" },
  { label: "Platform (EthioEstate)", amount: 96_000, pct: "20%" },
]

const leases = [
  { id: "APT-204 – 2BR Apartment", location: "Bole, Addis Ababa", rent: "ETB 45,000 / month", due: "Next Due: Jan 05, 2027", image: IMG.apartment },
  { id: "VIL-01 – Villa", location: "Ayat, Addis Ababa", rent: "ETB 120,000 / month", due: "Next Due: Jan 10, 2027", image: IMG.villa },
  { id: "OFF-301 – Office Space", location: "Kazanchis, Addis Ababa", rent: "ETB 85,000 / month", due: "Expires: Feb 28, 2027", image: IMG.office },
]

const schedule = [
  { date: "Dec 05, 2026", amount: 45_000, status: "Paid", tone: "green" as const },
  { date: "Jan 05, 2027", amount: 45_000, status: "Due in 14 days", tone: "gold" as const },
  { date: "Feb 05, 2027", amount: 45_000, status: "Upcoming", tone: "grey" as const },
  { date: "Mar 05, 2027", amount: 45_000, status: "Upcoming", tone: "grey" as const },
]

const boosts = [
  { name: "Featured Listing", detail: "Top placement for 7 days", price: "ETB 5,000" },
  { name: "Highlight Listing", detail: "Stand out in search results", price: "ETB 3,000" },
  { name: "Urgent Badge", detail: "Attract immediate inquiries", price: "ETB 1,500" },
]

export default function AgentFinancePage() {
  return (
    <PortalShell active="Finance & Rentals" portal="agent">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[28px] font-extrabold leading-tight">Finance &amp; Rental Management</h1>
          <p className="mt-1 text-[13px] text-muted">
            Reservations, payments, commissions, leases and rental operations in one place.
          </p>
        </div>
        <div className="grid w-full gap-3 sm:w-auto sm:grid-cols-2 xl:grid-cols-4">
          <Metric label="Total Receivable" value={etb(2_450_000)} />
          <Metric label="Paid Out" tone="gold" value={etb(1_320_000)} />
          <Metric label="Wallet Balance" tone="green" value={etb(24_000)} />
          <Metric label="Active Leases" tone="gold" value="12" />
        </div>
      </div>

      <nav aria-label="Finance sections" className="no-scrollbar mt-5 flex gap-1.5 overflow-x-auto rounded-2xl border border-line bg-white p-2 shadow-card">
        {tabs.map((tab, index) => (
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
          <Panel title="Reservation Holding Wallet" icon={<Wallet className="h-4 w-4 text-primary" />}>
            <div className="rounded-2xl bg-gradient-to-br from-deep to-forest p-5 text-cream">
              <p className="text-[11.5px] uppercase tracking-wide text-cream/60">Wallet Balance</p>
              <p className="font-display text-[30px] font-extrabold leading-tight">ETB 24,000.00</p>
              <p className="text-[12px] text-cream/70">Securely held client payments for property reservations.</p>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <button className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gold text-[12px] font-bold text-deep" type="button">
                <Plus className="h-3.5 w-3.5" /> Top Up
              </button>
              <button className="inline-flex h-10 items-center justify-center rounded-xl border border-line text-[12px] font-semibold" type="button">
                Withdraw
              </button>
              <button className="inline-flex h-10 items-center justify-center rounded-xl border border-line text-[12px] font-semibold" type="button">
                History
              </button>
            </div>
          </Panel>

          <Panel id="commissions" className="scroll-mt-24" title="Commission Payout (Four-Party)" icon={<Handshake className="h-4 w-4 text-primary" />}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11.5px] text-muted">Property: 3 Bedroom Villa – Sarbet, Addis Ababa</p>
                <p className="mt-1 text-[11.5px] text-muted">Total Commission</p>
                <p className="font-display text-[22px] font-extrabold text-primary">{etb(480_000)}</p>
              </div>
            </div>
            <ol className="mt-4 grid grid-cols-4 gap-1.5 text-center">
              {commissionSteps.map((step) => (
                <li key={step.label}>
                  <span
                    className={`mx-auto grid h-7 w-7 place-items-center rounded-full ${
                      step.active ? "bg-goldsoft text-golddeep ring-2 ring-gold" : step.done ? "bg-ok text-white" : "bg-surface text-muted ring-1 ring-line"
                    }`}
                  >
                    {step.done && !step.active ? <Check className="h-3.5 w-3.5" /> : "•"}
                  </span>
                  <p className="mt-1.5 text-[10.5px] font-semibold leading-3.5">{step.label}</p>
                  <p className="text-[10.5px] text-muted">{step.pct}</p>
                  <p className="text-[11px] font-bold">{etb(step.amount)}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-[12px] font-bold">Payout Distribution (Current Milestone: Contract)</p>
            <ul className="mt-2 grid grid-cols-2 gap-2">
              {distribution.map((item) => (
                <li className="rounded-xl border border-line bg-surface/60 px-3 py-2" key={item.label}>
                  <p className="text-[11px] text-muted">{item.label}</p>
                  <p className="text-[12.5px] font-bold">{etb(item.amount)}</p>
                  <p className="text-[11px] text-primary">{item.pct}</p>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Agency Subscription" icon={<Crown className="h-4 w-4 text-primary" />}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[12.5px] font-bold">Current Plan: Professional</p>
                <p className="text-[11.5px] text-muted">Valid until Mar 31, 2027</p>
              </div>
              <Link className="inline-flex h-9 items-center rounded-xl border border-line px-3 text-[12px] font-semibold" href="/agency">
                Manage Plan
              </Link>
            </div>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-[12px] text-foreground/80">
              {["Up to 50 active listings", "4% platform commission", "Advanced CRM & reports", "Priority support"].map((item) => (
                <li className="flex items-center gap-1.5" key={item}>
                  <Check className="h-3.5 w-3.5 text-ok" /> {item}
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <div className="space-y-5">
          <Panel title="Make Reservation Payment" icon={<KeyRound className="h-4 w-4 text-primary" />}>
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="h-16 w-24 rounded-xl object-cover" src={IMG.apartment} />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-bold">2 Bedroom Apartment</p>
                <p className="text-[11.5px] text-muted">Bole, Addis Ababa</p>
              </div>
              <div className="text-right">
                <p className="text-[10.5px] text-muted">Reservation Amount</p>
                <p className="font-display text-[16px] font-extrabold">{etb(100_000)}</p>
                <Pill tone="green">✓ Reservation Active</Pill>
              </div>
            </div>
            <p className="mt-4 text-[12px] font-bold">Choose Payment Method</p>
            <ul className="mt-2 grid grid-cols-2 gap-2">
              {methods.map((method, index) => (
                <li
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-[12.5px] font-semibold ${
                    index === 0 ? "border-primary bg-brandsoft text-primary" : "border-line text-foreground/80"
                  }`}
                  key={method}
                >
                  <span className={`grid h-4 w-4 place-items-center rounded-full border ${index === 0 ? "border-primary" : "border-line"}`}>
                    {index === 0 && <span className="h-2 w-2 rounded-full bg-primary" />}
                  </span>
                  {method}
                </li>
              ))}
            </ul>
            <button className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-[13px] font-bold text-cream" type="button">
              Pay {etb(100_000)} →
            </button>
          </Panel>

          <Panel title="Lease & Rental Management" icon={<KeyRound className="h-4 w-4 text-primary" />}>
            <div className="flex flex-wrap gap-1.5">
              {["Active Leases 12", "Expiring Soon 3", "Renewals 2"].map((tab, index) => (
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
            <ul className="mt-3 space-y-2.5">
              {leases.map((lease) => (
                <li className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5" key={lease.id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" className="h-12 w-16 rounded-lg object-cover" src={lease.image} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12.5px] font-bold">{lease.id}</p>
                    <p className="text-[11px] text-muted">{lease.location}</p>
                    <p className="text-[11.5px] font-semibold text-primary">{lease.rent}</p>
                    <p className="text-[10.5px] text-muted">{lease.due}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap gap-2">
              <button className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-primary px-3 text-[12px] font-bold text-cream" type="button">
                <Plus className="h-3.5 w-3.5" /> Create Lease
              </button>
              <button className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line px-3 text-[12px] font-semibold" type="button">
                Manage Tenants
              </button>
              <Link className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line px-3 text-[12px] font-semibold" href="/owner/intelligence">
                <MessageSquare className="h-3.5 w-3.5" /> Maintenance
              </Link>
            </div>
          </Panel>

          <Panel title="Featured & Boosts" icon={<Rocket className="h-4 w-4 text-primary" />}>
            <ul className="space-y-2.5">
              {boosts.map((boost) => (
                <li className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5" key={boost.name}>
                  <IconBox className="h-9 w-9" tone="gold"><Sparkles className="h-4 w-4" /></IconBox>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-bold">{boost.name}</p>
                    <p className="text-[11px] text-muted">{boost.detail}</p>
                  </div>
                  <span className="text-[12.5px] font-bold">{boost.price}</span>
                  <button className="inline-flex h-8 items-center rounded-lg bg-gold px-3 text-[11.5px] font-bold text-deep" type="button">
                    Boost
                  </button>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <div className="space-y-5">
          <Panel title="Verification & Agreement" icon={<ShieldCheck className="h-4 w-4 text-primary" />}>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ok text-white"><Check className="h-3.5 w-3.5" /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-bold">OTP Verification</p>
                  <p className="text-[11.5px] text-muted">Enter the 6-digit code sent to +251 9** *** 321</p>
                </div>
                <span className="text-[11.5px] font-semibold text-primary">Edit</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ok text-white"><Check className="h-3.5 w-3.5" /></span>
                <div>
                  <p className="text-[12.5px] font-bold">Review Agreement</p>
                  <p className="text-[11.5px] text-muted">Reservation &amp; payment terms</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-goldsoft text-[11px] font-bold text-golddeep ring-2 ring-gold">3</span>
                <div>
                  <p className="text-[12.5px] font-bold">E-Signature</p>
                  <p className="text-[11.5px] text-muted">Sign the agreement digitally</p>
                </div>
              </li>
            </ul>
            <div className="mt-3 grid h-16 place-items-center rounded-xl border border-dashed border-line bg-surface/60 font-display text-[20px] italic text-muted">
              <FileSignature className="h-5 w-5" />
            </div>
            <button className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-[13px] font-bold text-cream" type="button">
              <ShieldCheck className="h-4 w-4" /> Confirm &amp; Hold Reservation
            </button>
          </Panel>

          <Panel title="Rental Payment Schedule" icon={<CalendarDays className="h-4 w-4 text-primary" />} action={<span className="text-[11.5px] text-muted">View All</span>}>
            <p className="mb-2 text-[11.5px] text-muted">APT-204 – 2BR Apartment</p>
            <ul className="divide-y divide-line text-[12px]">
              {schedule.map((row) => (
                <li className="flex items-center gap-2 py-2.5" key={row.date}>
                  <span className="w-24 text-muted">{row.date}</span>
                  <span className="font-bold">{etb(row.amount)}</span>
                  <Pill className="ml-auto" tone={row.tone}>
                    {row.status}
                  </Pill>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-surface/70 px-3 py-2">
                <p className="text-[10.5px] text-muted">Deposits</p>
                <p className="text-[12.5px] font-bold">ETB 90,000</p>
                <p className="text-[10.5px] text-muted">(2 Tenants)</p>
              </div>
              <div className="rounded-xl bg-goldsoft/70 px-3 py-2">
                <p className="text-[10.5px] text-muted">Renewals</p>
                <p className="text-[12.5px] font-bold">2 Leases</p>
                <p className="text-[10.5px] text-muted">(Due in 60 days)</p>
              </div>
            </div>
          </Panel>

          <Panel id="reports" className="scroll-mt-24" title="Reports & Analytics" icon={<Sparkles className="h-4 w-4 text-primary" />} action={<span className="rounded-lg border border-line px-2.5 py-1 text-[11px] font-semibold">Last 30 Days</span>}>
            <ul className="grid grid-cols-2 gap-2">
              {[
                ["Sales Report", "ETB 78.4M", "+12.6%"],
                ["Rental Income", "ETB 12.6M", "+4.2%"],
                ["Commissions", "ETB 7.8M", "+9.1%"],
                ["Lead Performance", "3,946", "+18.2%"],
              ].map(([label, value, change]) => (
                <li className="rounded-xl border border-line bg-surface/60 px-3 py-2" key={label}>
                  <p className="text-[11px] text-muted">{label}</p>
                  <p className="font-display text-[14px] font-extrabold">{value}</p>
                  <p className="text-[10.5px] font-semibold text-ok">↗ {change}</p>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <button className="inline-flex h-10 items-center justify-center rounded-xl bg-primary text-[12.5px] font-bold text-cream" type="button">
                Generate Report →
              </button>
              <Link className="inline-flex h-10 items-center justify-center rounded-xl border border-line text-[12.5px] font-semibold" href="/agency#reports">
                Open full analytics
              </Link>
            </div>
          </Panel>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-1">
            <Panel title="SuperAgent Status" icon={<Star className="h-4 w-4 text-primary" />}>
              <div className="flex items-center gap-3">
                <IconBox className="h-11 w-11" tone="gold"><Crown className="h-5 w-5" /></IconBox>
                <div>
                  <p className="text-[13px] font-bold">You are a SuperAgent</p>
                  <p className="text-[11.5px] text-muted">Verified &amp; trusted agent</p>
                </div>
              </div>
              <ul className="mt-3 space-y-1.5 text-[12px] text-foreground/80">
                {["Higher listing visibility", "Priority in lead dispatch", "Exclusive leads", "Manage Badge"].map((item) => (
                  <li className="flex items-center gap-2" key={item}>
                    <Check className="h-3.5 w-3.5 text-ok" /> {item}
                  </li>
                ))}
              </ul>
            </Panel>

            <Card className="p-4">
              <p className="flex items-center gap-2 font-display text-[14px] font-bold"><Star className="h-4 w-4 text-gold" /> Lead Credits</p>
              <div className="mt-3 flex items-end justify-between">
                <div>
                  <p className="text-[11.5px] text-muted">Available Credits</p>
                  <p className="font-display text-[26px] font-extrabold text-foreground">320</p>
                </div>
                <button className="inline-flex h-9 items-center rounded-xl bg-primary px-3.5 text-[12px] font-bold text-cream" type="button">
                  Buy Credits
                </button>
              </div>
              <Progress className="mt-3" value={64} />
              <p className="mt-2 text-[11px] text-muted">Credits are used to unlock leads, contact clients and access premium inquiries.</p>
            </Card>
          </div>
        </div>
      </div>
    </PortalShell>
  )
}
