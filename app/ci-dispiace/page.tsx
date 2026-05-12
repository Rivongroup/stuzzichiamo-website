import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Gift, MessageCircle } from "lucide-react"

export default function CiDispiace() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background pt-32 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg w-full space-y-8 text-center">
        <div>
          <Image
            src="/stuzzichiamo-logo-bar.png"
            alt="Stuzzichiamo Logo"
            width={300}
            height={120}
            className="mx-auto"
          />
        </div>

        <div className="space-y-4">
          <h1 className="text-2xl md:text-3xl font-semibold text-[#322F25]">Ci dispiace per la tua esperienza.</h1>
          <p className="text-base text-[#322F25]/80 max-w-md mx-auto">
            La tua opinione è fondamentale per noi. Speriamo di avere un&apos;altra occasione per rimediare.
          </p>
        </div>

        <div className="bg-[#FFF9EC] rounded-lg p-6 border border-[#322F25]/10 shadow-sm">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Gift size={20} className="text-[#D3363C]" />
            <h3 className="text-lg font-medium text-[#322F25]">Un omaggio per te</h3>
          </div>

          <div className="relative h-48 w-full rounded-lg overflow-hidden mb-4">
            <Image src="/gourmet-freddi-dessert.jpg" alt="Dolce della casa" fill className="object-cover" />
          </div>

          <p className="text-sm text-[#322F25]/80 mb-2">
            Per scusarci, vorremmo offrirti un <strong>dolce a tua scelta</strong> o un <strong>amaro</strong> durante
            la tua prossima visita.
          </p>

          <p className="text-xs text-[#322F25]/60">Mostra questa pagina alla cassa per ricevere il tuo omaggio.</p>
        </div>

        <Button asChild className="w-full bg-[#25D366] hover:bg-[#25D366]/90 text-white py-3 text-base">
          <a
            href="https://wa.me/393272124658"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2"
          >
            <MessageCircle size={18} />
            Raccontaci cosa è successo su WhatsApp
          </a>
        </Button>

        <div className="space-y-4">
          <Link href="/" className="block font-medium text-sm text-[#D3363C] hover:text-[#D3363C]/80 underline">
            Torna al sito
          </Link>

          <div className="text-sm text-gray-500">
            Powered by{" "}
            <a
              href="https://www.beknownweb.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#FF9E2A", fontFamily: "Poppins, sans-serif" }}
              className="font-medium hover:underline"
            >
              Beknown
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
