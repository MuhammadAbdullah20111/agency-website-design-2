"use client"

import Image from "next/image"
import Link from "next/link"
import dynamic from "next/dynamic"

const MissionScene = dynamic(() => import("@/components/3d/mission-scene"), { ssr: false })

export default function AgencyIntro() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-background">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        {/* Left Column - Images */}
        <div className="relative h-[500px] md:h-[600px]">
          <MissionScene />
          {/* Main Image */}
          <div className="absolute top-0 left-0 w-[70%] h-[70%] rounded-2xl overflow-hidden">
            <Image src="/creative-team-working-in-modern-dark-office.jpg" alt="Creative team at work" fill className="object-cover" />
          </div>
          {/* Secondary Image */}
          <div className="absolute bottom-0 right-0 w-[60%] h-[50%] rounded-2xl overflow-hidden border-4 border-background">
            <Image src="/designer-working-on-computer-dark-aesthetic.jpg" alt="Designer at work" fill className="object-cover" />
          </div>
          {/* Accent Element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl" />
        </div>

        {/* Right Column - Content */}
        <div className="space-y-8">
          <div>
            <span className="text-xs tracking-[0.3em] text-foreground/50 uppercase">The Agency</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.1]">
            We craft digital
            <span className="block text-foreground/40">experiences</span>
          </h2>

          <p className="text-lg text-foreground/60 leading-relaxed max-w-xl">
            A creative studio driven by passion and innovation. We transform ambitious ideas into exceptional digital
            products that captivate audiences and drive results.
          </p>

          <div className="grid grid-cols-2 gap-8 pt-4">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-foreground mb-2">2019</div>
              <p className="text-sm text-foreground/50">Founded</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-foreground mb-2">150+</div>
              <p className="text-sm text-foreground/50">Projects Delivered</p>
            </div>
          </div>

          <div className="pt-4">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-foreground border-b border-foreground/30 pb-1 hover:border-foreground transition-colors group"
            >
              <span className="font-medium">Discover the agency</span>
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
