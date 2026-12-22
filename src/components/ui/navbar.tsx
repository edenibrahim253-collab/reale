"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Globe, Home, LogOut, Menu as MenuIcon, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { useTranslation } from "@/i18n-context"
import { useMarketplace } from "@/context/marketplace-context"

export function Navbar() {
  const { t, language, toggleLanguage } = useTranslation()
  const { currency, setCurrency, user, logout } = useMarketplace()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const links = [
    { href: "/search?purpose=sale", label: t("navBuy") },
    { href: "/search?purpose=rent", label: t("navRent") },
    { href: "/off-plan", label: t("navOffPlan") },
    { href: "/agents", label: t("navAgents") },
    { href: "/map", label: t("navMap") },
    { href: "/valuation", label: t("navValuation") },
  ]

  const isActive = (href: string) => {
    if (href.includes("?")) return false
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const initials = user
    ? user.name
        .split(" ")
        .map((part) => part.charAt(0))
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : ""

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" onClick={close}>
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white shadow-soft">
            <Home className="h-5 w-5" strokeWidth={2.4} />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-secondary">{t("brand")}</span>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-primary sm:block">
              {t("tagline")}
            </span>
          </span>
        </Link>

        <nav className="ml-3 hidden items-center gap-0.5 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-3 py-2 text-sm font-semibold transition-colors",
                isActive(link.href)
                  ? "bg-primary-soft text-primary"
                  : "text-slate-600 hover:bg-slate-100 hover:text-secondary"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <div
            className="hidden items-center rounded-full border border-border bg-surface p-0.5 sm:flex"
            role="group"
            aria-label={t("currencyLabel")}
          >
            {(["ETB", "USD"] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCurrency(c)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-bold transition-colors",
                  currency === c ? "bg-primary text-white shadow-sm" : "text-slate-500 hover:text-secondary"
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1.5 text-xs font-bold text-secondary transition-colors hover:border-primary hover:text-primary"
            aria-label={t("languageLabel")}
          >
            <Globe className="h-3.5 w-3.5" />
            {language === "en" ? "አማ" : "EN"}
          </button>

          {user ? (
            <>
              <Link
                href="/dashboard"
                className="hidden items-center gap-2 rounded-full bg-secondary py-1.5 pl-1.5 pr-3.5 text-sm font-semibold text-white transition-colors hover:bg-secondary-light sm:flex"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[11px] font-bold">
                  {initials}
                </span>
                {t("navDashboard")}
              </Link>
              <button
                type="button"
                onClick={logout}
                className="hidden rounded-full border border-border p-2 text-slate-500 transition-colors hover:border-red-200 hover:text-red-600 sm:block"
                aria-label={t("signOut")}
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden rounded-full px-4 py-2 text-sm font-semibold text-secondary transition-colors hover:bg-slate-100 sm:block"
              >
                {t("signIn")}
              </Link>
              <Link
                href="/register"
                className="hidden rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-primary-dark sm:block"
              >
                {t("register")}
              </Link>
            </>
          )}

          <button
            type="button"
            className="rounded-full border border-border p-2 text-secondary lg:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-white px-4 py-4 shadow-card lg:hidden">
          <nav className="grid grid-cols-2 gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className={cn(
                  "rounded-2xl px-4 py-3 text-sm font-semibold transition-colors",
                  isActive(link.href) ? "bg-primary-soft text-primary" : "bg-surface text-secondary hover:bg-slate-100"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 flex items-center justify-between rounded-2xl border border-border p-2">
            <div className="flex items-center rounded-full bg-surface p-0.5">
              {(["ETB", "USD"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-bold transition-colors",
                    currency === c ? "bg-primary text-white" : "text-slate-500"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
            <span className="text-xs font-medium text-muted">{t("currencyLabel")}</span>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={close}
                  className="rounded-full bg-secondary px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  {t("navDashboard")} — {user.name}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    close()
                    logout()
                  }}
                  className="rounded-full border border-border px-4 py-3 text-sm font-semibold text-secondary"
                >
                  {t("signOut")}
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={close}
                  className="rounded-full border border-border px-4 py-3 text-center text-sm font-semibold text-secondary"
                >
                  {t("signIn")}
                </Link>
                <Link
                  href="/register"
                  onClick={close}
                  className="rounded-full bg-primary px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  {t("register")}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
