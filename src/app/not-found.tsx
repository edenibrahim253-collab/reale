"use client"

import Link from "next/link"
import { Home } from "lucide-react"
import { useTranslation } from "@/i18n-context"

export default function NotFound() {
  const { t } = useTranslation()
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center gap-3 px-4 py-24 text-center sm:px-6">
      <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-primary-soft text-primary">
        <Home className="h-7 w-7" />
      </span>
      <h1 className="text-3xl font-extrabold tracking-tight text-secondary">
        404 — {t("notFoundTitle")}
      </h1>
      <p className="text-sm text-muted">{t("notFoundDesc")}</p>
      <Link
        href="/"
        className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary-dark"
      >
        {t("backHome")}
      </Link>
    </main>
  )
}
