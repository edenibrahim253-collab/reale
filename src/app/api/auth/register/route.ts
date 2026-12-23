import { NextResponse } from "next/server"
import { createUser, createSession, publicUser, findUserByEmail } from "@/lib/data-store"

export async function POST(request: Request) {
  const body = await request.json()

  const { firstName, lastName, email, password, role } = body

  if (!firstName || !lastName || !email || !password || !role) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    )
  }

  if (password.length < 6) {
    return NextResponse.json(
      { error: "Password must be at least 6 characters" },
      { status: 400 }
    )
  }

  const existing = findUserByEmail(email)
  if (existing) {
    return NextResponse.json(
      { error: "Email already registered" },
      { status: 409 }
    )
  }

  const record = createUser({
    name: `${firstName} ${lastName}`,
    email,
    phone: body.phone,
    password,
    role,
  })

  const token = createSession(record.id)
  return NextResponse.json({
    success: true,
    token,
    user: publicUser(record),
  })
}