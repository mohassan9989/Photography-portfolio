"use client"

import { useEffect, useRef, useState } from "react"
import { User, Calendar, Briefcase, Sparkles, Sliders } from "lucide-react"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: User,
    title: "Portrait Sessions",
    description: "1hr Personalized portrait sessions that capture your authentic self in stunning detail.",
    price: "From $120",
  },
  {
    icon: Calendar,
    title: "Event Photography",
    description: "Comprehensive coverage of your special events, from corporate functions to celebrations.",
    price: "From $70/hr",
  },
  {
    icon: Briefcase,
    title: "Headshots",
    description: "Professional headshots for LinkedIn, corporate profiles, and personal branding.",
    price: "From $80",
  },
  {
    icon: Sparkles,
    title: "Creative / Artistic Shoots",
    description: "Experimental and conceptual photography for artistic projects and creative visions.",
    price: "Custom Quote",
  },
  {
    icon: Sliders,
    title: "Retouching & Editing",
    description: "Professional photo editing services including color grading, retouching, and enhancement.",
    price: "From $20/image",
  },
]

export function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false)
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

  const scrollToContact = () => {
    const element = document.querySelector("#contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="services" ref={sectionRef} className="py-24 md:py-32 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className={cn(
              "text-3xl md:text-4xl font-extralight tracking-[0.15em] text-foreground mb-4 transition-all duration-1000",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            SERVICES & PRICING
          </h2>
          <p
            className={cn(
              "text-muted-foreground max-w-xl mx-auto transition-all duration-1000 delay-200",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            Transparent pricing for exceptional photography services
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={cn(
                "group p-8 bg-background border border-border hover:border-foreground/30 transition-all duration-500",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <service.icon className="w-8 h-8 text-muted-foreground group-hover:text-foreground transition-colors mb-6" />
              <h3 className="text-lg font-light tracking-wider text-foreground mb-3">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">{service.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-foreground font-light">{service.price}</span>
                <button
                  onClick={scrollToContact}
                  className="text-xs tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors"
                >
                  BOOK NOW →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
