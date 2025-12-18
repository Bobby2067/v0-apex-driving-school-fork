"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Search, BookOpen } from "lucide-react"
import { guides } from "@/lib/guides"
import { GlassCard } from "@/components/GlassCard"
import { Input } from "@/components/ui/input"

export function KnowledgeHelper() {
  const [query, setQuery] = useState("")

  const suggestions = useMemo(() => {
    if (!query.trim()) return []

    const lowerQuery = query.toLowerCase()
    return guides
      .filter(
        (guide) =>
          guide.title.toLowerCase().includes(lowerQuery) ||
          guide.excerpt.toLowerCase().includes(lowerQuery) ||
          guide.keyTakeaways.some((t) => t.toLowerCase().includes(lowerQuery)) ||
          guide.category.toLowerCase().includes(lowerQuery),
      )
      .slice(0, 3)
  }, [query])

  return (
    <GlassCard className="p-6">
      <div className="flex items-center gap-3 mb-4">
        <BookOpen className="h-5 w-5 text-slate-600" />
        <h3 className="font-semibold text-slate-900">Find answers in our guides</h3>
      </div>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <Input
          type="text"
          placeholder="Search guides (e.g., logbook, test, licence)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10"
        />
      </div>
      {suggestions.length > 0 && (
        <ul className="mt-4 space-y-2">
          {suggestions.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={`/guides/${guide.slug}`}
                className="block p-3 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <p className="font-medium text-slate-900">{guide.title}</p>
                <p className="text-sm text-slate-600 line-clamp-1">{guide.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {query && suggestions.length === 0 && (
        <p className="mt-4 text-sm text-slate-500">
          No guides found. Try different keywords or{" "}
          <Link href="/guides" className="text-slate-900 underline">
            browse all guides
          </Link>
          .
        </p>
      )}
    </GlassCard>
  )
}
