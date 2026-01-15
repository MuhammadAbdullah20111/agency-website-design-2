"use client"

import { useEffect, useRef, useState } from "react"

const methodSteps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We dive deep into understanding your brand, goals, and target audience to lay the foundation for success.",
  },
  {
    number: "02",
    title: "Strategy",
    description: "We craft a comprehensive roadmap that aligns with your business objectives and user needs.",
  },
  {
    number: "03",
    title: "Design",
    description: "Our creative team brings your vision to life with stunning visuals and intuitive user experiences.",
  },
  {
    number: "04",
    title: "Development",
    description: "We build robust, scalable solutions using cutting-edge technologies and best practices.",
  },
  {
    number: "05",
    title: "Launch & Support",
    description: "We ensure a smooth launch and provide ongoing support to help your project thrive.",
  },
]

export default function VisionSection() {
  const [activeStep, setActiveStep] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return

      const rect = sectionRef.current.getBoundingClientRect()
      const sectionProgress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)))
      const stepIndex = Math.min(methodSteps.length - 1, Math.floor(sectionProgress * methodSteps.length))
      setActiveStep(stepIndex)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-card/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 md:mb-24 max-w-3xl">
          <span className="text-xs tracking-[0.3em] text-foreground/50 uppercase mb-4 block">Our Vision</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.1] mb-6">
            Building digital
            <span className="block text-foreground/40">excellence</span>
          </h2>
          <p className="text-lg text-foreground/60 leading-relaxed">
            We believe in the power of thoughtful design and meticulous execution. Every project is an opportunity to
            push boundaries and create something truly remarkable.
          </p>
        </div>

        {/* Method Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left - Process Description */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-8">Our Process</h3>
            <p className="text-foreground/60 leading-relaxed mb-8">
              We follow a proven methodology that ensures every project is delivered on time, on budget, and exceeds
              expectations. Our collaborative approach keeps you involved every step of the way.
            </p>
            <div className="flex gap-2">
              {methodSteps.map((_, index) => (
                <div
                  key={index}
                  className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                    index <= activeStep ? "bg-primary" : "bg-border"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right - Steps */}
          <div className="space-y-6">
            {methodSteps.map((step, index) => (
              <div
                key={step.number}
                className={`p-6 rounded-xl border transition-all duration-500 cursor-pointer ${
                  index === activeStep
                    ? "bg-card border-primary/50 shadow-lg shadow-primary/5"
                    : "bg-transparent border-border hover:border-foreground/20"
                }`}
                onClick={() => setActiveStep(index)}
              >
                <div className="flex gap-4">
                  <span
                    className={`text-sm font-mono transition-colors duration-300 ${
                      index === activeStep ? "text-primary" : "text-foreground/30"
                    }`}
                  >
                    {step.number}
                  </span>
                  <div>
                    <h4
                      className={`text-xl font-semibold mb-2 transition-colors duration-300 ${
                        index === activeStep ? "text-foreground" : "text-foreground/60"
                      }`}
                    >
                      {step.title}
                    </h4>
                    <p
                      className={`text-sm leading-relaxed transition-all duration-300 ${
                        index === activeStep
                          ? "text-foreground/70 max-h-20 opacity-100"
                          : "text-foreground/40 max-h-0 opacity-0 overflow-hidden"
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
