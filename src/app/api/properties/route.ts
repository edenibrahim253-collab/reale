import { NextResponse } from "next/server"
import { properties, Property, createProperty, createAudit, userFromRequest } from "@/lib/data-store"

const PROPERTY_TYPES: Property["propertyType"][] = ["house", "apartment", "condo", "land", "commercial", "villa"]
const MAX_IMAGES = 20
const MAX_AMENITIES = 40
const LISTING_ROLES = ["owner", "agent", "developer", "admin"]

interface FilterOptions {
  location?: string
  minPrice?: number
  maxPrice?: number
  minBedrooms?: number
  propertyType?: Property["propertyType"]
  purpose?: Property["purpose"]
  featured?: boolean
  cartaVerified?: boolean
  status?: Property["status"] | "all"
  mine?: boolean
  limit?: number
  sortBy?: "createdAt" | "priceEtb" | "viewsCount"
  sortDir?: "asc" | "desc"
}

function parseFilters(request: Request): FilterOptions {
  const url = new URL(request.url)
  const f: FilterOptions = {}
  const location = url.searchParams.get("location")
  if (location) f.location = location
  const minPrice = url.searchParams.get("minPrice")
  if (minPrice) f.minPrice = Number(minPrice)
  const maxPrice = url.searchParams.get("maxPrice")
  if (maxPrice) f.maxPrice = Number(maxPrice)
  const minBedrooms = url.searchParams.get("minBedrooms")
  if (minBedrooms) f.minBedrooms = Number(minBedrooms)
  const propertyType = url.searchParams.get("propertyType")
  if (propertyType) f.propertyType = propertyType as Property["propertyType"]
  const purpose = url.searchParams.get("purpose")
  if (purpose) f.purpose = purpose as Property["purpose"]
  const featured = url.searchParams.get("featured")
  if (featured !== null) f.featured = featured === "true"
  const cartaVerified = url.searchParams.get("cartaVerified")
  if (cartaVerified !== null) f.cartaVerified = cartaVerified === "true"
  const status = url.searchParams.get("status")
  if (status) f.status = status as Property["status"] | "all"
  const mine = url.searchParams.get("mine")
  if (mine !== null) f.mine = mine === "1"
  const limit = url.searchParams.get("limit")
  if (limit) f.limit = Number(limit)
  const sortBy = url.searchParams.get("sortBy")
  if (sortBy) f.sortBy = sortBy as FilterOptions["sortBy"]
  const sortDir = url.searchParams.get("sortDir")
  if (sortDir) f.sortDir = sortDir as FilterOptions["sortDir"]
  return f
}

function normalize(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ")
}

function isImageRef(value: unknown): value is string {
  if (typeof value !== "string") return false
  const trimmed = value.trim()
  if (!trimmed || trimmed.length > 500) return false
  return trimmed.startsWith("/") || /^https?:\/\//i.test(trimmed)
}

export async function GET(request: Request) {
  const filters = parseFilters(request)
  const user = userFromRequest(request)
  const isAdmin = user?.role === "admin"
  let result = [...properties]

  if (filters.mine) {
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    result = result.filter((p) => p.ownerId === user.id)
  } else if (filters.status === "all" || (filters.status && filters.status !== "published")) {
    // Unpublished listings stay private to moderators.
    if (!isAdmin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }
  } else if (!isAdmin) {
    result = result.filter((p) => p.status === "published")
  }

  if (filters.location) {
    const q = filters.location.toLowerCase()
    result = result.filter(
      (p) =>
        p.location.city.toLowerCase().includes(q) ||
        p.location.subcity.toLowerCase().includes(q) ||
        p.location.neighborhood.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q)
    )
  }

  if (filters.minPrice !== undefined) {
    result = result.filter((p) => p.priceEtb >= filters.minPrice!)
  }
  if (filters.maxPrice !== undefined) {
    result = result.filter((p) => p.priceEtb <= filters.maxPrice!)
  }
  if (filters.minBedrooms !== undefined) {
    result = result.filter((p) => p.bedrooms >= filters.minBedrooms!)
  }
  if (filters.propertyType) {
    result = result.filter((p) => p.propertyType === filters.propertyType)
  }
  if (filters.purpose) {
    result = result.filter((p) => p.purpose === filters.purpose)
  }
  if (filters.featured !== undefined) {
    result = result.filter((p) => p.featured === filters.featured)
  }
  if (filters.cartaVerified !== undefined) {
    result = result.filter((p) => p.cartaVerified === filters.cartaVerified)
  }
  if (filters.status && filters.status !== "all") {
    result = result.filter((p) => p.status === filters.status)
  }

  const sortBy = filters.sortBy || "createdAt"
  const sortDir = filters.sortDir || "desc"
  result.sort((a, b) => {
    const aVal = sortBy === "priceEtb" ? a.priceEtb : sortBy === "viewsCount" ? a.viewsCount : a.createdAt
    const bVal = sortBy === "priceEtb" ? b.priceEtb : sortBy === "viewsCount" ? b.viewsCount : b.createdAt
    if (typeof aVal === "string" && typeof bVal === "string") {
      return sortDir === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
    }
    return sortDir === "asc" ? (aVal > bVal ? 1 : -1) : aVal < bVal ? 1 : -1
  })

  if (filters.limit) {
    result = result.slice(0, filters.limit)
  }

  return NextResponse.json({ properties: result })
}

