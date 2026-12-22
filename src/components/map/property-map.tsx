"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import { LocateFixed } from "lucide-react"
import type { Property } from "@/lib/data-store"
import { useMarketplace, type Currency } from "@/context/marketplace-context"
import { compactPrice } from "@/lib/format"
import { cn } from "@/lib/utils"
import { ADDIS_CENTER } from "@/lib/constants"

export interface PropertyMapProps {
  properties: Property[]
  selectedId?: string | null
  hoveredId?: string | null
  onSelect?: (property: Property) => void
  className?: string
  center?: [number, number]
  zoom?: number
  pickMode?: boolean
  picked?: { lat: number; lng: number } | null
  onPickCoordinate?: (lat: number, lng: number) => void
}

interface Cluster {
  key: string
  lat: number
  lng: number
  items: Property[]
}

function pinIcon(property: Property, currency: Currency, selected: boolean, hovered: boolean) {
  const label = compactPrice(property.priceEtb, property.priceUsd, currency)
  return L.divIcon({
    className: "ee-marker",
    html: `<div class="ee-pin${selected ? " ee-pin-selected" : hovered ? " ee-pin-hover" : ""}">${label}</div>`,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  })
}

function clusterIcon(count: number) {
  return L.divIcon({
    className: "ee-marker",
    html: `<div class="ee-cluster">${count}</div>`,
    iconSize: [44, 44],
    iconAnchor: [22, 22],
  })
}

function MapBridge({
  onReady,
  onZoom,
  onClick,
  pickMode,
}: {
  onReady: (map: L.Map) => void
  onZoom: (zoom: number) => void
  onClick: (lat: number, lng: number) => void
  pickMode: boolean
}) {
  const map = useMap()

  useEffect(() => {
    onReady(map)
    const timer = setTimeout(() => map.invalidateSize(), 180)
    return () => clearTimeout(timer)
  }, [map, onReady])

  useEffect(() => {
    const handleZoom = () => onZoom(map.getZoom())
    const handleClick = (event: L.LeafletMouseEvent) => {
      if (pickMode) onClick(event.latlng.lat, event.latlng.lng)
    }
    map.on("zoomend", handleZoom)
    map.on("click", handleClick)
    return () => {
      map.off("zoomend", handleZoom)
      map.off("click", handleClick)
    }
  }, [map, onZoom, onClick, pickMode])

  return null
}

export default function PropertyMap({
  properties,
  selectedId,
  hoveredId,
  onSelect,
  className,
  center = ADDIS_CENTER,
  zoom = 12,
  pickMode = false,
  picked,
  onPickCoordinate,
}: PropertyMapProps) {
  const { currency } = useMarketplace()
  const [mapZoom, setMapZoom] = useState(zoom)
  const [ready, setReady] = useState(false)
  const mapRef = useRef<L.Map | null>(null)

  const handleReady = useCallback((map: L.Map) => {
    mapRef.current = map
    setReady(true)
  }, [])

  const handleZoom = useCallback((z: number) => setMapZoom(z), [])

  const handlePick = useCallback(
    (lat: number, lng: number) => {
      onPickCoordinate?.(Number(lat.toFixed(6)), Number(lng.toFixed(6)))
    },
    [onPickCoordinate]
  )

  const signature = useMemo(
    () =>
      properties
        .map((p) => `${p.id}:${p.location.lat}:${p.location.lng}`)
        .sort()
        .join("|"),
    [properties]
  )

  useEffect(() => {
    const map = mapRef.current
    if (!map || !ready || pickMode || properties.length === 0) return
    const points = properties.map((p) => [p.location.lat, p.location.lng] as [number, number])
    if (points.length === 1) {
      map.setView(points[0], Math.max(map.getZoom(), 14))
    } else {
      map.fitBounds(L.latLngBounds(points), { padding: [56, 56], maxZoom: 14 })
    }
    // Only re-fit when the result set changes, not on every selection
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, signature, pickMode])

  const clusterCell = mapZoom < 11 ? 0.16 : mapZoom < 13 ? 0.05 : 0

  const clusters: Cluster[] = useMemo(() => {
    if (clusterCell === 0) {
      return properties.map((p) => ({
        key: p.id,
        lat: p.location.lat,
        lng: p.location.lng,
        items: [p],
      }))
    }
    const buckets = new Map<string, Property[]>()
    properties.forEach((p) => {
      const key = `${Math.floor(p.location.lat / clusterCell)}_${Math.floor(p.location.lng / clusterCell)}`
      const bucket = buckets.get(key) || []
      bucket.push(p)
      buckets.set(key, bucket)
    })
    return Array.from(buckets.entries()).map(([key, items]) => ({
      key,
      lat: items.reduce((sum, p) => sum + p.location.lat, 0) / items.length,
      lng: items.reduce((sum, p) => sum + p.location.lng, 0) / items.length,
      items,
    }))
  }, [properties, clusterCell])

  const zoomIntoCluster = (cluster: Cluster) => {
    const map = mapRef.current
    if (!map) return
    map.flyTo([cluster.lat, cluster.lng], Math.min(map.getZoom() + 2, 15))
  }

  const locateMe = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) return
    navigator.geolocation.getCurrentPosition(
      (position) => {
        mapRef.current?.flyTo([position.coords.latitude, position.coords.longitude], 14)
      },
      () => {}
    )
  }

  const pickMarkerIcon = useMemo(
    () =>
      L.divIcon({
        className: "ee-marker",
        html: `<div class="ee-pick"></div>`,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      }),
    []
  )

  return (
    <div className={cn("relative isolate overflow-hidden rounded-3xl border border-border bg-slate-200", className)}>
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom
        className={cn("h-full w-full", pickMode && "ee-pick-cursor")}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          maxZoom={19}
          updateWhenIdle
          keepBuffer={2}
        />
        <MapBridge onReady={handleReady} onZoom={handleZoom} onClick={handlePick} pickMode={pickMode} />

        {clusters.map((cluster) => {
          if (cluster.items.length > 1) {
            return (
              <Marker
                key={`cluster-${cluster.key}`}
                position={[cluster.lat, cluster.lng]}
                icon={clusterIcon(cluster.items.length)}
                eventHandlers={{ click: () => zoomIntoCluster(cluster) }}
              />
            )
          }
          const property = cluster.items[0]
          return (
            <Marker
              key={property.id}
              position={[property.location.lat, property.location.lng]}
              icon={pinIcon(
                property,
                currency,
                selectedId === property.id,
                hoveredId === property.id
              )}
              zIndexOffset={selectedId === property.id ? 1000 : hoveredId === property.id ? 500 : 0}
              eventHandlers={{ click: () => onSelect?.(property) }}
            />
          )
        })}

        {picked && <Marker position={[picked.lat, picked.lng]} icon={pickMarkerIcon} />}
      </MapContainer>

      {!pickMode && (
        <button
          type="button"
          onClick={locateMe}
          className="absolute right-3 top-3 z-[1000] flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary shadow-soft transition-colors hover:bg-primary hover:text-white"
          aria-label="Locate me"
        >
          <LocateFixed className="h-5 w-5" />
        </button>
      )}
    </div>
  )
}
