import Image from "next/image"

const photos = [
  { src: "/gallery-1.jpg", alt: "Antipasto artigianale su tavola in legno" },
  { src: "/gallery-2.jpg", alt: "Allestimento catering all'aperto al tramonto" },
  { src: "/gallery-3.jpg", alt: "Dessert gourmet con frutti di bosco" },
  { src: "/gallery-4.jpg", alt: "Aperitivo conviviale al banco" },
  { src: "/gallery-5.jpg", alt: "Interni del locale Stuzzichiamo" },
  { src: "/gallery-6.jpg", alt: "Finger food e dolci per evento" },
  { src: "/hero-1.jpg", alt: "Aperitivo con piatti e convivialità" },
  { src: "/hero-2.jpg", alt: "Buffet catering in location esterna" },
  { src: "/eventi-privati.jpg", alt: "Tavola imbandita per festa privata" },
]

export default function ProgettiPage() {
  return (
    <section className="pt-28 pb-20 bg-background">
      <div className="container max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {photos.map((photo) => (
            <div key={photo.src} className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src={photo.src || "/placeholder.svg"}
                alt={photo.alt}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
