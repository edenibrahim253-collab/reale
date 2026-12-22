"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { CheckCircle2, Home } from "lucide-react"
import { useTranslation } from "@/i18n-context"
import { useMarketplace } from "@/context/marketplace-context"
import { DEMO_ACCOUNTS } from "@/lib/constants"

const fieldClass =
  "w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-secondary outline-none placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"

export default function LoginPage() {
  const { t } = useTranslation()
  const { login } = useMarketplace()
  const router = useRouter()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [busy, setBusy] = useState(false)
  const [quickBusy, setQuickBusy] = useState<string | null>(null)
  const [error, setError] = useState("")

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError("")
    if (!email.trim() || !password) {
      setError(t("requiredFields"))
      return
    }
    setBusy(true)
    const result = await login(email.trim(), password)
    setBusy(false)
    if (result.ok) {
      router.push("/dashboard")
    } else {
      setError(result.error || t("invalidCredentials"))
    }
  }

  const quickLogin = async (account: (typeof DEMO_ACCOUNTS)[number]) => {
    setError("")
    setQuickBusy(account.role)
    const result = await login(account.email, account.password)
    setQuickBusy(null)
    if (result.ok) {
      router.push("/dashboard")
    } else {
      setError(result.error || t("loginFailed"))
    }
  }

  const chips = [t("heroChipCarta"), t("heroChipAgents"), t("heroChipCurrency"), t("heroChipLanguage")]

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="grid overflow-hidden rounded-[2rem] border border-border bg-white shadow-card lg:grid-cols-[1fr_1.1fr]">
        <section className="relative flex flex-col justify-between bg-primary p-8 text-white sm:p-10">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15">
                <Home className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <span className="text-lg font-extrabold tracking-tight">{t("brand")}</span>
            </Link>
            <h2 className="mt-8 text-3xl font-extrabold leading-tight tracking-tight">{t("heroTitle")}</h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-teal-50">{t("heroSubtitle")}</p>
          </div>
          <ul className="mt-10 space-y-2.5">
            {chips.map((chip) => (
              <li key={chip} className="flex items-center gap-2 text-sm font-semibold text-teal-50">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" /> {chip}
              </li>
            ))}
          </ul>
        </section>

        <section className="p-6 sm:p-10">
          <h1 className="text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl">{t("loginTitle")}</h1>
          <p className="mt-1.5 text-sm text-muted">{t("loginSubtitle")}</p>

          {error && (
            <p className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
              {error}
            </p>
          )}

          <form onSubmit={submit} className="mt-5 grid gap-4">
            <label className="block">
              <span className={labelClass}>{t("emailLabel")}</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={fieldClass}
                autoComplete="email"
              />
            </label>
            <label className="block">
              <span className={labelClass}>{t("passwordLabel")}</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={fieldClass}
                autoComplete="current-password"
              />
            </label>
            <button
              type="submit"
              disabled={busy}
              className="rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-dark disabled:opacity-60"
            >
              {busy ? t("saving") : t("signInButton")}
            </button>
          </form>

          <p className="mt-4 text-xs text-muted">
            {t("noAccount")}{" "}
            <Link href="/register" className="font-bold text-primary hover:underline">
              {t("register")}
            </Link>
          </p>

          <div className="mt-6 border-t border-dashed border-border pt-5">
            <h2 className="text-sm font-bold text-secondary">{t("demoTitle")}</h2>
            <p className="mt-0.5 text-xs text-muted">{t("demoHint")}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {DEMO_ACCOUNTS.map((account) => (
                <button
                  key={account.role}
                  type="button"
                  onClick={() => quickLogin(account)}
                  disabled={quickBusy !== null || busy}
                  className="flex items-center justify-between gap-2 rounded-2xl border border-border bg-surface px-3.5 py-2.5 text-left transition-colors hover:border-primary disabled:opacity-60"
                >
                  <span>
                    <span className="block text-xs font-bold text-secondary">{account.label}</span>
                    <span className="block truncate text-[11px] text-muted">{account.name}</span>
                  </span>
                  <span className="text-[11px] font-bold text-primary">
                    {quickBusy === account.role ? "..." : t("signInButton")}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
