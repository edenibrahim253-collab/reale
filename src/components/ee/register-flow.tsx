"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  Eye,
  EyeOff,
  House,
  KeyRound,
  Lock,
  ShieldCheck,
  UserRound,
} from "lucide-react"
import { useMarketplace } from "@/context/marketplace-context"
import { cn } from "@/lib/utils"

const roles = [
  { key: "owner", label: "Property Owner", desc: "List and manage my properties", icon: House, apiRole: "owner" as const },
  { key: "agent", label: "Agent", desc: "Represent properties (with owner approval)", icon: Briefcase, apiRole: "agent" as const },
  { key: "buyer", label: "Buyer", desc: "Find and buy properties", icon: UserRound, apiRole: "buyer" as const },
  { key: "tenant", label: "Tenant", desc: "Find and rent properties", icon: KeyRound, apiRole: "buyer" as const },
  { key: "developer", label: "Developer", desc: "Manage projects and units", icon: Building2, apiRole: "developer" as const },
]

const steps = ["Account Type", "Your Details", "Verification (MFA)", "Complete"]

const fieldClass =
  "h-11 w-full rounded-xl border border-line bg-white px-3.5 text-[13.5px] text-foreground outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/10"

export function RegisterFlow() {
  const { register } = useMarketplace()
  const [role, setRole] = useState<string>("")
  const [registered, setRegistered] = useState(false)
  const [mfaDone, setMfaDone] = useState(false)
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [language, setLanguage] = useState("English (EN)")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [terms, setTerms] = useState(true)
  const [code, setCode] = useState("")
  const [error, setError] = useState("")
  const [notice, setNotice] = useState("")
  const [loading, setLoading] = useState(false)

  const selectedRole = roles.find((item) => item.key === role)
  const step = mfaDone ? 4 : registered ? 3 : role ? 2 : 1

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError("")
    if (!selectedRole) {
      setError("Choose the account type you want to create.")
      return
    }
    const [firstName, ...rest] = fullName.trim().split(/\s+/)
    const lastName = rest.join(" ")
    if (!firstName || !lastName) {
      setError("Enter your first and last name.")
      return
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("Enter a valid email address.")
      return
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.")
      return
    }
    if (password !== confirm) {
      setError("Passwords do not match.")
      return
    }
    if (!terms) {
      setError("Please accept the Terms of Service and Privacy Policy.")
      return
    }
    setLoading(true)
    const result = await register({
      firstName,
      lastName,
      email: email.trim(),
      phone: phone.trim() || undefined,
      password,
      role: selectedRole.apiRole,
    })
    setLoading(false)
    if (!result.ok) {
      setError(result.error ?? "Unable to create your account.")
      return
    }
    setRegistered(true)
  }

  const verify = () => {
    if (!/^\d{6}$/.test(code)) {
      setError("Enter the 6-digit code sent to your phone.")
      return
    }
    setError("")
    setMfaDone(true)
  }

  return (
    <div className="rounded-3xl border border-line bg-white p-5 shadow-lift sm:p-7">
      <ol className="flex items-center gap-1 sm:gap-2">
        {steps.map((label, index) => {
          const number = index + 1
          const active = step === number
          const done = step > number
          return (
            <li className="flex flex-1 items-center gap-2" key={label}>
              <span
                className={cn(
                  "grid h-7 w-7 shrink-0 place-items-center rounded-full text-[12px] font-bold",
                  active ? "bg-primary text-cream" : done ? "bg-oksoft text-ok" : "bg-surface text-muted ring-1 ring-line"
                )}
              >
                {done ? <Check className="h-3.5 w-3.5" /> : number}
              </span>
              <span className={cn("hidden text-[11.5px] font-semibold sm:block", active ? "text-foreground" : "text-muted")}>
                {label}
              </span>
              {index < steps.length - 1 && <span className="h-px flex-1 bg-line" aria-hidden="true" />}
            </li>
          )
        })}
      </ol>

      {mfaDone ? (
        <div className="mt-8 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-oksoft text-ok">
            <Check className="h-8 w-8" />
          </span>
          <h1 className="mt-4 font-display text-[26px] font-extrabold">Welcome to EthioEstate</h1>
          <p className="mx-auto mt-2 max-w-sm text-[13.5px] leading-6 text-muted">
            Your {selectedRole?.label.toLowerCase()} account is ready. Add your KYC and Carta documents when you are ready
            to list or transact.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-[13.5px] font-bold text-cream" href="/dashboard">
              Go to my dashboard <ArrowRight className="h-4 w-4" />
            </Link>
            <Link className="inline-flex h-11 items-center rounded-xl border border-line px-5 text-[13.5px] font-bold" href="/search">
              Browse properties
            </Link>
          </div>
        </div>
      ) : registered ? (
        <div className="mt-7">
          <h1 className="font-display text-[26px] font-extrabold">Verify your phone number</h1>
          <p className="mt-2 text-[13.5px] leading-6 text-muted">
            We sent a 6-digit code to {phone || "your phone"}. Two-factor authentication protects your listings, offers and
            payouts.
          </p>
          <label className="mt-5 block">
            <span className="mb-1.5 block text-[12px] font-semibold">Verification code</span>
            <input
              className={cn(fieldClass, "text-center text-[18px] font-bold tracking-[0.5em]")}
              inputMode="numeric"
              maxLength={6}
              onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="000000"
              value={code}
            />
          </label>
          {error && <p role="alert" className="mt-2 text-[12.5px] font-medium text-danger">{error}</p>}
          {notice && <p className="mt-2 text-[12.5px] font-medium text-ok">{notice}</p>}
          <button
            className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-[14px] font-bold text-cream transition hover:bg-deep"
            onClick={verify}
            type="button"
          >
            <ShieldCheck className="h-4 w-4" /> Verify &amp; continue
          </button>
          <button
            className="mt-3 w-full text-center text-[12.5px] font-semibold text-primary hover:underline"
            onClick={() => setNotice("A new 6-digit code has been sent.")}
            type="button"
          >
            Resend code
          </button>
        </div>
      ) : (
        <form className="mt-6" noValidate onSubmit={submit}>
          <h1 className="font-display text-[28px] font-extrabold leading-tight">Get Started with EthioEstate</h1>
          <p className="mt-1.5 text-[13.5px] text-muted">Create an account in minutes and start your real estate journey.</p>

          <fieldset className="mt-6">
            <legend className="mb-2 text-[13px] font-bold">I want to join as</legend>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
              {roles.map(({ key, label, desc, icon: Icon }) => {
                const active = role === key
                return (
                  <button
                    aria-pressed={active}
                    className={cn(
                      "relative rounded-xl border px-3 py-3 text-center transition",
                      active
                        ? "border-primary bg-brandsoft shadow-[0_0_0_1px_rgba(20,82,60,0.4)]"
                        : "border-line bg-white hover:border-primary/40"
                    )}
                    key={key}
                    onClick={() => setRole(key)}
                    type="button"
                  >
                    {active && (
                      <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-primary text-cream">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                    <Icon className={cn("mx-auto h-6 w-6", active ? "text-primary" : "text-golddeep")} />
                    <span className="mt-2 block text-[12.5px] font-bold text-foreground">{label}</span>
                    <span className="mt-0.5 block text-[10.5px] leading-4 text-muted">{desc}</span>
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-[12px] font-semibold">Full Name <span className="text-danger">*</span></span>
              <input className={fieldClass} onChange={(event) => setFullName(event.target.value)} placeholder="Eden Ibrahim" value={fullName} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[12px] font-semibold">Email Address <span className="text-danger">*</span></span>
              <input className={fieldClass} inputMode="email" onChange={(event) => setEmail(event.target.value)} placeholder="eden@ethioestate.com" value={email} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[12px] font-semibold">Phone Number <span className="text-danger">*</span></span>
              <input className={fieldClass} inputMode="tel" onChange={(event) => setPhone(event.target.value)} placeholder="+251 910 123 456" value={phone} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[12px] font-semibold">Account Language <span className="text-danger">*</span></span>
              <select className={fieldClass} onChange={(event) => setLanguage(event.target.value)} value={language}>
                <option>English (EN)</option>
                <option>አማርኛ (Amharic)</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[12px] font-semibold">Password <span className="text-danger">*</span></span>
              <span className="relative block">
                <input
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
            <label className="block">
              <span className="mb-1.5 block text-[12px] font-semibold">Confirm Password <span className="text-danger">*</span></span>
              <input
                className={fieldClass}
                onChange={(event) => setConfirm(event.target.value)}
                placeholder="••••••••"
                type={showPassword ? "text" : "password"}
                value={confirm}
              />
            </label>
          </div>

          <label className="mt-4 flex items-start gap-2.5 text-[12.5px] text-foreground/80">
            <input
              checked={terms}
              className="mt-0.5 h-4 w-4 rounded border-line accent-[#14523c]"
              onChange={(event) => setTerms(event.target.checked)}
              type="checkbox"
            />
            <span>
              I agree to the <Link className="font-semibold text-primary underline" href="/register">Terms of Service</Link> and{" "}
              <Link className="font-semibold text-primary underline" href="/register">Privacy Policy</Link>
            </span>
            <span className="ml-auto hidden items-center gap-1.5 text-[11.5px] text-muted sm:inline-flex">
              <Lock className="h-3.5 w-3.5" /> Your data is encrypted and secure
            </span>
          </label>

          {error && (
            <p className="mt-3 rounded-lg bg-dangersoft px-3 py-2 text-[12.5px] font-medium text-danger" role="alert">
              {error}
            </p>
          )}

          <button
            className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-[14px] font-bold text-cream transition hover:bg-deep disabled:opacity-60"
            disabled={loading}
            type="submit"
          >
            {loading ? "Creating your account…" : `Create ${selectedRole ? selectedRole.label : "Account"}`}
            {!loading && <ArrowRight className="h-4 w-4" />}
          </button>
          <p className="mt-4 text-center text-[12.5px] text-muted">
            Already have an account?{" "}
            <Link className="font-bold text-primary hover:underline" href="/login">
              Log In
            </Link>
          </p>
        </form>
      )}
    </div>
  )
}
