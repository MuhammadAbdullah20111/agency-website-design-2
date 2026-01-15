"use client"

import Link from "next/link"
import { useState } from "react"

interface MarqueeTextProps {
  text: string
  href?: string
  className?: string
  speed?: number
  hoverSpeed?: number
}

export function MarqueeText({ text, href, className = "", speed = 20, hoverSpeed = 10 }: MarqueeTextProps) {
  const [isHovered, setIsHovered] = useState(false)
  const currentSpeed = isHovered ? hoverSpeed : speed

  const content = (
    <div
      className={`group relative overflow-hidden py-4 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="flex whitespace-nowrap"
        style={{
          animation: `marquee ${currentSpeed}s linear infinite`,
        }}
      >
        {[...Array(10)].map((_, i) => (
          <span key={i} className="flex items-center">
            <span className="text-lg md:text-xl font-medium px-4">{text}</span>
            <span className="w-2 h-2 rounded-full bg-foreground/30 mx-4" />
          </span>
        ))}
      </div>
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="block hover:text-primary transition-colors">
        {content}
      </Link>
    )
  }

  return content
}

export default MarqueeText
