"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { CheckCircle2, Home } from "lucide-react"
import { useTranslation } from "@/i18n-context"
import { useMarketplace } from "@/context/marketplace-context"
import { cn } from "@/lib/utils"

const fieldClass =
  "w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-secondary outline-none placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"

type RegisterRole = "buyer" | "owner" | "agent" | "developer"

export default function RegisterPage() {
  const { t } = useTranslation()
  const { register } = useMarketplace()
  const router = useRouter()

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [role, setRole] = useState<RegisterRole>("buyer")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  const roles: { value: RegisterRole; titleKey: string; descKey: string }[] = [
    { value: "buyer", titleKey: "roleBuyer", descKey: "roleBuyerDesc" },
    { value: "owner", titleKey: "roleOwner", descKey: "roleOwnerDesc" },
    { value: "agent", titleKey: "roleAgent", descKey: "roleAgentDesc" },
    { value: "developer", titleKey: "roleDeveloper", descKey: "roleDeveloperDesc" },
  ]

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError("")
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !password) {
      setError(t("requiredFields"))
      return
    }
    if (password.length < 6) {
      setError(t("passwordTooShort"))
      return
    }
    if (password !== confirm) {
      setError(t("passwordsMismatch"))
      return
    }
    setBusy(true)
    const result = await register({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
      password,
      role,
    })
    setBusy(false)
    if (result.ok) {
      router.push("/dashboard")
    } else {
      setError(result.error || t("registerFailed"))
    }
  }

  const chips = [t("heroChipCarta"), t("heroChipAgents"), t("heroChipCurrency"), t("heroChipLanguage")]

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="grid overflow-hidden rounded-[2rem] border border-border bg-white shadow-card lg:grid-cols-[1fr_1.25fr]">
        <section className="relative flex flex-col justify-between bg-secondary p-8 text-white sm:p-10">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white">
                <Home className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <span className="text-lg font-extrabold tracking-tight">{t("brand")}</span>
            </Link>
            <h2 className="mt-8 text-3xl font-extrabold leading-tight tracking-tight">{t("heroTitle")}</h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">{t("heroSubtitle")}</p>
          </div>
          <ul className="mt-10 space-y-2.5">
            {chips.map((chip) => (
              <li key={chip} className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" /> {chip}
              </li>
            ))}
          </ul>
        </section>

        <section className="p-6 sm:p-10">
          <h1 className="text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl">{t("registerTitle")}</h1>
          <p className="mt-1.5 text-sm text-muted">{t("registerSubtitle")}</p>

          {error && (
            <p className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
              {error}
            </p>
          )}

          <form onSubmit={submit} className="mt-5 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>{t("firstNameLabel")}</span>
                <input value={firstName} onChange={(e) => setFirstName(e.target.value)} className={fieldClass} />
              </label>
              <label className="block">
                <span className={labelClass}>{t("lastNameLabel")}</span>
                <input value={lastName} onChange={(e) => setLastName(e.target.value)} className={fieldClass} />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>{t("emailLabel")}</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={fieldClass}
                  autoComplete="email"
                />
              </label>
              <label className="block">
                <span className={labelClass}>{t("phoneLabel")}</span>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} className={fieldClass} />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>{t("passwordLabel")}</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={fieldClass}
                  autoComplete="new-password"
                />
              </label>
              <label className="block">
                <span className={labelClass}>{t("confirmPasswordLabel")}</span>
                <input
                  type="password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className={fieldClass}
                  autoComplete="new-password"
                />
              </label>
            </div>

            <div>
              <span className={labelClass}>{t("accountRoleLabel")}</span>
              <div className="grid gap-2 sm:grid-cols-2">
                {roles.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setRole(item.value)}
                    className={cn(
                      "rounded-2xl border px-4 py-3 text-left transition-all",
                      role === item.value
                        ? "border-primary bg-primary-soft"
                        : "border-border bg-white hover:border-primary/40"
                    )}
                  >
                    <span className="block text-sm font-bold text-secondary">{t(item.titleKey)}</span>
                    <span className="mt-0.5 block text-xs text-muted">{t(item.descKey)}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-dark disabled:opacity-60"
            >
              {busy ? t("saving") : t("registerButton")}
            </button>
          </form>

          <p className="mt-4 text-xs text-muted">
            {t("haveAccount")}{" "}
            <Link href="/login" className="font-bold text-primary hover:underline">
              {t("signIn")}
            </Link>
          </p>
        </section>
      </div>
    </main>
  )
}
