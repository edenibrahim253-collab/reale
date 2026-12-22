import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const location = searchParams.get("location")
  const minPrice = searchParams.get("minPrice")
  const maxPrice = searchParams.get("maxPrice")
  const bedrooms = searchParams.get("bedrooms")
  const propertyType = searchParams.get("propertyType")

  // Mock data - will be replaced with Laravel API integration
  const properties = [
    {
      id: "1",
      title: "Luxury Villa in Bole",
      price: 15000000,
      type: "sale",
      location: "Bole, Addis Ababa",
      bedrooms: 4,
      bathrooms: 3,
      area: 250,
      image: "/globe.svg",
      agentName: "Samuel T.",
    },
    {
      id: "2",
      title: "Modern Apartment in Kazanchis",
      price: 8500000,
      type: "rent",
      location: "Kazanchis, Addis Ababa",
      bedrooms: 2,
      bathrooms: 2,
      area: 120,
      image: "/globe.svg",
      agentName: "Mariam K.",
    },
    {
      id: "3",
      title: "Commercial Space in Merkato",
      price: 12000000,
      type: "sale",
      location: "Merkato, Addis Ababa",
      bedrooms: 0,
      bathrooms: 1,
      area: 180,
      image: "/globe.svg",
      agentName: "Daniel M.",
    },
  ]

  return NextResponse.json(properties)
}

export async function POST(request: Request) {
  const body = await request.json()
  return NextResponse.json({ success: true, property: body }, { status: 201 })
}