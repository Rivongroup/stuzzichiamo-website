import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Heart, Eye, Sparkles } from "lucide-react"

export const metadata: Metadata = {
  title: "Chi Siamo",
  description:
    "Stuzzichiamo nasce dalla passione per il cibo come gesto di convivialità. Scopri la nostra storia, filosofia e il nostro modo di lavorare.",
}

const values = [
  {
    icon: Eye,
    title: "Attenzione al dettaglio",
    description:
      "Ogni piatto, ogni allestimento, ogni momento viene curato con la massima attenzione perché nulla sia lasciato al caso.",
  },
  {
    icon: Sparkles,
    title: "Flessibilità",
    description:
      "Ci adattiamo alle esigenze di ogni cliente e di ogni contesto, costruendo esperienze su misura.",
  },
  {
    icon: Heart,
    title: "Cura dell'esperienza",
    description:
      "Non ci limitiamo a preparare cibo: creiamo momenti che le persone ricordano e condividono.",
  },
]

export default function ChiSiamoPage() {
  return (
    <>
      {/* Hero section */}
      <section className="relative pt-32 pb-20 bg-secondary">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
                Chi Siamo
              </p>
              <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-6 text-balance">
                Una cucina che si muove, un&apos;idea che si adatta.
              </h1>
              <p className="text-base text-foreground/70 leading-relaxed mb-4">
                Stuzzichiamo nasce dalla passione per il cibo come gesto di
                convivialità. Nel nostro punto vendita aperto al pubblico
                proponiamo colazioni, pranzi e aperitivi pensati per accompagnare
                i ritmi della giornata, con attenzione alle materie prime e alla
                semplicità fatta bene.
              </p>
              <p className="text-base text-foreground/70 leading-relaxed">
                Accanto all&apos;attività quotidiana, sviluppiamo progetti di catering
                su misura, occupandoci di ogni fase: dalla preparazione delle
                pietanze al noleggio delle attrezzature necessarie per realizzare
                il servizio in qualsiasi location.
              </p>
            </div>

            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <Image
                src="/chi-siamo-hero.jpg"
                alt="Interno del locale Stuzzichiamo"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values section */}
      <section className="py-20 bg-background">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
              Il nostro modo di lavorare
            </h2>
            <p className="text-base text-foreground/70 max-w-2xl mx-auto leading-relaxed">
              Perché ogni evento merita di essere vissuto senza pensieri.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {values.map((value) => (
              <div key={value.title} className="flex flex-col items-center text-center">
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-secondary mb-5">
                  <value.icon size={24} className="text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Spaces section */}
      <section className="py-20 bg-[#322F25] text-white">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <Image
                src="/team.jpg"
                alt="Il team di Stuzzichiamo al lavoro"
                fill
                className="object-cover"
              />
            </div>

            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">
                Spazi e persone
              </h2>
              <p className="text-base text-white/75 leading-relaxed mb-4">
                Che si tratti di una festa privata, di un evento speciale o di
                un&apos;occasione da celebrare, portiamo con noi organizzazione,
                gusto e cura dei dettagli.
              </p>
              <p className="text-base text-white/75 leading-relaxed mb-8">
                Il nostro team lavora con passione e dedizione, dalla cucina
                all&apos;allestimento, per garantire che ogni esperienza sia
                autentica e memorabile.
              </p>
              <Button
                asChild
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Link href="/servizi" className="flex items-center gap-2">
                  Scopri i nostri servizi
                  <ArrowRight size={16} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
