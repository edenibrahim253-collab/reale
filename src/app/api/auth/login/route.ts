import { NextResponse } from "next/server"
import { z } from "zod"
import { readDb, writeDb, verifyPassword, createSession, publicUser, addAudit } from "@/lib/server/db"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const schema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
})

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 })
  }

  const db = readDb()
  const email = parsed.data.email.toLowerCase()
  const user = db.users.find((u) => u.email.toLowerCase() === email)
  if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 })
  }

  const token = createSession(db, user.id)
  addAudit(db, user, "auth.login", user.email)
  writeDb(db)

  return NextResponse.json({ success: true, token, user: publicUser(user) })
}
