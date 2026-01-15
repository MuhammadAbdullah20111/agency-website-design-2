import { ServicePageTemplate } from "@/components/service-page-template"

export default function UIUXDesign() {
  return (
    <ServicePageTemplate
      title="UI/UX"
      titleHighlight="Design"
      description="Design is where functionality meets beauty. We create intuitive, accessible interfaces that delight users and drive engagement while maintaining brand excellence."
      features={[
        "User Research & Strategy",
        "Wireframing & Prototyping",
        "Visual Design Systems",
        "Interaction Design",
        "Accessibility First Approach",
        "Usability Testing",
      ]}
      technologies={[
        "Figma",
        "Adobe XD",
        "Framer",
        "Webflow",
        "Sketch",
        "Protopie",
        "Principle",
        "Zeplin",
        "InVision",
        "Storybook",
      ]}
      process={[
        {
          step: "01",
          title: "Research",
          description: "Understanding users through interviews and data analysis",
        },
        {
          step: "02",
          title: "Wireframes",
          description: "Mapping information architecture and user flows",
        },
        {
          step: "03",
          title: "Visual Design",
          description: "Creating beautiful, on-brand interfaces",
        },
        {
          step: "04",
          title: "Prototyping",
          description: "Interactive prototypes for validation",
        },
        {
          step: "05",
          title: "Handoff",
          description: "Developer-ready specifications and assets",
        },
      ]}
      image="/minimalist-brand-identity-mockup-dark-theme-purple.jpg"
      relatedProjects={[
        {
          title: "Artisan Rebrand",
          image: "/minimalist-brand-identity-mockup-dark-theme-purple.jpg",
          tags: ["Branding", "UI Design"],
        },
        {
          title: "HealthSync App",
          image: "/mobile-app-showcase-dark-background-with-phone-moc.jpg",
          tags: ["UX Research", "Mobile"],
        },
      ]}
    />
  )
}
