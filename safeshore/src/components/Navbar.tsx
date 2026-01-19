"use client"

import Image from "next/image"
import Link from "next/link"
import { useSession } from "next-auth/react"
import MenuCard from "./menucard"


export default function Navbar() {
  const { data: session, status } = useSession()

  return (
    <div className="bg-white/2 p-6 sm:p-4 shadow-md select-none">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.svg"
            alt="SafeShore Logo"
            width={40}
            height={40}
            className="mr-2"
        />
          <span className="font-bold text-xl text-gray-900">
            SafeShore
          </span>
        </Link>

        {/* Right section */}
        <div className="flex items-center gap-6">
          <Link
            href="/about"
            className="text-gray-600 hover:text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="text-gray-600 hover:text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300"
          >
            Contact
          </Link>

          {/* Auth */}
          {status === "loading" ? null : session ? (
            <MenuCard email={session.user?.email ?? ""} />
          ) : (
            <>
              <Link
                href="/login"
                className="px-4 py-2 rounded border hover:bg-gray-100"
              >
                Login
              </Link>

              <Link
                href="/signup"
                className="bg-black text-white px-4 py-2 rounded hover:opacity-90"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
