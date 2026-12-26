import { NextResponse } from "next/server"
import { inquiries, properties, createAudit, userFromRequest } from "@/lib/data-store"

const INQUIRY_STATUSES = ["new", "contacted", "appointment_scheduled", "closed"] as const

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const user = userFromRequest(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const inquiry = inquiries.find((i) => i.id === id)
  if (!inquiry) {
    return NextResponse.json({ error: "Inquiry not found" }, { status: 404 })
  }

  const property = properties.find((p) => p.id === inquiry.propertyId)
  const managesProperty = property
    ? property.ownerId === user.id || property.agent.id === user.id
    : false
  if (user.role !== "admin" && !managesProperty) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const body = await request.json().catch(() => null)
  const status = INQUIRY_STATUSES.includes(body?.status)
    ? (body.status as (typeof INQUIRY_STATUSES)[number])
    : null
  if (!status) {
    return NextResponse.json({ error: "Choose a valid inquiry status." }, { status: 400 })
  }

  inquiry.status = status
  createAudit(user, "inquiry.status_updated", `Status updated to ${status} for ${inquiry.propertyTitle}`)

  return NextResponse.json({ inquiry })
}
