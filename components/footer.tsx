import Link from "next/link"
import Image from "next/image"
import { Phone, MapPin, Mail } from "lucide-react"

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/chi-siamo", label: "Chi Siamo" },
  { href: "/servizi", label: "Servizi" },
  { href: "/progetti", label: "Progetti" },
  { href: "/contatti", label: "Contatti" },
]

const serviceLinks = [
  { href: "/servizi/punto-vendita", label: "Punto Vendita" },
  { href: "/servizi/catering", label: "Catering" },
  { href: "/servizi/eventi-privati", label: "Eventi Privati" },
]

export default function Footer() {
  return (
    <footer className="bg-[#322F25] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="flex flex-col">
            <Image
              src="/full-logo-light.png"
              alt="Stuzzichiamo"
              width={160}
              height={80}
              className="mb-4"
            />
            <p className="text-white/70 text-sm leading-relaxed">
              Ogni momento ha il suo sapore. Dalla colazione al catering, creiamo momenti che restano.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white/90">
              Link rapidi
            </h3>
            <nav className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white/90">
              Servizi
            </h3>
            <nav className="flex flex-col gap-2">
              {serviceLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white/90">
              Contatti
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/393272124658"
                className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors"
              >
                <Phone size={14} />
                <span>+39 327 212 4658</span>
              </a>
              <a
                href="mailto:info@stuzzichiamo.it"
                className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors"
              >
                <Mail size={14} />
                <span>info@stuzzichiamo.it</span>
              </a>
              <div className="flex items-start gap-2 text-white/60 text-sm">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>Viale Monastir, 36, 09122 Cagliari CA</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            &copy; {new Date().getFullYear()} Stuzzichiamo. Tutti i diritti riservati.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-white/40 hover:text-white/70 text-xs transition-colors">
              Privacy Policy
            </Link>
            <Link href="/cookie" className="text-white/40 hover:text-white/70 text-xs transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
