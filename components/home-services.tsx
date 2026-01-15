"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import dynamic from "next/dynamic"

const ServiceIcon = dynamic(() => import("@/components/3d/service-icons"), {
  ssr: false,
  loading: () => <div className="w-16 h-16 bg-primary/20 rounded-lg animate-pulse" />,
})

export default function Services() {
  const services = [
    {
      iconType: "web" as const,
      title: "Web Development",
      description: "Modern, scalable web applications built with cutting-edge technologies",
      href: "/services/web",
    },
    {
      iconType: "mobile" as const,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile solutions for iOS and Android",
      href: "/services/mobile",
    },
    {
      iconType: "design" as const,
      title: "UI/UX Design",
      description: "Beautiful, intuitive designs that users love and businesses grow from",
      href: "/services/design",
    },
    {
      iconType: "saas" as const,
      title: "Custom SaaS",
      description: "Enterprise-grade software solutions tailored to your business needs",
      href: "/services/saas",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Services</h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            Comprehensive solutions covering every aspect of your digital transformation
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group p-8 bg-card border border-border rounded-xl hover:border-primary/50 hover:bg-card/80 transition-all duration-300 cursor-pointer"
            >
              <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                <ServiceIcon type={service.iconType} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-foreground/60 mb-4 leading-relaxed">{service.description}</p>
              <div className="flex items-center gap-2 text-primary group-hover:gap-3 transition-all">
                <span className="font-semibold">Learn More</span>
                <ArrowRight size={20} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
