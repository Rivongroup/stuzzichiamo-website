"use client"

import { useRef } from "react"
import { useInView } from "framer-motion"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const productLines = [
  {
    image: "/snack-pasti-veloci.jpg",
    title: "Bar",
    description: "Panini, schiacciate e insalatone pronte per colazioni e pranzi lampo.",
  },
  {
    image: "/linea-chef-dish-pronta.jpg",
    title: "Linea Chef and Dish Pronta",
    description: "Primi, secondi e contorni artigianali da rigenerare e servire.",
  },
  {
    image: "/linea-chef-pronta.jpg",
    title: "Gourmet Freddi per Eventi",
    description: "Antipasti di mare, piatti freddi e dolci monoporzione per eventi e buffet.",
  },
]

export default function ProductLines() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section className="py-20 bg-[#FFF9EC] relative overflow-hidden">
      {/* Background Heart Icon */}
      <div className="absolute inset-0 flex items-center justify-center z-0">
        <Image
          src="/heart-icon-background.png"
          alt="Heart background icon"
          width={800}
          height={800}
          className="opacity-5 rotate-[15deg] scale-150"
        />
      </div>

      <div ref={ref} className="container max-w-6xl mx-auto px-4 relative z-10">
        <h2 className="text-2xl md:text-3xl font-semibold text-[#322F25] text-center mb-12">
          Le nostre linee di prodotto
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {productLines.map((product, index) => (
            <div
              key={index}
              className={cn(
                "bg-white rounded-lg overflow-hidden shadow-md transition-all duration-700 ease-out hover:shadow-lg hover:scale-[1.02]",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
                isInView && index === 1 ? "transition-delay-200" : "",
                isInView && index === 2 ? "transition-delay-400" : "",
              )}
            >
              <div className="relative h-60 w-full">
                <Image src={product.image || "/placeholder.svg"} alt={product.title} fill className="object-cover" />
                {/* Red heart icon in top-left corner */}
                <Image
                  src="/heart-icon-background.png"
                  alt="Stuzzichiamo heart logo"
                  width={40}
                  height={40}
                  className="absolute top-4 left-4 z-10 opacity-90" // Changed from bottom-4 to top-4
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#322F25] mb-3">{product.title}</h3>
                <p className="text-base text-[#322F25]/80 mb-6">{product.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button
            variant="outline"
            className="border-[#D3363C] text-[#D3363C] hover:bg-[#D3363C] hover:text-white text-base px-8 py-3"
          >
            Scarica menu (PDF)
          </Button>
        </div>
      </div>
    </section>
  )
}
