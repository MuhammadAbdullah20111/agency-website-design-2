"use client"

import Link from "next/link"
import { MarqueeText } from "./marquee-text"

export default function CTA() {
  return (
    <section className="py-24 bg-card/50 border-y border-border relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Ready to <span className="text-primary">Build</span> Something Great?
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            Let's discuss your project and create a roadmap to success
          </p>
        </div>

        {/* Marquee CTA */}
        <Link href="/contact" className="block group">
          <div className="border-y border-border py-6 -mx-4 sm:-mx-6 lg:-mx-8 hover:bg-primary/5 transition-colors">
            <MarqueeText
              text="Start Your Project"
              className="text-3xl md:text-4xl font-bold text-foreground group-hover:text-primary transition-colors"
            />
          </div>
        </Link>
      </div>
    </section>
  )
}
