"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Phone, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/chi-siamo", label: "Chi Siamo" },
  { href: "/servizi", label: "Servizi" },
  { href: "/progetti", label: "Progetti" },
  { href: "/contatti", label: "Contatti" },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  // Only use transparent background on homepage at the top
  const isHomepage = pathname === "/"
  const showTransparent = isHomepage && !isScrolled

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        showTransparent ? "bg-transparent py-5" : "bg-background shadow-sm py-3",
      )}
    >
      <div className="container flex items-center justify-between">
        <Link href="/" className="hidden lg:flex items-center">
          <Image
            src={showTransparent ? "/logo-light.png" : "/logo.png"}
            alt="Stuzzichiamo"
            width={180}
            height={50}
            className="transition-opacity duration-300"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors duration-300 relative",
                showTransparent ? "text-white hover:text-white/80" : "text-foreground hover:text-primary",
                pathname === link.href && !showTransparent && "text-primary",
              )}
            >
              {link.label}
              {pathname === link.href && (
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 right-0 h-0.5",
                    showTransparent ? "bg-white" : "bg-primary",
                  )}
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="https://wa.me/393272124658"
            className={cn(
              "flex items-center gap-2 text-sm font-medium transition-colors duration-300",
              showTransparent ? "text-white" : "text-foreground",
            )}
          >
            <Phone size={16} />
            <span>+39 327 212 4658</span>
          </a>

          <Button
            asChild
            className={cn(
              "text-sm transition-all duration-300",
              showTransparent
                ? "bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20"
                : "bg-primary hover:bg-primary/90 text-primary-foreground",
            )}
          >
            <Link href="/contatti">Richiedi un preventivo</Link>
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className={cn(
            "lg:hidden p-2 transition-colors",
            showTransparent ? "text-white" : "text-foreground",
          )}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Chiudi menu" : "Apri menu"}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-300 bg-background",
          isMobileMenuOpen ? "max-h-[500px] border-t border-border mt-4" : "max-h-0",
        )}
      >
        <nav className="container py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-base font-medium py-3 px-4 rounded-md transition-colors",
                pathname === link.href
                  ? "text-primary bg-secondary"
                  : "text-foreground hover:bg-secondary",
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col gap-3 pt-4 px-4 border-t border-border mt-2">
            <a
              href="https://wa.me/393272124658"
              className="flex items-center gap-2 text-sm font-medium text-foreground"
            >
              <Phone size={16} />
              <span>+39 327 212 4658</span>
            </a>
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground w-full">
              <Link href="/contatti">Richiedi un preventivo</Link>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}
