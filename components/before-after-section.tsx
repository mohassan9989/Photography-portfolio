"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

const beforeAfterPairs = [
  {
    id: 1,
    before: "/images/before.png",
    after: "/images/after.png",
    title: "Sunset Color Grading",
  },
  {
    id: 2,
    before: "/images/befor.jpeg",
    after: "/images/aftr.jpeg",
    title: "Color & Mood Enhancement",
  },
  {
    id: 3,
    before: "/images/before-202.jpeg",
    after: "/images/after-202.jpeg",
    title: "Landscape Warmth",
  },
  {
    id: 4,
    before: "/images/before-203.png",
    after: "/images/after-203.png",
    title: "Street Scene Edit",
  },
]

interface CompareSliderProps {
  before: string
  after: string
  title: string
}

function CompareSlider({ before, after, title }: CompareSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    handleMove(e.clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return
    handleMove(e.touches[0].clientX)
  }

  return (
    <div className="space-y-4">
      <h3 className="text-sm tracking-[0.15em] text-foreground text-center">{title.toUpperCase()}</h3>
      <div
        ref={containerRef}
        className="relative aspect-[3/2] overflow-hidden cursor-ew-resize select-none"
        onMouseMove={handleMouseMove}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onTouchMove={handleTouchMove}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
      >
        {/* After Image (Background) */}
        <Image src={after || "/placeholder.svg"} alt="After editing" fill className="object-cover" draggable={false} />

        {/* Before Image (Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <Image
            src={before || "/placeholder.svg"}
            alt="Before editing"
            fill
            className="object-cover object-left"   // ← FIX
            draggable={false}
          />
        </div>



        {/* Slider Line */}
        <div className="absolute top-0 bottom-0 w-0.5 bg-foreground" style={{ left: `${sliderPosition}%` }}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-foreground rounded-full flex items-center justify-center">
            <div className="flex gap-1">
              <div className="w-0 h-0 border-t-4 border-b-4 border-r-4 border-transparent border-r-background" />
              <div className="w-0 h-0 border-t-4 border-b-4 border-l-4 border-transparent border-l-background" />
            </div>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute bottom-4 left-4 px-3 py-1 bg-background/80 backdrop-blur-sm text-xs tracking-wider text-foreground">
          BEFORE
        </div>
        <div className="absolute bottom-4 right-4 px-3 py-1 bg-background/80 backdrop-blur-sm text-xs tracking-wider text-foreground">
          AFTER
        </div>
      </div>
    </div>
  )
}

export function BeforeAfterSection() {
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

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className={cn(
              "text-3xl md:text-4xl font-extralight tracking-[0.15em] text-foreground mb-4 transition-all duration-1000",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            EDITING SHOWCASE
          </h2>
          <p
            className={cn(
              "text-muted-foreground max-w-xl mx-auto transition-all duration-1000 delay-200",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
            )}
          >
            Drag the slider to see the transformation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {beforeAfterPairs.map((pair, index) => (
            <div
              key={pair.id}
              className={cn(
                "transition-all duration-700",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
              )}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <CompareSlider before={pair.before} after={pair.after} title={pair.title} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
