"use client"

import { usePathname } from "next/navigation"
import Navbar from "../../components/Navbar/src/Navbar"

export default function NavbarWrapper() {
  const pathname = usePathname()

  // Routes where navbar should NOT appear
  const hideNavbarRoutes = ["/login", "/signup",]

  if (hideNavbarRoutes.includes(pathname)) {
    return null
  }

  return <Navbar />
}
