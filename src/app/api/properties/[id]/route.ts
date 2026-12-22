import { NextResponse } from "next/server"
import { readDb, writeDb, getAuthUser, addNotification, addAudit, type DB, type StoredUser } from "@/lib/server/db"
import type { Property } from "@/lib/data-store"
import { propertyInputSchema } from "@/lib/server/validation"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

type RouteContext = { params: Promise<{ id: string }> }

function canManageProperty(property: Property, user: StoredUser | null): boolean {
  if (!user) return false
  return (
    user.role === "admin" ||
    property.ownerId === user.id ||
    property.createdBy === user.id ||
    property.agent.id === user.id
  )
}

function auditRecipient(db: DB, property: Property): string | null {
  const candidate = property.createdBy || property.ownerId || ""
  return db.users.some((u) => u.id === candidate) ? candidate : null
}

export async function GET(req: Request, ctx: RouteContext) {
  const { id } = await ctx.params
  const db = readDb()
  const user = getAuthUser(req, db)
  const property = db.properties.find((p) => p.id === id)
  if (!property) {
    return NextResponse.json({ error: "Property not found." }, { status: 404 })
  }
  if (property.status !== "published" && !canManageProperty(property, user)) {
    return NextResponse.json({ error: "Property not found." }, { status: 404 })
  }

  const url = new URL(req.url)
  if (property.status === "published" && url.searchParams.get("track") !== "0") {
    property.viewsCount = (property.viewsCount || 0) + 1
    writeDb(db)
  }

  return NextResponse.json({ property })
}

export async function PATCH(req: Request, ctx: RouteContext) {
  const { id } = await ctx.params
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })

  const property = db.properties.find((p) => p.id === id)
  if (!property) return NextResponse.json({ error: "Property not found." }, { status: 404 })

  const isAdmin = user.role === "admin"
  if (!canManageProperty(property, user)) {
    return NextResponse.json({ error: "You do not have permission to change this listing." }, { status: 403 })
  }

  const body = await req.json().catch(() => ({}))
  const allowedStatuses = ["published", "pending_review", "sold", "rented", "rejected"]

  if (isAdmin) {
    if (body.status !== undefined) {
      if (!allowedStatuses.includes(body.status)) {
        return NextResponse.json({ error: "Invalid listing status." }, { status: 400 })
      }
      property.status = body.status
    }
    if (typeof body.cartaVerified === "boolean") property.cartaVerified = body.cartaVerified
    if (typeof body.featured === "boolean") property.featured = body.featured

    if (body.status === "published") {
      const recipient = auditRecipient(db, property)
      if (recipient) {
        addNotification(
          db,
          recipient,
          "Listing approved",
          `${property.title} is now live${property.cartaVerified ? " with a verified Carta badge" : ""}.`,
          "moderation"
        )
      }
      addAudit(db, user, "listing.approved", `${property.id} ${property.title}`)
    } else if (body.status === "rejected") {
      const recipient = auditRecipient(db, property)
      if (recipient) {
        addNotification(
          db,
          recipient,
          "Listing needs changes",
          `${property.title} was not approved. Edit and resubmit the listing.`,
          "moderation"
        )
      }
      addAudit(db, user, "listing.rejected", `${property.id} ${property.title}`)
    } else if (body.status !== undefined) {
      addAudit(db, user, "listing.status_changed", `${property.id} -> ${property.status}`)
    } else if (typeof body.cartaVerified === "boolean" || typeof body.featured === "boolean") {
      addAudit(db, user, "listing.moderated", `${property.id} ${property.title}`)
    }
  }

  /* content edits (owner / agent / developer / admin) */
  if (body.content !== undefined) {
    const parsed = propertyInputSchema.safeParse(body.content)
    if (!parsed.success) {
      return NextResponse.json({ error: "Please check the listing fields and try again." }, { status: 400 })
    }
    const c = parsed.data
    const nextCartaId = c.cartaId || undefined

    property.title = c.title
    property.titleAm = c.titleAm || undefined
    property.description = c.description
    property.descriptionAm = c.descriptionAm || undefined
    property.purpose = c.purpose
    property.propertyType = c.propertyType
    property.priceEtb = Math.round(c.priceEtb)
    property.priceUsd = Math.round(c.priceUsd)
    property.rentFrequency = c.purpose === "rent" ? c.rentFrequency || "month" : undefined
    property.location = c.location
    property.specs = c.specs
    property.amenities = c.amenities
    property.images = c.images
    if (nextCartaId !== property.cartaId) {
      property.cartaId = nextCartaId
      property.cartaVerified = false
    }

    if (!isAdmin && property.status !== "sold" && property.status !== "rented") {
      property.status = "pending_review"
    }
    addAudit(db, user, "listing.updated", `${property.id} ${property.title}`)
  }

  writeDb(db)
  return NextResponse.json({ property })
}

export async function DELETE(req: Request, ctx: RouteContext) {
  const { id } = await ctx.params
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })

  const property = db.properties.find((p) => p.id === id)
  if (!property) return NextResponse.json({ error: "Property not found." }, { status: 404 })
  if (!canManageProperty(property, user)) {
    return NextResponse.json({ error: "You do not have permission to delete this listing." }, { status: 403 })
  }

  db.properties = db.properties.filter((p) => p.id !== id)
  addAudit(db, user, "listing.deleted", `${property.id} ${property.title}`)
  writeDb(db)
  return NextResponse.json({ success: true })
}
