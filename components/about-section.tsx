"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Camera, Aperture, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

const gear = [
  {
    name: "Nikon Z7",
    type: "Camera",
    url: "https://www.nikonusa.com/en/nikon-products/product/mirrorless-cameras/z-7.html",
    icon: Camera,
  },
  {
    name: "Nikon 50mm f/1.8 S",
    type: "Lens",
    url: "https://www.nikonusa.com/en/nikon-products/product/nikkor-z-lenses/nikkor-z-50mm-f%252f1.8-s.html",
    icon: Aperture,
  },
  {
    name: "Godox AD200 Pro",
    type: "Flash",
    url: "https://www.godox.com/product-d/AD200Pro.html",
    icon: Zap,
  },
]

export function AboutSection() {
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
    <section id="about" ref={sectionRef} className="py-24 md:py-32 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Portrait */}
          <div
            className={cn(
              "relative aspect-[3/4] overflow-hidden transition-all duration-1000",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12",
            )}
          >
            <Image src="/images/me.png" alt="Mohamed - Photographer" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>

          {/* Content */}
          <div
            className={cn(
              "transition-all duration-1000 delay-300",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12",
            )}
          >
            <h2 className="text-3xl md:text-4xl font-extralight tracking-[0.15em] text-foreground mb-8">ABOUT ME</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              I&apos;m Mohamed, a visual storyteller based in capturing moments that matter. My approach combines
              technical precision with artistic vision, creating images that resonate with emotion and authenticity.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Every photograph is an opportunity to tell a unique story. Whether it&apos;s a corporate headshot, an
              intimate portrait, or a candid street moment, I bring the same dedication to craft and connection.
            </p>

            {/* Gear */}
            <div>
              <h3 className="text-sm tracking-[0.2em] text-foreground mb-4">MY GEAR</h3>
              <div className="flex flex-wrap gap-4">
                {gear.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 px-4 py-3 bg-background border border-border hover:border-foreground/50 transition-all duration-300"
                  >
                    <item.icon className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                    <div>
                      <p className="text-sm text-foreground">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.type}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
