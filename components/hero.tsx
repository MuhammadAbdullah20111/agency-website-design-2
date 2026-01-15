"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import dynamic from "next/dynamic"



export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-background via-background to-card flex items-center justify-center pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-block mb-6 px-3 py-1 bg-primary/10 border border-primary/30 rounded-full">
          <p className="text-primary text-sm font-medium">Premium Software Solutions</p>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
          Build Tomorrow,
          <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Today
          </span>
        </h1>

        <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto mb-8 leading-relaxed">
          We craft digital solutions that transform your vision into reality. From innovative web applications to
          stunning mobile experiences, we deliver excellence.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link
            href="/contact"
            className="px-8 py-4 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all duration-300 font-semibold flex items-center justify-center gap-2 group"
          >
            Get a Quote
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
          <Link
            href="/portfolio"
            className="px-8 py-4 bg-card border border-border text-foreground rounded-full hover:bg-card/80 transition-all duration-300 font-semibold"
          >
            View Our Work
          </Link>
        </div>
      </div>
    </section>
  )
}
