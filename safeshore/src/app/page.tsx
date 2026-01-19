import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"
import { getWeatherByLocation } from "@/lib/weather"
import DashboardClient from "./dashboard-client"

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) redirect("/login")

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: { location: true },
  })

  if (!user?.location) redirect("/profile")

  const weather = await getWeatherByLocation(user.location)
  if (!weather) {
    return (
      <div className="mt-24 text-center">
        Unable to fetch weather data
      </div>
    )
  }

  return (
    <div className="mt-24 px-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">
        Flood Risk Dashboard
      </h1>

      <DashboardClient
        initialLocation={user.location}
        initialWeather={weather}
      />
    </div>
  )
}
