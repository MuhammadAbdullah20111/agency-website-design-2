"use client";

import GlassNavbar from "@/components/GlassNavbar";
import HeroSpline from "@/components/HeroSpline";
import ServiceCard from "@/components/ServiceCard";
import PortfolioGrid from "@/components/PortfolioGrid";
import ContactForm from "@/components/ContactForm";
import ContactSpline from "@/components/ContactSpline";
import { Code2, Smartphone, Monitor, Palette, Rocket, Database } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "Web Development",
    description: "High-performance web applications built with Next.js and React. We build scalable, secure, and SEO-optimized digital solutions.",
    icon: Monitor,
  },
  {
    title: "App Development",
    description: "Native and cross-platform mobile apps that deliver seamless user experiences. iOS and Android solutions using modern frameworks.",
    icon: Smartphone,
  },
  {
    title: "UI/UX Design",
    description: "Intuitive and engaging user interfaces designed for conversion. We craft digital experiences that users love to interact with.",
    icon: Palette,
  },
  {
    title: "API Integration",
    description: "Robust backend systems and API integrations to power your applications. Secure data handling and microservices architecture.",
    icon: Database,
  },
  {
    title: "Custom Software",
    description: "Tailored software solutions to solve complex business problems. From automation tools to enterprise management systems.",
    icon: Code2,
  },
  {
    title: "Digital Strategy",
    description: "Comprehensive digital transformation strategies to grow your business. We help you navigate the digital landscape.",
    icon: Rocket,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30 selection:text-white">
      <GlassNavbar />

      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        {/* 3D Background */}
        <HeroSpline />

        {/* Content Overlay */}
        <div className="relative z-10 text-center container px-4 pointer-events-none">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-6 animate-text-reveal bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50 drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
            BUILDING <br />
            <span className="text-primary drop-shadow-[0_0_30px_rgba(var(--primary),0.8)]">DIGITAL EMPIRES</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-8 opacity-0 animate-text-reveal [animation-delay:0.3s]">
            Futuristic web solutions for the next generation of brands.
          </p>
          <div className="flex gap-4 justify-center pointer-events-auto opacity-0 animate-text-reveal [animation-delay:0.6s]">
            <Button size="lg" className="bg-primary text-black hover:bg-primary/90 font-bold text-lg px-8 py-6 rounded-full shadow-[0_0_20px_rgba(var(--primary),0.4)] hover:shadow-[0_0_40px_rgba(var(--primary),0.6)] transition-all transform hover:scale-105">
              Explore Services
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 font-bold text-lg px-8 py-6 rounded-full backdrop-blur-sm transition-all transform hover:scale-105">
              View Work
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white/50 rounded-full mt-2 animate-scroll"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 pointer-events-none opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our <span className="text-primary">Capabilities</span></h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We leverage cutting-edge technology to build scalable digital solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                index={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 bg-black/50 border-t border-white/5 relative overflow-hidden">
        {/* Decoration */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Selected <span className="text-secondary">Works</span></h2>
              <p className="text-muted-foreground text-lg">
                Showcasing our finest digital creations.
              </p>
            </div>
            <Button variant="ghost" className="text-white hover:text-secondary group">
              View All Projects <Code2 className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <PortfolioGrid />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Form */}
            <div>
              <div className="mb-10">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Start Your <span className="text-accent">Journey</span></h2>
                <p className="text-muted-foreground text-lg">
                  Ready to transform your digital presence? Reach out to us today.
                </p>
              </div>
              <ContactForm />
            </div>

            {/* Right: 3D Element */}
            <div className="flex items-center justify-center">
              <ContactSpline />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/10 bg-black text-center text-sm text-muted-foreground">
        <p>© 2026 Brandure. All rights reserved. Building Digital Empires.</p>
      </footer>
    </main>
  );
}
