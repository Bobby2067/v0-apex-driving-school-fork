import type { Metadata } from "next"
import Link from "next/link"
import {
  Car,
  BookOpen,
  ClipboardCheck,
  Phone,
  MapPin,
  Clock,
  ChevronRight,
  Star,
  Settings,
  Globe,
  Users,
  ArrowRight,
  CheckCircle2,
} from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { guides } from "@/lib/guides"
import { GlassCard } from "@/components/GlassCard"
import { CtaBand } from "@/components/CtaBand"
import { AnimatedCounter } from "@/components/AnimatedCounter"
import { LocalBusinessJsonLd, FaqPageJsonLd } from "@/components/seo/jsonld"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export const metadata: Metadata = {
  title: "Driving Lessons in Canberra (Manual and Auto)",
  description: `Professional driving lessons in ${siteConfig.serviceArea}. Manual and automatic instruction with calm, practical coaching. Book online or call.`,
}

const services = [
  {
    title: "Logbook Lessons",
    description: "Build your 100 hours with structured, practical lessons.",
    href: "/services/logbook-lessons-act",
    icon: BookOpen,
  },
  {
    title: "Test Preparation",
    description: "Targeted coaching to get you test-ready and confident.",
    href: "/services/driving-test-prep-canberra",
    icon: ClipboardCheck,
  },
  {
    title: "Manual Lessons",
    description: "Learn clutch control and gear selection in our Subaru WRX.",
    href: "/services/manual-driving-lessons-canberra",
    icon: Settings,
  },
  {
    title: "Automatic Lessons",
    description: "Focus on road skills in our easy-to-drive Honda Jazz.",
    href: "/services/automatic-driving-lessons-canberra",
    icon: Car,
  },
  {
    title: "International Licence",
    description: "Transition to Australian roads with confidence.",
    href: "/services/international-licence-driving-lessons-canberra",
    icon: Globe,
  },
  {
    title: "Parent Supervised Practice",
    description: "Guidance for supervisors helping learners build experience.",
    href: "/guides/supervising-learner-driver-guide",
    icon: Users,
  },
]

const steps = [
  {
    step: 1,
    title: "Book online or call",
    description: "Choose a time that suits you and confirm your lesson.",
  },
  {
    step: 2,
    title: "We pick you up",
    description: "Your instructor arrives at your door anywhere in Northside Canberra.",
  },
  {
    step: 3,
    title: "Learn and progress",
    description: "Calm, practical coaching tailored to your skill level.",
  },
]

const faqs = [
  {
    question: "What areas do you cover?",
    answer: `We service Northside Canberra, including ${siteConfig.suburbs.join(", ")}.`,
  },
  {
    question: "Do you teach manual or automatic?",
    answer: `Both. We have a ${siteConfig.vehicles.manual} for manual lessons and a ${siteConfig.vehicles.automatic} for automatic lessons.`,
  },
  {
    question: "How much do lessons cost?",
    answer: `Lessons start from ${siteConfig.pricing.from}. ${siteConfig.pricing.note}.`,
  },
  {
    question: "Can lessons count towards my logbook hours?",
    answer:
      "Yes. In the ACT, each professional lesson can be recorded as 3 hours in your logbook, up to a maximum of 30 hours (10 lessons).",
  },
  {
    question: "What should I bring to my first lesson?",
    answer:
      "Bring your learner licence, comfortable shoes, and your logbook if you have one. We provide everything else.",
  },
  {
    question: "Do you help with test preparation?",
    answer:
      "We offer targeted test preparation lessons, including practice on test routes and focused coaching on test requirements.",
  },
  {
    question: "Can I book a lesson on weekends?",
    answer: `Yes, we offer lessons ${siteConfig.hours.saturday} and ${siteConfig.hours.sunday}.`,
  },
  {
    question: "What if I need to cancel or reschedule?",
    answer:
      "Please give us at least 24 hours notice to reschedule. Contact us by phone or email to make changes to your booking.",
  },
]

const testimonials = [
  {
    name: "Sarah M.",
    text: "Patient instructor who helped me build confidence on the road. Highly recommend for nervous learners.",
    rating: 5,
  },
  {
    name: "James T.",
    text: "Learned manual from scratch and passed first time. Clear explanations and good practice routes.",
    rating: 5,
  },
  {
    name: "Wei L.",
    text: "Great help transitioning from my international licence. Understood Australian road rules much better after.",
    rating: 5,
  },
]

const stats = [
  { value: 100000, suffix: "+", label: "Lessons Delivered" },
  { value: 40, suffix: "+", label: "Years Experience" },
  { value: 95, suffix: "%", label: "Pass Rate" },
  { value: 5, suffix: "", label: "Star Reviews" },
]

