import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Servizi",
  description:
    "Scopri tutti i servizi di Stuzzichiamo: punto vendita con colazioni, pranzi e aperitivi, catering esterni e organizzazione eventi privati.",
}

const services = [
  {
    image: "/punto-vendita.jpg",
    title: "Punto Vendita",
    description:
      "Colazioni, pranzi e aperitivi nel nostro locale. Un ambiente accogliente dove fermarsi, assaggiare e condividere i ritmi della giornata.",
    href: "/servizi/punto-vendita",
  },
  {
    image: "/catering-esterno.jpg",
    title: "Catering Esterni",
    description:
      "Portiamo la nostra cucina ovunque. Dalla preparazione delle pietanze al servizio completo, ci adattiamo a qualsiasi location.",
    href: "/servizi/catering",
  },
  {
    image: "/eventi-privati.jpg",
    title: "Eventi Privati",
    description:
      "Feste, cerimonie e occasioni speciali curate in ogni dettaglio. Diciottesimi, compleanni, battesimi e eventi su misura.",
    href: "/servizi/eventi-privati",
  },
]

export default function ServiziPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            I nostri servizi
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-6 text-balance">
            Cosa possiamo fare per te
          </h1>
          <p className="text-base text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Dal nostro punto vendita al tuo evento speciale: scopri come
            Stuzzichiamo può accompagnare i tuoi momenti più importanti.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="py-20 bg-background">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="flex flex-col gap-16">
            {services.map((service, index) => (
              <Link
                key={service.href}
                href={service.href}
                className="group grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
              >
                <div
                  className={`relative h-[350px] rounded-lg overflow-hidden ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-base text-foreground/70 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <span className="flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all">
                    Scopri di più
                    <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
