import type { Metadata } from "next"
import Link from "next/link"
import { Users, Wrench, BookOpen, ChevronRight } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { GlassCard } from "@/components/GlassCard"
import { CtaBand } from "@/components/CtaBand"
import { ServiceJsonLd, FaqPageJsonLd } from "@/components/seo/jsonld"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export const metadata: Metadata = {
  title: "Manual Driving Lessons Canberra",
  description: `Learn to drive manual in ${siteConfig.serviceArea}. Our ${siteConfig.vehicles.manual} provides an engaging learning experience. ${siteConfig.name}.`,
}

const whoItsFor = [
  "Those wanting a full licence without automatic restriction",
  "Learners interested in motorsport, performance driving, or car enthusiasm",
  "Anyone needing a manual licence for work (trades, delivery, agriculture)",
  "Those who want more control and engagement when driving",
]

const whatYoullDo = [
  "Learn clutch control from the basics",
  "Master gear selection and smooth changes",
  "Practice hill starts and reverse manoeuvres",
  "Build coordination until it becomes second nature",
  "Progress to confident driving in all traffic situations",
]

const whatYoullLearn = [
  "Smooth clutch engagement and release",
  "When and how to change gears",
  "Hill starts without rolling back",
  "Rev matching for smooth downshifts",
  "Stall recovery (it happens to everyone)",
  "Full vehicle control in all situations",
]

const faqs = [
  {
    question: "Is learning manual harder than automatic?",
    answer:
      "Manual requires more coordination initially, but most learners develop the skills with practice. We break it down into manageable steps so it does not feel overwhelming.",
  },
  {
    question: "What car do you use for manual lessons?",
    answer: `We use a ${siteConfig.vehicles.manual}, which is responsive and engaging to drive. It is a great car for learning clutch control and gear changes.`,
  },
  {
    question: "Why choose manual over automatic?",
    answer:
      "Passing your test in a manual vehicle means you can drive both manual and automatic cars. It is also required for some jobs and gives you more control over the vehicle.",
  },
  {
    question: "What if I keep stalling?",
    answer:
      "Stalling is completely normal when learning. We will help you understand why it happens and how to recover smoothly. Everyone stalls when they are learning.",
  },
]

const relatedGuides = [
  { title: "Manual vs Automatic Licence in the ACT", slug: "manual-vs-automatic-licence-act" },
  { title: "Preparing for Your Driving Test in the ACT", slug: "preparing-for-driving-test-act" },
]

export default function ManualLessonsPage() {
  return (
    <>
      <ServiceJsonLd
        name="Manual Driving Lessons Canberra"
        description={`Learn to drive manual in ${siteConfig.serviceArea}. Our ${siteConfig.vehicles.manual} provides an engaging learning experience.`}
        url={`${siteConfig.baseUrl}/services/manual-driving-lessons-canberra`}
      />
      <FaqPageJsonLd faqs={faqs} />

      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold sm:text-5xl text-balance">Manual Driving Lessons in Canberra</h1>
          <p className="mt-6 text-xl text-primary-foreground/70">
            Learn clutch control and gear selection in our {siteConfig.vehicles.manual}
          </p>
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
            <Wrench className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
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
            <Link
              href="/services/automatic-driving-lessons-canberra"
              className="text-muted-foreground hover:text-accent transition-colors"
            >
              Compare with automatic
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
