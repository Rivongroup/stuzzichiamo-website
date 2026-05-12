import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function ContactForm() {
  return (
    <section id="contatti" className="py-20 bg-white">
      <div className="container max-w-3xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold text-[#322F25] text-center mb-4">
          Richiedi un preventivo
        </h2>
        <p className="text-base text-[#322F25]/80 text-center mb-10">
          Compila il form per ricevere un listino personalizzato o prenotare una
          degustazione
        </p>

        <div className="bg-[#FFF9EC] rounded-lg p-6 md:p-10 shadow-md">
          <form
            action="https://formsubmit.co/stuzzichiamo84@gmail.com"
            method="POST"
            className="space-y-6"
          >
            {/* FormSubmit config */}
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_next" value="https://stuzzichiamo.it/grazie" />
            <input type="text" name="_honey" className="hidden" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="nomeECognome">Nome e Cognome</Label>
                <Input
                  id="nomeECognome"
                  name="Nome e Cognome"
                  required
                  className="bg-white border-[#322F25]/20"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="bg-white border-[#322F25]/20"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="telefono">Telefono</Label>
              <Input
                id="telefono"
                name="Telefono"
                type="tel"
                required
                className="bg-white border-[#322F25]/20"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="messaggio">Messaggio</Label>
              <textarea
                id="messaggio"
                name="Messaggio"
                rows={4}
                required
                className="w-full rounded-md border border-[#322F25]/20 bg-white px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#D3363C]/40"
                placeholder="Raccontaci la tua richiesta..."
              />
            </div>

            <div className="flex flex-col md:flex-row gap-4 pt-4">
              <Button
                type="submit"
                className="bg-[#D3363C] hover:bg-[#D3363C]/90 text-white"
              >
                Invia richiesta
              </Button>

              <Button
                type="button"
                variant="outline"
                className="border-[#322F25] text-[#322F25] hover:bg-[#322F25] hover:text-white"
                asChild
              >
                <a
                  href="https://wa.me/393272124658"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contatta su WhatsApp
                </a>
              </Button>
            </div>

            <p className="text-xs text-[#322F25]/60 pt-2">
              Cliccando su &quot;Invia richiesta&quot; accetti la nostra{" "}
              <a href="/privacy" className="underline hover:text-[#D3363C]">
                Privacy Policy
              </a>
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
