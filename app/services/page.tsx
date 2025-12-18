import type { Metadata } from "next"
import Link from "next/link"
import { BookOpen, ClipboardCheck, Settings, Car, Globe, ChevronRight, HelpCircle } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { GlassCard } from "@/components/GlassCard"
import { CtaBand } from "@/components/CtaBand"

export const metadata: Metadata = {
  title: "Driving Lesson Services",
  description: `Driving lesson services at ${siteConfig.name}. Logbook lessons, test preparation, manual and automatic instruction in ${siteConfig.serviceArea}.`,
}

const services = [
  {
    title: "Logbook Lessons",
    slug: "logbook-lessons-act",
    description:
      "Build your 100 hours with structured, practical lessons. Each professional lesson counts as 3 hours in your logbook.",
    icon: BookOpen,
    bullets: [
      "Structured progression from basics to advanced skills",
      "Counts as 3 logbook hours per lesson (max 30 hours)",
      "Covers all driving environments and conditions",
    ],
  },
  {
    title: "Driving Test Preparation",
    slug: "driving-test-prep-canberra",
    description:
      "Targeted coaching to help you feel confident and prepared on test day. We focus on what examiners are looking for.",
    icon: ClipboardCheck,
    bullets: [
      "Practice on actual test routes",
      "Manoeuvre refinement (parking, turns, hill starts)",
      "Mock test to identify areas for improvement",
    ],
  },
  {
    title: "Manual Driving Lessons",
    slug: "manual-driving-lessons-canberra",
    description: `Learn to drive manual in our ${siteConfig.vehicles.manual}. A manual licence allows you to drive both manual and automatic vehicles.`,
    icon: Settings,
    bullets: [
      "Clutch control and smooth gear changes",
      "Hill starts and reverse manoeuvres",
      "Full licence flexibility when you pass",
    ],
  },
  {
    title: "Automatic Driving Lessons",
    slug: "automatic-driving-lessons-canberra",
    description: `Focus on road skills and traffic awareness in our easy-to-drive ${siteConfig.vehicles.automatic}. Ideal for learners who want a straightforward path to their licence.`,
    icon: Car,
    bullets: [
      "Focus entirely on road awareness and hazard perception",
      "Less to think about while building confidence",
      "Great for nervous learners",
    ],
  },
  {
    title: "International Licence Lessons",
    slug: "international-licence-driving-lessons-canberra",
    description:
      "Transition to Australian roads with confidence. We help international licence holders understand local road rules and driving conditions.",
    icon: Globe,
    bullets: [
      "Australian road rules and conventions",
      "Left-hand driving adjustment",
      "Preparation for ACT licence requirements",
    ],
  },
]

const chooserCards = [
  {
    question: "New to driving?",
    answer: "Start with Logbook Lessons to build your hours and skills progressively.",
    link: "/services/logbook-lessons-act",
    linkText: "Learn more about logbook lessons",
  },
  {
    question: "Test coming up?",
    answer: "Our Test Preparation lessons focus on what you need to pass.",
    link: "/services/driving-test-prep-canberra",
    linkText: "Learn more about test prep",
  },
  {
    question: "Manual or automatic?",
    answer: "Choose manual for full licence flexibility, or automatic for easier learning.",
    link: "/services/manual-driving-lessons-canberra",
    linkText: "Compare manual vs automatic",
  },
  {
    question: "Overseas licence?",
    answer: "We help international drivers adapt to Australian roads.",
    link: "/services/international-licence-driving-lessons-canberra",
    linkText: "Learn about international lessons",
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold sm:text-5xl">Driving Lesson Services</h1>
          <p className="mt-6 text-xl text-primary-foreground/70">
            Comprehensive driving instruction tailored to your needs in {siteConfig.serviceArea}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {services.map((service) => (
              <GlassCard key={service.slug} hover className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  <div className="flex-shrink-0">
                    <service.icon className="h-12 w-12 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground">{service.title}</h2>
                    <p className="mt-3 text-lg text-muted-foreground">{service.description}</p>
                    <ul className="mt-4 space-y-2">
                      {service.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2 text-muted-foreground">
                          <span className="text-accent">•</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/services/${service.slug}`}
                      className="mt-6 inline-flex items-center text-accent font-medium hover:text-accent/80 transition-colors"
                    >
                      Learn more <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Service Chooser */}
      <section className="py-20 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <HelpCircle className="h-10 w-10 text-accent mx-auto" />
            <h2 className="mt-4 text-3xl font-bold text-foreground">Which service is right for me?</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {chooserCards.map((card) => (
              <GlassCard key={card.question} hover className="p-6">
                <h3 className="text-lg font-semibold text-foreground">{card.question}</h3>
                <p className="mt-2 text-muted-foreground">{card.answer}</p>
                <Link
                  href={card.link}
                  className="mt-4 inline-flex items-center text-sm text-accent font-medium hover:text-accent/80"
                >
                  {card.linkText} <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
