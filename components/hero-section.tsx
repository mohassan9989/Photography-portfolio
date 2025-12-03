"use client"

import { useState, useEffect } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image"

const heroImages = [
  "/images/portait-204.jpg",
  "/images/portait-206.png",
  "/images/wedding-tie-adjust.jpg",
  "/images/20portait-207.png",
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const scrollToPortfolio = () => {
    const element = document.querySelector("#portfolio")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Image Slideshow */}
      {heroImages.map((image, index) => (
        <div
          key={index}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            currentSlide === index ? "opacity-100" : "opacity-0",
          )}
        >
          <Image
            src={image || "/placeholder.svg"}
            alt={`Photography showcase ${index + 1}`}
            fill
            className="object-cover"
            priority={index === 0}
          />
        </div>
      ))}

      {/* Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
        <div
          className={cn(
            "text-center transition-all duration-1000 delay-300",
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extralight tracking-[0.2em] text-foreground mb-2">
            Mohamed Eljack
          </h1>
          <a
            href="https://www.instagram.com/m0lenz/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors text-sm md:text-base tracking-[0.15em] mb-6 inline-block"
          >
            @m0lenz
          </a>
          <p className="text-lg md:text-xl text-muted-foreground font-light tracking-wider max-w-xl mx-auto mb-12 mt-4">
            Photography with intention and storytelling.
          </p>
          <button
            onClick={scrollToPortfolio}
            className="group inline-flex items-center gap-2 px-8 py-4 border border-foreground/30 text-foreground hover:bg-foreground hover:text-background transition-all duration-500 text-sm tracking-[0.2em]"
          >
            VIEW PORTFOLIO
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-32 flex gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={cn(
                "w-12 h-0.5 transition-all duration-300",
                currentSlide === index ? "bg-foreground" : "bg-foreground/30",
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={scrollToPortfolio}
          className="absolute bottom-8 animate-bounce text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Scroll down"
        >
          <ChevronDown className="w-6 h-6" />
        </button>
      </div>
    </section>
  )
}
