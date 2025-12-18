import type { Metadata } from "next"
import { guides, guideCategories } from "@/lib/guides"
import { siteConfig } from "@/lib/site-config"
import { KnowledgeHelper } from "@/components/KnowledgeHelper"
import { GuidesGrid } from "@/components/GuidesGrid"
import { CtaBand } from "@/components/CtaBand"

export const metadata: Metadata = {
  title: "Guides for Learners and Parents (Canberra)",
  description: `Plain-English guides for learner drivers and parents in Canberra. ACT licensing, logbook requirements, test preparation, and more. ${siteConfig.name}.`,
}

export default function GuidesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold sm:text-5xl text-balance">Guides for Learners and Parents (Canberra)</h1>
          <p className="mt-6 text-xl text-primary-foreground/70">
            Plain-English guides. Updated regularly. Links to official sources.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Guides Grid */}
            <div className="lg:col-span-2">
              <GuidesGrid guides={guides} categories={guideCategories} />
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <KnowledgeHelper />

              <div className="p-6 bg-secondary/50 rounded-2xl border border-border">
                <h3 className="font-semibold text-foreground">About these guides</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Our guides are written in plain English to help learner drivers and their families understand the
                  process of getting a licence in the ACT. We link to official sources so you can verify information and
                  find more details.
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                  While we strive to keep information current, always check with Access Canberra for the latest
                  requirements and fees.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Need personalised help?" description="Book a lesson and ask your instructor any questions." />
    </>
  )
}
