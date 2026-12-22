import { SearchFilter } from "@/components/ui/search-filter"
import { PropertyCard } from "@/components/ui/property-card"
import { useTranslation } from "@/i18n-context"

export default function HomePage() {
  const { t } = useTranslation()

  const handleSearch = (filters: {
    location?: string
    minPrice?: number
    maxPrice?: number
    bedrooms?: number
    propertyType?: "sale" | "rent"
  }) => {
    console.log("Search filters:", filters)
  }

  const sampleProperties = [
    {
      id: "1",
      title: "Luxury Villa in Bole",
      price: 15000000,
      type: "sale" as const,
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
      type: "rent" as const,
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
      type: "sale" as const,
      location: "Merkato, Addis Ababa",
      bedrooms: 0,
      bathrooms: 1,
      area: 180,
      image: "/globe.svg",
      agentName: "Daniel M.",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 md:py-32 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
                {t("findYourDreamHome")}
              </h1>
              <p className="text-lg text-muted mb-6">
                {t("discoverPropertiesEthiopia")}
              </p>
              <SearchFilter onSearch={handleSearch} />
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10 min-h-[400px]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-24 h-24 text-primary/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 3v18h18" />
                    <path d="M3 9h18" />
                    <path d="M12 15h6" />
                    <path d="M12 6h6" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Section */}
      <section id="properties" className="py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-secondary mb-8">
            {t("availableProperties")}
          </h2>
          
          <div className="grid grid-cols-1 sm:col-2 lg:col-3 gap-6">
            {sampleProperties.map((prop) => (
              <PropertyCard key={prop.id} {...prop} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}