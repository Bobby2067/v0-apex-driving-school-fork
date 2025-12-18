import { Phone, ArrowRight } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { Button } from "@/components/ui/button"

interface CtaBandProps {
  title?: string
  description?: string
}

export function CtaBand({
  title = "Ready to start driving?",
  description = "Book your first lesson online or give us a call.",
}: CtaBandProps) {
  return (
    <section className="relative bg-primary py-20 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "3s" }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-primary-foreground sm:text-4xl lg:text-5xl">
          {title.split(" ").map((word, i) => (
            <span key={i} className={i === title.split(" ").length - 1 ? "gradient-text" : ""}>
              {word}
              {i < title.split(" ").length - 1 ? " " : ""}
            </span>
          ))}
        </h2>
        <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl mx-auto">{description}</p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 btn-shine font-semibold group"
          >
            <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer">
              Book Online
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
    </section>
  )
}
