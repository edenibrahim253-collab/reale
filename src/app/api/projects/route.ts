import { NextResponse } from "next/server"
import { projects, createAudit, userFromRequest } from "@/lib/data-store"
import { parseProjectInput } from "@/lib/project-input"

export async function GET() {
  return NextResponse.json({ projects })
}

export async function POST(request: Request) {
  const user = userFromRequest(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  if (user.role !== "developer" && user.role !== "admin") {
    return NextResponse.json({ error: "Only developers can create projects." }, { status: 403 })
  }

  const body = await request.json().catch(() => null)
  const parsed = parseProjectInput(body)
  if (!parsed.ok || !parsed.data) {
    return NextResponse.json({ error: parsed.error ?? "Invalid project details." }, { status: 400 })
  }

  const project = {
    id: `pr-${Date.now()}`,
    developerUserId: user.id,
    ...parsed.data,
    unitsSold: 0,
    unitsAvailable: parsed.data.totalUnits,
    createdAt: new Date().toISOString(),
  }

  projects.push(project)
  createAudit(user, "project.created", `${project.name} (${project.id})`)
  return NextResponse.json({ project }, { status: 201 })
}
