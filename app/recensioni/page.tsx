import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button" // Using shadcn Button for consistency, can be styled

export default function RecensioniPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background pt-32 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 text-center">
        <div>
          <Image
            src="/stuzzichiamo-logo-bar.png"
            alt="Stuzzichiamo Logo"
            width={300}
            height={120}
            className="mx-auto"
          />
        </div>

        <h2 className="mt-6 text-2xl font-semibold text-[#322F25]">
          Com&apos;è andata la tua esperienza da Stuzzichiamo?
        </h2>

        <div className="mt-8 space-y-4">
          <Button asChild className="w-full bg-[#D3363C] text-white hover:bg-[#D3363C]/90 py-3 text-base">
            <Link
              href="https://www.google.com/search?client=safari&sca_esv=8ffc4cc3ad7d481a&rls=en&sxsrf=AE3TifNVDKAe3NfC0nhFg-y2NkvCIJmvOw:1750148958488&si=AMgyJEtREmoPL4P1I5IDCfuA8gybfVI2d5Uj7QMwYCZHKDZ-E-C-QwquQXf84uMcI4BIQzjljoWsM1SUukryCYHSFdDo94twU6J0IM96Eb2aflkVvQF4kPvi2alNtxBXbmGbnpRU26NW3xHdz2ZiMn7x2cV9MCGXpg%3D%3D&q=Stuzzichiamo+Caf%C3%A8+Reviews&sa=X&ved=2ahUKEwiE6-X3hPiNAxUqWEEAHTnOJxQQ0bkNegQINhAD&biw=1802&bih=973&dpr=1&dlnr=1&sei=YSdRaNyFMNrPhbIPg6qIgAc#lrd=0x12e7378b6cc411b7:0x2fe39ff1bde742c4,3,,,"
              target="_blank"
              rel="noopener noreferrer"
            >
              È andata benissimo!
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="w-full bg-stone-100 border-stone-300 text-[#322F25] hover:bg-stone-200 py-3 text-base"
          >
            <Link href="/ci-dispiace">C&apos;è qualcosa da migliorare</Link>
          </Button>
        </div>

        <p className="mt-6 text-sm text-gray-600">Ogni feedback ci aiuta a migliorare—grazie!</p>

        <div className="mt-6">
          <Link href="/" className="font-medium text-sm text-[#D3363C] hover:text-[#D3363C]/80 underline">
            Torna al sito
          </Link>
        </div>

        <div className="mt-10 text-sm text-gray-500">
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
  )
}
