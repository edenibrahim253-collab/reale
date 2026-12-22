import { NextResponse } from "next/server"
import { readDb, writeDb, getAuthUser, newId, addNotification, addAudit } from "@/lib/server/db"
import { inquirySchema } from "@/lib/server/validation"
import type { Inquiry } from "@/lib/data-store"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })

  let list = db.inquiries
  if (user.role !== "admin") {
    const myProjectIds = new Set(
      db.projects.filter((p) => p.developerUserId === user.id).map((p) => p.id)
    )
    const myPropertyIds = new Set(
      db.properties
        .filter((p) => p.ownerId === user.id || p.createdBy === user.id || p.agent.id === user.id)
        .map((p) => p.id)
    )
    list = list.filter(
      (q) =>
        q.userId === user.id ||
        q.agentId === user.id ||
        myPropertyIds.has(q.propertyId) ||
        (q.projectId && myProjectIds.has(q.projectId))
    )
  }

  const inquiries = [...list].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
  return NextResponse.json({ inquiries })
}

export async function POST(req: Request) {
  const db = readDb()
  const user = getAuthUser(req, db)
  const body = await req.json().catch(() => null)
  const parsed = inquirySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please enter your name, a valid email, phone number and a message." },
      { status: 400 }
    )
  }
  const input = parsed.data

  const recipients = new Set<string>()
  let propertyTitle = ""
  let agentId = ""
  let propertyId = ""
  let projectId: string | undefined

  if (input.propertyId) {
    const property = db.properties.find((p) => p.id === input.propertyId)
    if (!property) return NextResponse.json({ error: "Property not found." }, { status: 404 })
    propertyId = property.id
    propertyTitle = property.title
    agentId = property.agent.id
    recipients.add(property.agent.id)
    if (property.ownerId) recipients.add(property.ownerId)
    if (property.createdBy) recipients.add(property.createdBy)
  } else if (input.projectId) {
    const project = db.projects.find((p) => p.id === input.projectId)
    if (!project) return NextResponse.json({ error: "Project not found." }, { status: 404 })
    projectId = project.id
    propertyTitle = project.name
    agentId = project.developerUserId || ""
    if (project.developerUserId) recipients.add(project.developerUserId)
  }

  const inquiry: Inquiry = {
    id: newId("inq"),
    propertyId,
    projectId,
    userId: user?.id,
    propertyTitle,
    userName: input.name,
    userPhone: input.phone,
    userEmail: input.email,
    message: input.message,
    status: "new",
    createdAt: new Date().toISOString(),
    agentId,
  }

  db.inquiries.unshift(inquiry)

  recipients.forEach((id) => {
    if (id === user?.id) return
    addNotification(
      db,
      id,
      "New inquiry",
      `${inquiry.userName} asked about ${propertyTitle}.`,
      "inquiry"
    )
  })

  addAudit(db, user || null, "inquiry.created", `${inquiry.id} ${propertyTitle}`)
  writeDb(db)

  return NextResponse.json({ inquiry }, { status: 201 })
}
