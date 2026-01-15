"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

interface ProjectCardProps {
  title: string
  category: string
  tags: string[]
  image: string
  slug: string
  year?: string
}

export function ProjectCard({ title, category, tags, image, slug, year }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link
      href={`/portfolio/${slug}`}
      className="group block relative overflow-hidden rounded-2xl bg-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-[4/3] relative overflow-hidden">
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          fill
          className={`object-cover transition-transform duration-700 ${isHovered ? "scale-110" : "scale-100"}`}
        />

        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent transition-opacity duration-500 ${
            isHovered ? "opacity-100" : "opacity-60"
          }`}
        />

        {/* Tags */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium bg-background/80 backdrop-blur-sm text-foreground rounded-full border border-border/50"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Arrow */}
        <div
          className={`absolute top-4 right-4 w-10 h-10 rounded-full bg-primary flex items-center justify-center transition-all duration-500 ${
            isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
          }`}
        >
          <ArrowUpRight className="w-5 h-5 text-primary-foreground" />
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <p className="text-sm text-foreground/60 mb-2 flex items-center gap-2">
            <span>{category}</span>
            {year && (
              <>
                <span className="w-1 h-1 rounded-full bg-foreground/40" />
                <span>{year}</span>
              </>
            )}
          </p>
          <h3
            className={`text-2xl font-bold text-foreground transition-transform duration-500 ${
              isHovered ? "translate-y-0" : "translate-y-0"
            }`}
          >
            {title}
          </h3>
        </div>
      </div>
    </Link>
  )
}

export function ProjectCardHorizontal({ title, category, tags, image, slug, year }: ProjectCardProps) {
  return (
    <Link
      href={`/portfolio/${slug}`}
      className="group flex-shrink-0 w-[400px] md:w-[500px] block relative overflow-hidden rounded-2xl bg-card"
    >
      <div className="aspect-[4/3] relative overflow-hidden">
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium bg-background/80 backdrop-blur-sm text-foreground rounded-full border border-border/50"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary flex items-center justify-center opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
          <ArrowUpRight className="w-5 h-5 text-primary-foreground" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <p className="text-sm text-foreground/60 mb-2">{category}</p>
          <h3 className="text-xl font-bold text-foreground">{title}</h3>
        </div>
      </div>
    </Link>
  )
}
