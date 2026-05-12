"use client"

import { useRef } from "react"
import { useInView } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

export default function AboutPreview() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section className="py-20 bg-background">
      <div ref={ref} className="container max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div
            className={cn(
              "transition-all duration-700 ease-out",
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10",
            )}
          >
            <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
              Stuzzichiamo in breve
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-6 text-balance">
              Un luogo dove ogni momento diventa speciale.
            </h2>
            <p className="text-base text-foreground/70 leading-relaxed mb-4">
              {"Nel nostro punto vendita accogliamo ogni giorno chi ha voglia di fermarsi, assaggiare, condividere. Ma Stuzzichiamo non si ferma qui."}
            </p>
            <p className="text-base text-foreground/70 leading-relaxed mb-8">
              {"Portiamo la nostra cucina fuori dalle mura del locale, trasformando spazi, eventi e occasioni speciali in esperienze da gustare, ovunque."}
            </p>
            <Button
              asChild
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              <Link href="/chi-siamo" className="flex items-center gap-2">
                Scopri chi siamo
                <ArrowRight size={16} />
              </Link>
            </Button>
          </div>

          <div
            className={cn(
              "relative h-[400px] rounded-lg overflow-hidden transition-all duration-700 ease-out",
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10",
            )}
          >
            <Image
              src="/chi-siamo-hero.jpg"
              alt="Interno del locale Stuzzichiamo"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
