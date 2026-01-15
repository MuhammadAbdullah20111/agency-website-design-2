import { ServicePageTemplate } from "@/components/service-page-template"

export default function MobileApps() {
  return (
    <ServicePageTemplate
      title="Mobile App"
      titleHighlight="Development"
      description="Create powerful mobile experiences that connect with your users wherever they are. We develop native and cross-platform apps that are fast, reliable, and beautiful."
      features={[
        "Native iOS & Android Apps",
        "Cross-Platform Solutions",
        "Offline Functionality",
        "Push Notifications",
        "App Store Optimization",
        "Continuous Deployment",
      ]}
      technologies={[
        "React Native",
        "Swift",
        "Kotlin",
        "Flutter",
        "Firebase",
        "GraphQL",
        "Redux",
        "Expo",
        "TestFlight",
        "Fastlane",
      ]}
      process={[
        {
          step: "01",
          title: "Strategy",
          description: "Defining the app vision and target platforms",
        },
        {
          step: "02",
          title: "UX Design",
          description: "Creating intuitive mobile-first experiences",
        },
        {
          step: "03",
          title: "Development",
          description: "Building performant native or cross-platform apps",
        },
        {
          step: "04",
          title: "Testing",
          description: "Device testing and beta distribution",
        },
        {
          step: "05",
          title: "Launch",
          description: "App store submission and marketing support",
        },
      ]}
      image="/mobile-app-showcase-dark-background-with-phone-moc.jpg"
      relatedProjects={[
        {
          title: "FitTrack Pro",
          image: "/mobile-app-showcase-dark-background-with-phone-moc.jpg",
          tags: ["React Native", "HealthKit"],
        },
        {
          title: "PayFlow Wallet",
          image: "/saas-dashboard-dark-purple-theme.jpg",
          tags: ["Flutter", "Fintech"],
        },
      ]}
    />
  )
}
