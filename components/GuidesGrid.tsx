"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Search, Calendar, ChevronRight, Clock } from "lucide-react"
import type { Guide } from "@/lib/guides"
import { GlassCard } from "@/components/GlassCard"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface GuidesGridProps {
  guides: Guide[]
  categories: Record<string, string>
}

export function GuidesGrid({ guides, categories }: GuidesGridProps) {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredGuides = useMemo(() => {
    return guides.filter((guide) => {
      const searchLower = search.toLowerCase()
      const matchesSearch =
        !search ||
        guide.title.toLowerCase().includes(searchLower) ||
        guide.metaDescription.toLowerCase().includes(searchLower) ||
        guide.keywords.some((k) => k.toLowerCase().includes(searchLower))

      const matchesCategory = !selectedCategory || guide.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [guides, search, selectedCategory])

  const uniqueCategories = useMemo(() => {
    const cats = new Set(guides.map((g) => g.category))
    return Array.from(cats)
  }, [guides])

  return (
    <div>
      {/* Search and Filter */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search guides..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedCategory === null ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(null)}
          >
            All
          </Button>
          {uniqueCategories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="mt-8 space-y-4">
        {filteredGuides.length === 0 ? (
          <p className="text-muted-foreground py-8 text-center">No guides found matching your search.</p>
        ) : (
          filteredGuides.map((guide) => (
            <Link key={guide.slug} href={`/guides/${guide.slug}`}>
              <GlassCard className="p-6 hover:shadow-md transition-shadow" hover>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
                      {guide.category}
                    </span>
                    <h2 className="mt-2 text-lg font-semibold text-foreground">{guide.title}</h2>
                    <p className="mt-1 text-muted-foreground line-clamp-2">{guide.metaDescription}</p>
                    <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>Updated {guide.lastUpdated}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{guide.readTimeMinutes} min</span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-2" />
                </div>
              </GlassCard>
            </Link>
          ))
        )}
      </div>
    </div>
  )
}
