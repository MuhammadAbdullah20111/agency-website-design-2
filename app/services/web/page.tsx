import { ServicePageTemplate } from "@/components/service-page-template"

export default function WebDevelopment() {
  return (
    <ServicePageTemplate
      title="Web"
      titleHighlight="Development"
      description="We build modern, scalable web applications that drive business growth. Our expertise spans full-stack development with a focus on performance, user experience, and maintainability."
      features={[
        "Responsive Web Applications",
        "E-commerce Platforms",
        "Progressive Web Apps",
        "Real-time Collaboration Tools",
        "High-Performance Optimization",
        "SEO-Friendly Architecture",
      ]}
      technologies={[
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "Tailwind CSS",
        "GraphQL",
        "Prisma",
        "Vercel",
        "AWS",
      ]}
      process={[
        {
          step: "01",
          title: "Discovery",
          description: "Understanding your goals, audience, and technical requirements",
        },
        {
          step: "02",
          title: "Architecture",
          description: "Designing scalable systems and data structures",
        },
        {
          step: "03",
          title: "Development",
          description: "Building with modern frameworks and best practices",
        },
        {
          step: "04",
          title: "Testing",
          description: "Rigorous QA and performance optimization",
        },
        {
          step: "05",
          title: "Launch",
          description: "Deployment, monitoring, and ongoing support",
        },
      ]}
      image="/modern-dark-tech-website-dashboard-with-purple-acc.jpg"
      relatedProjects={[
        {
          title: "TechFlow Dashboard",
          image: "/saas-dashboard-dark-purple-theme.jpg",
          tags: ["React", "TypeScript"],
        },
        {
          title: "EcoShop Platform",
          image: "/ecommerce-website-dark-theme-luxury-products.jpg",
          tags: ["E-commerce", "Next.js"],
        },
      ]}
    />
  )
}
