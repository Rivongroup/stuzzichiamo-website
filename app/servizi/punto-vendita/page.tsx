import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Coffee, UtensilsCrossed, Wine } from "lucide-react"

export const metadata: Metadata = {
  title: "Punto Vendita",
  description:
    "Il punto vendita Stuzzichiamo a Cagliari: colazioni, pranzi e aperitivi in un ambiente accogliente. Fermarsi, assaggiare, condividere.",
}

const moments = [
  {
    icon: Coffee,
    title: "Colazione",
    description:
      "Inizia la giornata con il profumo del caffè appena fatto, cornetti artigianali e dolci freschi dal nostro laboratorio.",
    image: "/colazione.jpg",
  },
  {
    icon: UtensilsCrossed,
    title: "Pranzo",
    description:
      "Una pausa pranzo che sa di casa: piatti preparati ogni giorno con ingredienti freschi, per chi ha poco tempo ma non vuole rinunciare al gusto.",
    image: "/pranzo.jpg",
  },
  {
    icon: Wine,
    title: "Aperitivo",
    description:
      "Il momento dell'incontro: stuzzichini, taglieri e piccoli assaggi accompagnati da buon bere, per chiudere la giornata con leggerezza.",
    image: "/aperitivo.jpg",
  },
]

export default function PuntoVenditaPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-secondary">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
                Punto Vendita
              </p>
              <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-6 text-balance">
                Un luogo dove fermarsi, assaggiare, condividere.
              </h1>
              <p className="text-base text-foreground/70 leading-relaxed mb-4">
                Nel nostro punto vendita accogliamo ogni giorno chi ha voglia di
                prendersi una pausa. Dalla colazione all&apos;aperitivo, ogni
                momento è pensato per accompagnare i ritmi della tua giornata.
              </p>
              <p className="text-base text-foreground/70 leading-relaxed">
                Ingredienti freschi, preparazioni artigianali e un&apos;atmosfera
                calda e accogliente: questo è il nostro modo di stare insieme.
              </p>
            </div>

            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <Image
                src="/punto-vendita.jpg"
                alt="Interno del punto vendita Stuzzichiamo"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Moments of the day */}
      <section className="py-20 bg-background">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
              I momenti della giornata
            </h2>
            <p className="text-base text-foreground/70 max-w-xl mx-auto leading-relaxed">
              Ogni ora ha il suo sapore. Scopri come ti accompagniamo
              dalla mattina alla sera.
            </p>
          </div>

          <div className="flex flex-col gap-16">
            {moments.map((moment, index) => (
              <div
                key={moment.title}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
              >
                <div
                  className={`relative h-[320px] rounded-lg overflow-hidden ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={moment.image || "/placeholder.svg"}
                    alt={moment.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-secondary">
                      <moment.icon size={20} className="text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {moment.title}
                    </h3>
                  </div>
                  <p className="text-base text-foreground/70 leading-relaxed">
                    {moment.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Atmosphere CTA */}
      <section className="py-20 bg-[#322F25] text-white">
        <div className="container max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
            Vieni a trovarci
          </h2>
          <p className="text-base text-white/75 leading-relaxed mb-8 max-w-xl mx-auto">
            Ti aspettiamo in Viale Monastir 36, Cagliari. Un ambiente caldo e
            accogliente dove ogni visita diventa un piccolo momento di piacere.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-8"
            >
              <Link href="/contatti" className="flex items-center gap-2">
                Contattaci
                <ArrowRight size={16} />
              </Link>
            </Button>
            <Button
              asChild
              className="bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 h-12 px-8"
            >
              <a
                href="https://maps.google.com/?q=Viale+Monastir+36+Cagliari"
                target="_blank"
                rel="noopener noreferrer"
              >
                Indicazioni stradali
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
