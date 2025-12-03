"use client"

import { useEffect, useRef, useState } from "react"
import { Instagram } from "lucide-react"
import { cn } from "@/lib/utils"

const socials = [
  {
    name: "Instagram",
    handle: "@m0lenz",
    url: "https://www.instagram.com/m0lenz/",
    icon: Instagram,
  },
  {
    name: "Flickr",
    handle: "Mohamed",
    url: "https://www.flickr.com/photos/202239227@N07/",
    icon: () => (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <circle cx="7" cy="12" r="5" />
        <circle cx="17" cy="12" r="5" />
      </svg>
    ),
  },
]

export function SocialsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className={cn(
            "text-3xl md:text-4xl font-extralight tracking-[0.15em] text-foreground mb-4 transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          FOLLOW MY WORK
        </h2>
        <p
          className={cn(
            "text-muted-foreground mb-12 transition-all duration-1000 delay-200",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          Stay connected and see my latest work on social media
        </p>

        <div className="flex justify-center gap-8">
          {socials.map((social, index) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex flex-col items-center gap-4 p-8 border border-border hover:border-foreground/30 transition-all duration-500",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
              )}
              style={{ transitionDelay: `${index * 100 + 300}ms` }}
            >
              <social.icon className="w-8 h-8 text-muted-foreground group-hover:text-foreground transition-colors" />
              <div>
                <p className="text-foreground font-light tracking-wider">{social.name}</p>
                <p className="text-sm text-muted-foreground">{social.handle}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
