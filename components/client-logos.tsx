"use client"

import { motion } from "framer-motion"

const clients = [
  { name: "Vercel", logo: "VERCEL" },
  { name: "Stripe", logo: "STRIPE" },
  { name: "Linear", logo: "LINEAR" },
  { name: "Notion", logo: "NOTION" },
  { name: "Figma", logo: "FIGMA" },
  { name: "Framer", logo: "FRAMER" },
  { name: "Webflow", logo: "WEBFLOW" },
  { name: "Supabase", logo: "SUPABASE" },
]

export function ClientLogos() {
  return (
    <section className="py-20 border-t border-b border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-foreground/50 text-center"
        >
          Trusted by innovative companies
        </motion.p>
      </div>

      {/* Infinite scroll container */}
      <div className="relative">
        <div className="flex animate-marquee-slow">
          {[...clients, ...clients].map((client, index) => (
            <div key={`${client.name}-${index}`} className="flex-shrink-0 mx-12 flex items-center justify-center">
              <span className="text-2xl md:text-3xl font-bold text-foreground/20 hover:text-foreground/40 transition-colors tracking-wider">
                {client.logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
