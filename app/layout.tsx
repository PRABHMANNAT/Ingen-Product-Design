import type React from "react"
import type { Metadata, Viewport } from "next"
import { Comfortaa, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

const comfortaa = Comfortaa({
  subsets: ["latin"],
  variable: "--font-comfortaa",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "iNGEN - AI-Powered Digital Office Infrastructure",
  description:
    "The one-stop cockpit to run your company. From startup to enterprise, iNGEN transforms conversations into execution.",
  generator: "v0.app",
  keywords: ["AI", "digital office", "startup tools", "company management", "productivity"],
  authors: [{ name: "iNGEN" }],
  openGraph: {
    title: "iNGEN - AI-Powered Digital Office Infrastructure",
    description: "The one-stop cockpit to run your company.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#0a0a10",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${comfortaa.variable} ${geistMono.variable} font-sans antialiased app-background min-h-screen`} suppressHydrationWarning>
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}
