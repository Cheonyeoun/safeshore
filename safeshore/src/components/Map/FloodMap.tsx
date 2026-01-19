"use client"

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet"
import { useEffect } from "react"
import L from "leaflet"

type Props = {
  lat: number
  lon: number
  location: string
  risk: "LOW" | "MODERATE" | "HIGH" | "SEVERE"
}

const getMarkerColor = (risk: Props["risk"]) => {
  switch (risk) {
    case "MODERATE":
      return "gold"
    case "HIGH":
      return "orange"
    case "SEVERE":
      return "red"
    default:
      return "green"
  }
}

function RecenterMap({ lat, lon }: { lat: number; lon: number }) {
  const map = useMap()

  useEffect(() => {
    map.setView([lat, lon], map.getZoom(), { animate: true })
  }, [lat, lon, map])

  return null
}

export default function FloodMap({
  lat,
  lon,
  location,
  risk,
}: Props) {
  const markerIcon = new L.DivIcon({
    className: "",
    html: `<div style="
      background:${getMarkerColor(risk)};
      width:16px;
      height:16px;
      border-radius:50%;
      border:2px solid white;"></div>`,
  })

  return (
    <div className="h-[350px] w-full rounded overflow-hidden shadow">
      <MapContainer
        center={[lat, lon]}
        zoom={11}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <RecenterMap lat={lat} lon={lon} />

        <TileLayer
          attribution="© OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={[lat, lon]} icon={markerIcon}>
          <Popup>
            <strong>{location}</strong>
            <br />
            Flood Risk: {risk}
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}
