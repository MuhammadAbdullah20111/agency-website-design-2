"use client"

import { Mail, Phone, MapPin, Clock } from "lucide-react"
import { MultiStepForm } from "@/components/multi-step-form"
import { FAQAccordion } from "@/components/faq-accordion"
import { MarqueeText } from "@/components/marquee-text"

export default function Contact() {
  return (
    <div className="pt-20 relative">
      {/* Hero Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6">
              Contact Us
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6">
              Let's <span className="text-primary">Talk</span>
            </h1>
            <p className="text-xl text-foreground/60 leading-relaxed">
              Have a project in mind? We'd love to hear about it. Fill out the form below and we'll get back to you
              within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info Sidebar */}
            <div className="lg:col-span-1 space-y-8">
              {/* Contact Card */}
              <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-8">
                <h3 className="text-lg font-bold text-foreground mb-6">Get in Touch</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-foreground/50 mb-1">Email</p>
                      <a
                        href="mailto:hello@buildstudio.com"
                        className="text-foreground hover:text-primary transition-colors"
                      >
                        hello@buildstudio.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-foreground/50 mb-1">Phone</p>
                      <a href="tel:+1-555-123-4567" className="text-foreground hover:text-primary transition-colors">
                        +1 (555) 123-4567
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-foreground/50 mb-1">Location</p>
                      <p className="text-foreground">
                        San Francisco, CA
                        <br />
                        <span className="text-foreground/60">Remote-friendly</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-foreground/50 mb-1">Response Time</p>
                      <p className="text-foreground">Within 24 hours</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Newsletter Card */}
              <div className="bg-primary/10 border border-primary/20 rounded-2xl p-8">
                <h3 className="text-lg font-bold text-foreground mb-2">Stay Updated</h3>
                <p className="text-foreground/60 text-sm mb-4">
                  Subscribe to our newsletter for design tips and industry insights.
                </p>
                <form className="space-y-3">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-background/80 border border-border rounded-lg text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold text-sm"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>

            {/* Multi-Step Form */}
            <div className="lg:col-span-2">
              <MultiStepForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-card/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6">
              FAQ
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              Got questions? We've got answers. If you can't find what you're looking for, feel free to reach out.
            </p>
          </div>

          <FAQAccordion />
        </div>
      </section>

      {/* Bottom Marquee */}
      <section className="border-t border-border">
        <div className="py-8 hover:bg-primary/5 transition-colors cursor-pointer">
          <MarqueeText text="Let's Create Together" className="text-2xl md:text-3xl font-bold text-foreground/30" />
        </div>
      </section>
    </div>
  )
}
