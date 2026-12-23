import { NextResponse } from "next/server"
import { properties, Property, createProperty, userFromToken, findUserById } from "@/lib/data-store"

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

function tokenUser(request: Request) {
  const auth = request.headers.get("authorization")
  const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null
  return userFromToken(token)
}

export async function GET(request: Request) {
  const filters = parseFilters(request)
  const user = tokenUser(request)
  let result = [...properties]

  if (filters.mine) {
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    result = result.filter((p) => p.ownerId === user.id)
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
  const user = tokenUser(request)
  if (!user || (user.role !== "owner" && user.role !== "agent" && user.role !== "developer" && user.role !== "admin")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()

  if (
    !body.title ||
    !body.description ||
    !body.purpose ||
    !body.propertyType ||
    !body.priceEtb ||
    !body.location?.city ||
    !body.location?.subcity ||
    !body.location?.neighborhood ||
    body.bedrooms === undefined ||
    body.bathrooms === undefined ||
    !body.areaSqm ||
    !body.images?.length
  ) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  const newProperty = createProperty({
    title: body.title,
    description: body.description,
    purpose: body.purpose,
    propertyType: body.propertyType,
    status: "pending_review",
    priceEtb: Number(body.priceEtb),
    priceUsd: body.priceUsd ? Number(body.priceUsd) : undefined,
    location: {
      city: body.location.city,
      subcity: body.location.subcity,
      neighborhood: body.location.neighborhood,
      address: body.location.address,
    },
    bedrooms: Number(body.bedrooms ?? 0),
    bathrooms: Number(body.bathrooms ?? 0),
    areaSqm: Number(body.areaSqm),
    yearBuilt: body.yearBuilt ? Number(body.yearBuilt) : undefined,
    images: body.images,
    amenities: body.amenities ?? [],
    featured: false,
    cartaVerified: false,
    cartaId: body.cartaId,
    ownerId: user.id,
    agent: {
      id: user.id,
      name: user.name,
      agency: user.agency ?? user.name,
      phone: user.phone ?? "—",
      email: user.email,
    },
  })

  return NextResponse.json({ property: newProperty }, { status: 201 })
}
