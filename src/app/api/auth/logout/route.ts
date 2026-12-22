import { NextResponse } from "next/server"
import { readDb, writeDb, getTokenFromRequest } from "@/lib/server/db"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function POST(req: Request) {
  const db = readDb()
  const token = getTokenFromRequest(req)
  if (token) {
    db.sessions = db.sessions.filter((s) => s.token !== token)
    writeDb(db)
  }
  return NextResponse.json({ success: true })
}
