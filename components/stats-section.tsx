"use client"

import { useEffect, useRef, useState } from "react"

interface Stat {
  value: number
  suffix?: string
  label: string
  description: string
}

const stats: Stat[] = [
  {
    value: 2019,
    label: "Founded",
    description: "Year we started our journey in digital creation",
  },
  {
    value: 150,
    suffix: "+",
    label: "Projects",
    description: "Successful projects delivered to clients worldwide",
  },
  {
    value: 40,
    suffix: "+",
    label: "Clients",
    description: "Trusted partners who chose us for their digital needs",
  },
]

function useCountUp(end: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return

    let startTime: number | null = null
    const startValue = end > 100 ? end - 50 : 0

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(startValue + (end - startValue) * easeOut))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [end, duration, start])

  return count
}

function StatItem({ stat, index, isVisible }: { stat: Stat; index: number; isVisible: boolean }) {
  const count = useCountUp(stat.value, 2000, isVisible)

  return (
    <div
      className="relative py-12 md:py-16"
      style={{
        transitionDelay: `${index * 150}ms`,
      }}
    >
      {/* Timeline connector */}
      {index < stats.length - 1 && (
        <div className="hidden md:block absolute right-0 top-1/2 w-px h-24 -translate-y-1/2 bg-gradient-to-b from-transparent via-border to-transparent" />
      )}

      <div className="text-center md:text-left">
        <div className="flex items-baseline justify-center md:justify-start gap-1 mb-4">
          <span className="text-6xl md:text-7xl lg:text-8xl font-bold text-foreground tabular-nums">{count}</span>
          {stat.suffix && (
            <span className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary">{stat.suffix}</span>
          )}
        </div>
        <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-2">{stat.label}</h3>
        <p className="text-sm md:text-base text-foreground/50 max-w-xs mx-auto md:mx-0">{stat.description}</p>
      </div>
    </div>
  )
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-background border-y border-border">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <span className="text-xs tracking-[0.3em] text-foreground/50 uppercase mb-4 block">Our Journey</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.1]">
            Numbers that
            <span className="block text-foreground/40">speak</span>
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <StatItem key={stat.label} stat={stat} index={index} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  )
}
