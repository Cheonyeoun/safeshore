"use client";

import { useState } from "react";
import { calculateFloodRisk } from "@/lib/floodRisk";
import MapSection from "./map-section";
import LocationSearch from "@/components/LocationSearch";

import { testWeatherSevere } from "@/lib/testWeather";

type WeatherData = {
  lat: number;
  lon: number;
  rain24h: number;
  alerts: string[];
};

type Props = {
  initialLocation: string;
  initialWeather: WeatherData;
};

export default function DashboardClient({
  initialLocation,
  initialWeather,
}: Props) {
  const TEST_MODE = true;

  const [location, setLocation] = useState(initialLocation);
  const [weather, setWeather] = useState<WeatherData>(
    TEST_MODE ? testWeatherSevere : initialWeather
  );

  const risk = calculateFloodRisk(weather.rain24h);

  const sendNotification = (level: string) => {
    if (!("Notification" in window)) return;
    if (Notification.permission !== "granted") return;

    new Notification("SafeShore Alert", {
      body:
        level === "SEVERE"
          ? "🚨 Severe flood risk detected. Immediate action required."
          : "⚠️ Heavy rainfall expected. Stay alert.",
      icon: "/logo.svg",
    });
  };

  const handleSearch = async (loc: string) => {
    setLocation(loc);

    if (TEST_MODE) {
      sendNotification("SEVERE");
      return;
    }

    const res = await fetch(
      `/api/weather?location=${encodeURIComponent(loc)}`
    );
    if (!res.ok) return;

    const data = await res.json();
    setWeather(data);

    const newRisk = calculateFloodRisk(data.rain24h);
    if (newRisk.level !== "LOW") {
      sendNotification(newRisk.level);
    }
  };

  return (
    <>
      <LocationSearch onSearch={handleSearch} />

      <p className="text-gray-600 mb-8">
        Monitoring conditions for{" "}
        <span className="font-semibold">{location}</span>
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded shadow">
          <p className="text-sm text-gray-500">Flood Risk</p>
          <p className={`text-2xl font-bold ${risk.color}`}>
            {risk.level}
          </p>
          <p className="text-sm mt-2">{risk.message}</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <p className="text-sm text-gray-500">Rainfall (Next 24h)</p>
          <p className="text-2xl font-bold">
            {weather.rain24h.toFixed(1)} mm
          </p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <p className="text-sm text-gray-500">Alerts</p>
          {weather.alerts.length > 0 ? (
            <ul className="list-disc ml-5 text-red-600">
              {weather.alerts.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          ) : (
            <p className="text-green-600">No active alerts</p>
          )}
        </div>
      </div>

      <MapSection
        lat={weather.lat}
        lon={weather.lon}
        location={location}
        risk={risk.level}
      />

      <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-6">
        <p className="font-semibold">Preparedness Tip</p>
        <p className="text-sm mt-1">
          Keep emergency supplies ready and monitor rainfall forecasts closely.
        </p>
      </div>
    </>
  );
}
