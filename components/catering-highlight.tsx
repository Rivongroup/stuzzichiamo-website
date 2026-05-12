"use client"

import { useRef } from "react"
import { useInView } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

export default function CateringHighlight() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section className="py-20 bg-[#322F25] text-white overflow-hidden">
      <div ref={ref} className="container max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div
            className={cn(
              "relative h-[400px] rounded-lg overflow-hidden order-2 lg:order-1 transition-all duration-700 ease-out",
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10",
            )}
          >
            <Image
              src="/catering-esterno.jpg"
              alt="Servizio catering in location esterna"
              fill
              className="object-cover"
            />
          </div>

          <div
            className={cn(
              "order-1 lg:order-2 transition-all duration-700 ease-out",
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10",
            )}
          >
            <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
              Catering ovunque
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6 text-balance">
              Stuzzichiamo arriva dove c&apos;è qualcosa da festeggiare.
            </h2>
            <p className="text-base text-white/75 leading-relaxed mb-4">
              {"Ogni catering \u00e8 un progetto unico. Partiamo dall\u2019ascolto, immaginiamo l\u2019atmosfera, costruiamo un\u2019esperienza coerente con il luogo e con le persone che lo vivranno."}
            </p>
            <p className="text-base text-white/75 leading-relaxed mb-8">
              {"Il risultato \u00e8 un servizio flessibile, curato e pensato per adattarsi a contesti diversi, senza rinunciare alla qualit\u00e0 e allo stile che ci contraddistinguono."}
            </p>
            <Button
              asChild
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Link href="/contatti" className="flex items-center gap-2">
                Richiedi un preventivo
                <ArrowRight size={16} />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
