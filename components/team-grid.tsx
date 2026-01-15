"use client"

import Image from "next/image"
import { useState } from "react"

interface TeamMember {
  name: string
  role: string
  image: string
  socials?: {
    linkedin?: string
    twitter?: string
  }
}

const team: TeamMember[] = [
  {
    name: "Sarah Chen",
    role: "Founder & CEO",
    image: "/team/sarah.jpg",
  },
  {
    name: "Michael Rodriguez",
    role: "CTO",
    image: "/team/michael.jpg",
  },
  {
    name: "Emma Thompson",
    role: "Design Director",
    image: "/team/emma.jpg",
  },
  {
    name: "James Park",
    role: "Lead Developer",
    image: "/team/james.jpg",
  },
  {
    name: "Lisa Wang",
    role: "Project Manager",
    image: "/team/lisa.jpg",
  },
  {
    name: "David Kim",
    role: "UX Researcher",
    image: "/team/david.jpg",
  },
]

function TeamMemberCard({ member, index }: { member: TeamMember; index: number }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-card mb-4">
        <Image
          src={`/professional-portrait.png?height=400&width=300&query=professional portrait ${member.name} dark background`}
          alt={member.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Overlay on hover */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />
        {/* Social links on hover */}
        <div
          className={`absolute bottom-4 left-4 right-4 flex gap-3 transition-all duration-300 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <a
            href="#"
            className="w-10 h-10 rounded-full bg-foreground/10 backdrop-blur-sm flex items-center justify-center hover:bg-primary/20 transition-colors"
          >
            <svg className="w-4 h-4 text-foreground" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <a
            href="#"
            className="w-10 h-10 rounded-full bg-foreground/10 backdrop-blur-sm flex items-center justify-center hover:bg-primary/20 transition-colors"
          >
            <svg className="w-4 h-4 text-foreground" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Info */}
      <div>
        <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
          {member.name}
        </h3>
        <p className="text-sm text-foreground/50">{member.role}</p>
      </div>
    </div>
  )
}

export default function TeamGrid() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <span className="text-xs tracking-[0.3em] text-foreground/50 uppercase mb-4 block">The Team</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.1]">
              Meet the
              <span className="block text-foreground/40">creators</span>
            </h2>
          </div>
          <p className="text-foreground/60 max-w-md text-lg">
            A passionate team of designers, developers, and strategists united by the desire to create exceptional
            digital experiences.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {team.map((member, index) => (
            <TeamMemberCard key={member.name} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
