import type { Metadata } from "next"
import Link from "next/link"
import { Users, Map, BookOpen, ChevronRight } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { GlassCard } from "@/components/GlassCard"
import { CtaBand } from "@/components/CtaBand"
import { ServiceJsonLd, FaqPageJsonLd } from "@/components/seo/jsonld"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export const metadata: Metadata = {
  title: "International Licence Driving Lessons Canberra",
  description: `Driving lessons for international licence holders in ${siteConfig.serviceArea}. Transition to Australian roads with confidence. ${siteConfig.name}.`,
}

const whoItsFor = [
  "New residents transitioning from an overseas licence",
  "Visitors wanting to brush up on Australian driving",
  "Those adjusting to left-hand driving",
  "International licence holders preparing for an ACT licence test",
]

const whatYoullDo = [
  "Learn Australian road rules and conventions",
  "Adjust to left-hand driving (if coming from right-hand traffic)",
  "Practice on ACT roads and common test routes",
  "Build familiarity with local signage and markings",
  "Prepare for any required tests",
]

const whatYoullLearn = [
  "Australian give-way rules and right-of-way",
  "Roundabout navigation (very common in Canberra)",
  "Speed limits and school zones",
  "Lane discipline and merging",
  "Local driving customs and expectations",
  "Requirements for obtaining an ACT licence",
]

const faqs = [
  {
    question: "Do I need lessons if I already have an overseas licence?",
    answer:
      "It depends on your situation. If you are from a recognised country, you may be able to transfer your licence directly. If not, you will need to pass a test, and lessons can help you prepare.",
  },
  {
    question: "I drove on the right overseas. Is left-hand driving hard?",
    answer:
      "Most people adjust within a few hours of practice. The main challenges are roundabouts, turning, and staying in the correct lane. We will help you build the right habits.",
  },
  {
    question: "How long do I have to get an ACT licence?",
    answer:
      "If you become an ACT resident, you must obtain an ACT licence within 3 months. Visitors can drive on their overseas licence for up to 3 months.",
  },
  {
    question: "Can I take lessons before my overseas licence expires?",
    answer:
      "Yes, you can take lessons at any time. Getting comfortable on Australian roads before your licence conversion is a good idea.",
  },
]

const relatedGuides = [
  { title: "Driving in Australia with an International Licence", slug: "international-licence-driving-australia" },
  { title: "ACT Learner Licence Requirements", slug: "act-learner-licence-requirements" },
]

export default function InternationalLicencePage() {
  return (
    <>
      <ServiceJsonLd
        name="International Licence Driving Lessons Canberra"
        description={`Driving lessons for international licence holders in ${siteConfig.serviceArea}. Transition to Australian roads with confidence.`}
        url={`${siteConfig.baseUrl}/services/international-licence-driving-lessons-canberra`}
      />
      <FaqPageJsonLd faqs={faqs} />

      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold sm:text-5xl text-balance">
            International Licence Driving Lessons in Canberra
          </h1>
          <p className="mt-6 text-xl text-primary-foreground/70">Transition to Australian roads with confidence</p>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <Users className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold text-foreground">Who it is for</h2>
              <ul className="mt-4 space-y-2">
                {whoItsFor.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-accent">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What you'll do */}
      <section className="py-20 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <Map className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold text-foreground">What you will do</h2>
              <ul className="mt-4 space-y-2">
                {whatYoullDo.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-accent">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What you'll learn */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <BookOpen className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold text-foreground">What you will learn</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {whatYoullLearn.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-accent">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-secondary/50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="mt-8">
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

      {/* Related Content */}
      <section className="py-12 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3 className="text-lg font-semibold text-foreground">Related Resources</h3>
          <div className="mt-4 flex flex-wrap gap-4">
            <Link href="/pricing" className="text-muted-foreground hover:text-accent transition-colors">
              View pricing
            </Link>
            <span className="text-border">|</span>
            <Link href="/book" className="text-muted-foreground hover:text-accent transition-colors">
              Book a lesson
            </Link>
            <span className="text-border">|</span>
            <Link href="/guides" className="text-muted-foreground hover:text-accent transition-colors">
              Browse guides
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {relatedGuides.map((guide) => (
              <Link key={guide.slug} href={`/guides/${guide.slug}`}>
                <GlassCard hover className="p-4">
                  <span className="text-foreground font-medium">{guide.title}</span>
                  <ChevronRight className="inline-block ml-1 h-4 w-4 text-muted-foreground" />
                </GlassCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
