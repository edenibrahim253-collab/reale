import { NextResponse } from "next/server"
import { inquiries, Inquiry, createAudit, userFromRequest } from "@/lib/data-store"

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const user = userFromRequest(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const inquiry = inquiries.find((i) => i.id === id)
  if (!inquiry) {
    return NextResponse.json({ error: "Inquiry not found" }, { status: 404 })
  }

  const body = await request.json()
  inquiry.status = body.status as Inquiry["status"]
  createAudit(null, "inquiry.status_updated", `Status updated to ${body.status} for ${inquiry.propertyTitle}`)

  return NextResponse.json({ inquiry })
}
