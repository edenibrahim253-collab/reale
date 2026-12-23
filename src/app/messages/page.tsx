"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Inbox, MessageCircle, ShieldCheck } from "lucide-react"
import { useMarketplace } from "@/context/marketplace-context"
import { Navbar } from "@/components/ui/navbar"
import { apiGet } from "@/lib/api"
import type { Inquiry } from "@/lib/data-store"

const statusLabels: Record<Inquiry["status"], string> = {
  new: "Sent",
  contacted: "Contacted",
  appointment_scheduled: "Viewing scheduled",
  closed: "Closed",
}

export default function MessagesPage() {
  const { user, token, authReady } = useMarketplace()
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    if (!authReady) return
    if (!token || !user) {
      setLoading(false)
      return
    }
    let active = true
    apiGet<{ inquiries: Inquiry[] }>("/api/inquiries", token)
      .then(({ inquiries: result }) => {
        if (active) setInquiries(result)
      })
      .catch((requestError: unknown) => {
        if (active) setError(requestError instanceof Error ? requestError.message : "Unable to load inquiries.")
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [authReady, token, user])

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="mx-auto max-w-4xl px-5 py-9 sm:px-8 sm:py-12">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Your activity</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-secondary sm:text-4xl">Property inquiries</h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-muted">Messages you have sent about homes, with the latest status from the listing team.</p>

        {!authReady || loading ? (
          <div aria-label="Loading inquiries" className="mt-8 space-y-3">
            {[0, 1, 2].map((item) => <div className="h-24 animate-pulse rounded-2xl bg-slate-100" key={item} />)}
          </div>
        ) : !user ? (
          <div className="mt-8 rounded-3xl border border-border bg-white p-7 text-center">
            <Inbox className="mx-auto h-8 w-8 text-primary" />
            <h2 className="mt-3 font-semibold text-secondary">Sign in to view your inquiries</h2>
            <Link className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-white" href="/login">Sign in</Link>
          </div>
        ) : error ? (
          <p role="alert" className="mt-8 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</p>
        ) : inquiries.length ? (
          <div className="mt-8 space-y-3">
            {inquiries.map((inquiry) => (
              <article className="rounded-2xl border border-border bg-white p-4 sm:p-5" key={inquiry.id}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary"><MessageCircle className="h-5 w-5" /></span>
                    <div className="min-w-0">
                      <h2 className="truncate font-semibold text-secondary">{inquiry.propertyTitle}</h2>
                      <p className="mt-1 text-xs text-muted">{new Date(inquiry.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-secondary">{statusLabels[inquiry.status]}</span>
                </div>
                <p className="mt-4 rounded-xl bg-surface p-3 text-sm leading-6 text-slate-700">{inquiry.message}</p>
                <p className="mt-3 flex items-start gap-2 text-[11px] leading-5 text-muted"><ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />This is an inquiry record, not a live chat thread. Responses may be handled directly by the listing team.</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-border bg-white p-8 text-center">
            <Inbox className="mx-auto h-8 w-8 text-primary" />
            <h2 className="mt-3 font-semibold text-secondary">No inquiries yet</h2>
            <p className="mt-1 text-sm text-muted">Ask about a home to keep your request and follow-up status here.</p>
            <Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary" href="/search">Explore homes <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        )}
      </section>
    </main>
  )
}
