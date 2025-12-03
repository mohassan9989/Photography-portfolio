"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface Category {
  id: string
  name: string
  images: string[]
}

const categories: Category[] = [
  {
    id: "headshots",
    name: "Professional Headshots",
    images: [
      "/images/54871332394-1e3724d8ea-b.jpg",
      "/images/54947737495-46ce8f1dc4-b.jpg",
      "/images/54871082601-6f3eb68a69-b.jpg",
      "/images/professional-20headshot-202.jpg",
      "/images/54870224952-0f217af65d-b.jpg",
      "/images/professional-20headshot4.jpg",
      "/images/screenshot-202025-12-02-20at-201.png",
      "/images/54871319018-c006f23d59-b.jpg",
      "/images/professional-20headshot.jpg",
      "/images/screenshot-202025-12-02-20at-201.png",
    ],
  },
  {
    id: "portrait",
    name: "Portrait Photography",
    images: ["/images/portait-202.jpg", "/images/portait-204.jpg", "/images/portait-206.png"],
  },
  {
    id: "street",
    name: "Street Photography",
    images: [
      "/urban-street-photography-city-life.jpg",
      "/candid-street-moment-urban.jpg",
      "/street-photography-documentary-style.jpg",
    ],
  },
  {
    id: "graduation",
    name: "Graduation Pictures",
    images: [
      "/images/graduation-flowers.jpg",
      "/images/graduation-red-cap.jpg",
      "/images/graduation-duo-orange.jpg",
      "/images/graduation-colorful-lei.jpg",
      "/images/graduation-columbia-basin.jpg",
      "/images/graduation-group-four.jpg",
      "/images/graduation-couple-hug.jpg",
      "/images/graduation-family.jpg",
    ],
  },
  {
    id: "event",
    name: "Event Photography",
    images: ["/images/portait-205.jpg", "/corporate-event-networking.png", "/party-event-candid-moments.jpg"],
  },
  {
    id: "wedding",
    name: "Wedding Photography",
    images: [
      "/images/wedding-bridge-sunset.jpg",
      "/images/wedding-embrace-closeup.jpg",
      "/images/wedding-couple-profiles.jpg",
      "/images/wedding-tie-adjust.jpg",
      "/images/wedding-tender-moment.jpg",
      "/images/wedding-balcony-gaze.jpg",
      "/images/wedding-collage-sunset.jpg",
    ],
  },
]

const categoryCovers: Record<string, string> = {
  headshots: "/images/professional-20headshot-202.jpg",
  portrait: "/images/portait-204.jpg",
  street: "/images/after-202.jpeg",
  graduation: "/images/graduation-red-cap.jpg",
  event: "/images/portait-205.jpg",
  wedding: "/images/wedding-balcony-gaze.jpg",
}

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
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

  const openGallery = (category: Category) => {
    setSelectedCategory(category)
    setCurrentImageIndex(0)
    document.body.style.overflow = "hidden"
  }

  const closeGallery = () => {
    setSelectedCategory(null)
    document.body.style.overflow = "auto"
  }

  const nextImage = () => {
    if (selectedCategory) {
      setCurrentImageIndex((prev) => (prev === selectedCategory.images.length - 1 ? 0 : prev + 1))
    }
  }

  const prevImage = () => {
    if (selectedCategory) {
      setCurrentImageIndex((prev) => (prev === 0 ? selectedCategory.images.length - 1 : prev - 1))
    }
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedCategory) {
        if (e.key === "ArrowRight") nextImage()
        if (e.key === "ArrowLeft") prevImage()
        if (e.key === "Escape") closeGallery()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedCategory])

  return (
    <section id="portfolio" ref={sectionRef} className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className={cn(
              "text-3xl md:text-4xl font-extralight tracking-[0.15em] text-foreground mb-4 transition-all duration-1000",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            PORTFOLIO
          </h2>
          <p
            className={cn(
              "text-muted-foreground max-w-xl mx-auto transition-all duration-1000 delay-200",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            Explore my work across different genres and styles
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category, index) => (
            <button
              key={category.id}
              onClick={() => openGallery(category)}
              className={cn(
                "group relative aspect-[4/3] overflow-hidden transition-all duration-700",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <Image
                src={categoryCovers[category.id] || "/placeholder.svg"}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/60 group-hover:bg-background/40 transition-all duration-500" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-foreground text-sm tracking-[0.2em] font-light opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  {category.name.toUpperCase()}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-foreground/80 text-xs tracking-wider group-hover:opacity-0 transition-opacity duration-300">
                  {category.images.length} images
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Gallery */}
      {selectedCategory && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm">
          <button
            onClick={closeGallery}
            className="absolute top-6 right-6 z-10 text-foreground hover:text-muted-foreground transition-colors"
            aria-label="Close gallery"
          >
            <X className="w-8 h-8" />
          </button>

          <div className="absolute top-6 left-6 z-10">
            <h3 className="text-foreground text-sm tracking-[0.2em]">{selectedCategory.name.toUpperCase()}</h3>
            <p className="text-muted-foreground text-xs mt-1">
              {currentImageIndex + 1} / {selectedCategory.images.length}
            </p>
          </div>

          <div className="h-full flex items-center justify-center px-16">
            <button
              onClick={prevImage}
              className="absolute left-4 md:left-8 text-foreground hover:text-muted-foreground transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <div className="relative w-full max-w-5xl aspect-[3/2]">
              <Image
                src={selectedCategory.images[currentImageIndex] || "/placeholder.svg"}
                alt={`${selectedCategory.name} ${currentImageIndex + 1}`}
                fill
                className="object-contain animate-in fade-in duration-500"
              />
            </div>

            <button
              onClick={nextImage}
              className="absolute right-4 md:right-8 text-foreground hover:text-muted-foreground transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>

          {/* Thumbnail Strip */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {selectedCategory.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={cn(
                  "w-16 h-1 transition-all duration-300",
                  currentImageIndex === index ? "bg-foreground" : "bg-foreground/30 hover:bg-foreground/50",
                )}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
