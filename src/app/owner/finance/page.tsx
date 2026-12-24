import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Check,
  ChevronRight,
  CreditCard,
  FileText,
  KeyRound,
  Landmark,
  RefreshCw,
  Smartphone,
  Wallet,
} from "lucide-react"
import { PortalShell } from "@/components/ee/portal-shell"
import { Card, Panel, Pill } from "@/components/ee/ui"
import { IMG, etb } from "@/lib/ee-data"

export const metadata: Metadata = {
  title: "Finance, Reservations & Rentals | EthioEstate Owner Portal",
  description: "Manage offers, reservations, payments, payouts, leases and rental operations in one place.",
}

const tabs = ["Overview", "Offers & Negotiation", "Reservation", "Payments", "Payouts", "Leases & Rentals", "Transactions"]

const paymentMethods = [
  { name: "Telebirr", desc: "Pay with Telebirr · Instant · No fee", icon: Smartphone, active: true },
  { name: "CBE Birr", desc: "Commercial Bank of Ethiopia · Secure · Instant", icon: Landmark, active: false },
  { name: "Chapa", desc: "Pay online (Card/Wallet) · Fast · Secure", icon: CreditCard, active: false },
  { name: "SantimPay", desc: "Local payment gateway · Instant · Reliable", icon: Wallet, active: false },
]

const transactions = [
  { date: "Dec 22, 2026", desc: "Reservation – Unit A-304", method: "Telebirr", amount: 250_000, status: "Success" },
  { date: "Dec 15, 2026", desc: "Rent – Dec 2026", method: "CBE Birr", amount: 65_000, status: "Paid" },
  { date: "Nov 30, 2026", desc: "Commission Payout", method: "Chapa", amount: 540_000, status: "Paid" },
  { date: "Nov 05, 2026", desc: "Deposit – Lease #L-1043", method: "Telebirr", amount: 130_000, status: "Paid" },
]

const milestones = [
  { label: "Reservation", pct: "Reservation", amount: "ETB 250,000", state: "Paid", done: true },
  { label: "Contract Signing", pct: "20%", amount: "ETB 3,700,000", state: "Paid", done: true },
  { label: "Construction", pct: "40%", amount: "ETB 7,400,000", state: "In Progress", done: true, active: true },
  { label: "Handover", pct: "30%", amount: "ETB 5,550,000", state: "Pending", done: false },
  { label: "Final Settlement", pct: "10%", amount: "ETB 1,850,000", state: "Pending", done: false },
]

const schedule = [
  { period: "Dec 2026", amount: 65_000, due: "Dec 05, 2026", status: "Paid" },
  { period: "Jan 2027", amount: 65_000, due: "Jan 05, 2027", status: "Upcoming" },
  { period: "Feb 2027", amount: 65_000, due: "Feb 05, 2027", status: "Scheduled" },
  { period: "Mar 2027", amount: 65_000, due: "Mar 05, 2027", status: "Scheduled" },
]

