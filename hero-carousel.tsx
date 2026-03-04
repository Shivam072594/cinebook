"use client"

import { useState, useEffect, useCallback } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

const slides = [
  {
    id: 1,
    image: "/images/hero-1.jpg",
    title: "Stellar Odyssey",
    subtitle: "Journey beyond the stars",
    tag: "Now Showing",
  },
  {
    id: 2,
    image: "/images/hero-2.jpg",
    title: "Inferno Protocol",
    subtitle: "The heat is rising",
    tag: "Premiering Friday",
  },
  {
    id: 3,
    image: "/images/hero-3.jpg",
    title: "Realms of Eternity",
    subtitle: "An adventure of a lifetime",
    tag: "Coming Soon",
  },
]

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section className="relative overflow-hidden" aria-label="Featured movies carousel">
      <div className="relative aspect-[21/9] w-full sm:aspect-[2.5/1] lg:aspect-[3/1]">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              index === current
                ? "translate-x-0 opacity-100"
                : index < current
                ? "-translate-x-full opacity-0"
                : "translate-x-full opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
            {/* Gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-12">
              <div className="mx-auto max-w-7xl">
                <span className="mb-3 inline-block rounded-md bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground">
                  {slide.tag}
                </span>
                <h2 className="mb-2 text-2xl font-bold text-foreground font-[family-name:var(--font-heading)] sm:text-4xl lg:text-5xl text-balance">
                  {slide.title}
                </h2>
                <p className="mb-4 text-sm text-muted-foreground sm:text-base lg:text-lg">
                  {slide.subtitle}
                </p>
                <button className="rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-border/50 bg-card/60 p-2 text-foreground backdrop-blur-sm transition-all hover:bg-card/90 sm:left-5 sm:p-3"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-border/50 bg-card/60 p-2 text-foreground backdrop-blur-sm transition-all hover:bg-card/90 sm:right-5 sm:p-3"
        aria-label="Next slide"
      >
        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all ${
              i === current ? "w-8 bg-primary" : "w-2 bg-muted-foreground/50"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
