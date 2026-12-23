import { NextResponse } from "next/server"
import { properties, Property, updateProperty, deleteProperty, userFromToken } from "@/lib/data-store"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const property = properties.find((p) => p.id === id)
  if (!property) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 })
  }
  property.viewsCount += 1
  return NextResponse.json({ property })
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const user = userFromToken(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const property = properties.find((p) => p.id === id)
  if (!property) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 })
  }
  if (property.ownerId !== user.id && user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const body = await request.json()
  const updated = updateProperty(id, body)
  if (!updated) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 })
  }

  return NextResponse.json({ property: updated })
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const user = userFromToken(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const property = properties.find((p) => p.id === id)
  if (!property) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 })
  }
  if (property.ownerId !== user.id && user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const ok = deleteProperty(id)
  if (!ok) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 })
  }

  return NextResponse.json({ success: true })
}
