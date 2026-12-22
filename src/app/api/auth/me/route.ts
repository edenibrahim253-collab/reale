import { NextResponse } from "next/server"
import { readDb, getAuthUser, publicUser } from "@/lib/server/db"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 })
  }
  return NextResponse.json({ user: publicUser(user) })
}
