import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { CursorFollower } from "@/components/cursor-follower"
import { PageTransition } from "@/components/page-transition"
import { BackToTop } from "@/components/back-to-top"
import { ContactBackgroundWrapper } from "@/components/contact-background-wrapper"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "BuildStudio - Custom Software & Web Development",
  description:
    "Premium software development agency building web apps, mobile solutions, and UI/UX design for enterprise clients.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <ContactBackgroundWrapper />
        <CursorFollower />
        <Navigation />
        <PageTransition>{children}</PageTransition>
        <Footer />
        <BackToTop />
        <Analytics />
      </body>
    </html>
  )
}
