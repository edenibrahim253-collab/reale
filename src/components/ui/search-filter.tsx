"use client"

import { useState } from "react"
import { useTranslation } from "@/i18n-context"

interface SearchFilterProps {
  onSearch: (filters: {
    location?: string
    minPrice?: number
    maxPrice?: number
    bedrooms?: number
    propertyType?: "sale" | "rent"
  }) => void
}

export function SearchFilter({ onSearch }: SearchFilterProps) {
  const [filters, setFilters] = useState({
    location: "",
    minPrice: 0,
    maxPrice: 10000000,
    bedrooms: 0,
    propertyType: "sale" as "sale" | "rent",
  })
  const { t } = useTranslation()

  return (
    <div className="border rounded-lg border-border p-4 mb-6">
      <h3 className="font-medium text-secondary mb-4">{t("refineSearch")}</h3>
      
      {/* Location */}
      <div className="mb-3">
        <label className="block text-sm font-medium text-secondary mb-1">
          {t("location")}
        </label>
        <input
          type="text"
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          placeholder={t("enterLocation")}
          className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Price Range */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className="block text-xs text-muted mb-1">
            {t("minPrice")}
          </label>
          <input
            type="number"
            value={filters.minPrice}
            onChange={(e) => setFilters({ ...filters, minPrice: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            min={0}
          />
        </div>
        <div>
          <label className="block text-xs text-muted mb-1">
            {t("maxPrice")}
          </label>
          <input
            type="number"
            value={filters.maxPrice}
            onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) })}
            className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Bedrooms */}
      <div className="mb-3">
        <label className="block text-sm text-secondary mb-1">
          {t("minBedrooms")}
        </label>
        <select
          value={filters.bedrooms}
          onChange={(e) => setFilters({ ...filters, bedrooms: Number(e.target.value) })}
          className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value={0}>{t("any")}</option>
          <option value={1}>{t("1")}</option>
          <option value={2}>{t("2")}</option>
          <option value={3}>{t("3")}</option>
          <option value={4}>{t("4+")}</option>
        </select>
      </div>

      {/* Property Type */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <button
          onClick={() => setFilters({ ...filters, propertyType: "sale" })}
          className={`px-3 py-2 text-sm rounded-lg border ${filters.propertyType === "sale" ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-primary/5 transition-colors"}`}
        >
          {t("forSale")}
        </button>
        <button
          onClick={() => setFilters({ ...filters, propertyType: "rent" })}
          className={`px-3 py-2 text-sm rounded-lg border ${filters.propertyType === "rent" ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-primary/5 transition-colors"}`}
        >
          {t("forRent")}
        </button>
      </div>

      {/* Search Button */}
      <button
        onClick={() => onSearch(filters)}
        className="w-full px-4 py-2 mt-4 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {t("search")}
      </button>
    </div>
  )
}