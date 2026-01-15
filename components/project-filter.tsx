"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ProjectCard } from "./project-card"

const categories = [
  { id: "all", label: "Tous les projets" },
  { id: "web", label: "Site Web" },
  { id: "branding", label: "Identité de marque" },
  { id: "mobile", label: "Application Mobile" },
  { id: "saas", label: "SaaS Platform" },
]

const projects = [
  {
    title: "Analytics Dashboard",
    category: "SaaS Platform",
    categoryId: "saas",
    tags: ["REACT", "TYPESCRIPT"],
    image: "/modern-dark-tech-website-dashboard-with-purple-acc.jpg",
    slug: "analytics-dashboard",
    year: "2024",
  },
  {
    title: "E-Commerce Luxury",
    category: "Site Web",
    categoryId: "web",
    tags: ["NEXT.JS", "STRIPE"],
    image: "/ecommerce-website-dark-theme-luxury-products.jpg",
    slug: "ecommerce-luxury",
    year: "2024",
  },
  {
    title: "Brand Identity Studio",
    category: "Identité de marque",
    categoryId: "branding",
    tags: ["BRANDING", "UI DESIGN"],
    image: "/minimalist-brand-identity-mockup-dark-theme-purple.jpg",
    slug: "brand-identity",
    year: "2023",
  },
  {
    title: "Mobile Banking",
    category: "Application Mobile",
    categoryId: "mobile",
    tags: ["REACT NATIVE", "FINTECH"],
    image: "/mobile-app-showcase-dark-background-with-phone-moc.jpg",
    slug: "mobile-banking",
    year: "2024",
  },
  {
    title: "Project Management Tool",
    category: "SaaS Platform",
    categoryId: "saas",
    tags: ["NEXT.JS", "WEBSOCKET"],
    image: "/saas-dashboard-dark-purple-theme.jpg",
    slug: "project-management",
    year: "2023",
  },
  {
    title: "Restaurant Website",
    category: "Site Web",
    categoryId: "web",
    tags: ["WORDPRESS", "SEO"],
    image: "/modern-dark-tech-website-dashboard-with-purple-acc.jpg",
    slug: "restaurant-website",
    year: "2023",
  },
]

export function ProjectFilter() {
  const [activeFilter, setActiveFilter] = useState("all")

  const filteredProjects =
    activeFilter === "all" ? projects : projects.filter((project) => project.categoryId === activeFilter)

  return (
    <div>
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-3 mb-12">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveFilter(category.id)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              activeFilter === category.id
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-border text-foreground/70 hover:text-foreground hover:border-foreground/30"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div layout className="grid md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-20">
          <p className="text-foreground/60">No projects found in this category.</p>
        </div>
      )}
    </div>
  )
}
