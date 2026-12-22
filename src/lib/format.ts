export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(Math.round(value))
}

export function formatEtb(value: number): string {
  return `ETB ${formatNumber(value)}`
}

export function formatUsd(value: number): string {
  return `$${formatNumber(value)}`
}

export function compactPrice(priceEtb: number, priceUsd: number, currency: "ETB" | "USD"): string {
  const n = currency === "USD" ? priceUsd : priceEtb
  const prefix = currency === "USD" ? "$" : "ETB "
  if (n >= 1_000_000) {
    const v = n / 1_000_000
    const s = v >= 100 ? String(Math.round(v)) : v >= 10 ? v.toFixed(1).replace(/\.0$/, "") : v.toFixed(2).replace(/\.?0+$/, "")
    return `${prefix}${s}M`
  }
  if (n >= 1000) return `${prefix}${Math.round(n / 1000)}K`
  return `${prefix}${formatNumber(n)}`
}

/* --------------------------- Ethiopian calendar ---------------------------- */

const ETHIOPIAN_EPOCH = 1723856

const ETH_MONTHS_EN = [
  "Meskerem",
  "Tikimt",
  "Hidar",
  "Tahsas",
  "Tir",
  "Yekatit",
  "Megabit",
  "Miazia",
  "Ginbot",
  "Sene",
  "Hamle",
  "Nehase",
  "Pagume",
]

const ETH_MONTHS_AM = [
  "መስከረም",
  "ጥቅምት",
  "ህዳር",
  "ታህሳስ",
  "ትር",
  "የካቲት",
  "መጋቢት",
  "ሚያዝያ",
  "ግንቦት",
  "ሰኔ",
  "ሃምሌ",
  "ነሃሴ",
  "ጳጉሜ",
]

function mod(a: number, b: number): number {
  return ((a % b) + b) % b
}

function jdnFromGregorian(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12)
  const y = year + 4800 - a
  const m = month + 12 * a - 3
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  )
}

export function toEthiopian(date: Date): { year: number; month: number; day: number } {
  const jdn = jdnFromGregorian(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate())
  const diff = jdn - ETHIOPIAN_EPOCH
  const r = mod(diff, 1461)
  const n = mod(r, 365) + 365 * Math.floor(r / 1460)
  const year = 4 * Math.floor(diff / 1461) + Math.floor(r / 365) - Math.floor(r / 1460)
  const month = Math.floor(n / 30) + 1
  const day = mod(n, 30) + 1
  return { year, month, day }
}

export function formatEthiopianDate(iso: string, lang: "en" | "am" = "en"): string {
  const d = new Date(iso)
  if (isNaN(d.getTime())) return ""
  const { year, month, day } = toEthiopian(d)
  const months = lang === "am" ? ETH_MONTHS_AM : ETH_MONTHS_EN
  const name = months[Math.max(0, Math.min(12, month - 1))]
  return lang === "am" ? `${name} ${day}፣ ${year} ዓ.ም` : `${name} ${day}, ${year} EC`
}

export function formatGregorianDate(iso: string): string {
  const d = new Date(iso)
  if (isNaN(d.getTime())) return ""
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
}

export function daysSince(iso: string): number {
  const d = new Date(iso)
  if (isNaN(d.getTime())) return 0
  return Math.max(0, Math.floor((Date.now() - d.getTime()) / 86400000))
}
