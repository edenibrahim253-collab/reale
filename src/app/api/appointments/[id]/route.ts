import { NextResponse } from "next/server"
import { readDb, writeDb, getAuthUser, addNotification, addAudit } from "@/lib/server/db"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

type RouteContext = { params: Promise<{ id: string }> }

const ALLOWED = ["pending", "confirmed", "completed", "cancelled"]

export async function PATCH(req: Request, ctx: RouteContext) {
  const { id } = await ctx.params
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })

  const appointment = db.appointments.find((a) => a.id === id)
  if (!appointment) return NextResponse.json({ error: "Appointment not found." }, { status: 404 })

  const property = db.properties.find((p) => p.id === appointment.propertyId)
  const canManage =
    user.role === "admin" ||
    appointment.agentId === user.id ||
    (property && (property.ownerId === user.id || property.createdBy === user.id))

  if (!canManage) {
    return NextResponse.json({ error: "You do not have permission to update this viewing." }, { status: 403 })
  }

  const body = await req.json().catch(() => ({}))
  if (!ALLOWED.includes(body.status)) {
    return NextResponse.json({ error: "Invalid appointment status." }, { status: 400 })
  }

  appointment.status = body.status

  if (appointment.userId) {
    addNotification(
      db,
      appointment.userId,
      "Viewing update",
      `Your viewing of ${appointment.propertyTitle} is now "${body.status}".`,
      "appointment"
    )
  }

  addAudit(db, user, "appointment.status_updated", `${appointment.id} -> ${body.status}`)
  writeDb(db)
  return NextResponse.json({ appointment })
}
