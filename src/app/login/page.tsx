"use client"

import { FormEvent, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, House, ShieldCheck } from "lucide-react"
import { useTranslation } from "@/i18n-context"
import { useMarketplace } from "@/context/marketplace-context"

export default function LoginPage() {
  const { t } = useTranslation()
  const { login } = useMarketplace()
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError("")
    setBusy(true)
    const result = await login(email.trim(), password)
    setBusy(false)
    if (!result.ok) {
      setError(result.error || t("error"))
      return
    }

    const requestedPath = new URLSearchParams(window.location.search).get("next")
    const safePath = requestedPath?.startsWith("/") && !requestedPath.startsWith("//")
      ? requestedPath
      : "/dashboard"
    router.replace(safePath)
  }

  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-2">
      <section className="relative hidden min-h-screen overflow-hidden bg-secondary lg:block">
        <img alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85" />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-secondary/10" />
        <Link className="absolute left-10 top-9 inline-flex items-center gap-3 text-white" href="/">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/15 backdrop-blur"><House className="h-5 w-5" /></span>
          <span className="text-sm font-bold tracking-wide">EthioEstate</span>
        </Link>
        <div className="absolute bottom-14 left-12 right-12 max-w-xl text-white">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">A place to begin</p>
          <h1 className="mt-4 text-5xl font-semibold leading-tight tracking-tight">The next chapter starts at home.</h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/75">Sign in to keep your favorite places, follow up on inquiries, and manage your property journey.</p>
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-md">
          <Link className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-primary lg:hidden" href="/"><ArrowLeft className="h-4 w-4" /> EthioEstate</Link>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-primary">Welcome back</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-secondary">{t("signIn")}</h2>
          <p className="mt-2 text-sm text-muted">Pick up where you left off.</p>

          {error && <p role="alert" className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}

          <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-secondary">{t("email")}</span>
              <input autoComplete="email" className="h-12 w-full rounded-xl border border-border bg-white px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10" onChange={(event) => setEmail(event.target.value)} required type="email" value={email} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-secondary">{t("password")}</span>
              <input autoComplete="current-password" className="h-12 w-full rounded-xl border border-border bg-white px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10" onChange={(event) => setPassword(event.target.value)} required type="password" value={password} />
            </label>
            <button className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white transition hover:bg-primary/90 disabled:cursor-wait disabled:opacity-60" disabled={busy} type="submit">
              {busy ? "Signing in..." : t("signIn")} <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted">{t("createAccount")}{" "}<Link className="font-semibold text-primary hover:underline" href="/register">{t("signUp")}</Link></p>
          <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs leading-5 text-muted"><ShieldCheck className="h-4 w-4 shrink-0 text-primary" /> Your account keeps saved homes and inquiries together.</p>
        </div>
      </section>
    </main>
  )
}
