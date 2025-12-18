import type { Metadata } from "next"
import Link from "next/link"
import { Users, Focus, BookOpen, ChevronRight } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { GlassCard } from "@/components/GlassCard"
import { CtaBand } from "@/components/CtaBand"
import { ServiceJsonLd, FaqPageJsonLd } from "@/components/seo/jsonld"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export const metadata: Metadata = {
  title: "Automatic Driving Lessons Canberra",
  description: `Automatic driving lessons in ${siteConfig.serviceArea}. Learn in our ${siteConfig.vehicles.automatic}. Focus on road skills and confidence. ${siteConfig.name}.`,
}

const whoItsFor = [
  "Learners who want a simpler path to their licence",
  "Nervous drivers who want to focus on one thing at a time",
  "Those who will primarily drive automatic vehicles",
  "Anyone wanting to build confidence before trying manual",
]

const whatYoullDo = [
  "Focus entirely on road awareness and traffic situations",
  "Build confidence without worrying about clutch and gears",
  "Practice hazard perception and defensive driving",
  "Learn all required manoeuvres for your test",
  "Progress at a pace that suits your comfort level",
]

const whatYoullLearn = [
  "Confident vehicle control",
  "Road positioning and lane discipline",
  "Navigating intersections and roundabouts",
  "Parking and manoeuvres",
  "Hazard perception and anticipation",
  "Calm, safe driving in all conditions",
]

const faqs = [
  {
    question: "What are the downsides of an automatic-only licence?",
    answer:
      "If you pass in an automatic, your licence will have an automatic-only condition. You cannot legally drive manual vehicles until you pass another test in a manual car.",
  },
  {
    question: "Is automatic easier to learn?",
    answer:
      "Many learners find automatic easier because there is no clutch or gear changing to think about. You can focus entirely on the road and traffic.",
  },
  {
    question: "What car do you use for automatic lessons?",
    answer: `We use a ${siteConfig.vehicles.automatic}, which is easy to drive and great for building confidence.`,
  },
  {
    question: "Can I switch to manual lessons later?",
    answer:
      "Yes, you can start with automatic to build confidence and then move to manual if you decide you want the full licence. We can help you make that transition.",
  },
]

const relatedGuides = [
  { title: "Manual vs Automatic Licence in the ACT", slug: "manual-vs-automatic-licence-act" },
  { title: "ACT Learner Licence Requirements", slug: "act-learner-licence-requirements" },
]

export default function AutomaticLessonsPage() {
  return (
    <>
      <ServiceJsonLd
        name="Automatic Driving Lessons Canberra"
        description={`Automatic driving lessons in ${siteConfig.serviceArea}. Learn in our ${siteConfig.vehicles.automatic}. Focus on road skills and confidence.`}
        url={`${siteConfig.baseUrl}/services/automatic-driving-lessons-canberra`}
      />
      <FaqPageJsonLd faqs={faqs} />

      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold sm:text-5xl text-balance">Automatic Driving Lessons in Canberra</h1>
          <p className="mt-6 text-xl text-primary-foreground/70">
            Focus on road skills in our easy-to-drive {siteConfig.vehicles.automatic}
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
            <Focus className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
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
              href="/services/manual-driving-lessons-canberra"
              className="text-muted-foreground hover:text-accent transition-colors"
            >
              Compare with manual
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
