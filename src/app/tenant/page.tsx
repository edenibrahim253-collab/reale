import type { Metadata } from "next"
import Link from "next/link"
import { CalendarDays, Check, FileText, MapPin, MessageSquare, Wrench } from "lucide-react"
import { PortalShell } from "@/components/ee/portal-shell"
import { Card, Panel, Pill, Progress } from "@/components/ee/ui"
import { IMG, etb, maintenanceRequests } from "@/lib/ee-data"

export const metadata: Metadata = {
  title: "My Lease | EthioEstate Tenant Portal",
  description: "View your lease, pay rent, raise maintenance requests and message your landlord.",
}

const payments = [
  { period: "Dec 2026", amount: 35_000, due: "Dec 05, 2026", status: "Paid", tone: "green" as const },
  { period: "Jan 2027", amount: 35_000, due: "Jan 05, 2027", status: "Due in 14 days", tone: "gold" as const },
  { period: "Feb 2027", amount: 35_000, due: "Feb 05, 2027", status: "Upcoming", tone: "grey" as const },
]

const tracking = [
  { label: "Submitted", time: "Dec 23, 10:24 AM", done: true },
  { label: "Acknowledged", time: "Dec 23, 11:10 AM", done: true },
  { label: "In Progress", time: "Technician assigned", active: true },
  { label: "Resolved", time: "Awaiting confirmation", done: false },
]

export default function TenantPortalPage() {
  return (
    <PortalShell active="My Lease" portal="tenant">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-golddeep">Tenant portal</p>
          <h1 className="mt-1 font-display text-[28px] font-extrabold leading-tight">My Lease</h1>
          <p className="mt-1 text-[13px] text-muted">
            Bole Apartment – Unit 302 · Lease #L-1043 · Jun 01, 2026 – May 31, 2027
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-4 text-[13px] font-bold text-cream" href="/mobile/tenant">
            Rental tools <Wrench className="h-4 w-4" />
          </Link>
          <Link className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-white px-4 text-[13px] font-semibold" href="/messages">
            <MessageSquare className="h-4 w-4" /> Contact landlord
          </Link>
        </div>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <Panel title="My Rental Property" icon={<FileText className="h-4 w-4 text-primary" />}>
          <div className="flex flex-wrap gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="2 Bedroom Apartment in Bole" className="h-36 w-56 rounded-xl object-cover" src={IMG.townhouse} />
            <div className="min-w-[240px] flex-1">
              <p className="font-display text-[18px] font-extrabold">2 Bedroom Apartment</p>
              <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-muted">
                <MapPin className="h-3.5 w-3.5" /> Bole, Addis Ababa
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-[12.5px]">
                <div className="rounded-xl bg-surface/70 px-3 py-2">
                  <dt className="text-[11px] text-muted">Monthly Rent</dt>
                  <dd className="font-display text-[16px] font-extrabold text-primary">{etb(35_000)}</dd>
                </div>
                <div className="rounded-xl bg-goldsoft/70 px-3 py-2">
                  <dt className="text-[11px] text-muted">Next Payment</dt>
                  <dd className="font-display text-[16px] font-extrabold">Jan 5, 2027</dd>
                </div>
              </dl>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Pill tone="green">Lease Active</Pill>
                <Pill tone="grey">Deposit: {etb(70_000)}</Pill>
              </div>
            </div>
          </div>
          <div className="mt-4">
            <p className="flex items-center justify-between text-[11.5px] font-semibold text-muted">
              <span>Lease term progress</span>
              <span>54% · ends May 31, 2027</span>
            </p>
            <Progress className="mt-2" value={54} />
          </div>
        </Panel>

        <Panel id="payments" className="scroll-mt-24" title="Rent Payments" icon={<CalendarDays className="h-4 w-4 text-primary" />}>
          <ul className="divide-y divide-line text-[12.5px]">
            {payments.map((payment) => (
              <li className="flex items-center gap-2 py-3" key={payment.period}>
                <span className="font-bold">{payment.period}</span>
                <span className="text-muted">Due {payment.due}</span>
                <span className="ml-auto font-bold">{etb(payment.amount)}</span>
                <Pill tone={payment.tone}>{payment.status}</Pill>
              </li>
            ))}
          </ul>
          <button className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-[13px] font-bold text-cream" type="button">
            Pay {etb(35_000)} with Telebirr
          </button>
        </Panel>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" id="maintenance">
        <Panel title="Maintenance Requests" icon={<Wrench className="h-4 w-4 text-primary" />} action={<button className="text-[12px] font-semibold text-primary" type="button">+ New request</button>}>
          <ul className="space-y-2.5">
            {maintenanceRequests.map((request) => (
              <li className="flex items-center gap-3 rounded-xl border border-line p-2.5" key={request.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" className="h-12 w-12 rounded-lg object-cover" src={request.image} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-bold">{request.title}</span>
                  <span className="block text-[11px] text-muted">{request.id}</span>
                </span>
                <Pill tone={request.status === "In Progress" ? "gold" : request.status === "Resolved" ? "green" : "grey"}>
                  {request.status}
                </Pill>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Request Details — Water Leakage" icon={<Wrench className="h-4 w-4 text-primary" />} action={<Pill tone="gold">In Progress</Pill>}>
          <div className="flex flex-wrap gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Water leakage under the kitchen sink" className="h-28 w-40 rounded-xl object-cover" src={IMG.maintenance} />
            <div className="min-w-0 flex-1">
              <p className="text-[12px] text-muted">#MR-2045 · Dec 23, 2026, 10:24 AM</p>
              <p className="mt-1 text-[13px] font-semibold">Bole Apartment – Unit 302</p>
              <p className="mt-2 text-[12.5px] leading-6 text-foreground/80">
                Water is leaking from the kitchen sink and needs urgent repair.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line px-3 text-[12px] font-semibold" href="/messages">
                  <MessageSquare className="h-3.5 w-3.5" /> Message
                </Link>
                <button className="inline-flex h-9 items-center rounded-xl bg-primary px-3 text-[12px] font-bold text-cream" type="button">
                  Confirm resolved
                </button>
              </div>
            </div>
          </div>
          <ol className="mt-4 grid grid-cols-4 gap-2">
            {tracking.map((step) => (
              <li className="text-center" key={step.label}>
                <span className={`mx-auto grid h-7 w-7 place-items-center rounded-full ${step.done ? "bg-ok text-white" : step.active ? "bg-gold text-deep ring-2 ring-gold" : "bg-surface text-muted ring-1 ring-line"}`}>
                  {step.done ? <Check className="h-3.5 w-3.5" /> : <Wrench className="h-3.5 w-3.5" />}
                </span>
                <p className="mt-1.5 text-[11px] font-semibold">{step.label}</p>
                <p className="text-[10px] text-muted">{step.time}</p>
              </li>
            ))}
          </ol>
        </Panel>
      </div>

      <Card className="mt-5 flex flex-wrap items-center gap-4 p-4">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-brandsoft text-primary">
          <MessageSquare className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-[15px] font-bold">Chat with your landlord</p>
          <p className="text-[12.5px] text-muted">Ato Daniel Bekele replies within a few hours in the app.</p>
        </div>
        <Link className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-[12.5px] font-bold text-cream" href="/messages">
          Open messages
        </Link>
      </Card>
    </PortalShell>
  )
}
