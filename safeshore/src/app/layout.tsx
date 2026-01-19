import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import Providers from "./providers"
import NavbarWrapper from "./navbar-wrapper"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "SafeShore",
  description: "Flood early warning system",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Providers>
          {/* Navbar shown only on allowed routes */}
          <NavbarWrapper />

          {children}
        </Providers>
      </body>
    </html>
  )
}
