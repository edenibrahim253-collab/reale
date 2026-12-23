"use client"

import { FormEvent, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, House, ShieldCheck } from "lucide-react"
import { useTranslation } from "@/i18n-context"
import { useMarketplace } from "@/context/marketplace-context"
import type { User } from "@/lib/data-store"

type AccountRole = Exclude<User["role"], "admin">

export default function RegisterPage() {
  const { t } = useTranslation()
  const { register } = useMarketplace()
  const router = useRouter()
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "buyer" as AccountRole,
  })
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError("")
    if (formData.password !== formData.confirmPassword) {
      setError(t("passwordsDoNotMatch"))
      return
    }

    setBusy(true)
    const result = await register({
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      password: formData.password,
      role: formData.role,
    })
    setBusy(false)
    if (!result.ok) {
      setError(result.error || t("error"))
      return
    }
    router.replace("/dashboard")
  }

  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-2">
      <section className="relative hidden min-h-screen overflow-hidden bg-secondary lg:block">
        <img alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85" />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-secondary/10" />
        <Link className="absolute left-10 top-9 inline-flex items-center gap-3 text-white" href="/">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/15 backdrop-blur"><House className="h-5 w-5" /></span>
          <span className="text-sm font-bold tracking-wide">EthioEstate</span>
        </Link>
        <div className="absolute bottom-14 left-12 right-12 max-w-xl text-white">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">Find your place</p>
          <h1 className="mt-4 text-5xl font-semibold leading-tight tracking-tight">A thoughtful way to find home.</h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/75">Create an account to save homes, ask questions, and explore opportunities across Ethiopia.</p>
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-md">
          <Link className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-primary lg:hidden" href="/"><House className="h-4 w-4" /> EthioEstate</Link>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-primary">Your next chapter</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-secondary">{t("createAccount")}</h2>
          <p className="mt-2 text-sm text-muted">Create your free account to get started.</p>

          {error && <p role="alert" className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}

          <form className="mt-6 space-y-3.5" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-secondary">{t("firstName")}</span>
                <input autoComplete="given-name" className="h-11 w-full rounded-xl border border-border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" onChange={(event) => setFormData({ ...formData, firstName: event.target.value })} required value={formData.firstName} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-secondary">{t("lastName")}</span>
                <input autoComplete="family-name" className="h-11 w-full rounded-xl border border-border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" onChange={(event) => setFormData({ ...formData, lastName: event.target.value })} required value={formData.lastName} />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-secondary">{t("email")}</span>
              <input autoComplete="email" className="h-11 w-full rounded-xl border border-border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" onChange={(event) => setFormData({ ...formData, email: event.target.value })} required type="email" value={formData.email} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-secondary">{t("role")}</span>
              <select className="h-11 w-full rounded-xl border border-border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" onChange={(event) => setFormData({ ...formData, role: event.target.value as AccountRole })} value={formData.role}>
                <option value="buyer">Home seeker</option>
                <option value="owner">Property owner</option>
                <option value="agent">Real estate agent</option>
                <option value="developer">Property developer</option>
              </select>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-secondary">{t("password")}</span>
                <input autoComplete="new-password" className="h-11 w-full rounded-xl border border-border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" minLength={6} onChange={(event) => setFormData({ ...formData, password: event.target.value })} required type="password" value={formData.password} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-secondary">{t("confirmPassword")}</span>
                <input autoComplete="new-password" className="h-11 w-full rounded-xl border border-border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" minLength={6} onChange={(event) => setFormData({ ...formData, confirmPassword: event.target.value })} required type="password" value={formData.confirmPassword} />
              </label>
            </div>
            <button className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white transition hover:bg-primary/90 disabled:cursor-wait disabled:opacity-60" disabled={busy} type="submit">
              {busy ? "Creating account..." : t("signUp")} <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-muted">{t("alreadyHaveAccount")}{" "}<Link className="font-semibold text-primary hover:underline" href="/login">{t("signIn")}</Link></p>
          <p className="mt-7 flex items-center justify-center gap-2 text-center text-xs leading-5 text-muted"><ShieldCheck className="h-4 w-4 shrink-0 text-primary" /> Your account information is used to manage your listings and inquiries.</p>
        </div>
      </section>
    </main>
  )
}
