import { NextResponse } from "next/server"
import { appointments, Appointment, createAudit, userFromRequest } from "@/lib/data-store"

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

  const body = await request.json()
  appointment.status = body.status as Appointment["status"]
  createAudit(null, "appointment.status_updated", `Status updated to ${body.status} for ${appointment.propertyTitle}`)

  return NextResponse.json({ appointment })
}
