import type { Metadata } from "next"
import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { GlassCard } from "@/components/GlassCard"
import { CtaBand } from "@/components/CtaBand"
import { LocalBusinessJsonLd } from "@/components/seo/jsonld"
import { ContactForm } from "@/components/ContactForm"

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${siteConfig.name} for driving lessons in ${siteConfig.serviceArea}. Call ${siteConfig.phone.display} or email ${siteConfig.email}.`,
}

export default function ContactPage() {
  return (
    <>
      <LocalBusinessJsonLd />

      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold sm:text-5xl">Contact</h1>
          <p className="mt-6 text-xl text-primary-foreground/70">Get in touch to book a lesson or ask a question</p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Details */}
            <div>
              <h2 className="text-2xl font-bold text-foreground">Get in Touch</h2>
              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Phone</p>
                    <a
                      href={`tel:${siteConfig.phone.tel}`}
                      className="text-muted-foreground hover:text-accent transition-colors text-lg"
                    >
                      {siteConfig.phone.display}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-muted-foreground hover:text-accent transition-colors"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Service Area</p>
                    <p className="text-muted-foreground">{siteConfig.serviceArea}</p>
                    <p className="text-sm text-muted-foreground/70 mt-1">Including: {siteConfig.suburbs.join(", ")}</p>
                  </div>
                </div>
              </div>

              {/* Hours Table */}
              <div className="mt-10">
                <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  <Clock className="h-5 w-5 text-accent" />
                  Hours
                </h3>
                <table className="mt-4 w-full text-sm">
                  <tbody className="divide-y divide-border">
                    <tr>
                      <td className="py-2 text-muted-foreground">Monday - Friday</td>
                      <td className="py-2 text-foreground text-right">7:00am - 8:30pm</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-muted-foreground">Saturday</td>
                      <td className="py-2 text-foreground text-right">7:00am - 7:00pm</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-muted-foreground">Sunday</td>
                      <td className="py-2 text-foreground text-right">By appointment</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <GlassCard className="p-8">
                <h2 className="text-2xl font-bold text-foreground">Send a Message</h2>
                <p className="mt-2 text-muted-foreground">
                  Have a question? Fill out the form below and we will get back to you.
                </p>
                <ContactForm />
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
