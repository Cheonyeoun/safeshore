import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"

export async function PATCH(req: Request) {
  const session = await getServerSession(authOptions)

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await req.json()
  const { name, location } = body

  if (!name || name.trim().length < 2) {
    return NextResponse.json(
      { error: "Invalid name" },
      { status: 400 }
    )
  }

  await prisma.user.update({
    where: { email: session.user.email },
    data: {
      name,
      location,
    },
  })

  return NextResponse.json({ success: true })
}
