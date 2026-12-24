import type { Metadata } from "next"
import Link from "next/link"
import {
  BarChart3,
  Bell,
  CalendarDays,
  Check,
  CreditCard,
  FileSignature,
  Flag,
  Handshake,
  Home,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Users,
  Wallet,
  Wrench,
} from "lucide-react"
import { PortalShell } from "@/components/ee/portal-shell"
import { SettingsPanel } from "@/components/ee/settings-panel"
import { YieldComposedChart } from "@/components/ee/charts"
import { Card, Donut, Metric, Panel, Pill } from "@/components/ee/ui"
import { IMG, etb, notifications, yieldSeries } from "@/lib/ee-data"

export const metadata: Metadata = {
  title: "EthioEstate Administration & Transaction Control Center",
  description: "Marketplace operations: CRM pipeline, offers, reservations, payments, contracts, compliance and reports.",
}

const funnel = [
  { label: "New Leads", value: 1286, width: 100 },
  { label: "Contacted", value: 842, width: 84 },
  { label: "Viewing Scheduled", value: 318, width: 66 },
  { label: "Offer Received", value: 148, width: 50 },
  { label: "Reserved", value: 126, width: 40 },
  { label: "Contracted (Won)", value: 87, width: 32 },
]

const offers = [
  { ref: "OF-1057", title: "3BR Apartment", area: "Bole", client: "Mekdes T.", type: "Offer", amount: etb(19_000_000), status: "Under Review", tone: "gold" as const },
  { ref: "RS-1088", title: "Villa", area: "Ayat", client: "Abel K.", type: "Reservation", amount: etb(500_000), status: "Wallet Held", tone: "green" as const },
  { ref: "OF-1054", title: "Apartment", area: "CMC", client: "Helina D.", type: "Offer", amount: etb(12_500_000), status: "Negotiation", tone: "gold" as const },
  { ref: "RS-1086", title: "House", area: "Gerji", client: "Yonas B.", type: "Reservation", amount: etb(300_000), status: "Confirmed", tone: "green" as const },
]

const payments = [
  { name: "Telebirr", amount: 4_860_000, status: "Successful" },
  { name: "CBE Birr", amount: 3_250_000, status: "Successful" },
  { name: "Chapa", amount: 1_780_000, status: "Successful" },
  { name: "SantimPay", amount: 940_000, status: "Pending" },
]

const commissionSplit = [
  { label: "Owner (40%)", amount: 400_000, color: "#14523c" },
  { label: "Listing Agent (25%)", amount: 250_000, color: "#1f7a4d" },
  { label: "Buyer Agent (25%)", amount: 250_000, color: "#d6a441" },
  { label: "Platform (10%)", amount: 100_000, color: "#cfe3d7" },
]

const tickets = [
  { id: "MT-427", issue: "Plumbing leak – Bole Apt #302", priority: "High", tone: "red" as const, status: "In Progress" },
  { id: "MT-426", issue: "Power issue – Gerji Villa", priority: "Medium", tone: "gold" as const, status: "Assigned" },
  { id: "MT-424", issue: "AC service – CMC Apt #5A", priority: "Medium", tone: "gold" as const, status: "In Progress" },
  { id: "MT-421", issue: "Paint touch-up – Ayat House", priority: "Low", tone: "green" as const, status: "Resolved" },
]

const contracts = [
  { title: "Sale Agreement – RS-1088", meta: "Bole, Addis Ababa · OTP Verified · E-Signed", status: "Completed", tone: "green" as const, image: IMG.apartment },
  { title: "Lease Agreement – LA-633", meta: "Gerji, Addis Ababa · OTP Verified · E-Signed", status: "Pending", tone: "gold" as const, image: IMG.townhouse },
]

