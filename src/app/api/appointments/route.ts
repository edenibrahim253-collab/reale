import { NextResponse } from "next/server"
import { readDb, writeDb, getAuthUser, newId, addNotification, addAudit } from "@/lib/server/db"
import { appointmentSchema } from "@/lib/server/validation"
import type { Appointment } from "@/lib/data-store"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })

  let list = db.appointments
  if (user.role !== "admin") {
    const myPropertyIds = new Set(
      db.properties
        .filter((p) => p.ownerId === user.id || p.createdBy === user.id || p.agent.id === user.id)
        .map((p) => p.id)
    )
    list = list.filter(
      (a) => a.userId === user.id || a.agentId === user.id || myPropertyIds.has(a.propertyId)
    )
  }

  const appointments = [...list].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
  return NextResponse.json({ appointments })
}

export async function POST(req: Request) {
  const db = readDb()
  const user = getAuthUser(req, db)
  const body = await req.json().catch(() => null)
  const parsed = appointmentSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check your name, contact details, date and time slot." },
      { status: 400 }
    )
  }
  const input = parsed.data

  const requested = new Date(`${input.date}T00:00:00`)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  if (isNaN(requested.getTime()) || requested <= today) {
    return NextResponse.json({ error: "Appointment date must be in the future." }, { status: 400 })
  }

  const property = db.properties.find((p) => p.id === input.propertyId)
  if (!property) return NextResponse.json({ error: "Property not found." }, { status: 404 })

  const appointment: Appointment = {
    id: newId("apt"),
    propertyId: property.id,
    userId: user?.id,
    propertyTitle: property.title,
    userName: input.name,
    userPhone: input.phone,
    userEmail: input.email,
    date: input.date,
    timeSlot: input.timeSlot,
    type: input.type,
    status: "pending",
    agentId: property.agent.id,
    createdAt: new Date().toISOString(),
  }

  db.appointments.unshift(appointment)

  const recipients = new Set<string>([property.agent.id])
  if (property.ownerId) recipients.add(property.ownerId)
  if (property.createdBy) recipients.add(property.createdBy)
  recipients.forEach((recipient) => {
    if (recipient === user?.id) return
    addNotification(
      db,
      recipient,
      "New viewing request",
      `${appointment.userName} requested a viewing of ${property.title} on ${appointment.date} at ${appointment.timeSlot}.`,
      "appointment"
    )
  })

  addAudit(db, user || null, "appointment.created", `${appointment.id} ${property.title}`)
  writeDb(db)

  return NextResponse.json({ appointment }, { status: 201 })
}
