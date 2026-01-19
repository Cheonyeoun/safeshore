export async function getWeatherByLocation(location: string) {
  const apiKey = process.env.OPENWEATHER_API_KEY
  if (!apiKey) throw new Error("Missing OpenWeather API key")

  const geoRes = await fetch(
    `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
      location
    )}&limit=1&appid=${apiKey}`,
    { cache: "no-store" }
  )

  const geoData = await geoRes.json()
  if (!geoData.length) return null

  const { lat, lon } = geoData[0]

  const weatherRes = await fetch(
    `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`,
    { cache: "no-store" }
  )

  const weatherData = await weatherRes.json()

  const hourlyRain =
    weatherData.hourly
      ?.slice(0, 24)
      .map((h: any, index: number) => ({
        hour: `${index}h`,
        rain: h.rain?.["1h"] ?? 0,
      })) ?? []

  const rain24h =
    hourlyRain.reduce(
      (sum: number, h: any) => sum + h.rain,
      0
    ) ?? 0

  return {
    lat,
    lon,
    rain24h,
    hourlyRain,
    alerts:
      weatherData.alerts?.map((a: any) => a.event) ?? [],
  }
}
