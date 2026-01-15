import { ServicePageTemplate } from "@/components/service-page-template"

export default function CustomSaaS() {
  return (
    <ServicePageTemplate
      title="Custom SaaS"
      titleHighlight="Solutions"
      description="Build your competitive advantage with custom software designed for your business. We create scalable, secure SaaS platforms that grow with you."
      features={[
        "Multi-tenant Architecture",
        "Scalable Infrastructure",
        "Advanced Analytics",
        "API Integrations",
        "Security & Compliance",
        "Automated Deployment",
      ]}
      technologies={[
        "Next.js",
        "Stripe",
        "AWS",
        "MongoDB",
        "Redis",
        "Docker",
        "Kubernetes",
        "Terraform",
        "Auth0",
        "Datadog",
      ]}
      process={[
        {
          step: "01",
          title: "Discovery",
          description: "Mapping business requirements and market fit",
        },
        {
          step: "02",
          title: "MVP Planning",
          description: "Defining core features and architecture",
        },
        {
          step: "03",
          title: "Development",
          description: "Agile sprints with continuous delivery",
        },
        {
          step: "04",
          title: "Scale",
          description: "Infrastructure optimization and monitoring",
        },
        {
          step: "05",
          title: "Growth",
          description: "Feature expansion and user onboarding",
        },
      ]}
      image="/saas-dashboard-dark-purple-theme.jpg"
      relatedProjects={[
        {
          title: "CloudMetrics",
          image: "/saas-dashboard-dark-purple-theme.jpg",
          tags: ["Analytics", "B2B SaaS"],
        },
        {
          title: "TeamSync",
          image: "/modern-dark-tech-website-dashboard-with-purple-acc.jpg",
          tags: ["Collaboration", "Enterprise"],
        },
      ]}
    />
  )
}
