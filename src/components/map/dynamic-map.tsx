"use client"

import dynamic from "next/dynamic"

export const PropertyMap = dynamic(() => import("./property-map"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[220px] w-full animate-pulse items-center justify-center rounded-3xl bg-slate-100 text-xs font-semibold text-slate-400">
      Loading map...
    </div>
  ),
})
