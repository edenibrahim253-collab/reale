import { NextResponse } from "next/server"
import { readDb, writeDb, getAuthUser, addNotification, addAudit } from "@/lib/server/db"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

type RouteContext = { params: Promise<{ id: string }> }

export async function PATCH(req: Request, ctx: RouteContext) {
  const { id } = await ctx.params
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })
  if (user.role !== "admin") {
    return NextResponse.json({ error: "Only administrators can review KYC submissions." }, { status: 403 })
  }

  const submission = db.kyc.find((s) => s.id === id)
  if (!submission) return NextResponse.json({ error: "Submission not found." }, { status: 404 })

  const body = await req.json().catch(() => ({}))
  if (body.status !== "verified" && body.status !== "rejected") {
    return NextResponse.json({ error: "Status must be verified or rejected." }, { status: 400 })
  }

  submission.status = body.status
  submission.reviewedAt = new Date().toISOString()
  if (typeof body.notes === "string" && body.notes.trim()) submission.notes = body.notes.trim()

  const targetUser = db.users.find((u) => u.id === submission.userId)
  if (targetUser) {
    targetUser.kycStatus = body.status
    if (body.status === "verified") targetUser.isVerified = true
    addNotification(
      db,
      targetUser.id,
      body.status === "verified" ? "KYC verified" : "KYC needs attention",
      body.status === "verified"
        ? "Your identity verification has been approved by our compliance team."
        : "Your KYC submission was rejected. Review your details and resubmit.",
      "kyc"
    )
  }

  addAudit(
    db,
    user,
    body.status === "verified" ? "kyc.verified" : "kyc.rejected",
    `${submission.id} ${submission.userName}`
  )
  writeDb(db)
  return NextResponse.json({ submission })
}
