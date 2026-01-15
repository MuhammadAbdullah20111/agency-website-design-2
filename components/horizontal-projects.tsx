"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { ProjectCardHorizontal } from "./project-card"
import { MarqueeText } from "./marquee-text"
import Link from "next/link"

const projects = [
  {
    title: "Analytics Dashboard",
    category: "SaaS Platform",
    tags: ["REACT", "TYPESCRIPT"],
    image: "/modern-dark-tech-website-dashboard-with-purple-acc.jpg",
    slug: "analytics-dashboard",
  },
  {
    title: "E-Commerce Luxury",
    category: "Site Web",
    tags: ["NEXT.JS", "STRIPE"],
    image: "/ecommerce-website-dark-theme-luxury-products.jpg",
    slug: "ecommerce-luxury",
  },
  {
    title: "Brand Identity",
    category: "Branding",
    tags: ["DESIGN", "PRINT"],
    image: "/minimalist-brand-identity-mockup-dark-theme-purple.jpg",
    slug: "brand-identity",
  },
  {
    title: "Mobile Banking",
    category: "Mobile App",
    tags: ["REACT NATIVE", "FINTECH"],
    image: "/mobile-app-showcase-dark-background-with-phone-moc.jpg",
    slug: "mobile-banking",
  },
]

export function HorizontalProjects() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 520
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Nos <span className="text-primary">réalisations</span>
            </h2>
            <p className="text-xl text-foreground/60">Découvrez nos derniers projets et success stories</p>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide px-4 sm:px-6 lg:px-8 pb-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {projects.map((project) => (
          <ProjectCardHorizontal key={project.slug} {...project} />
        ))}
      </div>

      {/* View All Link */}
      <div className="mt-12">
        <Link href="/portfolio" className="block">
          <MarqueeText
            text="Voir tous les projets"
            className="py-6 border-y border-border hover:border-primary/50 transition-colors"
          />
        </Link>
      </div>
    </section>
  )
}
