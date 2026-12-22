import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const body = await request.json()
  const { email, password } = body

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password are required" },
      { status: 400 }
    )
  }

  return NextResponse.json({
    success: true,
    token: "mock-token",
    user: {
      id: "1",
      email,
      name: "Demo User",
      role: "buyer",
    },
  })
}