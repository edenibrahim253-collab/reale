import { NextResponse } from "next/server"
import { readDb, writeDb, getAuthUser, addNotification, addAudit } from "@/lib/server/db"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

type RouteContext = { params: Promise<{ id: string }> }

const ALLOWED = ["new", "contacted", "appointment_scheduled", "closed"]

export async function PATCH(req: Request, ctx: RouteContext) {
  const { id } = await ctx.params
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })

  const inquiry = db.inquiries.find((q) => q.id === id)
  if (!inquiry) return NextResponse.json({ error: "Inquiry not found." }, { status: 404 })

  const property = inquiry.propertyId ? db.properties.find((p) => p.id === inquiry.propertyId) : undefined
  const project = inquiry.projectId ? db.projects.find((p) => p.id === inquiry.projectId) : undefined
  const canManage =
    user.role === "admin" ||
    inquiry.agentId === user.id ||
    (property && (property.ownerId === user.id || property.createdBy === user.id)) ||
    (project && project.developerUserId === user.id)

  if (!canManage) {
    return NextResponse.json({ error: "You do not have permission to update this inquiry." }, { status: 403 })
  }

  const body = await req.json().catch(() => ({}))
  if (!ALLOWED.includes(body.status)) {
    return NextResponse.json({ error: "Invalid inquiry status." }, { status: 400 })
  }

  inquiry.status = body.status

  if (inquiry.userId) {
    addNotification(
      db,
      inquiry.userId,
      "Inquiry update",
      `Your inquiry for ${inquiry.propertyTitle} is now marked "${String(body.status).replace(/_/g, " ")}".`,
      "inquiry"
    )
  }

  addAudit(db, user, "inquiry.status_updated", `${inquiry.id} -> ${body.status}`)
  writeDb(db)
  return NextResponse.json({ inquiry })
}
