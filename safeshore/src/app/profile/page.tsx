import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"
import ProfileForm from "./profile-form"

export default async function ProfilePage() {
  const session = await getServerSession(authOptions)

  if (!session?.user?.email) {
    redirect("/login")
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    select: {
      name: true,
      email: true,
      location: true,
    },
  })

  if (!user) {
    redirect("/login")
  }

  return (
    <div className="mt-20 flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Profile
        </h1>

        <ProfileForm
          name={user.name}
          email={user.email}
          location={user.location ?? ""}
        />
      </div>
    </div>
  )
}
