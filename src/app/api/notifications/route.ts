import { NextResponse } from "next/server"
import { readDb, writeDb, getAuthUser } from "@/lib/server/db"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })

  const notifications = db.notifications
    .filter((n) => n.userId === user.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  return NextResponse.json({
    notifications,
    unread: notifications.filter((n) => !n.read).length,
  })
}

export async function PATCH(req: Request) {
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })

  const body = await req.json().catch(() => ({}))
  if (body.all === true) {
    db.notifications.forEach((n) => {
      if (n.userId === user.id) n.read = true
    })
  } else if (typeof body.id === "string") {
    const target = db.notifications.find((n) => n.id === body.id && n.userId === user.id)
    if (target) target.read = true
  }

  writeDb(db)
  return NextResponse.json({ success: true })
}
