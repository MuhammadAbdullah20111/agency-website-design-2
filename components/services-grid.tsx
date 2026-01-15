"use client"

import { useState } from "react"
import Link from "next/link"
import dynamic from "next/dynamic"
import { ArrowRight, Globe, Smartphone, Palette, Cloud, Code, Megaphone } from "lucide-react"

const ServiceIcon = dynamic(() => import("@/components/3d/service-icons"), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-primary/20 rounded-lg animate-pulse" />
})

const services = [
  {
    icon: Globe,
    title: "Création de",
    titleBold: "sites web",
    description:
      "Sites vitrines, e-commerce, applications web sur-mesure. Nous créons des expériences digitales performantes et optimisées.",
    href: "/services/web",
    features: ["WordPress", "Next.js", "E-commerce", "SEO"],
    iconType: "web",
  },
  {
    icon: Smartphone,
    title: "Applications",
    titleBold: "mobiles",
    description:
      "Applications natives et cross-platform pour iOS et Android. Expériences utilisateur fluides et performantes.",
    href: "/services/mobile",
    features: ["iOS", "Android", "React Native", "Flutter"],
    iconType: "mobile",
  },
  {
    icon: Palette,
    title: "Identité de",
    titleBold: "marque",
    description:
      "Création d'identités visuelles uniques et mémorables. Logo, charte graphique, et supports de communication.",
    href: "/services/design",
    features: ["Logo", "Charte graphique", "UI/UX", "Print"],
    iconType: "design",
  },
  {
    icon: Cloud,
    title: "Solutions",
    titleBold: "SaaS",
    description: "Développement de plateformes SaaS évolutives et sécurisées pour digitaliser vos processus métiers.",
    href: "/services/saas",
    features: ["Architecture cloud", "API", "Dashboard", "Analytics"],
    iconType: "saas",
  },
  {
    icon: Code,
    title: "Développement",
    titleBold: "sur-mesure",
    description: "Solutions techniques personnalisées pour répondre à vos besoins spécifiques et complexes.",
    href: "/services/web",
    features: ["Backend", "Intégrations", "Automatisation", "DevOps"],
    iconType: "web",
  },
  {
    icon: Megaphone,
    title: "Marketing",
    titleBold: "digital",
    description: "Stratégies d'acquisition et de fidélisation. SEO, SEA, réseaux sociaux et email marketing.",
    href: "/services/web",
    features: ["SEO", "Google Ads", "Social Media", "Analytics"],
    iconType: "saas",
  },
]

export function ServicesGrid() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nos <span className="text-primary">métiers</span>
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl">
            Une expertise complète pour accompagner votre transformation digitale
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Link
                key={service.title}
                href={service.href}
                className="group relative p-8 bg-card border border-border rounded-2xl hover:border-primary/50 transition-all duration-500 overflow-hidden"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Background gradient on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent transition-opacity duration-500 ${hoveredIndex === index ? "opacity-100" : "opacity-0"
                    }`}
                />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300">
                    <div className="w-full h-full scale-150">
                      <ServiceIcon type={service.iconType as any} />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {service.title} <span className="text-primary">{service.titleBold}</span>
                  </h3>

                  <p className="text-foreground/60 mb-6 leading-relaxed text-sm">{service.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.features.map((feature) => (
                      <span
                        key={feature}
                        className="text-xs px-2.5 py-1 bg-background border border-border rounded-full text-foreground/70"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all duration-300">
                    <span>En savoir plus</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
