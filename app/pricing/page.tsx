import type { Metadata } from "next"
import Link from "next/link"
import { Check, Info } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { GlassCard } from "@/components/GlassCard"
import { CtaBand } from "@/components/CtaBand"
import { FaqPageJsonLd } from "@/components/seo/jsonld"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export const metadata: Metadata = {
  title: "Pricing",
  description: `Driving lesson pricing at ${siteConfig.name}. Lessons from ${siteConfig.pricing.from}. Single lessons and packages available.`,
}

const packages = [
  {
    name: "Single Lesson",
    price: "From $100",
    duration: "1 hour",
    description: "Perfect for ongoing practice or trying us out.",
    features: [
      "1 hour of instruction",
      "Pickup and drop-off included",
      "Manual or automatic available",
      "Counts as 3 logbook hours",
    ],
  },
  {
    name: "Test Prep Package",
    price: "Contact for pricing",
    duration: "Multiple lessons",
    description: "Focused preparation for your driving test.",
    features: [
      "Multiple lesson package",
      "Test route practice",
      "Manoeuvre refinement",
      "Mock test included",
      "Flexible scheduling",
    ],
    highlighted: true,
  },
  {
    name: "Logbook Package",
    price: "Contact for pricing",
    duration: "10 lessons",
    description: "Build your hours efficiently with structured lessons.",
    features: [
      "10 lessons package",
      "Progressive skill building",
      "Up to 30 logbook hours credit",
      "Save on individual lesson rate",
      "Flexible scheduling",
    ],
  },
]

const faqs = [
  {
    question: "What forms of payment do you accept?",
    answer:
      "We accept cash, card, and bank transfer. Payment is typically made at the time of booking or after the lesson.",
  },
  {
    question: "Do you offer gift vouchers?",
    answer:
      "Yes, driving lessons make a great gift. Contact us to arrange a gift voucher for any amount or number of lessons.",
  },
  {
    question: "What is your cancellation policy?",
    answer: "Please provide at least 24 hours notice to cancel or reschedule. Late cancellations may incur a fee.",
  },
  {
    question: "Are there any additional costs?",
    answer:
      "No. The lesson price includes pickup and drop-off within our service area, use of the vehicle, and all instruction.",
  },
  {
    question: "Do you offer discounts for multiple lessons?",
    answer:
      "Yes, our packages offer savings compared to booking individual lessons. Contact us for current package pricing.",
  },
]

export default function PricingPage() {
  return (
    <>
      <FaqPageJsonLd faqs={faqs} />

      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold sm:text-5xl">Pricing</h1>
          <p className="mt-6 text-xl text-primary-foreground/70">Transparent pricing for quality driving instruction</p>
        </div>
      </section>

      {/* Pricing Callout */}
      <section className="py-12 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GlassCard className="p-6 flex items-start gap-4">
            <Info className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-lg font-medium text-foreground">Lessons from {siteConfig.pricing.from}</p>
              <p className="mt-1 text-muted-foreground">{siteConfig.pricing.note}</p>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground text-center">Lesson Options</h2>
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {packages.map((pkg) => (
              <GlassCard
                key={pkg.name}
                hover
                className={`p-8 flex flex-col ${pkg.highlighted ? "ring-2 ring-accent" : ""}`}
              >
                {pkg.highlighted && (
                  <span className="self-start inline-flex items-center px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium mb-4">
                    Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-foreground">{pkg.name}</h3>
                <p className="mt-2 text-3xl font-bold text-foreground">{pkg.price}</p>
                <p className="text-sm text-muted-foreground">{pkg.duration}</p>
                <p className="mt-4 text-muted-foreground">{pkg.description}</p>
                <ul className="mt-6 space-y-3 flex-1">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-8 w-full" variant={pkg.highlighted ? "default" : "outline"}>
                  <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer">
                    Book Now
                  </a>
                </Button>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="py-20 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground">Policies</h2>
          <div className="mt-8 max-w-3xl space-y-6 text-muted-foreground">
            <p>
              <strong className="text-foreground">No guarantees:</strong> We provide quality instruction to help you
              develop safe driving skills and prepare for your test. However, we cannot guarantee test results, as this
              depends on many factors including your practice, experience, and test-day performance.
            </p>
            <p>
              <strong className="text-foreground">Cancellations:</strong> Please give at least 24 hours notice to cancel
              or reschedule your lesson. We understand that circumstances change, but late cancellations affect our
              ability to help other students.
            </p>
            <p>
              <strong className="text-foreground">Refunds:</strong> Unused lessons in prepaid packages can be refunded
              on request. Contact us to discuss your circumstances.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground text-center">Pricing FAQ</h2>
          <Accordion type="single" collapsible className="mt-12">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border">
                <AccordionTrigger className="text-left text-foreground hover:text-accent">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Links */}
      <section className="py-12 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted-foreground">
            View our{" "}
            <Link href="/services" className="text-accent underline underline-offset-2">
              services
            </Link>{" "}
            or{" "}
            <Link href="/guides" className="text-accent underline underline-offset-2">
              read our guides
            </Link>{" "}
            to learn more about learning to drive.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
