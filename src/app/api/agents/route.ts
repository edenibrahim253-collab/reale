import { NextResponse } from "next/server"
import { readDb } from "@/lib/server/db"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET() {
  const db = readDb()
  const agents = db.agents.map((a) => ({
    ...a,
    activeListingsCount: db.properties.filter(
      (p) => p.status === "published" && p.agent.id === a.id
    ).length,
    verified: db.users.some((u) => u.id === a.id && u.isVerified),
  }))
  return NextResponse.json({ agents })
}
