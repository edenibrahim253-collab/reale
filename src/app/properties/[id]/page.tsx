"use client"

import { FormEvent, useEffect, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, BadgeCheck, Bath, BedDouble, Check, Heart, MapPin, Ruler, Send, ShieldCheck } from "lucide-react"
import { useMarketplace } from "@/context/marketplace-context"
import { Navbar } from "@/components/ui/navbar"
import { apiGet, apiSend } from "@/lib/api"
import { formatPrice } from "@/lib/format"
import type { Property } from "@/lib/data-store"

export default function PropertyDetailPage() {
  const params = useParams<{ id: string }>()
  const id = params.id
  const { user, token, authReady, toggleFavorite, isFavorite } = useMarketplace()
  const [property, setProperty] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    let active = true
    apiGet<{ property: Property }>(`/api/properties/${encodeURIComponent(id)}`)
      .then(({ property: result }) => {
        if (active && result.status === "published") setProperty(result)
        else if (active) setError("This listing is not available.")
      })
      .catch((requestError: unknown) => {
        if (active) setError(requestError instanceof Error ? requestError.message : "Unable to load this home.")
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [id])

  const submitInquiry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!property || !token) return
    setSending(true)
    setError("")
    try {
      await apiSend("/api/inquiries", "POST", {
        propertyId: property.id,
        propertyTitle: property.title,
        message: message.trim(),
      }, token)
      setSent(true)
      setMessage("")
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to send your inquiry.")
    } finally {
      setSending(false)
    }
  }

  const price = property
    ? formatPrice(property.priceEtb, property.priceUsd, property.purpose === "rent" ? " / month" : "")
    : ""

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-7xl px-5 py-5 sm:px-8 sm:py-8 lg:px-12">
        <Link className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-primary" href="/search">
          <ArrowLeft className="h-4 w-4" /> Back to homes
        </Link>
        {loading ? (
          <div className="mt-6 grid animate-pulse gap-5 lg:grid-cols-[1.5fr_0.8fr]">
            <div className="h-[360px] rounded-3xl bg-slate-100 sm:h-[500px]" />
            <div className="h-[420px] rounded-3xl bg-slate-100" />
          </div>
        ) : error && !property ? (
          <div role="alert" className="mt-8 rounded-3xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">{error}</div>
        ) : property ? (
          <>
            <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-primary">{property.purpose === "sale" ? "For sale" : "For rent"}</span>
                  {property.cartaVerified && <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700"><BadgeCheck className="h-3.5 w-3.5" /> Verified listing</span>}
                </div>
                <h1 className="mt-3 text-2xl font-semibold tracking-tight text-secondary sm:text-4xl">{property.title}</h1>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-muted"><MapPin className="h-4 w-4 text-primary" />{property.location.neighborhood}, {property.location.subcity}, {property.location.city}</p>
              </div>
              <button
                type="button"
                aria-pressed={isFavorite(property.id)}
                onClick={() => toggleFavorite(property.id)}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-white px-4 text-sm font-semibold text-secondary hover:border-rose-200 hover:text-rose-600"
              >
                <Heart className={`h-4 w-4 ${isFavorite(property.id) ? "fill-rose-500 text-rose-500" : ""}`} />
                {isFavorite(property.id) ? "Saved" : "Save home"}
              </button>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.8fr)]">
              <div>
                <div className="grid gap-2 overflow-hidden rounded-[1.7rem] sm:grid-cols-[1.5fr_0.75fr]">
                  <img className="h-[300px] w-full bg-surface object-cover sm:h-[460px]" src={property.images[0] || "/property-placeholder.svg"} alt={property.title} />
                  <div className="hidden grid-rows-2 gap-2 sm:grid">
                    {[property.images[1], property.images[2]].map((image, index) => (
                      <img key={image || index} className="h-[226px] w-full bg-surface object-cover" src={image || property.images[0] || "/property-placeholder.svg"} alt={`${property.title} view ${index + 2}`} />
                    ))}
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-border bg-white p-3 sm:p-4">
                  <div className="flex flex-col items-center gap-1 text-center text-xs text-muted"><BedDouble className="h-5 w-5 text-primary" /><strong className="text-sm text-secondary">{property.bedrooms} beds</strong></div>
                  <div className="flex flex-col items-center gap-1 text-center text-xs text-muted"><Bath className="h-5 w-5 text-primary" /><strong className="text-sm text-secondary">{property.bathrooms} baths</strong></div>
                  <div className="flex flex-col items-center gap-1 text-center text-xs text-muted"><Ruler className="h-5 w-5 text-primary" /><strong className="text-sm text-secondary">{property.areaSqm} m²</strong></div>
                </div>
                <section className="mt-7">
                  <h2 className="text-xl font-semibold text-secondary">About this home</h2>
                  <p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted">{property.description}</p>
                </section>
                {!!property.amenities.length && (
                  <section className="mt-7">
                    <h2 className="text-xl font-semibold text-secondary">What this home offers</h2>
                    <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {property.amenities.map((amenity) => <li className="flex items-center gap-2 text-sm text-secondary" key={amenity}><Check className="h-4 w-4 text-primary" />{amenity}</li>)}
                    </ul>
                  </section>
                )}
                <p className="mt-7 flex items-start gap-2 rounded-2xl bg-primary-soft p-4 text-xs leading-5 text-primary">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                  The map location is shown at neighborhood level for privacy. Confirm the exact address with the listing agent.
                </p>
              </div>

              <aside className="h-fit rounded-[1.7rem] border border-border bg-white p-5 shadow-[0_20px_60px_-40px_rgba(27,56,46,0.4)] sm:p-6 lg:sticky lg:top-24">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">{property.purpose === "rent" ? "Monthly rent" : "Asking price"}</p>
                <p className="mt-1 text-2xl font-bold tracking-tight text-secondary">{price}</p>
                <div className="mt-5 flex items-center gap-3 border-y border-border py-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-primary-soft font-bold text-primary">{property.agent.name.slice(0, 1)}</span>
                  <div><p className="text-sm font-semibold text-secondary">{property.agent.name}</p><p className="text-xs text-muted">{property.agent.agency}</p></div>
                </div>
                {sent ? (
                  <div role="status" className="mt-5 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold leading-6 text-emerald-800">Your inquiry was sent. You can review it in your inquiries dashboard.</div>
                ) : authReady && user ? (
                  <form className="mt-5" onSubmit={submitInquiry}>
                    <label className="mb-2 block text-sm font-semibold text-secondary" htmlFor="inquiry-message">Ask about this home</label>
                    <textarea id="inquiry-message" className="min-h-28 w-full resize-y rounded-xl border border-border bg-surface p-3 text-sm text-secondary outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" maxLength={1000} onChange={(event) => setMessage(event.target.value)} placeholder="Ask a question or request a viewing..." required value={message} />
                    {error && <p role="alert" className="mt-2 text-xs text-rose-700">{error}</p>}
                    <button className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white hover:bg-primary/90 disabled:opacity-60" disabled={sending || !message.trim()} type="submit">
                      <Send className="h-4 w-4" /> {sending ? "Sending..." : "Send inquiry"}
                    </button>
                  </form>
                ) : (
                  <div className="mt-5 rounded-2xl bg-surface p-4">
                    <p className="text-sm font-semibold text-secondary">Sign in to contact the agent</p>
                    <p className="mt-1 text-xs leading-5 text-muted">Your inquiry will be saved to your account and shared with the listing team.</p>
                    <Link className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-white hover:bg-primary/90" href={`/login?next=${encodeURIComponent(`/properties/${property.id}`)}`}>Sign in to continue</Link>
                  </div>
                )}
                <Link className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-border px-4 text-sm font-semibold text-secondary hover:border-primary hover:text-primary" href="/messages">View my inquiries</Link>
              </aside>
            </div>
          </>
        ) : null}
      </div>
    </main>
  )
}
