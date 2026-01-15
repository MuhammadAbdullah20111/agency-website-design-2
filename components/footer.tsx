"use client"

import Link from "next/link"
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"
import { ScrollReveal } from "./scroll-reveal"
import { MagneticButton } from "./magnetic-button"

const footerLinks = {
  services: [
    { label: "Web Development", href: "/services/web" },
    { label: "Mobile Apps", href: "/services/mobile" },
    { label: "UI/UX Design", href: "/services/design" },
    { label: "Custom SaaS", href: "/services/saas" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Contact", href: "/contact" },
  ],
  social: [
    { label: "Twitter", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "GitHub", href: "#" },
    { label: "Dribbble", href: "#" },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      {/* CTA Section */}
      <ScrollReveal>
        <div className="border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
              <div>
                <p className="text-muted-foreground mb-4">Ready to start?</p>
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                  Let&apos;s build something
                  <br />
                  <span className="text-primary">extraordinary</span>
                </h2>
              </div>
              <MagneticButton>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-full text-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  Start a Project
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand & Contact */}
          <ScrollReveal className="lg:col-span-5" delay={0}>
            <Link href="/" className="inline-block mb-6">
              <span className="text-2xl font-bold tracking-tight">
                Build<span className="text-primary">Studio</span>
              </span>
            </Link>
            <p className="text-muted-foreground mb-8 max-w-sm">
              Premium software development agency crafting digital solutions that transform businesses and delight
              users.
            </p>
            <div className="space-y-3">
              <a
                href="mailto:hello@buildstudio.com"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
              >
                <Mail className="w-4 h-4 text-primary" />
                <span>hello@buildstudio.com</span>
              </a>
              <a
                href="tel:+1234567890"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Phone className="w-4 h-4 text-primary" />
                <span>+1 (234) 567-890</span>
              </a>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Services */}
          <ScrollReveal className="lg:col-span-2" delay={0.1}>
            <h4 className="font-semibold text-foreground mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Company */}
          <ScrollReveal className="lg:col-span-2" delay={0.2}>
            <h4 className="font-semibold text-foreground mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Social */}
          <ScrollReveal className="lg:col-span-3" delay={0.3}>
            <h4 className="font-semibold text-foreground mb-6">Connect</h4>
            <div className="flex flex-wrap gap-3">
              {footerLinks.social.map((link) => (
                <MagneticButton key={link.label} strength={0.2}>
                  <a
                    href={link.href}
                    className="px-4 py-2 border border-border rounded-full text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                  >
                    {link.label}
                  </a>
                </MagneticButton>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom Bar */}
        <ScrollReveal delay={0.4}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} BuildStudio. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  )
}
