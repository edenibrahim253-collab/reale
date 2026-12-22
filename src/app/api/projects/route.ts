import { NextResponse } from "next/server"
import { readDb, writeDb, getAuthUser, newId, addAudit } from "@/lib/server/db"
import { projectCreateSchema } from "@/lib/server/validation"
import type { DeveloperProject } from "@/lib/data-store"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET() {
  const db = readDb()
  return NextResponse.json({ projects: db.projects })
}

export async function POST(req: Request) {
  const db = readDb()
  const user = getAuthUser(req, db)
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 })
  if (user.role !== "developer" && user.role !== "admin") {
    return NextResponse.json(
      { error: "Only developer accounts can publish off-plan projects." },
      { status: 403 }
    )
  }

  const body = await req.json().catch(() => null)
  const parsed = projectCreateSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the project fields and try again." }, { status: 400 })
  }
  const input = parsed.data

  const project: DeveloperProject = {
    id: newId("proj"),
    developerUserId: user.id,
    units: [],
    name: input.name,
    developerName: input.developerName,
    developerLogo: input.images[0],
    subcity: input.subcity,
    neighborhood: input.neighborhood,
    lat: input.lat ?? 9.005,
    lng: input.lng ?? 38.78,
    completionPercentage: input.completionPercentage,
    handoverDate: input.handoverDate,
    totalUnits: input.totalUnits,
    availableUnits: Math.min(input.availableUnits, input.totalUnits),
    startingPriceEtb: Math.round(input.startingPriceEtb),
    startingPriceUsd: Math.round(input.startingPriceUsd),
    images: input.images,
    blocks: [
      {
        name: "Main Block",
        floors: 10,
        unitTypes: "1-Bed, 2-Bed, 3-Bed",
        status: "Structure in progress",
      },
    ],
    installmentPlan: [
      { milestone: "Booking & signing", percentage: 20, dueDescription: "Upon contract signing" },
      { milestone: "Structure completed", percentage: 30, dueDescription: "Verified by engineer report" },
      { milestone: "Finishing works", percentage: 30, dueDescription: "Interior and fixtures" },
      { milestone: "Key handover", percentage: 20, dueDescription: "Final handover & title" },
    ],
    virtualTourAvailable: input.virtualTourAvailable ?? false,
    description: input.description,
  }

  db.projects.unshift(project)
  addAudit(db, user, "project.created", `${project.id} ${project.name}`)
  writeDb(db)

  return NextResponse.json({ project }, { status: 201 })
}
