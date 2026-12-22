import { Suspense } from "react"
import { SearchClient } from "@/components/search/search-client"

export default function MapPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
          <div className="h-9 w-56 animate-pulse rounded-full bg-slate-100" />
          <div className="mt-4 h-[70vh] min-h-[420px] animate-pulse rounded-3xl bg-slate-100" />
        </div>
      }
    >
      <SearchClient defaultView="map" syncUrl={false} />
    </Suspense>
  )
}
