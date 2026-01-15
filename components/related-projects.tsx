"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"

interface Project {
  slug: string
  title: string
  category: string
  image: string
}

interface RelatedProjectsProps {
  currentSlug: string
  projects?: Project[]
}

const defaultProjects: Project[] = [
  {
    slug: "analytics-dashboard",
    title: "Analytics Dashboard",
    category: "Web Development",
    image: "/modern-dark-tech-website-dashboard-with-purple-acc.jpg",
  },
  {
    slug: "marketplace-platform",
    title: "Marketplace Platform",
    category: "E-commerce",
    image: "/ecommerce-website-dark-theme-luxury-products.jpg",
  },
  {
    slug: "mobile-banking",
    title: "Mobile Banking App",
    category: "Mobile Development",
    image: "/mobile-app-showcase-dark-background-with-phone-moc.jpg",
  },
  {
    slug: "project-management",
    title: "Project Management Tool",
    category: "SaaS Development",
    image: "/saas-dashboard-dark-purple-theme.jpg",
  },
]

export function RelatedProjects({ currentSlug, projects = defaultProjects }: RelatedProjectsProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const filteredProjects = projects.filter((p) => p.slug !== currentSlug)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 400
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <div className="py-20 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-primary font-medium mb-2">MORE WORK</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Related <span className="text-primary">Projects</span>
            </h2>
          </div>
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Projects Scroll */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4 snap-x snap-mandatory"
        >
          {filteredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              className="group flex-shrink-0 w-[350px] md:w-[400px] snap-start"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <ArrowUpRight className="w-5 h-5 text-primary-foreground" />
                </div>
              </div>
              <p className="text-sm text-foreground/60 mb-1">{project.category}</p>
              <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
