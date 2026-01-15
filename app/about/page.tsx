"use client"

import Image from "next/image"
import Link from "next/link"
import StatsSection from "@/components/stats-section"
import TeamGrid from "@/components/team-grid"
import VisionSection from "@/components/vision-section"
import MarqueeText from "@/components/marquee-text"

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            {/* Left - Content */}
            <div>
              <span className="text-xs tracking-[0.3em] text-foreground/50 uppercase mb-4 block">About Us</span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.05] mb-6">
                Creative agency for
                <span className="block text-foreground/40">ambitious projects</span>
              </h1>
              <p className="text-lg md:text-xl text-foreground/60 leading-relaxed max-w-xl">
                We are a team of passionate creators, developers, and strategists dedicated to transforming bold ideas
                into exceptional digital experiences.
              </p>
            </div>

            {/* Right - Image */}
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image src="/modern-creative-agency-office-dark-aesthetic.jpg" alt="BuildStudio Office" fill className="object-cover" />
              </div>
              {/* Floating accent */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-primary/30 to-accent/30 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Vision & Process Section */}
      <VisionSection />

      {/* Team Section */}
      <TeamGrid />

      {/* CTA Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-card/50 border-t border-border">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-xs tracking-[0.3em] text-foreground/50 uppercase mb-4 block">Ready to start?</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.1] mb-8">
            Let&apos;s create something
            <span className="block text-foreground/40">extraordinary</span>
          </h2>
          <Link href="/contact" className="inline-block">
            <MarqueeText text="Get in Touch" className="text-lg" />
          </Link>
        </div>
      </section>
    </div>
  )
}
