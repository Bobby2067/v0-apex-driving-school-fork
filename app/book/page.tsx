import type { Metadata } from "next"
import Link from "next/link"
import { ExternalLink, Phone, Mail, Check, HelpCircle } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { GlassCard } from "@/components/GlassCard"
import { CtaBand } from "@/components/CtaBand"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Book a Lesson",
  description: `Book a driving lesson with ${siteConfig.name}. Online booking available 24/7. Manual and automatic lessons in ${siteConfig.serviceArea}.`,
}

const checklist = [
  "Your learner licence (or full licence if you hold one)",
  "Comfortable, flat shoes for driving",
  "Your logbook (if you have started one)",
  "Glasses or contact lenses if you need them for driving",
  "Any questions you want to ask your instructor",
]

export default function BookPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold sm:text-5xl">Book a Lesson</h1>
          <p className="mt-6 text-xl text-primary-foreground/70">
            Choose a time that suits you and confirm your lesson online
          </p>
        </div>
      </section>

      {/* Main Booking Section */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-foreground">Ready to book?</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Click below to open our booking system. You can choose your preferred date, time, and lesson type.
          </p>
          <Button asChild size="lg" className="mt-8">
            <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer">
              Book Online <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <p className="mt-4 text-sm text-muted-foreground">Opens in a new tab</p>
        </div>
      </section>

      {/* What to Prepare */}
      <section className="py-20 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-foreground">What to Prepare</h2>
              <p className="mt-4 text-muted-foreground">
                Before your first lesson, make sure you have the following ready:
              </p>
              <ul className="mt-6 space-y-3">
                {checklist.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Help Card */}
            <div>
              <GlassCard className="p-8">
                <HelpCircle className="h-8 w-8 text-accent" />
                <h3 className="mt-4 text-xl font-semibold text-foreground">Need Help?</h3>
                <p className="mt-3 text-muted-foreground">
                  If you have questions about booking or are not sure which lesson type is right for you, get in touch
                  and we will help you out.
                </p>
                <div className="mt-6 space-y-4">
                  <a
                    href={`tel:${siteConfig.phone.tel}`}
                    className="flex items-center gap-3 text-foreground hover:text-accent transition-colors"
                  >
                    <Phone className="h-5 w-5" />
                    <span>{siteConfig.phone.display}</span>
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-3 text-foreground hover:text-accent transition-colors"
                  >
                    <Mail className="h-5 w-5" />
                    <span>{siteConfig.email}</span>
                  </a>
                </div>
                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    Or visit our{" "}
                    <Link href="/contact" className="text-accent underline underline-offset-2">
                      contact page
                    </Link>{" "}
                    to send us a message.
                  </p>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-12 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link href="/services" className="text-muted-foreground hover:text-accent transition-colors">
              View Services
            </Link>
            <span className="text-border">|</span>
            <Link href="/pricing" className="text-muted-foreground hover:text-accent transition-colors">
              See Pricing
            </Link>
            <span className="text-border">|</span>
            <Link href="/guides" className="text-muted-foreground hover:text-accent transition-colors">
              Read Guides
            </Link>
          </div>
        </div>
      </section>

      <CtaBand title="Questions?" description="Give us a call or check out our guides for more information." />
    </>
  )
}
