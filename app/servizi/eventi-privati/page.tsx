import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Cake, Heart, Sparkles } from "lucide-react"

export const metadata: Metadata = {
  title: "Eventi Privati",
  description:
    "Stuzzichiamo organizza eventi privati su misura: feste di compleanno, diciottesimi, battesimi, cresime e cerimonie. Cura dei dettagli e esperienza personalizzata.",
}

const eventTypes = [
  {
    icon: Cake,
    title: "Feste",
    items: ["Diciottesimi", "Compleanni", "Pensionamenti", "Lauree"],
  },
  {
    icon: Heart,
    title: "Ricorrenze",
    items: ["Battesimi", "Cresime", "Cerimonie", "Anniversari"],
  },
  {
    icon: Sparkles,
    title: "Eventi su misura",
    items: [
      "Cene aziendali",
      "Inaugurazioni",
      "Feste a tema",
      "Occasioni speciali",
    ],
  },
]

export default function EventiPrivatiPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-secondary">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
                Eventi Privati
              </p>
              <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-6 text-balance">
                Ogni occasione merita di essere speciale.
              </h1>
              <p className="text-base text-foreground/70 leading-relaxed mb-4">
                Che si tratti di una festa privata, di un evento speciale o di
                un&apos;occasione da celebrare, portiamo con noi organizzazione,
                gusto e cura dei dettagli.
              </p>
              <p className="text-base text-foreground/70 leading-relaxed">
                Creiamo esperienze personalizzate, occupandoci di tutto:
                dall&apos;idea al piatto, dall&apos;allestimento al servizio.
              </p>
            </div>

            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <Image
                src="/eventi-privati.jpg"
                alt="Evento privato organizzato da Stuzzichiamo"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Event types */}
      <section className="py-20 bg-background">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
              Tipologie di eventi
            </h2>
            <p className="text-base text-foreground/70 max-w-xl mx-auto leading-relaxed">
              Ogni evento è diverso. Noi ci adattiamo alle tue esigenze per
              creare qualcosa di unico.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {eventTypes.map((type) => (
              <div
                key={type.title}
                className="bg-secondary rounded-lg p-8 text-center"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-background mx-auto mb-5">
                  <type.icon size={24} className="text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  {type.title}
                </h3>
                <ul className="flex flex-col gap-2">
                  {type.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-foreground/70"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personalized experience */}
      <section className="py-20 bg-secondary">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[350px] rounded-lg overflow-hidden">
              <Image
                src="/gallery-2.jpg"
                alt="Tavolo allestito per evento privato"
                fill
                className="object-cover"
              />
            </div>

            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-6">
                Esperienza personalizzata
              </h2>
              <p className="text-base text-foreground/70 leading-relaxed mb-4">
                Non esistono eventi uguali. Per questo ascoltiamo le tue idee,
                comprendiamo i tuoi desideri e costruiamo un&apos;esperienza che
                rispecchia chi sei e cosa vuoi celebrare.
              </p>
              <p className="text-base text-foreground/70 leading-relaxed mb-4">
                Dal menu alla decorazione, dal servizio alla logistica: ogni
                dettaglio è pensato per farti vivere il tuo evento senza
                pensieri.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#322F25] text-white">
        <div className="container max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
            Raccontaci il tuo evento
          </h2>
          <p className="text-base text-white/75 leading-relaxed mb-8 max-w-xl mx-auto">
            Compila il form o scrivici su WhatsApp: saremo felici di ascoltare
            la tua idea e trasformarla in realtà.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
              className="bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 h-12 px-8"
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
      </section>
    </>
  )
}
