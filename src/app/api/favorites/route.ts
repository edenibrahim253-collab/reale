import { NextResponse } from "next/server"
import { readDb, writeDb, getAuthUser } from "@/lib/server/db"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })
  return NextResponse.json({ favorites: db.favorites[user.id] || [] })
}

export async function POST(req: Request) {
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })

  const body = await req.json().catch(() => ({}))
  const propertyId = typeof body.propertyId === "string" ? body.propertyId : ""
  if (!propertyId || !db.properties.some((p) => p.id === propertyId)) {
    return NextResponse.json({ error: "Property not found." }, { status: 404 })
  }

  const current = new Set(db.favorites[user.id] || [])
  current.add(propertyId)
  db.favorites[user.id] = Array.from(current)
  writeDb(db)
  return NextResponse.json({ favorites: db.favorites[user.id] })
}

export async function DELETE(req: Request) {
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })

  const url = new URL(req.url)
  let propertyId = url.searchParams.get("propertyId") || ""
  if (!propertyId) {
    const body = await req.json().catch(() => ({}))
    propertyId = typeof body.propertyId === "string" ? body.propertyId : ""
  }

  db.favorites[user.id] = (db.favorites[user.id] || []).filter((id) => id !== propertyId)
  writeDb(db)
  return NextResponse.json({ favorites: db.favorites[user.id] })
}
