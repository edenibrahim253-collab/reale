import { ethiopianCalendar } from "date-fns"

export function formatEthiopianDate(
  isoString: string,
  language: "en" | "am" = "en"
): string {
  try {
    const date = new Date(isoString)
    if (isNaN(date.getTime())) return ""
    const ethDate = ethiopianCalendar.format(date, "yyyy/MM/dd")
    return language === "am" ? ethDate.replace(/\//g, "፡") : ethDate
  } catch {
    return ""
  }
}

export function formatGregorianDate(isoString: string): string {
  try {
    const date = new Date(isoString)
    if (isNaN(date.getTime())) return ""
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
  } catch {
    return ""
  }
}

export function formatPrice(
  priceEtb: number,
  priceUsd?: number,
  suffix = ""
): string {
  const etb = new Intl.NumberFormat("en-ET", {
    style: "currency",
    currency: "ETB",
    maximumFractionDigits: 0,
  }).format(priceEtb)
  if (priceUsd) {
    const usd = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(priceUsd)
    return `${etb} (${usd})${suffix}`
  }
  return `${etb}${suffix}`
}