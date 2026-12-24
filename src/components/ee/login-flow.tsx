"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, Check, Eye, EyeOff, KeyRound, Lock, ShieldCheck } from "lucide-react"
import { useMarketplace } from "@/context/marketplace-context"
import { DEMO_ACCOUNTS } from "@/lib/constants"
import { cn } from "@/lib/utils"

const fieldClass =
  "h-11 w-full rounded-xl border border-line bg-white px-3.5 text-[13.5px] text-foreground outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/10"

const roleLabels: Record<string, string> = {
  buyer: "Buyer",
  owner: "Property Owner",
  agent: "Agent",
  developer: "Developer",
  admin: "Administrator",
}

export function LoginFlow() {
  const { login } = useMarketplace()
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  const fillDemo = (demoEmail: string, demoPassword: string) => {
    setEmail(demoEmail)
    setPassword(demoPassword)
    setError("")
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError("")
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setError("Enter a valid email address.")
      return
    }
    if (!password) {
      setError("Enter your password.")
      return
    }

    setBusy(true)
    const result = await login(email.trim(), password)
    setBusy(false)
    if (!result.ok) {
      setError(result.error || "Unable to sign in. Check your email and password.")
      return
    }

    const requestedPath = new URLSearchParams(window.location.search).get("next")
    const safePath = requestedPath?.startsWith("/") && !requestedPath.startsWith("//")
      ? requestedPath
      : "/dashboard"
    router.replace(safePath)
  }

  return (
    <div className="rounded-3xl border border-line bg-white p-5 shadow-lift sm:p-7">
      <h1 className="font-display text-[28px] font-extrabold leading-tight">Welcome Back</h1>
      <p className="mt-1.5 text-[13.5px] text-muted">
        Sign in to manage your saved homes, inquiries, contracts and payments.
      </p>

      <form className="mt-6" noValidate onSubmit={handleSubmit}>
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-semibold">Email Address <span className="text-danger">*</span></span>
          <input
            autoComplete="email"
            className={fieldClass}
            inputMode="email"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="eden@ethioestate.com"
            value={email}
          />
        </label>

        <label className="mt-4 block">
          <span className="mb-1.5 block text-[12px] font-semibold">Password <span className="text-danger">*</span></span>
          <span className="relative block">
            <input
              autoComplete="current-password"
              className={cn(fieldClass, "pr-10")}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              type={showPassword ? "text" : "password"}
              value={password}
            />
            <button
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
              onClick={() => setShowPassword((value) => !value)}
              type="button"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </span>
        </label>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <label className="flex items-center gap-2 text-[12.5px] text-foreground/80">
            <input
              checked={remember}
              className="h-4 w-4 rounded border-line accent-[#14523c]"
              onChange={(event) => setRemember(event.target.checked)}
              type="checkbox"
            />
            Keep me signed in
          </label>
          <Link className="text-[12.5px] font-semibold text-primary hover:underline" href="/login">
            Forgot password?
          </Link>
        </div>

        {error && (
          <p className="mt-4 rounded-lg bg-dangersoft px-3 py-2 text-[12.5px] font-medium text-danger" role="alert">
            {error}
          </p>
        )}

        <button
          className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-[14px] font-bold text-cream transition hover:bg-deep disabled:cursor-wait disabled:opacity-60"
          disabled={busy}
          type="submit"
        >
          {busy ? "Signing in…" : "Sign In"} {!busy && <ArrowRight className="h-4 w-4" />}
        </button>

        <p className="mt-4 text-center text-[12.5px] text-muted">
          New to EthioEstate?{" "}
          <Link className="font-bold text-primary hover:underline" href="/register">
            Create an account
          </Link>
        </p>
      </form>

      <div className="mt-6 border-t border-line pt-5">
        <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wide text-muted">
          <KeyRound className="h-3.5 w-3.5" /> Demo accounts — tap to fill
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {DEMO_ACCOUNTS.map((account) => {
            const selected = email === account.email
            return (
              <button
                aria-pressed={selected}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition",
                  selected ? "border-primary bg-brandsoft" : "border-line bg-white hover:border-primary/40"
                )}
                key={account.role}
                onClick={() => fillDemo(account.email, account.password)}
                type="button"
              >
                <span className="min-w-0">
                  <span className="block text-[12px] font-bold text-foreground">{roleLabels[account.role] ?? account.role}</span>
                  <span className="block truncate text-[11px] text-muted">{account.email}</span>
                </span>
                {selected && <Check className="h-4 w-4 shrink-0 text-primary" />}
              </button>
            )
          })}
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted">
          <Lock className="h-3.5 w-3.5" /> Demo password for every account: <span className="font-semibold text-foreground">demo123</span>
        </p>
      </div>

      <p className="mt-5 flex items-start gap-2 rounded-xl bg-surface px-3 py-2.5 text-[11.5px] leading-5 text-muted">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        Protected by two-factor authentication (MFA). Never share your password or verification codes with anyone.
      </p>
    </div>
  )
}
