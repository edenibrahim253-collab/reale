import { NextResponse } from "next/server"
import { findUserByEmail, sessions, publicUser, createSession, userFromToken } from "@/lib/data-store"

export async function POST(request: Request) {
  const { email, password } = await request.json()

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password are required" },
      { status: 400 }
    )
  }

  const user = findUserByEmail(email)
  if (!user || user.password !== password) {
    return NextResponse.json(
      { error: "Invalid email or password" },
      { status: 401 }
    )
  }

  const token = createSession(user.id)
  const response = NextResponse.json({
    success: true,
    token,
    user: publicUser(user),
  })

  // Set token in a cookie for Next.js (httpOnly)
  response.cookies.set("next-auth-session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  })

  return response
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const authorization = request.headers.get("authorization")
  const token = searchParams.get("token") ||
    (authorization?.startsWith("Bearer ") ? authorization.slice(7) : null)

  if (!token) {
    return NextResponse.json({ user: null }, { status: 401 })
  }

  const user = userFromToken(token)
  if (!user) {
    return NextResponse.json({ user: null }, { status: 401 })
  }

  return NextResponse.json({ user: publicUser(user) })
}