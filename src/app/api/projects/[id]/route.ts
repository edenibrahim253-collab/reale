import { NextResponse } from "next/server"
import { readDb, writeDb, getAuthUser, addAudit } from "@/lib/server/db"
import { projectPatchSchema } from "@/lib/server/validation"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

type RouteContext = { params: Promise<{ id: string }> }

export async function GET(_req: Request, ctx: RouteContext) {
  const { id } = await ctx.params
  const db = readDb()
  const project = db.projects.find((p) => p.id === id)
  if (!project) return NextResponse.json({ error: "Project not found." }, { status: 404 })
  return NextResponse.json({ project })
}

export async function PATCH(req: Request, ctx: RouteContext) {
  const { id } = await ctx.params
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })

  const project = db.projects.find((p) => p.id === id)
  if (!project) return NextResponse.json({ error: "Project not found." }, { status: 404 })
  const canManage = user.role === "admin" || project.developerUserId === user.id
  if (!canManage) {
    return NextResponse.json({ error: "You do not have permission to update this project." }, { status: 403 })
  }

  const body = await req.json().catch(() => null)
  const parsed = projectPatchSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the project fields." }, { status: 400 })
  }
  const input = parsed.data

  if (input.completionPercentage !== undefined) project.completionPercentage = input.completionPercentage
  if (input.availableUnits !== undefined) {
    project.availableUnits = Math.min(input.availableUnits, project.totalUnits)
  }
  if (input.handoverDate !== undefined) project.handoverDate = input.handoverDate
  if (input.description !== undefined) project.description = input.description
  if (input.blocks !== undefined) project.blocks = input.blocks
  if (input.installmentPlan !== undefined) project.installmentPlan = input.installmentPlan

  addAudit(db, user, "project.updated", `${project.id} ${project.name}`)
  writeDb(db)
  return NextResponse.json({ project })
}
