"use client"

import { useRef } from "react"
import { useInView } from "framer-motion"
import { cn } from "@/lib/utils"

const steps = [
  {
    number: "1",
    title: "Scegli i piatti",
    description: "Seleziona dal nostro catalogo",
  },
  {
    number: "2",
    title: "Consegna giornaliera",
    description: "Direttamente al tuo locale",
  },
  {
    number: "3",
    title: "Rigenera e impiatta",
    description: "Pronti in soli 3 minuti",
  },
  {
    number: "4",
    title: "Fatturazione semplice",
    description: "Termini di pagamento flessibili",
  },
]

export default function HowItWorks() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section className="py-20 bg-white">
      <div ref={ref} className="container max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold text-[#322F25] text-center mb-12">Come Funziona</h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute top-12 left-0 right-0 h-1 bg-[#D3363C]/20 hidden md:block"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {steps.map((step, index) => (
              <div
                key={index}
                className={cn(
                  "flex flex-col items-center text-center transition-all duration-700 ease-out",
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
                  isInView && index === 1 ? "transition-delay-200" : "",
                  isInView && index === 2 ? "transition-delay-400" : "",
                  isInView && index === 3 ? "transition-delay-600" : "",
                )}
              >
                <div className="w-20 h-20 flex items-center justify-center rounded-full bg-[#D3363C] text-white text-2xl font-bold mb-6 relative z-10">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-[#322F25] mb-2">{step.title}</h3>
                <p className="text-sm text-[#322F25]/80">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center text-[#322F25]/70 text-base">Pre-ordine 48 h</div>
      </div>
    </section>
  )
}
