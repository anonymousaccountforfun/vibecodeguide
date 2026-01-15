'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Search as SearchIcon } from 'lucide-react'
import { USE_CASE_CATEGORIES } from '@/data/categories'
import { usePersonalization } from '@/context/PersonalizationContext'
import { PLATFORMS } from '@/types'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const { platform } = usePersonalization()

  // Flatten all use cases for searching
  const allUseCases = useMemo(() => {
    return USE_CASE_CATEGORIES.flatMap(cat =>
      cat.useCases.map(uc => ({
        ...uc,
        categoryTitle: cat.title,
        categoryIcon: cat.icon,
      }))
    )
  }, [])

  // Filter based on search query
  const results = useMemo(() => {
    if (!query.trim()) return []

    const lowerQuery = query.toLowerCase()
    return allUseCases.filter(
      uc =>
        uc.title.toLowerCase().includes(lowerQuery) ||
        uc.description.toLowerCase().includes(lowerQuery) ||
        uc.categoryTitle.toLowerCase().includes(lowerQuery)
    )
  }, [query, allUseCases])

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-surface-900 mb-2">Search Prompts</h1>
        <p className="text-surface-600">Find prompts by what you're trying to do</p>
      </div>

      {/* Search Input */}
      <div className="relative mb-8">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
        <input
          type="text"
          placeholder="Try 'login', 'stripe', 'save data'..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          autoFocus
          className="w-full pl-12 pr-4 py-4 text-lg border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      {/* Results */}
      {query.trim() && (
        <div>
          <p className="text-sm text-surface-500 mb-4">
            {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
          </p>

          {results.length > 0 ? (
            <div className="space-y-3">
              {results.map(uc => (
                <Link
                  key={uc.id}
                  href={
                    platform
                      ? `/prompts/${uc.slug}/${platform}`
                      : `/prompts/${uc.slug}`
                  }
                  className="flex items-start gap-4 p-4 bg-surface-50 hover:bg-surface-100 rounded-xl transition-colors group"
                >
                  <div className="w-10 h-10 bg-surface-200 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                    {uc.categoryIcon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-surface-900 group-hover:text-primary-600">
                      {uc.title}
                    </h3>
                    <p className="text-sm text-surface-500">{uc.description}</p>
                    <p className="text-xs text-surface-400 mt-1">{uc.categoryTitle}</p>
                  </div>
                  <span className="text-surface-400 group-hover:text-primary-600">→</span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-surface-50 rounded-xl">
              <p className="text-surface-500 mb-2">No prompts found for "{query}"</p>
              <p className="text-sm text-surface-400">
                Try different keywords or{' '}
                <Link href="/browse" className="text-primary-600 hover:underline">
                  browse all prompts
                </Link>
              </p>
            </div>
          )}
        </div>
      )}

      {/* Empty state - popular searches */}
      {!query.trim() && (
        <div>
          <h2 className="text-lg font-semibold text-surface-900 mb-4">Popular Searches</h2>
          <div className="flex flex-wrap gap-2">
            {['login', 'auth', 'stripe', 'database', 'responsive', 'deploy', 'email', 'upload'].map(
              term => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="px-4 py-2 bg-surface-100 hover:bg-surface-200 rounded-lg text-surface-700 transition-colors"
                >
                  {term}
                </button>
              )
            )}
          </div>
        </div>
      )}
    </div>
  )
}
