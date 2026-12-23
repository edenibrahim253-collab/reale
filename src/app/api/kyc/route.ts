import { NextResponse } from "next/server"
import { kycSubmissions, KycSubmission, users, userFromRequest } from "@/lib/data-store"

export async function GET(request: Request) {
  const user = userFromRequest(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  let result = [...kycSubmissions]

  if (user.role !== "admin") {
    result = result.filter((s) => s.userId === user.id)
  }

  return NextResponse.json({ submissions: result })
}

export async function POST(request: Request) {
  const user = userFromRequest(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()

  const submission: KycSubmission = {
    id: `k-${Date.now()}`,
    userId: user.id,
    userName: user.name,
    userRole: user.role,
    idType: body.idType,
    idNumber: body.idNumber,
    documentUrl: body.documentUrl,
    status: "pending",
    submittedAt: new Date().toISOString(),
  }

  kycSubmissions.push(submission)

  return NextResponse.json({ submission }, { status: 201 })
}
