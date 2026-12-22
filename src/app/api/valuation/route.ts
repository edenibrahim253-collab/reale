import { NextResponse } from "next/server"
import { subcityValuationBenchmarks } from "@/lib/data-store"
import { valuationSchema } from "@/lib/server/validation"
import { EXCHANGE_RATE_ETB_PER_USD } from "@/lib/constants"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const TYPE_MULTIPLIERS: Record<string, number> = {
  apartment: 0.95,
  villa: 1.15,
  condominium: 0.9,
  commercial: 1.25,
  land: 0.55,
}

const CONDITION_MULTIPLIERS: Record<string, number> = {
  new: 1.08,
  good: 1.0,
  fair: 0.88,
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const parsed = valuationSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please choose a subcity, property type and a valid area." },
      { status: 400 }
    )
  }
  const input = parsed.data
  const benchmark = subcityValuationBenchmarks[input.subcity]
  if (!benchmark) {
    return NextResponse.json({ error: "Unknown subcity — choose one of the Addis Ababa subcities." }, { status: 400 })
  }

  const typeMultiplier = TYPE_MULTIPLIERS[input.propertyType] ?? 1
  const conditionMultiplier = CONDITION_MULTIPLIERS[input.condition || "good"] ?? 1
  const pricePerSqm = benchmark.avgSalePerSqM * typeMultiplier * conditionMultiplier
  const mid = Math.round((pricePerSqm * input.areaSqM) / 1000) * 1000
  const saleLow = Math.round((mid * 0.92) / 1000) * 1000
  const saleHigh = Math.round((mid * 1.08) / 1000) * 1000
  const monthlyRent = Math.round(
    (benchmark.avgRentPerSqM * input.areaSqM * (input.propertyType === "land" ? 0.2 : typeMultiplier)) / 100
  ) * 100

  const toUsd = (value: number) => Math.round(value / EXCHANGE_RATE_ETB_PER_USD)

  return NextResponse.json({
    valuation: {
      subcity: input.subcity,
      propertyType: input.propertyType,
      areaSqM: input.areaSqM,
      pricePerSqm: Math.round(pricePerSqm),
      mid,
      saleLow,
      saleHigh,
      monthlyRent,
      usd: {
        pricePerSqm: Math.round(pricePerSqm / EXCHANGE_RATE_ETB_PER_USD),
        mid: toUsd(mid),
        saleLow: toUsd(saleLow),
        saleHigh: toUsd(saleHigh),
        monthlyRent: toUsd(monthlyRent),
      },
    },
  })
}
