"use client"

import { ReactNode, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BadgeCheck,
  BarChart3,
  Bell,
  Building2,
  CalendarDays,
  ChevronDown,
  CreditCard,
  Crown,
  FileSignature,
  FileText,
  Handshake,
  Heart,
  House,
  LogOut,
  Megaphone,
  Menu,
  MessageSquare,
  PlusSquare,
  Search,
  Settings,
  ShieldCheck,
  Star,
  TrendingUp,
  Users,
  Video,
  Wallet,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react"
import { Logo } from "@/components/ee/logo"
import { PortalThemeProvider, ThemeToggle } from "@/components/ee/portal-theme"
import { Avatar } from "@/components/ee/ui"
import { cn } from "@/lib/utils"

export type PortalKey = "owner" | "agent" | "admin" | "agency" | "customer" | "tenant"

interface NavItem {
  label: string
  href: string
  icon: LucideIcon
  badge?: string | number
  alert?: boolean
}

interface PortalConfig {
  profile: { name: string; role: string; badge?: string; avatar: string; org?: string }
  items: NavItem[]
  promo?: { title: string; body: string; cta: string; href: string; image?: string }
}

const portals: Record<PortalKey, PortalConfig> = {
  owner: {
    profile: { name: "Abebe Kebede", role: "Property Owner", badge: "Verified Owner", avatar: "/images/avatar-owner.png" },
    items: [
      { label: "Dashboard", href: "/owner", icon: House },
      { label: "My Properties", href: "/owner#properties", icon: Building2, badge: 12 },
      { label: "Add Property", href: "/owner/add-property", icon: PlusSquare },
      { label: "Intelligence & Analytics", href: "/owner/intelligence", icon: BarChart3 },
      { label: "Finance & Rentals", href: "/owner/finance", icon: Wallet, badge: 2 },
      { label: "Agents & Permissions", href: "/owner#agents", icon: Users },
      { label: "KYC & Verification", href: "/owner#verification", icon: BadgeCheck, badge: "100%" },
      { label: "Security & Backup", href: "/owner#security", icon: ShieldCheck },
      { label: "Messages", href: "/messages", icon: MessageSquare },
      { label: "Settings", href: "/owner#settings", icon: Settings },
    ],
    promo: {
      title: "List More Properties",
      body: "Reach verified buyers and tenants across Ethiopia.",
      cta: "List Property",
      href: "/owner/add-property",
      image: "/images/apartment.png",
    },
  },
  agent: {
    profile: { name: "Abebe Tesfaye", role: "Verified Agent", badge: "Professional", avatar: "/images/avatar-owner.png" },
    items: [
      { label: "Dashboard", href: "/agent", icon: House },
      { label: "Leads & CRM", href: "/agent#leads", icon: Users, badge: 24 },
      { label: "Properties", href: "/search", icon: Building2, badge: 12 },
      { label: "Viewings & Offers", href: "/agent#dispatch", icon: CalendarDays },
      { label: "Finance & Rentals", href: "/agent/finance", icon: Wallet },
      { label: "Commissions", href: "/agent/finance#commissions", icon: Handshake },
      { label: "Subscriptions & Boosts", href: "/agency", icon: Megaphone },
      { label: "Reports & Analytics", href: "/agent/finance#reports", icon: BarChart3 },
      { label: "Settings", href: "/agent#settings", icon: Settings },
    ],
    promo: {
      title: "Upgrade to SuperAgent",
      body: "Higher visibility, more leads and featured listings.",
      cta: "Upgrade Now",
      href: "/agency",
    },
  },
  admin: {
    profile: { name: "Eden Ibrahim", role: "Platform Admin", badge: "Super Admin", avatar: "/images/avatar-customer.png" },
    items: [
      { label: "Dashboard", href: "/admin", icon: House },
      { label: "Property Moderation", href: "/admin/moderation", icon: BadgeCheck, badge: 24 },
      { label: "All Listings", href: "/admin/moderation#listings", icon: Building2 },
      { label: "Leads & CRM", href: "/admin#pipeline", icon: Users, badge: 28 },
      { label: "Offers & Reservations", href: "/admin#offers", icon: Handshake, badge: 6 },
      { label: "Payments & Wallet", href: "/admin#payments", icon: Wallet },
      { label: "Agents & Owners", href: "/agent", icon: Users },
      { label: "Reports & Analytics", href: "/admin#reports", icon: BarChart3 },
      { label: "System & Security", href: "/admin#security", icon: ShieldCheck },
      { label: "Settings", href: "/admin#settings", icon: Settings },
    ],
    promo: {
      title: "Low-Bandwidth Mode",
      body: "Optimized for slow internet. Core features available offline.",
      cta: "Customer view",
      href: "/customer",
    },
  },
  agency: {
    profile: {
      name: "Tigist Bekele",
      role: "Agency Account",
      badge: "SuperAgent",
      avatar: "/images/avatar-agent.png",
      org: "Abyssinia Realty",
    },
    items: [
      { label: "Dashboard", href: "/agency", icon: House },
      { label: "Monetization", href: "/agency#plans", icon: Crown },
      { label: "Subscriptions", href: "/agency#plans", icon: CreditCard },
      { label: "Property Boosts", href: "/agency#boosts", icon: Megaphone },
      { label: "Lead Credits", href: "/agency#credits", icon: Star },
      { label: "Leads & CRM", href: "/agency#comms", icon: Users, badge: 24 },
      { label: "Live Co-Touring", href: "/agency#cotour", icon: Video },
      { label: "Reports & Analytics", href: "/agency#reports", icon: BarChart3 },
      { label: "Reviews & Ratings", href: "/agency#reviews", icon: Star },
      { label: "Settings", href: "/agency#settings", icon: Settings },
    ],
    promo: {
      title: "Upgrade & Grow",
      body: "Get more leads, higher visibility and priority support.",
      cta: "View Plans",
      href: "/agency#plans",
    },
  },
  customer: {
    profile: { name: "Daniel Bekele", role: "Customer Account", badge: "Verified Buyer", avatar: "/images/avatar-customer.png" },
    items: [
      { label: "Dashboard", href: "/customer", icon: House },
      { label: "Favorites", href: "/customer#favorites", icon: Heart, badge: 12 },
      { label: "My Leads", href: "/customer#leads", icon: Users, badge: 6 },
      { label: "Viewings", href: "/customer#viewings", icon: CalendarDays, badge: 3 },
      { label: "Offers & Negotiations", href: "/customer#negotiation", icon: Handshake, badge: 2 },
      { label: "Contracts", href: "/contracts", icon: FileSignature, badge: 1 },
      { label: "Reservations", href: "/customer#negotiation", icon: CreditCard, badge: 1 },
      { label: "Transactions", href: "/customer#transactions", icon: Wallet, badge: 4 },
      { label: "Messages & Calls", href: "/messages", icon: MessageSquare },
      { label: "Live Video Co-Touring", href: "/customer#cotour", icon: Video },
      { label: "Notifications", href: "/customer#notifications", icon: Bell, badge: 8 },
      { label: "Account Settings", href: "/customer#settings", icon: Settings },
    ],
    promo: {
      title: "Need Help?",
      body: "Chat with a verified EthioEstate advisor about viewings, offers or payments.",
      cta: "Chat with support",
      href: "/messages",
    },
  },
  tenant: {
    profile: { name: "Selam Bekele", role: "Tenant", badge: "Active Lease", avatar: "/images/avatar-agent.png" },
    items: [
      { label: "My Lease", href: "/tenant", icon: FileText },
      { label: "Payments", href: "/tenant#payments", icon: Wallet },
      { label: "Maintenance", href: "/tenant#maintenance", icon: Wrench, badge: 2 },
      { label: "Messages", href: "/messages", icon: MessageSquare },
      { label: "Market Intelligence", href: "/mobile/tenant", icon: TrendingUp },
    ],
  },
}

export function PortalShell({
  portal,
  active,
  children,
}: {
  portal: PortalKey
  active?: string
  children: ReactNode
}) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const config = portals[portal]

  return (
    <PortalThemeProvider>
      <div className="portal-root min-h-screen bg-background lg:pl-[264px]">
      <aside
        aria-label={`${portal} navigation`}
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col bg-gradient-to-b from-forest via-deep to-[#0b3024] text-cream transition-transform duration-200 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between px-5 pb-4 pt-5">
          <Logo tone="light" />
          <button
            aria-label="Close navigation"
            className="grid h-9 w-9 place-items-center rounded-lg text-cream/70 hover:bg-cream/10 lg:hidden"
            onClick={() => setOpen(false)}
            type="button"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mx-4 mb-4 flex items-center gap-3 rounded-2xl border border-cream/10 bg-cream/[0.07] p-3">
          <Avatar alt={config.profile.name} size={44} src={config.profile.avatar} ring={false} />
          <div className="min-w-0">
            {config.profile.org && (
              <p className="truncate text-[11px] font-semibold text-gold">{config.profile.org}</p>
            )}
            <p className="truncate text-[13.5px] font-bold leading-tight">{config.profile.name}</p>
            <p className="truncate text-[11px] text-cream/65">{config.profile.role}</p>
            {config.profile.badge && (
              <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold text-deep">
                <BadgeCheck className="h-3 w-3" />
                {config.profile.badge}
              </span>
            )}
          </div>
        </div>

        <nav className="ee-scroll flex-1 overflow-y-auto px-3 pb-3">
          <ul className="space-y-1">
            {config.items.map((item) => {
              const base = item.href.split("#")[0]
              const isActive = active ? active === item.label : item.href === base && base === pathname
              const Icon = item.icon
              return (
                <li key={item.label}>
                  <Link
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition",
                      isActive
                        ? "bg-gradient-to-r from-[#f3e4bd] to-[#e6c67f] text-deep shadow-[0_10px_24px_-14px_rgba(0,0,0,0.7)]"
                        : "text-cream/75 hover:bg-cream/10 hover:text-cream"
                    )}
                    href={item.href}
                    onClick={() => setOpen(false)}
                  >
                    <Icon className="h-[17px] w-[17px] shrink-0" strokeWidth={isActive ? 2.3 : 1.9} />
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge !== undefined && (
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-bold leading-4",
                          isActive ? "bg-deep/10 text-deep" : "bg-gold text-deep"
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                    {item.alert && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-danger" />}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {config.promo && (
          <div className="mx-4 mb-3 overflow-hidden rounded-2xl border border-cream/10 bg-gradient-to-b from-white/10 to-transparent p-3">
            {config.promo.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt="" className="mb-2.5 h-24 w-full rounded-xl object-cover" src={config.promo.image} />
            )}
            <p className="font-display text-[14px] font-bold">{config.promo.title}</p>
            <p className="mt-1 text-[11.5px] leading-4 text-cream/65">{config.promo.body}</p>
            <Link
              className="mt-2.5 inline-flex h-9 w-full items-center justify-center rounded-xl bg-gold text-[12.5px] font-bold text-deep transition hover:bg-[#e2b053]"
              href={config.promo.href}
            >
              {config.promo.cta}
            </Link>
          </div>
        )}

        <Link
          className="mx-4 mb-4 flex items-center gap-2.5 rounded-xl px-2 py-2 text-[12.5px] font-medium text-cream/65 transition hover:bg-cream/10 hover:text-cream"
          href="/"
        >
          <LogOut className="h-4 w-4" />
          Back to marketplace
        </Link>
      </aside>

      {open && (
        <button
          aria-label="Close navigation overlay"
          className="fixed inset-0 z-40 bg-black/45 lg:hidden"
          onClick={() => setOpen(false)}
          type="button"
        />
      )}

      <header className="sticky top-0 z-30 border-b border-line bg-card/95 backdrop-blur">
        <div className="flex h-16 items-center gap-3 px-4 lg:px-8">
          <button
            aria-label="Open navigation"
            className="grid h-10 w-10 place-items-center rounded-xl border border-line text-foreground lg:hidden"
            onClick={() => setOpen(true)}
            type="button"
          >
            <Menu className="h-5 w-5" />
          </button>
          <form
            action="/search"
            className="hidden h-10 min-w-0 flex-1 items-center gap-2 rounded-full border border-line bg-surface px-4 sm:flex sm:max-w-xl"
            role="search"
          >
            <Search aria-hidden="true" className="h-4 w-4 shrink-0 text-muted" />
            <label className="sr-only" htmlFor="portal-search">Search EthioEstate</label>
            <input
              className="w-full bg-transparent text-[13px] outline-none placeholder:text-muted/80"
              id="portal-search"
              name="q"
              placeholder="Search properties, locations, or agents..."
            />
          </form>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden h-9 items-center gap-1 rounded-lg border border-line px-2.5 text-[12px] font-semibold sm:inline-flex">
              EN
              <ChevronDown className="h-3.5 w-3.5 text-muted" />
            </span>
            <span className="hidden h-9 items-center rounded-lg border border-line px-2.5 text-[12px] font-semibold sm:inline-flex">
              ETB
            </span>
            <ThemeToggle />
            <Link
              aria-label="Notifications"
              className="relative grid h-9 w-9 place-items-center rounded-lg border border-line text-foreground hover:bg-surface"
              href="/customer#notifications"
            >
              <Bell className="h-[18px] w-[18px]" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-danger" />
            </Link>
            <Link className="ml-1 flex items-center gap-2.5" href="/customer#settings">
              <Avatar alt={config.profile.name} size={36} src={config.profile.avatar} ring={false} />
              <span className="hidden leading-tight md:block">
                <span className="block text-[13px] font-bold text-foreground">{config.profile.name}</span>
                <span className="block text-[11px] text-muted">{config.profile.role}</span>
              </span>
            </Link>
          </div>
        </div>
      </header>

        <main className="mx-auto w-full max-w-[1360px] px-4 py-6 lg:px-8">{children}</main>
      </div>
    </PortalThemeProvider>
  )
}
