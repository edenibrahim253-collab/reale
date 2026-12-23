import { NextResponse } from "next/server"
import { appointments, Appointment, properties, userFromRequest, createAudit } from "@/lib/data-store"

export async function GET(request: Request) {
  const user = userFromRequest(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  let result = [...appointments]

  if (user.role === "buyer") {
    result = result.filter((a) => a.userId === user.id)
  } else if (user.role === "owner" || user.role === "agent") {
    const myPropertyIds = properties.filter((p) => p.ownerId === user.id).map((p) => p.id)
    result = result.filter((a) => myPropertyIds.includes(a.propertyId))
  }
  // admin sees all

  return NextResponse.json({ appointments: result })
}

export async function POST(request: Request) {
  const user = userFromRequest(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()

  const newAppointment: Appointment = {
    id: `a-${Date.now()}`,
    propertyId: body.propertyId,
    propertyTitle: body.propertyTitle,
    userId: user.id,
    userName: user.name,
    userEmail: user.email,
    userPhone: user.phone ?? "—",
    date: body.date,
    timeSlot: body.timeSlot,
    type: body.type,
    status: "pending",
    createdAt: new Date().toISOString(),
  }

  appointments.push(newAppointment)
  createAudit(null, "appointment.created", `New appointment for ${body.propertyTitle}`)

  return NextResponse.json({ appointment: newAppointment }, { status: 201 })
}
