import { NextResponse } from "next/server"
import { z } from "zod"
import {
  readDb,
  writeDb,
  hashPassword,
  newId,
  createSession,
  publicUser,
  addNotification,
  addAudit,
  type StoredUser,
} from "@/lib/server/db"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const schema = z.object({
  firstName: z.string().trim().min(1).max(60),
  lastName: z.string().trim().min(1).max(60),
  email: z.string().trim().email(),
  phone: z.string().trim().max(30).optional(),
  password: z.string().min(6).max(120),
  role: z.enum(["buyer", "owner", "agent", "developer"]),
})

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the required fields. Passwords must be at least 6 characters." },
      { status: 400 }
    )
  }

  const db = readDb()
  const email = parsed.data.email.toLowerCase()
  if (db.users.some((u) => u.email.toLowerCase() === email)) {
    return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 })
  }

  const user: StoredUser = {
    id: newId("usr"),
    name: `${parsed.data.firstName} ${parsed.data.lastName}`,
    email,
    phone: parsed.data.phone || "",
    role: parsed.data.role,
    passwordHash: hashPassword(parsed.data.password),
    isVerified: false,
    createdAt: new Date().toISOString(),
    kycStatus: "none",
    mfaEnabled: false,
  }

  db.users.push(user)
  const token = createSession(db, user.id)
  addNotification(
    db,
    user.id,
    "Welcome to EthioEstate",
    "Complete KYC and start exploring verified listings across Addis Ababa.",
    "system"
  )
  addAudit(db, user, "auth.register", user.email)
  writeDb(db)

  return NextResponse.json({ success: true, token, user: publicUser(user) }, { status: 201 })
}
