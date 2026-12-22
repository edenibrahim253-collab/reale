"use client"

import Link from "next/link"
import { Home } from "lucide-react"
import { useTranslation } from "@/i18n-context"

export function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  const columns = [
    {
      title: t("footerExplore"),
      links: [
        { href: "/search?purpose=sale", label: t("catBuyTitle") },
        { href: "/search?purpose=rent", label: t("catRentTitle") },
        { href: "/off-plan", label: t("navOffPlan") },
        { href: "/search?type=commercial", label: t("catCommercialTitle") },
        { href: "/search?type=land", label: t("catLandTitle") },
        { href: "/agents", label: t("navAgents") },
      ],
    },
    {
      title: t("footerServices"),
      links: [
        { href: "/valuation", label: t("footerValuation") },
        { href: "/map", label: t("navMap") },
        { href: "/dashboard", label: t("footerKyc") },
        { href: "/off-plan", label: t("offPlanTitle") },
      ],
    },
    {
      title: t("footerAccount"),
      links: [
        { href: "/dashboard", label: t("navDashboard") },
        { href: "/login", label: t("signIn") },
        { href: "/register", label: t("register") },
        { href: "/favorites", label: t("footerFavorites") },
      ],
    },
  ]

  return (
    <footer className="bg-secondary text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white">
                <Home className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <span className="leading-tight">
                <span className="block text-lg font-extrabold tracking-tight text-white">{t("brand")}</span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-light">
                  {t("tagline")}
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">{t("footerDesc")}</p>
            <p className="mt-4 text-xs font-medium text-slate-500">{t("footerMadeIn")}</p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{column.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.href}-${link.label}`}>
                    <Link href={link.href} className="text-sm text-slate-300 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>{t("footerRights", { year })}</p>
          <p>ETB / USD · English / አማርኛ</p>
        </div>
      </div>
    </footer>
  )
}
