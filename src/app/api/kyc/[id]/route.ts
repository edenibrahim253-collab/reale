import { NextResponse } from "next/server"
import { kycSubmissions, KycSubmission, createAudit, userFromRequest } from "@/lib/data-store"

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const user = userFromRequest(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const submission = kycSubmissions.find((s) => s.id === id)
  if (!submission) {
    return NextResponse.json({ error: "KYC submission not found" }, { status: 404 })
  }

  if (user.role !== "admin" && submission.userId !== user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const body = await request.json()
  submission.status = body.status as KycSubmission["status"]
  submission.reviewedAt = new Date().toISOString()
  submission.notes = body.notes ?? submission.notes
  createAudit(user, `kyc.${body.status}`, `KYC ${body.status} for ${submission.userName}`)

  return NextResponse.json({ submission })
}
