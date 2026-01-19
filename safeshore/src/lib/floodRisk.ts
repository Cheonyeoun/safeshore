export type FloodRiskLevel = "LOW" | "MODERATE" | "HIGH" | "SEVERE"

export function calculateFloodRisk(rainfallMm: number): {
  level: FloodRiskLevel
  color: string
  message: string
} {
  if (rainfallMm < 10) {
    return {
      level: "LOW",
      color: "text-green-600",
      message: "Minimal flood risk"
    }
  }

  if (rainfallMm < 30) {
    return {
      level: "MODERATE",
      color: "text-yellow-600",
      message: "Stay alert and monitor updates"
    }
  }

  if (rainfallMm < 60) {
    return {
      level: "HIGH",
      color: "text-orange-600",
      message: "Avoid low-lying areas"
    }
  }

  return {
    level: "SEVERE",
    color: "text-red-600",
    message: "Immediate action required"
  }
}