export default function AdminPage() {
  return (
    <PortalShell active="Dashboard" portal="admin">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[30px] font-extrabold leading-tight">Welcome back, Admin</h1>
          <p className="mt-1 text-[13px] text-muted">EthioEstate Administration &amp; Transaction Control Center</p>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-2.5 shadow-card">
          <CalendarDays className="h-5 w-5 text-golddeep" />
          <div>
            <p className="text-[12.5px] font-bold">Wed, Dec 23, 2026</p>
            <p className="text-[11px] text-muted">ታህሳስ 14, 2019 ዓ.ም</p>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
        <Metric hint="+6.4% this month" icon={<Home className="h-5 w-5" />} label="Total Properties" value="12,842" />
        <Metric hint="+18.2%" icon={<Users className="h-5 w-5" />} label="Active Leads" tone="gold" value="3,946" />
        <Metric hint="+12.1%" icon={<Handshake className="h-5 w-5" />} label="Offers" value="418" />
        <Metric hint="+24.8%" icon={<CalendarDays className="h-5 w-5" />} label="Reservations" tone="gold" value="126" />
        <Metric hint="+9.4%" icon={<FileSignature className="h-5 w-5" />} label="Active Contracts" value="87" />
        <Metric icon={<Wallet className="h-5 w-5" />} label="Wallet Balance" tone="green" value={etb(18_750_000)} />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-3">
        <Panel id="pipeline" className="scroll-mt-24" title="CRM – Lead Pipeline" icon={<Flag className="h-4 w-4 text-primary" />}>
          <ul className="space-y-2">
            {funnel.map((step) => (
              <li key={step.label}>
                <div
                  className="flex items-center justify-between rounded-lg px-3 py-1.5 text-[12px] font-semibold"
                  style={{ width: `${step.width}%`, background: "#e7f1ea", color: "#14523c" }}
                >
                  <span>{step.label}</span>
                  <span>{step.value.toLocaleString("en-US")}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-surface/70 px-3 py-2.5">
              <p className="text-[11px] text-muted">Conversion Rate</p>
              <p className="font-display text-[18px] font-extrabold">6.8%</p>
              <p className="text-[11px] font-semibold text-ok">▲ +1.9 pp</p>
            </div>
            <div className="rounded-xl bg-surface/70 px-3 py-2.5">
              <p className="text-[11px] text-muted">Avg. Response Time</p>
              <p className="font-display text-[18px] font-extrabold">14 min</p>
            </div>
          </div>
          <Link className="mt-3 inline-flex h-10 w-full items-center justify-center rounded-xl bg-primary text-[12.5px] font-bold text-cream" href="/agent">
            View CRM →
          </Link>
        </Panel>

        <Panel id="offers" className="scroll-mt-24" title="Recent Offers & Reservations" icon={<Handshake className="h-4 w-4 text-primary" />} action={<span className="text-[11.5px] text-muted">View All →</span>} bodyClassName="p-0">
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-4 pt-3">
            {["All (10)", "Offers (4)", "Reservations (6)"].map((tab, index) => (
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
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[430px] text-left text-[11.5px]">
              <thead className="border-b border-line text-[10.5px] uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-4 py-2 font-semibold">Ref. No.</th>
                  <th className="px-2 py-2 font-semibold">Property</th>
                  <th className="px-2 py-2 font-semibold">Client</th>
                  <th className="px-2 py-2 font-semibold">Type</th>
                  <th className="px-2 py-2 font-semibold">Amount</th>
                  <th className="px-4 py-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {offers.map((row) => (
                  <tr key={row.ref}>
                    <td className="px-4 py-2.5 font-bold whitespace-nowrap">{row.ref}</td>
                    <td className="px-2 py-2.5">
                      <span className="block font-semibold">{row.title}</span>
                      <span className="text-[10.5px] text-muted">{row.area}</span>
                    </td>
                    <td className="px-2 py-2.5 whitespace-nowrap">{row.client}</td>
                    <td className="px-2 py-2.5">
                      <Pill tone={row.type === "Offer" ? "gold" : "green"}>{row.type}</Pill>
                    </td>
                    <td className="px-2 py-2.5 font-bold whitespace-nowrap">{row.amount}</td>
                    <td className="px-4 py-2.5">
                      <Pill tone={row.tone}>{row.status}</Pill>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel id="payments" className="scroll-mt-24" title="Payments & Wallet" icon={<CreditCard className="h-4 w-4 text-primary" />} action={<Link className="text-[12px] font-semibold text-primary" href="/owner/finance">View Details →</Link>}>
          <ul className="space-y-2.5 text-[12px]">
            {payments.map((payment) => (
              <li className="flex items-center justify-between" key={payment.name}>
                <span className="font-semibold">{payment.name}</span>
                <span className="font-display font-extrabold">{etb(payment.amount)}</span>
                <Pill tone={payment.status === "Successful" ? "green" : "gold"}>{payment.status}</Pill>
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-2xl bg-gradient-to-r from-deep to-forest p-4 text-cream">
            <p className="text-[11.5px] text-cream/70">Reservation Holding Wallet</p>
            <p className="font-display text-[24px] font-extrabold">{etb(18_750_000)}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button className="inline-flex h-9 items-center justify-center rounded-xl bg-cream text-[12px] font-bold text-deep" type="button">
                Top Up
              </button>
              <button className="inline-flex h-9 items-center justify-center rounded-xl border border-cream/30 text-[12px] font-bold" type="button">
                Withdraw
              </button>
            </div>
          </div>
        </Panel>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-3">
        <Panel title="Commission Split (Automated)" icon={<Handshake className="h-4 w-4 text-primary" />}>
          <div className="flex items-center gap-4">
            <Donut ariaLabel="Total commission ETB 1,000,000" color="#14523c" size={108} stroke={13} value={100}>
              <span>
                <span className="block font-display text-[17px] font-extrabold">ETB</span>
                <span className="block font-display text-[13px] font-extrabold">1,000,000</span>
                <span className="block text-[9.5px] text-muted">Total Commission</span>
              </span>
            </Donut>
            <ul className="flex-1 space-y-2 text-[12px]">
              {commissionSplit.map((part) => (
                <li className="flex items-center gap-2" key={part.label}>
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: part.color }} />
                  <span className="flex-1">{part.label}</span>
                  <span className="font-bold">{etb(part.amount)}</span>
                </li>
              ))}
            </ul>
          </div>
          <Link className="mt-3 inline-flex h-10 w-full items-center justify-center rounded-xl bg-primary text-[12.5px] font-bold text-cream" href="/owner/finance">
            View Transaction →
          </Link>
        </Panel>

        <Panel title="Valuation & Rental Yield" icon={<TrendingUp className="h-4 w-4 text-primary" />}>
          <ul className="grid grid-cols-3 gap-2 text-center">
            {[
              ["Estimated Value", etb(19_200_000)],
              ["Rental Yield", "8.4%"],
              ["Market Trend", "+6.7%"],
            ].map(([label, value]) => (
              <li className="rounded-xl bg-surface/70 px-2 py-2" key={label}>
                <p className="text-[10.5px] text-muted">{label}</p>
                <p className="font-display text-[13px] font-extrabold leading-tight">{value}</p>
              </li>
            ))}
          </ul>
          <YieldComposedChart data={yieldSeries} />
          <p className="mt-1 flex items-center justify-between text-[10.5px] text-muted">
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-3 rounded bg-primary" /> Avg. property value (ETB)</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-3 bg-gold" /> Rental yield (%)</span>
          </p>
        </Panel>

        <Panel title="Tenant Maintenance Tickets" icon={<Wrench className="h-4 w-4 text-primary" />} action={<span className="text-[11.5px] text-muted">View All →</span>}>
          <ul className="divide-y divide-line text-[12px]">
            {tickets.map((ticket) => (
              <li className="flex items-center gap-2 py-2.5" key={ticket.id}>
                <span className="font-bold">{ticket.id}</span>
                <span className="min-w-0 flex-1 truncate text-foreground/80">{ticket.issue}</span>
                <Pill tone={ticket.tone}>{ticket.priority}</Pill>
                <Pill tone="grey">{ticket.status}</Pill>
              </li>
            ))}
          </ul>
          <Link className="mt-3 inline-flex h-10 w-full items-center justify-center rounded-xl border border-line text-[12.5px] font-semibold" href="/owner/intelligence">
            Open maintenance desk
          </Link>
        </Panel>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-4">
        <Panel title="E-Contracts (OTP & E-Signed)" icon={<FileSignature className="h-4 w-4 text-primary" />} className="xl:col-span-1">
          <ul className="space-y-3">
            {contracts.map((contract) => (
              <li className="flex items-center gap-3" key={contract.title}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" className="h-12 w-16 rounded-lg object-cover" src={contract.image} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-bold">{contract.title}</p>
                  <p className="text-[10.5px] text-muted">{contract.meta}</p>
                </div>
                <Pill tone={contract.tone}>{contract.status}</Pill>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel id="security" className="scroll-mt-24" title="Security & Compliance" icon={<ShieldCheck className="h-4 w-4 text-primary" />}>
          <ul className="space-y-3 text-[12px]">
            <li className="flex items-center justify-between gap-2">
              <span>
                <span className="block font-bold">RBAC (Role-Based Access)</span>
                <span className="text-[11px] text-muted">35 Users / 7 Roles</span>
              </span>
              <span className="rounded-lg border border-line px-2.5 py-1 text-[11px] font-semibold">Manage →</span>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span>
                <span className="block font-bold">Multi-Factor Authentication (MFA)</span>
                <span className="text-[11px] text-muted">Enabled for Admin &amp; Agents</span>
              </span>
              <Pill tone="green">Active ✓</Pill>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span>
                <span className="block font-bold">Audit Log</span>
                <span className="text-[11px] text-muted">2,938 activities (last 30 days)</span>
              </span>
              <span className="rounded-lg border border-line px-2.5 py-1 text-[11px] font-semibold">View Log →</span>
            </li>
          </ul>
        </Panel>

        <Panel id="reports" className="scroll-mt-24" title="Reports & Analytics" icon={<BarChart3 className="h-4 w-4 text-primary" />} action={<span className="rounded-lg bg-surface px-2 py-1 text-[11px] font-semibold text-muted">This Month</span>}>
          <ul className="grid grid-cols-2 gap-2 text-[12px]">
            {[
              ["Sales Report", "ETB 78.4M"],
              ["Rental Report", "ETB 12.6M"],
              ["Commission", "ETB 7.8M"],
              ["Lead Performance", "3,946"],
            ].map(([label, value]) => (
              <li className="rounded-xl border border-line bg-surface/60 px-3 py-2" key={label}>
                <p className="text-[11px] text-muted">{label}</p>
                <p className="font-display text-[14px] font-extrabold">{value}</p>
              </li>
            ))}
          </ul>
          <button className="mt-3 inline-flex h-10 w-full items-center justify-center rounded-xl bg-primary text-[12.5px] font-bold text-cream" type="button">
            Generate Report →
          </button>
        </Panel>

        <Panel title="Recent Notifications" icon={<Bell className="h-4 w-4 text-primary" />} action={<span className="text-[11.5px] text-muted">View All →</span>}>
          <ul className="space-y-2.5">
            {notifications.slice(0, 3).map((item) => (
              <li className="flex gap-2.5" key={item.title}>
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-oksoft text-ok">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[12px] font-bold">{item.title}</span>
                  <span className="block text-[11px] leading-4 text-muted">{item.time}</span>
                </span>
              </li>
            ))}
          </ul>
          <Link className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-line text-[12.5px] font-semibold" href="/admin/moderation">
            <RefreshCw className="h-4 w-4" /> Open moderation queue
          </Link>
        </Panel>
      </div>

      <SettingsPanel className="mt-5" portalName="Administration" />
    </PortalShell>
  )
}
