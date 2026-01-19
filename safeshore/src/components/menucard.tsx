"use client"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Image from "next/image"
import Link from "next/link"
import { signOut } from "next-auth/react"
import md5 from "blueimp-md5"

export default function MenuCard({ email }: { email: string }) {
  const hash = md5(email.trim().toLowerCase())
  const gravatarUrl = `https://www.gravatar.com/avatar/${hash}?s=200&d=identicon`

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="p-1 mr-2 rounded-full hover:bg-gray-300 focus-visible:ring-0">
        <Image
          src={gravatarUrl}
          alt="profile"
          width={40}
          height={40}
          className="rounded-full object-cover"
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent className="p-2 m-1 w-44">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />

        <DropdownMenuItem asChild>
          <Link href="/profile">Profile</Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link href="/dashboard">Dashboard</Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="text-red-600 cursor-pointer"
        >
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
