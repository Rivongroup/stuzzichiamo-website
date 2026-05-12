"use client"

import { useRef } from "react"
import { useInView } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone, MapPin, Mail, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

export default function QuickContacts() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section className="py-20 bg-background">
      <div ref={ref} className="container max-w-4xl mx-auto px-4 text-center">
        <div
          className={cn(
            "transition-all duration-700 ease-out",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Contatti
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
            Parliamone insieme
          </h2>
          <p className="text-base text-foreground/70 mb-10 max-w-xl mx-auto leading-relaxed">
            {"Hai un\u2019idea, un evento da organizzare o semplicemente vuoi saperne di pi\u00f9? Siamo qui per te."}
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-6 mb-10">
            <a
              href="https://wa.me/393272124658"
              className="flex items-center justify-center gap-2 text-foreground/70 hover:text-primary transition-colors text-sm"
            >
              <Phone size={16} />
              <span>+39 327 212 4658</span>
            </a>
            <a
              href="mailto:info@stuzzichiamo.it"
              className="flex items-center justify-center gap-2 text-foreground/70 hover:text-primary transition-colors text-sm"
            >
              <Mail size={16} />
              <span>info@stuzzichiamo.it</span>
            </a>
            <span className="flex items-center justify-center gap-2 text-foreground/70 text-sm">
              <MapPin size={16} />
              <span>Viale Monastir, 36, Cagliari</span>
            </span>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button
              asChild
              className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-8"
            >
              <Link href="/contatti" className="flex items-center gap-2">
                Richiedi un preventivo
                <ArrowRight size={16} />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-foreground/20 text-foreground hover:bg-foreground hover:text-background h-12 px-8 bg-transparent"
            >
              <a
                href="https://wa.me/393272124658"
                target="_blank"
                rel="noopener noreferrer"
              >
                Scrivici su WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
