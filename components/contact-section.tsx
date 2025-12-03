"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Send, Instagram } from "lucide-react"
import { cn } from "@/lib/utils"

const shootTypes = ["Portrait Session", "Headshots", "Event Photography", "Creative Shoot", "Retouching", "Other"]

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    shootType: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsSubmitting(false)
    setSubmitted(true)
    setFormData({ name: "", email: "", shootType: "", message: "" })
  }

  return (
    <section id="contact" ref={sectionRef} className="py-24 md:py-32 px-6 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className={cn(
              "text-3xl md:text-4xl font-extralight tracking-[0.15em] text-foreground mb-4 transition-all duration-1000",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            GET IN TOUCH
          </h2>
          <p
            className={cn(
              "text-muted-foreground max-w-xl mx-auto transition-all duration-1000 delay-200",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            Ready to create something beautiful? Let&apos;s discuss your vision.
          </p>
        </div>

        <div
          className={cn(
            "grid md:grid-cols-3 gap-12 transition-all duration-1000 delay-300",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          {/* Contact Form */}
          <div className="md:col-span-2">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-foreground/10 flex items-center justify-center">
                  <Send className="w-6 h-6 text-foreground" />
                </div>
                <h3 className="text-xl font-light text-foreground mb-2">Message Sent!</h3>
                <p className="text-muted-foreground">Thank you for reaching out. I&apos;ll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm tracking-wider text-foreground mb-2">
                      NAME
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-background border border-border focus:border-foreground/50 outline-none transition-colors text-foreground"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm tracking-wider text-foreground mb-2">
                      EMAIL
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-background border border-border focus:border-foreground/50 outline-none transition-colors text-foreground"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="shootType" className="block text-sm tracking-wider text-foreground mb-2">
                    SHOOT TYPE
                  </label>
                  <select
                    id="shootType"
                    value={formData.shootType}
                    onChange={(e) => setFormData({ ...formData, shootType: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-background border border-border focus:border-foreground/50 outline-none transition-colors text-foreground"
                  >
                    <option value="">Select a type</option>
                    {shootTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm tracking-wider text-foreground mb-2">
                    MESSAGE
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-background border border-border focus:border-foreground/50 outline-none transition-colors resize-none text-foreground"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full md:w-auto px-8 py-4 bg-foreground text-background hover:bg-foreground/90 transition-colors text-sm tracking-[0.2em] disabled:opacity-50"
                >
                  {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-sm tracking-[0.2em] text-foreground mb-4">CONNECT</h3>
              <div className="space-y-4">
                <a
                  href="https://www.instagram.com/m0lenz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                  <span>@m0lenz</span>
                </a>
                <a
                  href="https://www.flickr.com/photos/202239227@N07/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="7" cy="12" r="5" />
                    <circle cx="17" cy="12" r="5" />
                  </svg>
                  <span>Flickr</span>
                </a>
                <a
                  href="mailto:mohassa9989@gmail.com"
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span>mohassa9989@gmail.com</span>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-sm tracking-[0.2em] text-foreground mb-4">AVAILABILITY</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Currently accepting bookings for portrait sessions and events. Typical response time is within 24-48
                hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