export default function OwnerFinancePage() {
  return (
    <PortalShell active="Finance & Rentals" portal="owner">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[28px] font-extrabold leading-tight">Finance, Reservations &amp; Rental Management</h1>
          <p className="mt-1 text-[13px] text-muted">
            Manage offers, reservations, payments, payouts, leases and rental operations in one place.
          </p>
        </div>
        <Card className="flex items-center gap-3 p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Sunrise Residence" className="h-14 w-20 rounded-xl object-cover" src={IMG.apartment} />
          <div>
            <p className="text-[13px] font-bold">Sunrise Residence</p>
            <p className="text-[11.5px] text-muted">Sale | Apartment · Bole, Addis Ababa</p>
            <p className="text-[12.5px] font-bold text-primary">{etb(18_500_000)}</p>
          </div>
          <Link className="ml-2 inline-flex h-9 items-center rounded-xl border border-line px-3 text-[12px] font-semibold hover:border-primary/40" href="/properties/3-bedroom-apartment-bole">
            View Property
          </Link>
        </Card>
      </div>

      <nav aria-label="Finance sections" className="no-scrollbar mt-5 flex gap-1.5 overflow-x-auto rounded-2xl border border-line bg-white p-2 shadow-card">
        {tabs.map((tab, index) => (
          <span
            className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-xl px-3.5 text-[12.5px] font-semibold ${
              index === 0 ? "bg-primary text-cream" : "text-foreground/75 hover:bg-surface"
            }`}
            key={tab}
          >
            {tab}
          </span>
        ))}
      </nav>

      <div className="mt-5 grid gap-5 xl:grid-cols-3">
        <Panel id="offers" title="Active Offer & Negotiation" icon={<KeyRound className="h-4 w-4 text-primary" />} action={<Pill tone="gold">In Negotiation</Pill>}>
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="h-16 w-24 rounded-xl object-cover" src={IMG.interior} />
            <div>
              <p className="text-[13.5px] font-bold">3 Bedroom Apartment</p>
              <p className="text-[11.5px] text-muted">Bole, Addis Ababa</p>
            </div>
          </div>
          <dl className="mt-4 space-y-2.5 text-[13px]">
            <div className="flex justify-between border-b border-line pb-2">
              <dt className="text-muted">Buyer Offer</dt>
              <dd className="font-bold">{etb(17_800_000)}</dd>
            </div>
            <div className="flex justify-between border-b border-line pb-2">
              <dt className="text-muted">Your Counter Offer</dt>
              <dd className="font-bold">{etb(18_200_000)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Offer Valid Until</dt>
              <dd className="inline-flex items-center gap-1.5 font-semibold">
                <CalendarDays className="h-4 w-4 text-muted" /> Dec 27, 2026
              </dd>
            </div>
          </dl>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <button className="inline-flex h-10 items-center justify-center rounded-xl border border-line text-[12.5px] font-semibold" type="button">
              View Details
            </button>
            <Link className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary text-[12.5px] font-bold text-cream" href="/messages">
              Continue Negotiation
            </Link>
          </div>
        </Panel>

        <div className="space-y-5">
          <Card className="bg-gradient-to-br from-deep to-forest p-5 text-cream" id="reservation">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="flex items-center gap-2 text-[12.5px] font-semibold text-cream/75">
                  <Wallet className="h-4 w-4 text-gold" /> Reservation Wallet
                </p>
                <p className="mt-3 text-[11.5px] uppercase tracking-wide text-cream/60">Wallet Balance</p>
                <p className="font-display text-[30px] font-extrabold leading-tight">{etb(250_000)}</p>
                <p className="text-[12px] text-cream/70">≈ USD 1,737.00</p>
              </div>
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-cream/10 text-gold">
                <Wallet className="h-7 w-7" />
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-cream text-[12.5px] font-bold text-deep" type="button">
                + Add Funds
              </button>
              <button className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-cream/30 text-[12.5px] font-bold text-cream" type="button">
                Withdrawal
              </button>
            </div>
          </Card>
          <Card className="flex items-center gap-3 p-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brandsoft text-primary">
              <Building2 className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11.5px] text-muted">Reserved Property</p>
              <p className="truncate text-[13px] font-bold">Sunrise Residence – Unit A-304</p>
            </div>
            <Pill className="ml-auto" tone="gold">Reserved</Pill>
          </Card>
        </div>

        <Panel id="payments" title="Make a Payment" icon={<CreditCard className="h-4 w-4 text-primary" />}>
          <ol className="flex items-center gap-1 text-[11px] font-semibold">
            {["Reserve", "Pay", "Confirm"].map((step, index) => (
              <li className="flex flex-1 items-center gap-1.5" key={step}>
                <span
                  className={`grid h-6 w-6 place-items-center rounded-full ${
                    index === 0 ? "bg-primary text-cream" : index === 1 ? "bg-primary text-cream" : "bg-surface text-muted ring-1 ring-line"
                  }`}
                >
                  {index === 0 ? <Check className="h-3.5 w-3.5" /> : index + 1}
                </span>
                {step}
                {index < 2 && <span className="h-px flex-1 bg-line" />}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[12px] font-semibold">Choose Payment Method</p>
          <ul className="mt-2 grid grid-cols-2 gap-2">
            {paymentMethods.map(({ name, desc, icon: Icon, active }) => (
              <li
                className={`rounded-xl border px-3 py-2.5 ${active ? "border-primary bg-brandsoft" : "border-line"}`}
                key={name}
              >
                <span className="flex items-center gap-2 text-[12.5px] font-bold">
                  <Icon className="h-4 w-4 text-primary" /> {name}
                </span>
                <span className="mt-0.5 block text-[10.5px] leading-4 text-muted">{desc}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[11.5px] text-muted">Amount to Pay</p>
              <p className="font-display text-[19px] font-extrabold">{etb(250_000)}</p>
              <p className="text-[11px] text-muted">≈ USD 1,737.00</p>
            </div>
            <button className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-[13px] font-bold text-cream" type="button">
              <CreditCard className="h-4 w-4" /> Pay Now
            </button>
          </div>
        </Panel>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <Panel title="Recent Transactions" icon={<FileText className="h-4 w-4 text-primary" />} action={<Link className="text-[12px] font-semibold text-primary" href="#transactions">View All →</Link>} bodyClassName="p-0">
          <div className="overflow-x-auto" id="transactions">
            <table className="w-full min-w-[520px] text-left text-[12.5px]">
              <thead className="border-b border-line text-[11px] uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Date</th>
                  <th className="px-4 py-2.5 font-semibold">Description</th>
                  <th className="px-4 py-2.5 font-semibold">Method</th>
                  <th className="px-4 py-2.5 font-semibold">Amount</th>
                  <th className="px-4 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {transactions.map((row) => (
                  <tr key={`${row.date}-${row.desc}`}>
                    <td className="px-4 py-3 whitespace-nowrap text-muted">{row.date}</td>
                    <td className="px-4 py-3 font-semibold">{row.desc}</td>
                    <td className="px-4 py-3 text-muted">{row.method}</td>
                    <td className="px-4 py-3 font-bold whitespace-nowrap">{etb(row.amount)}</td>
                    <td className="px-4 py-3">
                      <Pill tone="green">{row.status}</Pill>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title="Milestone-Based Payouts (Sale)" icon={<Landmark className="h-4 w-4 text-primary" />} action={<Link className="text-[12px] font-semibold text-primary" href="#transactions">View Details →</Link>}>
          <ol className="grid grid-cols-5 gap-2">
            {milestones.map((milestone) => (
              <li className="text-center" key={milestone.label}>
                <span
                  className={`mx-auto grid h-8 w-8 place-items-center rounded-full text-[12px] font-bold ${
                    milestone.active
                      ? "bg-goldsoft text-golddeep ring-2 ring-gold"
                      : milestone.done
                        ? "bg-ok text-white"
                        : "bg-surface text-muted ring-1 ring-line"
                  }`}
                >
                  {milestone.done && !milestone.active ? <Check className="h-4 w-4" /> : milestone.active ? "•" : ""}
                </span>
                <p className="mt-2 text-[11.5px] font-bold leading-4">{milestone.label}</p>
                <p className="text-[11px] text-muted">{milestone.pct}</p>
                <p className="text-[11.5px] font-semibold">{milestone.amount}</p>
                <p className={`text-[11px] font-semibold ${milestone.active ? "text-golddeep" : milestone.done ? "text-ok" : "text-muted"}`}>
                  {milestone.done && !milestone.active ? "✓ " : ""}
                  {milestone.state}
                  {milestone.done && !milestone.active ? ")" : ""}
                </p>
              </li>
            ))}
          </ol>
        </Panel>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,0.75fr)]">
        <Panel title="Lease Management" icon={<KeyRound className="h-4 w-4 text-primary" />}>
          <div className="flex flex-wrap gap-1.5">
            {["Active Leases (3)", "Expiring Soon (1)", "Renewals (1)", "All (4)"].map((tab, index) => (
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
          <div className="mt-4 flex flex-wrap items-center gap-4 rounded-xl border border-line p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Lease property" className="h-16 w-20 rounded-xl object-cover" src={IMG.apartment} />
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-[13px] font-bold">
                Lease #L-1043 <Pill tone="green">Active</Pill>
              </p>
              <p className="mt-0.5 text-[11.5px] text-muted">Tenant: Meron Bekele</p>
              <p className="text-[11.5px] text-muted">Property: Bole Vista – Unit B-201</p>
              <p className="text-[11.5px] text-muted">Period: Jun 01, 2026 – May 31, 2027</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-[11px] text-muted">Monthly Rent</p>
              <p className="font-display text-[15px] font-extrabold">ETB 65,000</p>
              <p className="text-[11px] text-muted">Deposit</p>
              <p className="text-[13px] font-bold">ETB 130,000</p>
            </div>
            <button className="inline-flex h-10 items-center rounded-xl border border-line px-3.5 text-[12px] font-semibold hover:border-primary/40" type="button">
              Manage Lease
            </button>
          </div>
        </Panel>

        <Panel title="Rental Payment Schedule" icon={<CalendarDays className="h-4 w-4 text-primary" />} action={<span className="text-[11.5px] text-muted">View Full Schedule</span>} bodyClassName="p-0">
          <div className="overflow-x-auto">
          <table className="w-full text-left text-[12.5px]">
            <thead className="border-b border-line text-[11px] uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Period</th>
                <th className="px-4 py-2.5 font-semibold">Amount</th>
                <th className="px-4 py-2.5 font-semibold">Due Date</th>
                <th className="px-4 py-2.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {schedule.map((row) => (
                <tr key={row.period}>
                  <td className="px-4 py-3 font-semibold">{row.period}</td>
                  <td className="px-4 py-3 font-bold">{etb(row.amount)}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-muted">{row.due}</td>
                  <td className="px-4 py-3">
                    <Pill tone={row.status === "Paid" ? "green" : row.status === "Upcoming" ? "gold" : "grey"}>{row.status}</Pill>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </Panel>

        <Panel title="Lease Renewal" icon={<RefreshCw className="h-4 w-4 text-primary" />}>
          <div className="rounded-xl bg-goldsoft/70 px-4 py-4 text-center">
            <p className="text-[12px] text-muted">Lease #L-1043 will expire in</p>
            <p className="mt-1 font-display text-[20px] font-extrabold text-foreground">160 days (May 31, 2027)</p>
          </div>
          <button className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-[13px] font-bold text-cream" type="button">
            <RefreshCw className="h-4 w-4" /> Start Renewal
          </button>
          <button className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-line text-[13px] font-bold" type="button">
            Update Terms
          </button>
          <Link className="mt-4 inline-flex items-center gap-1 text-[12px] font-semibold text-primary" href="/owner/intelligence">
            Open tenant management <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Panel>
      </div>
    </PortalShell>
  )
}
