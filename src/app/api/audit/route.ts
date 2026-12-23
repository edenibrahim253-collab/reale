import { NextResponse } from "next/server"
import { auditLogs, userFromToken } from "@/lib/data-store"

export async function GET(request: Request) {
  const user = userFromToken(request)
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  return NextResponse.json({ logs: auditLogs })
}
