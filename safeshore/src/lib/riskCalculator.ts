// // floodRisk.ts

// export type FloodRiskLevel = "LOW" | "MODERATE" | "HIGH" | "SEVERE"

// export interface OpenWeatherHourly {
//   dt: number
//   humidity: number
//   pressure: number
//   wind_speed: number
//   rain?: {
//     "1h"?: number
//   }
//   weather: {
//     id: number
//     main: string
//     description: string
//   }[]
// }

// export interface OpenWeatherOneCall {
//   hourly: OpenWeatherHourly[]
// }

// export function calculateFloodRisk(
//   data: OpenWeatherOneCall | undefined,
//   currentIndex: number
// ): {
//   level: FloodRiskLevel
//   color: string
//   message: string
//   risk: number
// } {
//   // HARD GUARD: data not ready yet
//   if (!data || !Array.isArray(data.hourly) || data.hourly.length === 0) {
//     return {
//       risk: 0,
//       level: "LOW",
//       color: "text-gray-500",
//       message: "Weather data unavailable"
//     }
//   }

//   // Clamp index safely
//   const safeIndex = Math.min(
//     Math.max(currentIndex, 0),
//     data.hourly.length - 1
//   )

//   const hour = data.hourly[safeIndex]

//   const rain1h =
//     typeof hour.rain?.["1h"] === "number" ? hour.rain["1h"] : 0

//   const rain6h = data.hourly
//     .slice(safeIndex, safeIndex + 6)
//     .reduce((s, h) => s + (h.rain?.["1h"] || 0), 0)

//   const rain24h = data.hourly
//     .slice(safeIndex, safeIndex + 24)
//     .reduce((s, h) => s + (h.rain?.["1h"] || 0), 0)

//   const rainScore =
//     0.45 * normalize(rain1h, 10) +
//     0.35 * normalize(rain6h, 50) +
//     0.2 * normalize(rain24h, 100)

//   const saturationScore =
//     0.65 * normalize(rain24h, 50) +
//     0.35 * normalize(hour.humidity, 60)

//   const stormScore = calculateStormBoost(hour)

//   const rawRisk = rainScore * (0.5 + 0.5 * saturationScore) + stormScore
//   const risk = Math.round(Math.min(1, Math.max(0, rawRisk)) * 100)

//   if (risk < 25) {
//     return {
//       risk,
//       level: "LOW",
//       color: "text-green-600",
//       message: "Minimal flood risk"
//     }
//   }

//   if (risk < 50) {
//     return {
//       risk,
//       level: "MODERATE",
//       color: "text-yellow-600",
//       message: "Stay alert and monitor updates"
//     }
//   }

//   if (risk < 75) {
//     return {
//       risk,
//       level: "HIGH",
//       color: "text-orange-600",
//       message: "Avoid low-lying areas"
//     }
//   }

//   return {
//     risk,
//     level: "SEVERE",
//     color: "text-red-600",
//     message: "Immediate action required"
//   }
// }

// // helpers

// function calculateStormBoost(hour: OpenWeatherHourly): number {
//   const code = hour.weather?.[0]?.id ?? 800
//   let codeBoost = 0

//   if (code >= 200 && code < 300) codeBoost = 0.55
//   else if (code >= 500 && code < 600) codeBoost = 0.25
//   else if (code >= 600 && code < 700) codeBoost = 0.35

//   const windBoost = normalize(hour.wind_speed, 15)
//   const pressureDrop = Math.max(0, 1013 - hour.pressure)
//   const pressureBoost = normalize(pressureDrop, 25)

//   return codeBoost + 0.1 * windBoost + 0.1 * pressureBoost
// }

// function normalize(value: number, threshold: number): number {
//   return Math.min(1, Math.max(0, value / threshold))
// }
