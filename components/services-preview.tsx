"use client"

import { useRef } from "react"
import { useInView } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const services = [
  {
    image: "/punto-vendita.jpg",
    title: "Punto Vendita",
    description: "Colazioni, pranzi e aperitivi in un ambiente accogliente e curato.",
    href: "/servizi/punto-vendita",
  },
  {
    image: "/catering-esterno.jpg",
    title: "Catering",
    description: "Portiamo la nostra cucina ovunque, con un servizio completo e su misura.",
    href: "/servizi/catering",
  },
  {
    image: "/eventi-privati.jpg",
    title: "Eventi Privati",
    description: "Feste, cerimonie e occasioni speciali curate in ogni dettaglio.",
    href: "/servizi/eventi-privati",
  },
]

export default function ServicesPreview() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section className="py-20 bg-secondary">
      <div ref={ref} className="container max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            I nostri servizi
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-secondary-foreground">
            Cosa possiamo fare per te
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Link
              key={service.href}
              href={service.href}
              className={cn(
                "group bg-background rounded-lg overflow-hidden shadow-sm transition-all duration-700 ease-out hover:shadow-lg hover:-translate-y-1",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
              )}
              style={{
                transitionDelay: isInView ? `${index * 150}ms` : "0ms",
              }}
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-foreground/70 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <span className="flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                  Scopri di più
                  <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
