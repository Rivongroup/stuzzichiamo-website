import Hero from "@/components/hero"
import AboutPreview from "@/components/about-preview"
import ServicesPreview from "@/components/services-preview"
import CateringHighlight from "@/components/catering-highlight"
import QuickContacts from "@/components/quick-contacts"

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesPreview />
      <CateringHighlight />
      <QuickContacts />
    </>
  )
}