export async function POST(request: Request) {
  const user = userFromRequest(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  if (!LISTING_ROLES.includes(user.role)) {
    return NextResponse.json(
      { error: "Only owners, agents and developers can publish listings." },
      { status: 403 }
    )
  }

  const body = await request.json().catch(() => null)
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }

  const title = typeof body.title === "string" ? body.title.trim() : ""
  const description = typeof body.description === "string" ? body.description.trim() : ""
  const purpose = body.purpose === "sale" || body.purpose === "rent" ? body.purpose : null
  const propertyType = PROPERTY_TYPES.includes(body.propertyType)
    ? (body.propertyType as Property["propertyType"])
    : null
  const priceEtb = Number(body.priceEtb)
  const priceUsd =
    body.priceUsd === undefined || body.priceUsd === null || body.priceUsd === ""
      ? undefined
      : Number(body.priceUsd)
  const bedrooms = Number(body.bedrooms ?? 0)
  const bathrooms = Number(body.bathrooms ?? 0)
  const areaSqm = Number(body.areaSqm)
  const yearBuilt =
    body.yearBuilt === undefined || body.yearBuilt === null || body.yearBuilt === ""
      ? undefined
      : Number(body.yearBuilt)
  const location = body.location && typeof body.location === "object" ? body.location : {}
  const city = typeof location.city === "string" ? location.city.trim() : ""
  const subcity = typeof location.subcity === "string" ? location.subcity.trim() : ""
  const neighborhood = typeof location.neighborhood === "string" ? location.neighborhood.trim() : ""
  const address =
    typeof location.address === "string" && location.address.trim()
      ? location.address.trim().slice(0, 200)
      : undefined
  const images = Array.isArray(body.images)
    ? body.images.filter(isImageRef).slice(0, MAX_IMAGES)
    : []
  const amenities = Array.isArray(body.amenities)
    ? body.amenities
        .filter((item: unknown): item is string => typeof item === "string" && item.trim().length > 0)
        .map((item: string) => item.trim().slice(0, 60))
        .slice(0, MAX_AMENITIES)
    : []

  if (
    !title ||
    title.length > 160 ||
    !description ||
    description.length > 5000 ||
    !purpose ||
    !propertyType ||
    !city ||
    !subcity ||
    !neighborhood
  ) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }
  if (!Number.isFinite(priceEtb) || priceEtb <= 0) {
    return NextResponse.json({ error: "Enter a valid price in ETB." }, { status: 400 })
  }
  if (priceUsd !== undefined && (!Number.isFinite(priceUsd) || priceUsd <= 0)) {
    return NextResponse.json({ error: "Enter a valid price in USD." }, { status: 400 })
  }
  if (!Number.isFinite(areaSqm) || areaSqm <= 0) {
    return NextResponse.json({ error: "Enter a valid area in square metres." }, { status: 400 })
  }
  if (
    !Number.isInteger(bedrooms) ||
    bedrooms < 0 ||
    bedrooms > 500 ||
    !Number.isInteger(bathrooms) ||
    bathrooms < 0 ||
    bathrooms > 500
  ) {
    return NextResponse.json({ error: "Enter valid bedroom and bathroom counts." }, { status: 400 })
  }
  if (
    yearBuilt !== undefined &&
    (!Number.isInteger(yearBuilt) || yearBuilt < 1900 || yearBuilt > new Date().getFullYear() + 10)
  ) {
    return NextResponse.json({ error: "Enter a valid year built." }, { status: 400 })
  }
  if (images.length === 0) {
    return NextResponse.json({ error: "Add at least one listing photo." }, { status: 400 })
  }

  const suspectedDuplicate = properties.find(
    (p) =>
      p.status !== "rejected" &&
      normalize(p.title) === normalize(title) &&
      normalize(p.location.subcity) === normalize(subcity) &&
      normalize(p.location.neighborhood) === normalize(neighborhood)
  )
  if (suspectedDuplicate) {
    createAudit(
      user,
      "listing.duplicate_suspected",
      `${title} resembles ${suspectedDuplicate.id}; flagged for moderator review`
    )
  }

  const newProperty = createProperty({
    title,
    description,
    purpose,
    propertyType,
    status: "pending_review",
    priceEtb,
    priceUsd,
    location: { city, subcity, neighborhood, address },
    bedrooms,
    bathrooms,
    areaSqm,
    yearBuilt,
    images,
    amenities,
    featured: false,
    cartaVerified: false,
    cartaId: typeof body.cartaId === "string" && body.cartaId.trim() ? body.cartaId.trim().slice(0, 80) : undefined,
    ownerId: user.id,
    agent: {
      id: user.id,
      name: user.name,
      agency: user.agency ?? user.name,
      phone: user.phone ?? "—",
      email: user.email,
    },
  })

  createAudit(user, "listing.submitted", `New listing ${newProperty.id}: ${title}`)

  return NextResponse.json({ property: newProperty }, { status: 201 })
}
