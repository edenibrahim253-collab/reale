import { NextResponse } from "next/server"
import {
  readDb,
  writeDb,
  getAuthUser,
  newId,
  addNotification,
  addAudit,
  agentFromUser,
} from "@/lib/server/db"
import { propertyInputSchema } from "@/lib/server/validation"
import type { Property } from "@/lib/data-store"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  const db = readDb()
  const user = getAuthUser(req, db)
  const { searchParams } = new URL(req.url)

  const purpose = searchParams.get("purpose") || ""
  const type = searchParams.get("type") || ""
  const q = (searchParams.get("q") || "").trim().toLowerCase()
  const subcity = searchParams.get("subcity") || ""
  const minPrice = Number(searchParams.get("minPrice") || "")
  const maxPrice = Number(searchParams.get("maxPrice") || "")
  const bedrooms = Number(searchParams.get("bedrooms") || "")
  const featured = searchParams.get("featured") === "true"
  const sort = searchParams.get("sort") || "newest"
  const idsParam = searchParams.get("ids") || ""
  const mine = searchParams.get("mine") === "1"
  const statusParam = searchParams.get("status") || ""
  const limitParam = Number(searchParams.get("limit") || "100")
  const limit = Math.min(Number.isFinite(limitParam) && limitParam > 0 ? limitParam : 100, 200)

  let list = db.properties

  if (mine) {
    if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })
    list = list.filter(
      (p) => p.ownerId === user.id || p.createdBy === user.id || p.agent.id === user.id
    )
  } else if (user?.role === "admin" && statusParam) {
    if (statusParam !== "all") list = list.filter((p) => p.status === statusParam)
  } else {
    list = list.filter((p) => p.status === "published")
  }

  if (idsParam) {
    const ids = new Set(idsParam.split(",").filter(Boolean))
    list = list.filter((p) => ids.has(p.id))
  }
  if (purpose) list = list.filter((p) => p.purpose === purpose)
  if (type) list = list.filter((p) => p.propertyType === type)
  if (subcity) list = list.filter((p) => p.location.subcity.toLowerCase() === subcity.toLowerCase())
  if (q) {
    list = list.filter((p) =>
      [
        p.title,
        p.titleAm || "",
        p.description,
        p.location.city,
        p.location.subcity,
        p.location.neighborhood,
        p.location.address,
        p.agent.name,
        p.agent.agency,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q)
    )
  }
  if (Number.isFinite(minPrice) && minPrice > 0) list = list.filter((p) => p.priceEtb >= minPrice)
  if (Number.isFinite(maxPrice) && maxPrice > 0) list = list.filter((p) => p.priceEtb <= maxPrice)
  if (Number.isFinite(bedrooms) && bedrooms > 0) list = list.filter((p) => p.specs.bedrooms >= bedrooms)
  if (featured) list = list.filter((p) => p.featured)

  const sorted = [...list].sort((a, b) => {
    if (sort === "price_asc") return a.priceEtb - b.priceEtb
    if (sort === "price_desc") return b.priceEtb - a.priceEtb
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  return NextResponse.json({ properties: sorted.slice(0, limit), total: sorted.length })
}

export async function POST(req: Request) {
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })
  if (!["owner", "agent", "developer", "admin"].includes(user.role)) {
    return NextResponse.json(
      { error: "Only owners, agents and developers can create listings." },
      { status: 403 }
    )
  }

  const body = await req.json().catch(() => null)
  const parsed = propertyInputSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the listing fields and try again." }, { status: 400 })
  }
  const input = parsed.data

  const duplicate = db.properties.some(
    (p) =>
      p.status !== "rejected" &&
      p.title.trim().toLowerCase() === input.title.toLowerCase() &&
      p.location.subcity.toLowerCase() === input.location.subcity.toLowerCase()
  )
  if (duplicate) {
    return NextResponse.json(
      { error: "A similar listing already exists in this subcity (duplicate listing detected)." },
      { status: 409 }
    )
  }

  const isAdmin = user.role === "admin"
  const property: Property = {
    id: newId("prop"),
    title: input.title,
    titleAm: input.titleAm || undefined,
    description: input.description,
    descriptionAm: input.descriptionAm || undefined,
    purpose: input.purpose,
    propertyType: input.propertyType,
    priceEtb: Math.round(input.priceEtb),
    priceUsd: Math.round(input.priceUsd),
    rentFrequency: input.purpose === "rent" ? input.rentFrequency || "month" : undefined,
    location: input.location,
    specs: input.specs,
    amenities: input.amenities,
    images: input.images,
    cartaVerified: false,
    cartaId: input.cartaId || undefined,
    status: isAdmin ? "published" : "pending_review",
    featured: false,
    agent: agentFromUser(db, user),
    ownerId: user.id,
    createdBy: user.id,
    createdAt: new Date().toISOString(),
    viewsCount: 0,
  }

  db.properties.unshift(property)

  db.users
    .filter((u) => u.role === "admin" && u.id !== user.id)
    .forEach((admin) =>
      addNotification(db, admin.id, "New listing awaiting review", property.title, "moderation")
    )

  if (isAdmin) {
    addNotification(
      db,
      user.id,
      "Listing published",
      `${property.title} is now live on EthioEstate.`,
      "moderation"
    )
  } else {
    addNotification(
      db,
      user.id,
      "Listing submitted",
      `${property.title} is pending admin review.`,
      "moderation"
    )
  }

  addAudit(db, user, "listing.created", `${property.id} ${property.title}`)
  writeDb(db)

  return NextResponse.json({ property }, { status: 201 })
}
