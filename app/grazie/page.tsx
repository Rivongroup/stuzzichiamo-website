"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function GraziePage() {
  const [count, setCount] = useState(8)

  useEffect(() => {
    if (count <= 0) {
      window.location.href = "/"
      return
    }
    const timer = setTimeout(() => setCount((c) => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [count])

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-secondary px-4 text-center">
      <div className="max-w-lg mx-auto flex flex-col items-center gap-6">
        <CheckCircle size={56} className="text-primary" strokeWidth={1.5} />

        <div>
          <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-3 text-balance">
            Grazie per averci scritto!
          </h1>
          <p className="text-base text-foreground/70 leading-relaxed">
            Abbiamo ricevuto il tuo messaggio e ti risponderemo il prima
            possibile. Di solito rispondiamo entro 24 ore.
          </p>
        </div>

        <div className="w-full h-px bg-foreground/10 my-2" />

        <p className="text-sm text-foreground/50">
          Nel frattempo puoi seguirci o contattarci direttamente su WhatsApp.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/">Torna alla Home</Link>
          </Button>
          <Button asChild variant="outline" className="border-foreground/20 text-foreground hover:bg-foreground hover:text-background">
            <a
              href="https://wa.me/393272124658"
              target="_blank"
              rel="noopener noreferrer"
            >
              Scrivici su WhatsApp
            </a>
          </Button>
        </div>

        <p className="text-xs text-foreground/40">
          Verrai reindirizzato alla home tra {count} secondi...
        </p>
      </div>
    </section>
  )
}
