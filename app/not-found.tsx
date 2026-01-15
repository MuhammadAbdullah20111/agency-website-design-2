"use client"

import Link from "next/link"
import { ArrowLeft, Home } from "lucide-react"
import { MarqueeText } from "@/components/marquee-text"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="text-center max-w-2xl">
          {/* 404 Number */}
          <div className="relative mb-8">
            <h1 className="text-[150px] md:text-[200px] lg:text-[250px] font-bold text-foreground/5 leading-none select-none">
              404
            </h1>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="text-primary font-medium tracking-widest mb-2">ERROR 404</p>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">Page Not Found</h2>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-lg text-foreground/60 mb-12 leading-relaxed">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-all group"
            >
              <Home className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
            <button
              onClick={() => typeof window !== "undefined" && window.history.back()}
              className="inline-flex items-center gap-2 px-8 py-4 bg-card border border-border text-foreground rounded-full font-semibold hover:border-primary/50 transition-all group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span>Go Back</span>
            </button>
          </div>

          {/* Quick Links */}
          <div className="mt-16 pt-12 border-t border-border">
            <p className="text-sm text-foreground/40 mb-6">Or explore these pages:</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {[
                { label: "Services", href: "/services" },
                { label: "Portfolio", href: "/portfolio" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-5 py-2 text-sm text-foreground/60 hover:text-primary border border-border hover:border-primary/50 rounded-full transition-all"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Marquee */}
      <div className="mt-auto">
        <Link href="/contact" className="block">
          <MarqueeText
            text="Let's Work Together"
            className="py-6 border-y border-border hover:border-primary/50 transition-colors text-xl"
          />
        </Link>
      </div>
    </div>
  )
}
