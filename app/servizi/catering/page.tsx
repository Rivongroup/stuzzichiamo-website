import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Search, PenTool, ChefHat, CheckCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Catering Esterni",
  description:
    "Servizio catering completo di Stuzzichiamo: preparazione pietanze, allestimento, noleggio attrezzature. Portiamo la nostra cucina ovunque.",
}

const offerings = [
  "Preparazione delle pietanze",
  "Servizio completo in location",
  "Adattabilità a qualsiasi spazio",
]

const process = [
  {
    icon: Search,
    title: "Sopralluogo",
    description:
      "Visitiamo la location per comprendere lo spazio, le possibilità e le esigenze specifiche dell'evento.",
  },
  {
    icon: PenTool,
    title: "Progettazione",
    description:
      "Costruiamo insieme il menu, l'allestimento e ogni dettaglio del servizio, su misura per te.",
  },
  {
    icon: ChefHat,
    title: "Realizzazione",
    description:
      "Dalla cucina all'evento: ci occupiamo di tutto noi, con qualità artigianale e precisione organizzativa.",
  },
]

export default function CateringPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-secondary">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
                Catering Esterni
              </p>
              <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-6 text-balance">
                Portiamo Stuzzichiamo dove serve.
              </h1>
              <p className="text-base text-foreground/70 leading-relaxed mb-4">
                Ogni catering è un progetto unico. Partiamo dall&apos;ascolto,
                immaginiamo l&apos;atmosfera, costruiamo un&apos;esperienza coerente
                con il luogo e con le persone che lo vivranno.
              </p>
              <p className="text-base text-foreground/70 leading-relaxed">
                Il risultato è un servizio flessibile, curato e pensato per
                adattarsi a contesti diversi, senza rinunciare alla qualità e
                allo stile che ci contraddistinguono.
              </p>
            </div>

            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <Image
                src="/catering-esterno.jpg"
                alt="Servizio catering Stuzzichiamo in location esterna"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section className="py-20 bg-background">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-6">
                Cosa offriamo
              </h2>
              <p className="text-base text-foreground/70 leading-relaxed mb-8">
                Ci occupiamo di ogni aspetto del catering: dalla cucina alla
                logistica, dalla preparazione all&apos;allestimento finale.
              </p>
              <ul className="flex flex-col gap-4">
                {offerings.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle
                      size={20}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span className="text-base text-foreground/80">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative h-[350px] rounded-lg overflow-hidden">
              <Image
                src="/gallery-1.jpg"
                alt="Dettaglio allestimento catering"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="py-20 bg-secondary">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
              Come lavoriamo
            </h2>
            <p className="text-base text-foreground/70 max-w-xl mx-auto leading-relaxed">
              Tre fasi per trasformare la tua idea in un&apos;esperienza
              completa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {process.map((step, index) => (
              <div key={step.title} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-primary text-primary-foreground text-lg font-bold mb-5">
                  {index + 1}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#322F25] text-white">
        <div className="container max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4 text-balance">
            Stuzzichiamo arriva dove c&apos;è qualcosa da festeggiare.
          </h2>
          <p className="text-base text-white/75 leading-relaxed mb-8 max-w-xl mx-auto">
            Raccontaci il tuo progetto e insieme costruiremo l&apos;esperienza
            perfetta per la tua occasione.
          </p>
          <Button
            asChild
            className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-8"
          >
            <Link href="/contatti" className="flex items-center gap-2">
              Richiedi un preventivo
              <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
