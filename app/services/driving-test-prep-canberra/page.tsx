import type { Metadata } from "next"
import Link from "next/link"
import { Users, Target, BookOpen, ChevronRight } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { GlassCard } from "@/components/GlassCard"
import { CtaBand } from "@/components/CtaBand"
import { ServiceJsonLd, FaqPageJsonLd } from "@/components/seo/jsonld"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export const metadata: Metadata = {
  title: "Driving Test Preparation Canberra",
  description: `Driving test preparation lessons in ${siteConfig.serviceArea}. Practice test routes, refine manoeuvres, and build confidence. ${siteConfig.name}.`,
}

const whoItsFor = [
  "Learners who have completed their logbook hours and are ready to test",
  "Those who have previously failed a test and want targeted improvement",
  "Anyone wanting a confidence boost before their test date",
  "Learners who want to practice on actual test routes",
]

const whatYoullDo = [
  "Drive the routes commonly used for ACT driving tests",
  "Practice all required manoeuvres (parallel parking, three-point turns, etc.)",
  "Complete a mock test under realistic conditions",
  "Receive feedback on areas that need improvement",
  "Build confidence and reduce test-day nerves",
]

const whatYoullLearn = [
  "What examiners are looking for",
  "How to make your observations obvious",
  "Smooth, confident manoeuvres",
  "Managing intersections and traffic situations",
  "Staying calm under test conditions",
  "Common mistakes to avoid",
]

const faqs = [
  {
    question: "How many test prep lessons should I have?",
    answer:
      "It depends on your skill level. Some learners need just one or two sessions, while others benefit from more. We can assess your readiness and recommend an appropriate plan.",
  },
  {
    question: "Can I use your car for my actual test?",
    answer:
      "Yes, you can use our dual-control vehicle for your test. This can help you feel more comfortable, as you will be in a familiar car.",
  },
  {
    question: "What if I fail my test?",
    answer:
      "We will help you understand what went wrong and work on those specific areas. Many learners pass on their second attempt with targeted practice.",
  },
  {
    question: "Do you know the exact test routes?",
    answer:
      "We are familiar with the areas commonly used for tests and practise on roads and situations similar to those you will encounter.",
  },
]

const relatedGuides = [
  { title: "Preparing for Your Driving Test in the ACT", slug: "preparing-for-driving-test-act" },
  { title: "ACT Learner Licence Requirements", slug: "act-learner-licence-requirements" },
]

export default function TestPrepPage() {
  return (
    <>
      <ServiceJsonLd
        name="Driving Test Preparation Canberra"
        description={`Driving test preparation lessons in ${siteConfig.serviceArea}. Practice test routes, refine manoeuvres, and build confidence.`}
        url={`${siteConfig.baseUrl}/services/driving-test-prep-canberra`}
      />
      <FaqPageJsonLd faqs={faqs} />

      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold sm:text-5xl text-balance">Driving Test Preparation in Canberra</h1>
          <p className="mt-6 text-xl text-primary-foreground/70">
            Targeted coaching to help you feel confident on test day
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
            <Target className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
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
