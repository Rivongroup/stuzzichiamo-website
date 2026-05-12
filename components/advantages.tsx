"use client"

import { useRef } from "react"
import { useInView } from "framer-motion"
import { ChefHat, Calculator } from "lucide-react" // Removed Award
import Image from "next/image" // Added Image import
import { cn } from "@/lib/utils"

const advantages = [
  {
    icon: ChefHat,
    title: "Zero cucina interna",
    description: "Espandi il tuo menù senza assumere personale aggiuntivo in cucina.",
    isLucide: true,
  },
  {
    icon: Calculator,
    title: "Risparmio totale",
    description: "Risparmi tempo, soldi e stress mentale nella gestione del personale e delle forniture.",
    isLucide: true,
  },
  {
    icon: "/heart-icon-background.png", // Using the heart icon image
    title: "Qualità artigianale",
    description: "Preparazione giornaliera, ingredienti freschi.",
    isLucide: false,
  },
]

export default function Advantages() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section id="vantaggi" className="py-12 bg-white">
      <div ref={ref} className="container max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <p className="text-base md:text-lg text-[#322F25]/80 max-w-3xl mx-auto">
            Siamo un laboratorio artigianale che prepara e consegna piatti pronti per ristoranti, bar e mense aziendali.
            Scopri come semplificare il tuo lavoro:
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className={cn(
                "flex flex-col items-center text-center transition-all duration-700 ease-out",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
                isInView && index === 1 ? "transition-delay-200" : "",
                isInView && index === 2 ? "transition-delay-400" : "",
              )}
            >
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#FFF9EC] mb-4">
                {advantage.isLucide && advantage.icon && typeof advantage.icon !== "string" ? (
                  <advantage.icon size={28} className="text-[#D3363C]" />
                ) : (
                  <Image
                    src={(advantage.icon as string) || "/placeholder.svg"}
                    alt={advantage.title}
                    width={32}
                    height={32}
                    className="opacity-80"
                  />
                )}
              </div>
              <h3 className="text-xl font-semibold text-[#322F25] mb-3">{advantage.title}</h3>
              <p className="text-base text-[#322F25]/80">{advantage.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
