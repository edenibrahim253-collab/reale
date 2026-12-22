"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import Image from "next/image"
import { Heart } from "lucide-react"
import { useTranslation } from "@/i18n-context"

interface PropertyCardProps {
  id: string
  title: string
  price: number
  type: "sale" | "rent"
  location: string
  bedrooms: number
  bathrooms: number
  area: number
  image: string
  agentName: string
}

export function PropertyCard({ 
  id, 
  title, 
  price, 
  type, 
  location, 
  bedrooms, 
  bathrooms, 
  area, 
  image, 
  agentName 
}: PropertyCardProps) {
  const { t } = useTranslation()

  const priceStr = type === "sale" 
    ? `${t("priceForSale")}: ${price.toLocaleString()} ETB`
    : `${t("priceForRent")}: ${price.toLocaleString()} ETB/month`

  return (
    <Card className="hover:shadow-lg hover:transition-shadow duration-300">
      <CardHeader className="p-0">
        <Image
          src={image}
          alt={title}
          width={500}
          height={300}
          className="w-full h-48 object-cover rounded-t-lg"
        />
      </CardHeader>
      <CardContent className="p-4">
        <h3 className="font-medium text-secondary line-clamp-2">{title}</h3>
        <p className="text-sm text-muted mt-2">
          {t("location")}: {location}
        </p>
        <p className="text-sm text-muted mt-1">
          {t("bedrooms")}: {bedrooms} | {t("bathrooms")}: {bathrooms} | {t("area")}: {area} m²
        </p>
        <p className="mt-3 font-semibold text-primary">
          {priceStr}
        </p>
        <div className="mt-3 flex gap-2">
          <button
            className="flex-1 px-3 py-2 text-sm text-white bg-primary rounded-lg hover:bg-primary/90 transition-colors"
            onClick={() => alert(t("viewDetails"))}
          >
            {t("viewDetails")}
          </button>
          <button
            className="flex-1 px-3 py-2 text-sm text-secondary bg-white rounded-lg border border-border hover:border-primary transition-colors"
          >
            {t("contactAgent")}
          </button>
        </div>
      </CardContent>
    </Card>
  )
}