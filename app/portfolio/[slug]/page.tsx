import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import { MarqueeText } from "@/components/marquee-text"

const caseStudies: Record<string, any> = {
  "analytics-dashboard": {
    title: "Analytics Dashboard",
    subtitle: "Enterprise Data Visualization",
    client: "Fortune 500 Tech Company",
    industry: "Technology",
    timeline: "6 months",
    year: "2024",
    services: ["Web Development", "UI/UX Design", "Data Architecture"],
    heroImage: "/modern-dark-tech-website-dashboard-with-purple-acc.jpg",
    description: "Enterprise analytics platform with real-time data visualization and advanced reporting capabilities.",
    challenge:
      "The client needed a centralized analytics platform to handle massive data streams from thousands of user interactions daily. Their existing system was slow, couldn't scale, and lacked the visual clarity needed for quick decision-making. Teams across different departments struggled to access and interpret data effectively.",
    approach:
      "We started with comprehensive user research to understand the data consumption patterns across different roles. Our design process focused on creating intuitive visualizations that surfaced insights at a glance. The technical architecture was built for scale, using optimized database queries and intelligent caching strategies.",
    solution:
      "We built a real-time analytics dashboard using React and PostgreSQL with a custom data visualization layer. The platform features role-based dashboards, automated reporting, and real-time alerts. We implemented WebSocket connections for live data updates and Redis caching for sub-second query responses.",
    results: [
      { metric: "3x", label: "Faster query performance" },
      { metric: "99.9%", label: "System uptime" },
      { metric: "40%", label: "Infrastructure cost reduction" },
      { metric: "60%", label: "Improved user engagement" },
    ],
    testimonial: {
      quote:
        "BuildStudio transformed our data infrastructure. The new dashboard has become an indispensable tool for our entire organization.",
      author: "Sarah Chen",
      role: "VP of Engineering",
    },
    tech: ["React", "TypeScript", "PostgreSQL", "Redis", "Next.js", "WebSocket", "D3.js", "AWS"],
    gallery: ["/modern-dark-tech-website-dashboard-with-purple-acc.jpg", "/saas-dashboard-dark-purple-theme.jpg"],
    nextProject: { slug: "marketplace-platform", title: "Marketplace Platform" },
    prevProject: { slug: "project-management", title: "Project Management Tool" },
  },
  "marketplace-platform": {
    title: "Marketplace Platform",
    subtitle: "E-commerce Ecosystem",
    client: "E-commerce Startup",
    industry: "E-commerce",
    timeline: "8 months",
    year: "2024",
    services: ["Full-Stack Development", "Payment Integration", "Mobile Optimization"],
    heroImage: "/ecommerce-website-dark-theme-luxury-products.jpg",
    description: "Full-featured e-commerce marketplace connecting buyers and sellers with seamless transactions.",
    challenge:
      "The startup needed a scalable marketplace platform with payment processing, seller management, and product discovery capabilities. They required a solution that could handle thousands of concurrent users while maintaining a premium user experience.",
    approach:
      "We adopted a modular architecture approach, building the platform as interconnected microservices. This allowed us to scale individual components based on demand. User experience was prioritized through extensive A/B testing and iterative design improvements.",
    solution:
      "We developed a complete marketplace using Next.js, integrated Stripe for payments, and built comprehensive admin tools for platform management. The platform includes advanced search with filters, seller verification systems, and automated dispute resolution.",
    results: [
      { metric: "50k+", label: "Active users in 6 months" },
      { metric: "$2M+", label: "Annual GMV" },
      { metric: "98%", label: "Payment success rate" },
      { metric: "4.6★", label: "Average user rating" },
    ],
    testimonial: {
      quote:
        "The platform exceeded our expectations. BuildStudio delivered a world-class marketplace that scaled beautifully as we grew.",
      author: "Michael Torres",
      role: "Founder & CEO",
    },
    tech: ["Next.js", "Stripe", "AWS", "TypeScript", "MongoDB", "React", "Elasticsearch", "Docker"],
    gallery: [
      "/ecommerce-website-dark-theme-luxury-products.jpg",
      "/minimalist-brand-identity-mockup-dark-theme-purple.jpg",
    ],
    nextProject: { slug: "mobile-banking", title: "Mobile Banking App" },
    prevProject: { slug: "analytics-dashboard", title: "Analytics Dashboard" },
  },
  "mobile-banking": {
    title: "Mobile Banking App",
    subtitle: "Secure Financial Services",
    client: "Regional Bank",
    industry: "Financial Services",
    timeline: "10 months",
    year: "2023",
    services: ["Mobile Development", "Security Architecture", "UX Design"],
    heroImage: "/mobile-app-showcase-dark-background-with-phone-moc.jpg",
    description: "Secure mobile banking application for iOS and Android with advanced security features.",
    challenge:
      "The bank needed a modern mobile app to offer customers seamless banking experiences with high security and offline capabilities. Compliance with financial regulations was critical, as was maintaining the trust of their conservative customer base.",
    approach:
      "Security was embedded in every decision from day one. We conducted threat modeling sessions, implemented defense-in-depth strategies, and worked closely with compliance teams. The UX was designed to make secure actions feel effortless.",
    solution:
      "We created a cross-platform mobile app using React Native with end-to-end encryption, biometric authentication, and offline transaction queuing. The app includes instant notifications, spending insights, and seamless integration with the bank's existing systems.",
    results: [
      { metric: "4.8★", label: "App Store rating" },
      { metric: "200k+", label: "Downloads" },
      { metric: "95%", label: "Mobile transaction migration" },
      { metric: "Zero", label: "Security incidents" },
    ],
    testimonial: {
      quote:
        "BuildStudio delivered a banking app that our customers love and trust. The security architecture is exemplary.",
      author: "David Park",
      role: "Chief Digital Officer",
    },
    tech: ["React Native", "Firebase", "Node.js", "TypeScript", "AWS", "OpenSSL", "Biometrics"],
    gallery: [
      "/mobile-app-showcase-dark-background-with-phone-moc.jpg",
      "/modern-dark-tech-website-dashboard-with-purple-acc.jpg",
    ],
    nextProject: { slug: "project-management", title: "Project Management Tool" },
    prevProject: { slug: "marketplace-platform", title: "Marketplace Platform" },
  },
  "project-management": {
    title: "Project Management Tool",
    subtitle: "Collaborative Workspace",
    client: "Agency Network",
    industry: "Productivity",
    timeline: "7 months",
    year: "2023",
    services: ["SaaS Development", "Real-time Systems", "Enterprise Integration"],
    heroImage: "/saas-dashboard-dark-purple-theme.jpg",
    description: "Collaborative project management with real-time updates and team synchronization.",
    challenge:
      "Teams across different locations needed better collaboration tools with real-time updates and intuitive interface. Existing solutions were either too complex or lacked the flexibility needed for creative workflows.",
    approach:
      "We focused on simplicity without sacrificing power. Real-time collaboration was built into the core, not bolted on. We conducted extensive workshops with actual agency teams to understand their unique workflows.",
    solution:
      "We built a full-featured project management platform with real-time collaboration using WebSockets, commenting, file sharing, and integrations with popular tools like Slack and Figma. Custom workflows adapt to each team's process.",
    results: [
      { metric: "100+", label: "Enterprise clients" },
      { metric: "10k+", label: "Daily active users" },
      { metric: "95%", label: "Feature adoption" },
      { metric: "35%", label: "Reduced project delays" },
    ],
    testimonial: {
      quote:
        "Finally, a project management tool that actually fits how creative teams work. It's transformed our agency.",
      author: "Emma Williams",
      role: "Operations Director",
    },
    tech: ["Next.js", "WebSocket", "MongoDB", "TypeScript", "AWS", "Redis", "Slack API", "Figma API"],
    gallery: ["/saas-dashboard-dark-purple-theme.jpg", "/modern-dark-tech-website-dashboard-with-purple-acc.jpg"],
    nextProject: { slug: "analytics-dashboard", title: "Analytics Dashboard" },
    prevProject: { slug: "mobile-banking", title: "Mobile Banking App" },
  },
}

