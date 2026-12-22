import { SearchFilter } from "@/components/ui/search-filter"
import { PropertyCard } from "@/components/ui/property-card"
import { useTranslation } from "@/i18n-context"

export default function SearchPage() {
  const { t } = useTranslation()

  const handleSearch = (filters: {
    location?: string
    minPrice?: number
    maxPrice?: number
    bedrooms?: number
    propertyType?: "sale" | "rent"
  }) => {
    console.log("Search executed with:", filters)
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <h1 className="text-4xl font-bold text-secondary mb-6">
          {t("propertySearch")}
        </h1>

        <SearchFilter onSearch={handleSearch} />

        <div className="mt-8 grid grid-cols-1 sm:col-2 lg:col-3 gap-6">
          <div className="border rounded-lg border-border p-8 text-center">
            <h3 className="text-secondary mb-4">
              {t("noPropertiesFound")}
            </h3>
            <p className="text-muted">
              {t("tryDifferentSearchCriteria")}
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}