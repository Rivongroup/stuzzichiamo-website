import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react"

export default function ContattiPage() {

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Contatti
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-6 text-balance">
            Parliamone insieme
          </h1>
          <p className="text-base text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Hai un&apos;idea, un evento da organizzare o semplicemente vuoi
            saperne di più? Compila il form o contattaci direttamente.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-20 bg-background">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <h2 className="text-xl font-semibold text-foreground mb-6">
                Richiedi un preventivo
              </h2>

              <div className="bg-secondary rounded-lg p-6 md:p-8">
                <form
                  action="https://formsubmit.co/stuzzichiamo84@gmail.com"
                  method="POST"
                  className="flex flex-col gap-5"
                >
                  {/* FormSubmit config */}
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_next" value="https://stuzzichiamo.it/grazie" />
                  <input type="text" name="_honey" className="hidden" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="nome">Nome e Cognome</Label>
                      <Input
                        id="nome"
                        name="Nome e Cognome"
                        required
                        className="bg-background border-foreground/10"
                        placeholder="Il tuo nome"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="telefono">Telefono</Label>
                      <Input
                        id="telefono"
                        name="Telefono"
                        type="tel"
                        required
                        className="bg-background border-foreground/10"
                        placeholder="+39 ..."
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="bg-background border-foreground/10"
                      placeholder="la-tua@email.it"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="messaggio">Messaggio</Label>
                    <textarea
                      id="messaggio"
                      name="Messaggio"
                      required
                      rows={5}
                      className="w-full rounded-md border border-foreground/10 bg-background px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="Raccontaci il tuo progetto o la tua richiesta..."
                    />
                  </div>

                  <Button
                    type="submit"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 w-full md:w-auto md:px-10 self-start"
                  >
                    Invia richiesta
                  </Button>

                  <p className="text-xs text-foreground/50">
                    Cliccando su &quot;Invia richiesta&quot; accetti la nostra{" "}
                    <a href="/privacy" className="underline hover:text-primary">
                      Privacy Policy
                    </a>
                  </p>
                </form>
              </div>
            </div>

            {/* Sidebar info */}
            <div className="lg:col-span-2">
              <h2 className="text-xl font-semibold text-foreground mb-6">
                Contatti diretti
              </h2>

              <div className="flex flex-col gap-6 mb-10">
                <a
                  href="https://wa.me/393272124658"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                >
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-secondary shrink-0">
                    <Phone size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                      +39 327 212 4658
                    </p>
                    <p className="text-xs text-foreground/50">
                      Chiamaci o scrivici su WhatsApp
                    </p>
                  </div>
                </a>

                <a href="mailto:info@stuzzichiamo.it" className="flex items-start gap-3 group">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-secondary shrink-0">
                    <Mail size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                      info@stuzzichiamo.it
                    </p>
                    <p className="text-xs text-foreground/50">
                      Scrivici per informazioni
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-secondary shrink-0">
                    <MapPin size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Viale Monastir, 36
                    </p>
                    <p className="text-xs text-foreground/50">
                      09122 Cagliari CA, Italy
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <Button
                asChild
                className="w-full bg-[#25D366] hover:bg-[#25D366]/90 text-white h-12"
              >
                <a
                  href="https://wa.me/393272124658"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <MessageCircle size={18} />
                  Scrivici su WhatsApp
                </a>
              </Button>

              {/* Map embed */}
              <div className="mt-8 rounded-lg overflow-hidden h-[220px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3118.5!2d9.11!3d39.22!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDEzJzEyLjAiTiA5wrAwNic0Mi4wIkU!5e0!3m2!1sit!2sit!4v1700000000000!5m2!1sit!2sit"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Posizione Stuzzichiamo su Google Maps"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
