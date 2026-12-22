import { Suspense } from "react"
import { SearchClient } from "@/components/search/search-client"

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-muted sm:px-6">Loading search...</div>
      }
    >
      <SearchClient />
    </Suspense>
  )
}
