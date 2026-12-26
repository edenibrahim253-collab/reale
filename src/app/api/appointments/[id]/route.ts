import { NextResponse } from "next/server"
import { appointments, properties, createAudit, userFromRequest } from "@/lib/data-store"

const APPOINTMENT_STATUSES = ["pending", "confirmed", "completed", "cancelled"] as const

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const user = userFromRequest(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const appointment = appointments.find((a) => a.id === id)
  if (!appointment) {
    return NextResponse.json({ error: "Appointment not found" }, { status: 404 })
  }

  const body = await request.json().catch(() => null)
  const status = APPOINTMENT_STATUSES.includes(body?.status)
    ? (body.status as (typeof APPOINTMENT_STATUSES)[number])
    : null
  if (!status) {
    return NextResponse.json({ error: "Choose a valid appointment status." }, { status: 400 })
  }

  const property = properties.find((p) => p.id === appointment.propertyId)
  const managesProperty = property
    ? property.ownerId === user.id || property.agent.id === user.id
    : false
  const isRequester = appointment.userId === user.id
  const allowed =
    user.role === "admin" || managesProperty || (isRequester && status === "cancelled")
  if (!allowed) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  appointment.status = status
  createAudit(user, "appointment.status_updated", `Status updated to ${status} for ${appointment.propertyTitle}`)

  return NextResponse.json({ appointment })
}
