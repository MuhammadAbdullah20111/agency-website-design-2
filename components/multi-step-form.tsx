"use client"

import type React from "react"
import { useState } from "react"
import { ArrowRight, ArrowLeft, Check } from "lucide-react"

const services = [
  { id: "web", label: "Web Development" },
  { id: "mobile", label: "Mobile App" },
  { id: "design", label: "UI/UX Design" },
  { id: "branding", label: "Brand Identity" },
  { id: "saas", label: "Custom SaaS" },
  { id: "ecommerce", label: "E-commerce" },
]

const budgetRanges = [
  { id: "10k", label: "< $10,000" },
  { id: "10-25k", label: "$10,000 - $25,000" },
  { id: "25-50k", label: "$25,000 - $50,000" },
  { id: "50-100k", label: "$50,000 - $100,000" },
  { id: "100k+", label: "$100,000+" },
]

export function MultiStepForm() {
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    services: [] as string[],
    budget: "",
    name: "",
    email: "",
    company: "",
    message: "",
  })

  const toggleService = (serviceId: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(serviceId)
        ? prev.services.filter((s) => s !== serviceId)
        : [...prev.services, serviceId],
    }))
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
  }

  const canProceedStep1 = formData.services.length > 0 && formData.budget !== ""
  const canProceedStep2 = formData.name !== "" && formData.email !== "" && formData.message !== ""

  if (submitted) {
    return (
      <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-12 text-center">
        <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
          <Check className="w-10 h-10 text-primary" />
        </div>
        <h3 className="text-2xl font-bold text-foreground mb-4">Message Sent!</h3>
        <p className="text-foreground/70 mb-8">Thank you for reaching out. We'll get back to you within 24 hours.</p>
        <button
          onClick={() => {
            setSubmitted(false)
            setStep(1)
            setFormData({
              services: [],
              budget: "",
              name: "",
              email: "",
              company: "",
              message: "",
            })
          }}
          className="px-6 py-3 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors font-semibold"
        >
          Send Another Message
        </button>
      </div>
    )
  }

  return (
    <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-8 md:p-12">
      {/* Step Indicator */}
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
              step >= 1 ? "bg-primary text-primary-foreground" : "bg-border text-foreground/50"
            }`}
          >
            1
          </div>
          <div
            className={`w-16 md:w-24 h-1 rounded-full transition-colors ${step >= 2 ? "bg-primary" : "bg-border"}`}
          />
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
              step >= 2 ? "bg-primary text-primary-foreground" : "bg-border text-foreground/50"
            }`}
          >
            2
          </div>
        </div>
        <span className="text-foreground/50 text-sm font-medium">Step {step}/2</span>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Project Details */}
        {step === 1 && (
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-2">What services do you need?</h3>
              <p className="text-foreground/60 text-sm mb-6">Select all that apply</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {services.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => toggleService(service.id)}
                    className={`px-4 py-3 rounded-lg border text-sm font-medium transition-all ${
                      formData.services.includes(service.id)
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background/50 text-foreground/70 border-border hover:border-foreground/30"
                    }`}
                  >
                    {service.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-foreground mb-2">What's your budget?</h3>
              <p className="text-foreground/60 text-sm mb-6">Select a range</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {budgetRanges.map((range) => (
                  <button
                    key={range.id}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, budget: range.id }))}
                    className={`px-4 py-3 rounded-lg border text-sm font-medium transition-all ${
                      formData.budget === range.id
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background/50 text-foreground/70 border-border hover:border-foreground/30"
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              disabled={!canProceedStep1}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Step 2: Contact Information */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Name <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background/80 border border-border rounded-lg text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Email <span className="text-primary">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background/80 border border-border rounded-lg text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary transition-colors"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Company</label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-background/80 border border-border rounded-lg text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary transition-colors"
                placeholder="Your company (optional)"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Project Details <span className="text-primary">*</span>
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 bg-background/80 border border-border rounded-lg text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary resize-none transition-colors"
                placeholder="Tell us about your project, goals, and timeline..."
              />
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex items-center justify-center gap-2 px-6 py-4 bg-background/50 text-foreground border border-border rounded-full hover:bg-background/80 transition-colors font-semibold"
              >
                <ArrowLeft className="w-5 h-5" />
                Back
              </button>
              <button
                type="submit"
                disabled={!canProceedStep2}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send Message
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  )
}
