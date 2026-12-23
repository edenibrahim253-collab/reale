import { NextResponse } from "next/server"
import { inquiries, Inquiry, properties, userFromRequest, createAudit } from "@/lib/data-store"

export async function GET(request: Request) {
  const user = userFromRequest(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  let result = [...inquiries]

  if (user.role === "buyer") {
    result = result.filter((i) => i.userId === user.id)
  } else if (user.role === "owner" || user.role === "agent") {
    const myPropertyIds = properties.filter((p) => p.ownerId === user.id).map((p) => p.id)
    result = result.filter((i) => myPropertyIds.includes(i.propertyId))
  }
  // admin sees all

  return NextResponse.json({ inquiries: result })
}

export async function POST(request: Request) {
  const user = userFromRequest(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()

  const newInquiry: Inquiry = {
    id: `i-${Date.now()}`,
    propertyId: body.propertyId,
    propertyTitle: body.propertyTitle,
    userId: user.id,
    userName: user.name,
    userEmail: user.email,
    userPhone: user.phone ?? "—",
    message: body.message,
    status: "new",
    createdAt: new Date().toISOString(),
  }

  inquiries.push(newInquiry)
  createAudit(null, "inquiry.created", `New inquiry for ${body.propertyTitle}`)

  return NextResponse.json({ inquiry: newInquiry }, { status: 201 })
}
