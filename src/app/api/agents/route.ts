import { NextResponse } from "next/server"

export async function GET() {
  const agents = [
    {
      id: "1",
      name: "Samuel T.",
      role: "Senior Agent",
      experience: 5,
      specialty: "Luxury Villas & Homes",
      image: "/globe.svg",
    },
    {
      id: "2",
      name: "Mariam K.",
      role: "Premium Agent",
      experience: 3,
      specialty: "Apartments & Condos",
      image: "/globe.svg",
    },
    {
      id: "3",
      name: "Daniel M.",
      role: "Investment Specialist",
      experience: 7,
      specialty: "Commercial Properties",
      image: "/globe.svg",
    },
  ]

  return NextResponse.json(agents)
}