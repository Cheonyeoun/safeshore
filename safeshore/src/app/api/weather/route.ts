import { NextResponse } from "next/server"
import { getWeatherByLocation } from "@/lib/weather"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const location = searchParams.get("location")

  if (!location) {
    return NextResponse.json(
      { error: "Location is required" },
      { status: 400 }
    )
  }

  try {
    const data = await getWeatherByLocation(location)
    if (!data) {
      return NextResponse.json(
        { error: "Location not found" },
        { status: 404 }
      )
    }

    return NextResponse.json(data)
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch weather" },
      { status: 500 }
    )
  }
}
