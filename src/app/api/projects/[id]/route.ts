import { NextResponse } from "next/server"
import { projects, createAudit, userFromRequest } from "@/lib/data-store"
import { parseProjectInput } from "@/lib/project-input"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const project = projects.find((item) => item.id === id)
  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 })
  }
  return NextResponse.json({ project })
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const user = userFromRequest(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const project = projects.find((item) => item.id === id)
  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 })
  }
  if (user.role !== "admin" && project.developerUserId !== user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const body = await request.json().catch(() => null)
  const parsed = parseProjectInput(body)
  if (!parsed.ok || !parsed.data) {
    return NextResponse.json({ error: parsed.error ?? "Invalid project details." }, { status: 400 })
  }

  Object.assign(project, parsed.data)
  project.unitsAvailable = Math.max(0, project.totalUnits - project.unitsSold)
  createAudit(user, "project.updated", `${project.name} (${project.id})`)

  return NextResponse.json({ project })
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const user = userFromRequest(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const index = projects.findIndex((item) => item.id === id)
  if (index === -1) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 })
  }
  const project = projects[index]
  if (user.role !== "admin" && project.developerUserId !== user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  projects.splice(index, 1)
  createAudit(user, "project.deleted", `${project.name} (${project.id})`)

  return NextResponse.json({ success: true })
}
