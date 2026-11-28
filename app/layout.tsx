import type React from "react"
import type { Metadata, Viewport } from "next"
import { Cormorant_Garamond, Manrope } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { CinematicIntro } from "@/components/site/cinematic-intro"
import { RouteTransition } from "@/components/site/route-transition"
import "./globals.css"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
})

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://dextraspark.com"),
  title: {
    default: "DextraSpark — Innovate. Create. Illuminate.",
    template: "%s — DextraSpark",
  },
  description:
    "DextraSpark is a technology venture company that identifies real-world problems and transforms them into practical, innovative, and scalable solutions.",
  keywords: [
    "DextraSpark",
    "technology venture",
    "problem-solving",
    "innovation",
    "MOVA",
    "mobility intelligence",
    "research",
  ],
  openGraph: {
    title: "DextraSpark — Innovate. Create. Illuminate.",
    description:
      "A technology venture company that identifies real-world problems and transforms them into practical, innovative, and scalable solutions.",
    type: "website",
  },
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: "#060607",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${cormorant.variable} ${manrope.variable}`}>
        <CinematicIntro />
        <Navbar />
        <RouteTransition>{children}</RouteTransition>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
