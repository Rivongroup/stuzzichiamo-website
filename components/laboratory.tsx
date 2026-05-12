"use client"

import { useRef } from "react"
import { useInView } from "framer-motion"
import Image from "next/image"
import { cn } from "@/lib/utils"

export default function Laboratory() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section className="py-20 bg-[#322F25] text-white">
      <div ref={ref} className="container max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div
            className={cn(
              "transition-all duration-700 ease-out",
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10",
            )}
          >
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-2xl md:text-3xl font-semibold">Il Laboratorio</h2>
            </div>

            <p className="text-base text-white/80 mb-4">
              Nel nostro laboratorio artigianale, ogni piatto viene preparato con ingredienti freschi e di alta qualità,
              seguendo rigorosamente le normative HACCP per garantire la massima sicurezza alimentare.
            </p>

            <p className="text-base text-white/80 mb-4">
              La nostra squadra di chef esperti lavora quotidianamente per creare ricette innovative che mantengono
              intatti sapori e consistenze anche dopo la rigenerazione.
            </p>

            <p className="text-base text-white/80">
              Ogni lotto di produzione viene sottoposto a controlli di qualità approfonditi, assicurando che solo i
              prodotti migliori raggiungano la tua attività, pronti per essere serviti ai tuoi clienti.
            </p>
          </div>

          <div
            className={cn(
              "relative h-[400px] rounded-lg overflow-hidden transition-all duration-700 ease-out",
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10",
            )}
          >
            <Image src="/laboratory-image.jpg" alt="Chef preparing food in laboratory" fill className="object-cover" />
            {/* Red heart icon in top-left corner of the image */}
            <Image
              src="/heart-icon-background.png" // Using the red heart icon
              alt="Stuzzichiamo heart logo"
              width={50} // Slightly larger for this section
              height={50} // Slightly larger for this section
              className="absolute top-5 left-5 z-10 opacity-90" // Positioned in top-left
            />
          </div>
        </div>
      </div>
    </section>
  )
}