export default function HomePage() {
  const featuredGuides = guides.slice(0, 3)

  return (
    <>
      <LocalBusinessJsonLd />
      <FaqPageJsonLd faqs={faqs} />

      <section className="relative bg-primary text-primary-foreground overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-float" />
          <div
            className="absolute bottom-10 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "2s" }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30 mb-8 animate-slide-up">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-sm font-medium text-accent">Northside Canberra&apos;s Trusted Driving School</span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance animate-slide-up stagger-1">
              Learn to Drive with <span className="gradient-text">Confidence</span>
            </h1>
            <p className="mt-6 text-xl text-primary-foreground/70 animate-slide-up stagger-2">
              Professional manual and automatic lessons. Calm, practical coaching with door-to-door pickup across
              Northside Canberra.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 animate-slide-up stagger-3">
              {["3:1 Hour Credit", "Test Route Practice", "Patient Instructors"].map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-primary-foreground/80">
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-slide-up stagger-4">
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 btn-shine font-semibold group"
              >
                <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer">
                  Book Your First Lesson
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
              >
                <a href={`tel:${siteConfig.phone.tel}`}>
                  <Phone className="mr-2 h-4 w-4" />
                  {siteConfig.phone.display}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-amber-100 via-amber-50 to-orange-50 py-16 border-y border-amber-200/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-amber-100">
            <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="flex items-center justify-center gap-1 text-4xl font-bold text-primary">
                    <AnimatedCounter end={stat.value} />
                    <span>{stat.suffix}</span>
                  </div>
                  <div className="mt-2 text-sm font-medium text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-800 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Our Services</h2>
            <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
              Comprehensive driving instruction tailored to your needs
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Link key={service.href} href={service.href}>
                <div
                  className={`p-6 h-full group animate-slide-up stagger-${index + 1} bg-slate-700/50 backdrop-blur-sm rounded-xl border border-slate-600 hover:border-amber-500/50 hover:bg-slate-700 transition-all`}
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center group-hover:bg-amber-400 transition-colors">
                    <service.icon className="h-6 w-6 text-slate-900" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white group-hover:text-amber-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-slate-300">{service.description}</p>
                  <span className="mt-4 inline-flex items-center text-sm font-medium text-amber-400">
                    Learn more
                    <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button
              asChild
              variant="outline"
              className="group border-slate-500 text-white hover:bg-slate-700 bg-transparent"
            >
              <Link href="/services">
                View all services
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-amber-500 to-amber-600 text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">How It Works</h2>
            <p className="mt-4 text-lg text-amber-100">Getting started is easy</p>
          </div>
          <div className="mt-16 relative">
            <div className="hidden md:block absolute top-8 left-1/4 right-1/4 h-0.5 bg-white/30" />
            <div className="grid gap-12 md:grid-cols-3 md:gap-8">
              {steps.map((item, index) => (
                <div key={item.step} className="text-center relative">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-amber-600 text-xl font-bold shadow-lg relative z-10">
                    {item.step}
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-amber-100">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl">Areas We Serve</h2>
              <p className="mt-4 text-lg text-slate-300">
                We offer pickup and drop-off throughout {siteConfig.serviceArea}
              </p>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="h-6 w-6 text-amber-400 flex-shrink-0 mt-1" />
              <div className="flex flex-wrap gap-2">
                {siteConfig.suburbs.map((suburb) => (
                  <span
                    key={suburb}
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-slate-700 border border-slate-600 text-sm text-white hover:bg-slate-600 hover:border-amber-500/30 transition-colors cursor-default"
                  >
                    {suburb}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-stone-100 via-amber-50/30 to-stone-100 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Guides for Learners</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Plain-English guides to help you on your driving journey
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredGuides.map((guide) => (
              <Link key={guide.slug} href={`/guides/${guide.slug}`}>
                <GlassCard hover className="p-6 h-full group">
                  <div className="flex items-center gap-2 text-xs font-medium text-accent uppercase tracking-wider">
                    <BookOpen className="h-4 w-4" />
                    {guide.category}
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                    {guide.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground line-clamp-2">{guide.excerpt}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{guide.readTimeMinutes} min read</span>
                    <span className="inline-flex items-center text-sm font-medium text-accent">
                      Read guide{" "}
                      <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline" className="group bg-transparent">
              <Link href="/guides">
                View all guides
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-slate-100 to-slate-200 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">What Our Students Say</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <GlassCard key={index} hover className="p-6 relative">
                <div className="absolute top-4 right-4 text-6xl font-serif text-accent/10">&ldquo;</div>
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="mt-4 text-foreground/80 relative z-10">&ldquo;{testimonial.text}&rdquo;</p>
                <p className="mt-4 font-semibold text-foreground">{testimonial.name}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Frequently Asked Questions</h2>
          </div>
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

      <section className="py-12 bg-amber-50 border-t border-amber-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                <Clock className="h-5 w-5 text-amber-600" />
              </div>
              <div className="text-sm text-slate-600">
                <p>{siteConfig.hours.weekdays}</p>
                <p>
                  {siteConfig.hours.saturday} | {siteConfig.hours.sunday}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <a
                href={`tel:${siteConfig.phone.tel}`}
                className="flex items-center gap-2 text-slate-900 font-medium hover:text-amber-600 transition-colors"
              >
                <Phone className="h-5 w-5" />
                {siteConfig.phone.display}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-slate-900 font-medium hover:text-amber-600 transition-colors"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
