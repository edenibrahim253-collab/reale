import { NextResponse } from "next/server"
import { readDb, writeDb, getAuthUser, newId, addNotification, addAudit } from "@/lib/server/db"
import { kycSchema } from "@/lib/server/validation"
import type { KycSubmission } from "@/lib/data-store"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })

  const submissions = (user.role === "admin" ? db.kyc : db.kyc.filter((s) => s.userId === user.id)).slice().sort(
    (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
  )

  return NextResponse.json({ submissions, status: user.kycStatus })
}

export async function POST(req: Request) {
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })

  const body = await req.json().catch(() => null)
  const parsed = kycSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please choose a document type, enter the number and add a valid document URL." },
      { status: 400 }
    )
  }
  const input = parsed.data
  const now = new Date().toISOString()

  let submission = db.kyc.find((s) => s.userId === user.id && s.status === "pending")
  if (submission) {
    submission.idType = input.idType
    submission.idNumber = input.idNumber
    submission.documentUrl = input.documentUrl
    submission.submittedAt = now
    submission.notes = undefined
  } else {
    submission = {
      id: newId("kyc"),
      userId: user.id,
      userName: user.name,
      userRole: user.role === "admin" ? "owner" : user.role,
      idType: input.idType,
      idNumber: input.idNumber,
      documentUrl: input.documentUrl,
      status: "pending",
      submittedAt: now,
    }
    db.kyc.unshift(submission)
  }

  user.kycStatus = "pending"

  db.users
    .filter((u) => u.role === "admin" && u.id !== user.id)
    .forEach((admin) =>
      addNotification(db, admin.id, "KYC submission awaiting review", `${user.name} submitted KYC documents.`, "kyc")
    )

  addAudit(db, user, "kyc.submitted", user.email)
  writeDb(db)
  return NextResponse.json({ submission }, { status: 201 })
}
