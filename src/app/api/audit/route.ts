import { NextResponse } from "next/server"
import { readDb, getAuthUser } from "@/lib/server/db"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })
  if (user.role !== "admin") {
    return NextResponse.json({ error: "Only administrators can view audit records." }, { status: 403 })
  }
  return NextResponse.json({ logs: db.auditLogs })
}