export default async function CaseStudyPage({ params }: { params: { slug: string } }) {
  const { slug } = await params
  const study = caseStudies[slug] || caseStudies["analytics-dashboard"]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <Image src={study.heroImage || "/placeholder.svg"} alt={study.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />

        {/* Back Button */}
        <div className="absolute top-24 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-foreground/60 hover:text-foreground transition-colors group"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">Back to Projects</span>
            </Link>
          </div>
        </div>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
            <div className="flex flex-wrap gap-2 mb-4">
              {study.services.map((service: string) => (
                <span
                  key={service}
                  className="px-3 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full border border-primary/30"
                >
                  {service}
                </span>
              ))}
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4">{study.title}</h1>
            <p className="text-xl md:text-2xl text-foreground/60 max-w-2xl">{study.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Project Info Bar */}
      <div className="border-y border-border bg-card/50 backdrop-blur-sm sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between py-4 gap-4">
            <div className="flex flex-wrap gap-8">
              <div>
                <p className="text-xs text-foreground/40 uppercase tracking-wider mb-1">Client</p>
                <p className="text-sm font-medium text-foreground">{study.client}</p>
              </div>
              <div>
                <p className="text-xs text-foreground/40 uppercase tracking-wider mb-1">Industry</p>
                <p className="text-sm font-medium text-foreground">{study.industry}</p>
              </div>
              <div>
                <p className="text-xs text-foreground/40 uppercase tracking-wider mb-1">Timeline</p>
                <p className="text-sm font-medium text-foreground">{study.timeline}</p>
              </div>
              <div>
                <p className="text-xs text-foreground/40 uppercase tracking-wider mb-1">Year</p>
                <p className="text-sm font-medium text-foreground">{study.year}</p>
              </div>
            </div>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <span>Visit Live Site</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Overview */}
        <div className="grid lg:grid-cols-3 gap-12 mb-24">
          <div className="lg:col-span-2">
            <h2 className="text-sm font-medium text-primary uppercase tracking-wider mb-4">Overview</h2>
            <p className="text-2xl md:text-3xl text-foreground leading-relaxed">{study.description}</p>
          </div>
        </div>

        {/* Challenge & Approach */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 mb-24">
          <div>
            <h2 className="text-sm font-medium text-primary uppercase tracking-wider mb-4">The Challenge</h2>
            <p className="text-lg text-foreground/70 leading-relaxed">{study.challenge}</p>
          </div>
          <div>
            <h2 className="text-sm font-medium text-primary uppercase tracking-wider mb-4">Our Approach</h2>
            <p className="text-lg text-foreground/70 leading-relaxed">{study.approach}</p>
          </div>
        </div>

        {/* Gallery */}
        <div className="mb-24">
          <div className="grid md:grid-cols-2 gap-4">
            {study.gallery.map((img: string, i: number) => (
              <div key={i} className="aspect-video relative rounded-2xl overflow-hidden group">
                <Image
                  src={img || "/placeholder.svg"}
                  alt={`${study.title} screenshot ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Solution */}
        <div className="mb-24">
          <div className="max-w-3xl">
            <h2 className="text-sm font-medium text-primary uppercase tracking-wider mb-4">The Solution</h2>
            <p className="text-lg text-foreground/70 leading-relaxed">{study.solution}</p>
          </div>
        </div>

        {/* Results */}
        <div className="mb-24">
          <h2 className="text-sm font-medium text-primary uppercase tracking-wider mb-8">Results & Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {study.results.map((result: { metric: string; label: string }, i: number) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors"
              >
                <p className="text-4xl md:text-5xl font-bold text-primary mb-2">{result.metric}</p>
                <p className="text-sm text-foreground/60">{result.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className="mb-24 py-16 border-y border-border">
          <div className="max-w-4xl mx-auto text-center">
            <svg className="w-12 h-12 text-primary/30 mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <blockquote className="text-2xl md:text-3xl text-foreground leading-relaxed mb-8">
              "{study.testimonial.quote}"
            </blockquote>
            <div>
              <p className="font-semibold text-foreground">{study.testimonial.author}</p>
              <p className="text-foreground/60">
                {study.testimonial.role}, {study.client}
              </p>
            </div>
          </div>
        </div>

        {/* Technology */}
        <div className="mb-24">
          <h2 className="text-sm font-medium text-primary uppercase tracking-wider mb-6">Technology Stack</h2>
          <div className="flex flex-wrap gap-3">
            {study.tech.map((t: string) => (
              <span
                key={t}
                className="px-5 py-2.5 bg-card border border-border text-foreground rounded-full text-sm font-medium hover:border-primary/50 transition-colors"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Project Navigation */}
      <div className="border-t border-border">
        <div className="grid md:grid-cols-2">
          <Link
            href={`/portfolio/${study.prevProject.slug}`}
            className="group flex items-center justify-between p-8 md:p-12 border-b md:border-b-0 md:border-r border-border hover:bg-card transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-foreground/40 group-hover:text-primary group-hover:-translate-x-2 transition-all" />
            <div className="text-right">
              <p className="text-sm text-foreground/40 mb-1">Previous Project</p>
              <p className="text-xl font-semibold text-foreground">{study.prevProject.title}</p>
            </div>
          </Link>
          <Link
            href={`/portfolio/${study.nextProject.slug}`}
            className="group flex items-center justify-between p-8 md:p-12 hover:bg-card transition-colors"
          >
            <div className="text-left">
              <p className="text-sm text-foreground/40 mb-1">Next Project</p>
              <p className="text-xl font-semibold text-foreground">{study.nextProject.title}</p>
            </div>
            <ArrowRight className="w-6 h-6 text-foreground/40 group-hover:text-primary group-hover:translate-x-2 transition-all" />
          </Link>
        </div>
      </div>

      {/* CTA */}
      <div className="py-12">
        <Link href="/contact" className="block">
          <MarqueeText
            text="Start Your Project"
            className="py-8 border-y border-border hover:border-primary/50 transition-colors text-2xl"
          />
        </Link>
      </div>
    </div>
  )
}
