import { NextResponse } from "next/server"
import { notifications, userFromRequest } from "@/lib/data-store"

export async function GET(request: Request) {
  const user = userFromRequest(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const result = notifications.filter((n) => n.userId === user.id)

  return NextResponse.json({ notifications: result })
}

export async function PATCH(request: Request) {
  const user = userFromRequest(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()

  if (body.all) {
    notifications.forEach((n) => {
      if (n.userId === user.id) n.read = true
    })
  } else if (body.id) {
    const notification = notifications.find((n) => n.id === body.id && n.userId === user.id)
    if (notification) notification.read = true
  }

  return NextResponse.json({ success: true })
}
