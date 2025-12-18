import type { Metadata } from "next"
import Link from "next/link"
import { BookOpen, Users, TrendingUp, ChevronRight } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { GlassCard } from "@/components/GlassCard"
import { CtaBand } from "@/components/CtaBand"
import { ServiceJsonLd, FaqPageJsonLd } from "@/components/seo/jsonld"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export const metadata: Metadata = {
  title: "Logbook Lessons Canberra",
  description: `Build your 100 hours with structured logbook lessons in ${siteConfig.serviceArea}. Professional lessons count as 3 hours. ${siteConfig.name}.`,
}

const whoItsFor = [
  "Learner drivers working towards their 100 hours",
  "Those who want structured progression with a professional instructor",
  "Learners whose parents or supervisors want expert guidance",
  "Anyone wanting to accelerate their logbook hours (3:1 credit)",
]

const whatYoullDo = [
  "Start with vehicle controls and basic manoeuvres",
  "Progress to suburban streets and light traffic",
  "Build up to busier roads, roundabouts, and intersections",
  "Practice in various conditions (day, night, wet weather)",
  "Develop hazard perception and defensive driving skills",
]

const whatYoullLearn = [
  "Safe vehicle operation and control",
  "Road positioning and lane discipline",
  "Navigating intersections, roundabouts, and traffic signals",
  "Observation skills and mirror use",
  "Speed management and following distances",
  "Confidence in diverse driving situations",
]

const faqs = [
  {
    question: "How many logbook hours can I get from professional lessons?",
    answer:
      "In the ACT, each hour of professional instruction counts as 3 hours in your logbook, up to a maximum of 30 logbook hours (10 professional lessons).",
  },
  {
    question: "Do I need to have started my logbook before booking?",
    answer: "No, you can start from scratch with us. We will help you understand how to record your hours correctly.",
  },
  {
    question: "How often should I have lessons?",
    answer:
      "Most learners benefit from weekly lessons, with supervised practice in between. We can discuss a schedule that works for your situation.",
  },
  {
    question: "Can my parents or supervisor sit in on lessons?",
    answer:
      "Yes, supervisors are welcome to observe. This can help them understand what you are working on and how to support your practice.",
  },
]

const relatedGuides = [
  { title: "100 Hours Logbook Guide for ACT Learners", slug: "100-hours-logbook-guide-act" },
  { title: "Guide for Supervising a Learner Driver", slug: "supervising-learner-driver-guide" },
]

export default function LogbookLessonsPage() {
  return (
    <>
      <ServiceJsonLd
        name="Logbook Lessons Canberra"
        description={`Build your 100 hours with structured logbook lessons in ${siteConfig.serviceArea}. Professional lessons count as 3 hours.`}
        url={`${siteConfig.baseUrl}/services/logbook-lessons-act`}
      />
      <FaqPageJsonLd faqs={faqs} />

      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold sm:text-5xl text-balance">Logbook Lessons in Canberra</h1>
          <p className="mt-6 text-xl text-primary-foreground/70">
            Build your 100 hours with structured, practical instruction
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
            <TrendingUp className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold text-foreground">What you will do</h2>
              <p className="mt-2 text-muted-foreground">
                We follow a structured progression to build your skills safely and confidently:
              </p>
              <ol className="mt-4 space-y-2">
                {whatYoullDo.map((item, index) => (
                  <li key={item} className="flex items-start gap-3 text-muted-foreground">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent text-sm flex items-center justify-center">
                      {index + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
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
