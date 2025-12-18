import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Calendar, ExternalLink, ChevronRight, Lightbulb } from "lucide-react"
import ReactMarkdown from "react-markdown"
import { guides, getGuideBySlug } from "@/lib/guides"
import { siteConfig } from "@/lib/site-config"
import { GlassCard } from "@/components/GlassCard"
import { CtaBand } from "@/components/CtaBand"
import { ArticleJsonLd, FaqPageJsonLd, BreadcrumbListJsonLd } from "@/components/seo/jsonld"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

interface GuidePageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return guides.map((guide) => ({
    slug: guide.slug,
  }))
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuideBySlug(slug)

  if (!guide) {
    return {
      title: "Guide Not Found",
    }
  }

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      type: "article",
      modifiedTime: guide.lastUpdated,
    },
  }
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params
  const guide = getGuideBySlug(slug)

  if (!guide) {
    notFound()
  }

  const breadcrumbs = [
    { name: "Home", url: siteConfig.baseUrl },
    { name: "Guides", url: `${siteConfig.baseUrl}/guides` },
    { name: guide.title, url: `${siteConfig.baseUrl}/guides/${guide.slug}` },
  ]

  return (
    <>
      <ArticleJsonLd
        title={guide.title}
        description={guide.metaDescription}
        url={`${siteConfig.baseUrl}/guides/${guide.slug}`}
        dateModified={guide.lastUpdated}
      />
      <BreadcrumbListJsonLd items={breadcrumbs} />
      {guide.faqs && guide.faqs.length > 0 && <FaqPageJsonLd faqs={guide.faqs} />}

      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-primary-foreground/60 mb-6">
            <Link href="/" className="hover:text-primary-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/guides" className="hover:text-primary-foreground transition-colors">
              Guides
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-primary-foreground/80">{guide.category}</span>
          </nav>

          <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl text-balance">{guide.title}</h1>
          <p className="mt-6 text-xl text-primary-foreground/70">{guide.heroSummary}</p>

          <div className="mt-6 flex items-center gap-4 text-sm text-primary-foreground/60">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>Last updated: {guide.lastUpdated}</span>
            </div>
            <span>•</span>
            <span>{guide.readTimeMinutes} min read</span>
          </div>
        </div>
      </section>

      {/* Key Takeaways */}
      <section className="py-12 bg-secondary/50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <GlassCard className="p-6">
            <div className="flex items-start gap-3">
              <Lightbulb className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="font-semibold text-foreground">Key Takeaways</h2>
                <ul className="mt-3 space-y-2">
                  {guide.keyTakeaways.map((takeaway, index) => (
                    <li key={index} className="flex items-start gap-2 text-foreground/80">
                      <span className="text-accent">•</span>
                      {takeaway}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-background">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <article className="prose max-w-none">
            <ReactMarkdown>{guide.contentMarkdown}</ReactMarkdown>
          </article>
        </div>
      </section>

      {/* FAQs */}
      {guide.faqs && guide.faqs.length > 0 && (
        <section className="py-12 bg-secondary/50">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-foreground">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="mt-6">
              {guide.faqs.map((faq, index) => (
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
      )}

      {/* Sources */}
      <section className="py-12 bg-background">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-foreground">Sources and Further Reading</h2>
          <ul className="mt-4 space-y-3">
            {guide.sources.map((source, index) => (
              <li key={index}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground/80 hover:text-accent transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>{source.title}</span>
                  <span className="text-muted-foreground text-sm">— {source.publisher}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Last Updated */}
      <section className="py-8 bg-secondary/50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-muted-foreground">
            This guide was last updated on <strong className="text-foreground">{guide.lastUpdated}</strong>. Information
            may change. Always verify with official sources before making decisions.
          </p>
        </div>
      </section>

      {/* Related */}
      <section className="py-12 bg-background">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 text-sm">
            <Link href="/guides" className="text-muted-foreground hover:text-accent transition-colors">
              ← Back to all guides
            </Link>
            <span className="text-border">|</span>
            <Link href="/services" className="text-muted-foreground hover:text-accent transition-colors">
              View our services
            </Link>
            <span className="text-border">|</span>
            <Link href="/book" className="text-muted-foreground hover:text-accent transition-colors">
              Book a lesson
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Have questions?"
        description="Book a lesson and get personalised guidance from your instructor."
      />
    </>
  )
}
