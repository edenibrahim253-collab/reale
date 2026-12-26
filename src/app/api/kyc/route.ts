import { NextResponse } from "next/server"
import { kycSubmissions, KycSubmission, createAudit, userFromRequest } from "@/lib/data-store"

const ID_TYPES: KycSubmission["idType"][] = ["national_id", "passport", "resident_id"]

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

  const body = await request.json().catch(() => null)
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }

  const idType = ID_TYPES.includes(body.idType) ? (body.idType as KycSubmission["idType"]) : null
  const idNumber = typeof body.idNumber === "string" ? body.idNumber.trim() : ""
  const documentUrl = typeof body.documentUrl === "string" ? body.documentUrl.trim() : ""

  if (!idType) {
    return NextResponse.json({ error: "Choose an ID type." }, { status: 400 })
  }
  if (idNumber.length < 4 || idNumber.length > 40) {
    return NextResponse.json({ error: "Enter a valid ID number." }, { status: 400 })
  }
  if (documentUrl.length > 500 || !(documentUrl.startsWith("/") || /^https?:\/\//i.test(documentUrl))) {
    return NextResponse.json({ error: "Provide a valid document link." }, { status: 400 })
  }
  if (user.kycStatus === "verified") {
    return NextResponse.json({ error: "Your identity is already verified." }, { status: 409 })
  }
  if (kycSubmissions.some((s) => s.userId === user.id && s.status === "pending")) {
    return NextResponse.json(
      { error: "You already have a KYC submission awaiting review." },
      { status: 409 }
    )
  }

  const submission: KycSubmission = {
    id: `k-${Date.now()}`,
    userId: user.id,
    userName: user.name,
    userRole: user.role,
    idType,
    idNumber,
    documentUrl,
    status: "pending",
    submittedAt: new Date().toISOString(),
  }

  kycSubmissions.push(submission)
  user.kycStatus = "pending"
  createAudit(user, "kyc.submitted", `KYC submitted by ${user.name}`)

  return NextResponse.json({ submission }, { status: 201 })
}
