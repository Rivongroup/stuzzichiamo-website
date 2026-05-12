"use client"

import { useEffect, useState, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const heroImages = [
  { src: "/hero-1.jpg", alt: "Aperitivo conviviale da Stuzzichiamo" },
  { src: "/hero-2.jpg", alt: "Catering elegante in location esterna" },
  { src: "/hero-3.jpg", alt: "Preparazione artigianale in cucina" },
]

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentImage, setCurrentImage] = useState(0)

  const nextImage = useCallback(() => {
    setCurrentImage((prev) => (prev + 1) % heroImages.length)
  }, [])

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(nextImage, 5000)
    return () => clearInterval(interval)
  }, [nextImage])

  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Background images with crossfade */}
      {heroImages.map((image, index) => (
        <div
          key={image.src}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            index === currentImage ? "opacity-100" : "opacity-0",
          )}
        >
          <Image
            src={image.src || "/placeholder.svg"}
            alt={image.alt}
            fill
            className="object-cover"
            priority={index === 0}
          />
        </div>
      ))}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/45 z-[1]" />

      <div className="container max-w-4xl mx-auto px-4 py-20 text-center relative z-10">
        <div
          className={cn(
            "transform transition-all duration-1000 ease-out",
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
          )}
        >
          <div className="mb-8 flex justify-center">
            <Image
              src="/full-logo-light.png"
              alt="Stuzzichiamo Logo"
              width={320}
              height={160}
              priority
            />
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight mb-6 text-balance">
            Ogni momento ha il suo sapore.
          </h1>

          <p className="text-base md:text-lg text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed text-pretty">
            {"Stuzzichiamo \u00e8 un luogo e un\u2019idea. \u00c8 il profumo del caff\u00e8 al mattino, una pausa pranzo che sa di casa, un aperitivo che diventa incontro. Dalla colazione al catering, creiamo momenti che restano."}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-base px-8 h-12"
            >
              <Link href="/servizi">Scopri i servizi</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 text-base px-8 h-12"
            >
              <Link href="/contatti">Richiedi un catering</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Image indicators */}
      <div className="absolute bottom-8 md:bottom-20 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {heroImages.map((_, index) => (
          <button
            key={heroImages[index].src}
            type="button"
            onClick={() => setCurrentImage(index)}
            className={cn(
              "w-2 h-2 rounded-full transition-all duration-300",
              index === currentImage ? "bg-white w-6" : "bg-white/50",
            )}
            aria-label={`Vai all'immagine ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1">
        <ChevronDown size={20} className="text-white/60 animate-bounce" />
      </div>
    </section>
  )
}
