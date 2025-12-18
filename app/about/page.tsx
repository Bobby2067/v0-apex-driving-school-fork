import type { Metadata } from "next"
import Image from "next/image"
import { Car, Heart, Shield, Users } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { GlassCard } from "@/components/GlassCard"
import { CtaBand } from "@/components/CtaBand"
import { LocalBusinessJsonLd } from "@/components/seo/jsonld"

export const metadata: Metadata = {
  title: "About Apex Driving School",
  description: `Learn about ${siteConfig.name}. Calm, practical driving instruction in ${siteConfig.serviceArea}. Manual and automatic vehicles available.`,
}

const values = [
  {
    icon: Heart,
    title: "Patient instruction",
    description:
      "Learning to drive can be stressful. We maintain a calm, supportive environment so you can focus on building skills.",
  },
  {
    icon: Shield,
    title: "Safety focused",
    description: "Every lesson emphasises safe driving habits that will serve you throughout your driving life.",
  },
  {
    icon: Users,
    title: "Individual attention",
    description: "We tailor lessons to your skill level and learning pace. No one-size-fits-all approach here.",
  },
]

export default function AboutPage() {
  return (
    <>
      <LocalBusinessJsonLd />

      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold sm:text-5xl text-balance">About {siteConfig.name}</h1>
          <p className="mt-6 text-xl text-primary-foreground/70 max-w-3xl">
            Calm, practical driving instruction in {siteConfig.serviceArea}
          </p>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center lg:order-2">
              <Image
                src="/images/apex-logo.png"
                alt="Apex Driving School"
                width={900}
                height={300}
                className="w-full max-w-2xl h-auto"
              />
            </div>
            <div className="lg:order-1">
              <h2 className="text-3xl font-bold text-foreground">Our Teaching Approach</h2>
              <div className="mt-6 space-y-4 text-lg text-muted-foreground">
                <p>
                  At {siteConfig.name}, we believe that learning to drive should be a positive experience. Our calm,
                  practical coaching style helps nervous learners build confidence and experienced drivers refine their
                  skills.
                </p>
                <p>
                  We focus on developing safe driving habits and road awareness that will serve you well beyond the
                  driving test. Our lessons are structured to build your skills progressively, ensuring you are
                  comfortable and confident at every stage.
                </p>
                <p>
                  Whether you are working towards your licence, preparing for your test, or transitioning from an
                  international licence, we tailor our instruction to meet your specific needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Vehicles */}
      <section className="py-20 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground">Our Vehicles</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <GlassCard hover className="p-8">
              <Car className="h-10 w-10 text-accent" />
              <h3 className="mt-4 text-xl font-semibold text-foreground">Manual: {siteConfig.vehicles.manual}</h3>
              <p className="mt-3 text-muted-foreground">
                Our manual vehicle is a responsive and engaging car to learn in. Perfect for mastering clutch control,
                gear selection, and getting the full driving experience. A manual licence allows you to drive both
                manual and automatic vehicles.
              </p>
            </GlassCard>
            <GlassCard hover className="p-8">
              <Car className="h-10 w-10 text-accent" />
              <h3 className="mt-4 text-xl font-semibold text-foreground">Automatic: {siteConfig.vehicles.automatic}</h3>
              <p className="mt-3 text-muted-foreground">
                Our automatic vehicle is easy to drive and allows you to focus entirely on road awareness, traffic
                situations, and building confidence. Ideal for learners who want a straightforward path to their
                licence.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground text-center">Our Values</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {values.map((value) => (
              <GlassCard key={value.title} hover className="text-center p-8">
                <div className="mx-auto w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <value.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{value.title}</h3>
                <p className="mt-2 text-muted-foreground">{value.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground">Service Area</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We provide pickup and drop-off throughout {siteConfig.serviceArea}, including:
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {siteConfig.suburbs.map((suburb) => (
              <span
                key={suburb}
                className="inline-flex items-center px-4 py-2 rounded-full bg-card border border-border text-foreground"
              >
                {suburb}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
