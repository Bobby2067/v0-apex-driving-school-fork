"use client"

// Modified header component for the new fork.  The logo uses a more descriptive
// alt attribute, responsive sizing and a slightly larger display height to
// emphasise the brand.  See original at components/SiteHeader.tsx in the
// upstream repository for reference.

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Menu, X, Phone } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { cn } from "@/lib/cn"
import { Button } from "@/components/ui/button"

const navigation = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Pricing", href: "/pricing" },
  { name: "Guides", href: "/guides" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
]

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled ? "bg-primary/95 backdrop-blur-xl shadow-lg" : "bg-primary/80 backdrop-blur-xl",
      )}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex h-36 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              {/*
                Use a responsive sizes attribute so that the browser can
                select an appropriately sized source.  The intrinsic width
                is reduced from 900px to 540px and the displayed height is
                increased slightly from h-30 to h-32 to give the logo more
                presence without bloating the header.
              */}
              <Image
                src="/images/apex-logo.png"
                alt="Apex Driving School logo"
                width={540}
                height={160}
                sizes="(max-width: 640px) 180px, 240px"
                className="h-32 w-auto"
                priority
              />
            </Link>
          </div>

          {/* Desktop navigation */}
          <div className="hidden md:flex md:items-center md:gap-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground transition-colors group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          <div className="hidden md:flex md:items-center md:gap-x-4">
            <a
              href={`tel:${siteConfig.phone.tel}`}
              className="flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>{siteConfig.phone.display}</span>
            </a>
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 btn-shine font-semibold">
              <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer">
                Book Online
              </a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              type="button"
              className="text-primary-foreground/80 hover:text-primary-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <span className="sr-only">{mobileMenuOpen ? "Close menu" : "Open menu"}</span>
              {mobileMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={cn(
            "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
            mobileMenuOpen ? "max-h-96 pb-4" : "max-h-0",
          )}
        >
          <div className="space-y-1 pt-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block py-2 text-base font-medium text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 space-y-3">
              <a
                href={`tel:${siteConfig.phone.tel}`}
                className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>{siteConfig.phone.display}</span>
              </a>
              <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
                <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer">
                  Book Online
                </a>
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
