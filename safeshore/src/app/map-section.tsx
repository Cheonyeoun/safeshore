"use client"

import dynamic from "next/dynamic"

const FloodMap = dynamic(
  () => import("@/components/Map/FloodMap"),
  { ssr: false }
)

type Props = {
  lat: number
  lon: number
  location: string
  risk: "LOW" | "MODERATE" | "HIGH" | "SEVERE"
}

export default function MapSection({
  lat,
  lon,
  location,
  risk,
}: Props) {
  return (
    <div className="mt-10">
      <div className="flex items-center gap-2 mb-3">
        <h2 className="text-xl font-semibold">
          Risk Map
        </h2>
        <span className="text-xl text-gray-500">
          ({location})
        </span>
      </div>

      <FloodMap
        lat={lat}
        lon={lon}
        location={location}
        risk={risk}
      />
    </div>
  )
}
