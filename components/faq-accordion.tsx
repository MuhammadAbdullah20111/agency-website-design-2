"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"

interface FAQItem {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    question: "What is your typical project timeline?",
    answer:
      "Project timelines vary based on scope and complexity. A typical website takes 4-8 weeks, while larger applications can take 3-6 months. We'll provide a detailed timeline during our initial consultation based on your specific requirements.",
  },
  {
    question: "How do you handle project communication?",
    answer:
      "We believe in transparent, regular communication. You'll have a dedicated project manager and access to our project management tools. We schedule weekly check-ins and provide regular progress updates to keep you informed every step of the way.",
  },
  {
    question: "What technologies do you specialize in?",
    answer:
      "We specialize in modern web technologies including React, Next.js, TypeScript, and Node.js. For mobile development, we use React Native and Flutter. We also have expertise in cloud services (AWS, Vercel), databases, and various CMS platforms.",
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer:
      "Yes, we offer various support and maintenance packages. These include bug fixes, security updates, performance monitoring, and feature enhancements. We can tailor a support plan that fits your needs and budget.",
  },
  {
    question: "How do you price your projects?",
    answer:
      "We offer both fixed-price and time-and-materials pricing models depending on the project type. Fixed-price works well for projects with clear requirements, while T&M is better for evolving projects. We provide detailed proposals with transparent pricing.",
  },
  {
    question: "Can you work with our existing team?",
    answer:
      "Absolutely. We frequently collaborate with in-house teams, providing additional expertise and capacity. We're flexible and can integrate with your existing workflows, tools, and processes to ensure seamless collaboration.",
  },
]

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <div key={index} className="border border-border rounded-xl overflow-hidden bg-card/50 backdrop-blur-sm">
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full flex items-center justify-between p-6 text-left hover:bg-background/50 transition-colors"
          >
            <span className="text-lg font-semibold text-foreground pr-4">{faq.question}</span>
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              {openIndex === index ? (
                <Minus className="w-4 h-4 text-primary" />
              ) : (
                <Plus className="w-4 h-4 text-primary" />
              )}
            </div>
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="px-6 pb-6 text-foreground/70 leading-relaxed">{faq.answer}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
