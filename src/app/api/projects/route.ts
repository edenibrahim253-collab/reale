import { NextResponse } from "next/server"
import { projects, DeveloperProject, userFromRequest } from "@/lib/data-store"

export async function GET() {
  return NextResponse.json({ projects })
}

export async function POST(request: Request) {
  const user = userFromRequest(request)
  if (!user || (user.role !== "developer" && user.role !== "admin")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()

  const project: DeveloperProject = {
    id: `pr-${Date.now()}`,
    developerUserId: user.id,
    name: body.name,
    description: body.description,
    location: body.location,
    totalUnits: Number(body.totalUnits),
    unitsSold: 0,
    unitsAvailable: Number(body.totalUnits),
    priceFromEtb: Number(body.priceFromEtb),
    completionDate: body.completionDate,
    status: body.status,
    images: body.images ?? [],
    createdAt: new Date().toISOString(),
  }

  projects.push(project)
  return NextResponse.json({ project }, { status: 201 })
}
