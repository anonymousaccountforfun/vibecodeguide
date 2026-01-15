'use client'

import { usePersonalization } from '@/context/PersonalizationContext'
import { PLATFORMS } from '@/types'
import { PROBLEM_CATEGORIES } from '@/data/categories'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { ChevronLeft, Search } from 'lucide-react'
import { useState } from 'react'

export default function StuckPlatformPage() {
  const params = useParams()
  const router = useRouter()
  const { setPlatform } = usePersonalization()
  const [searchQuery, setSearchQuery] = useState('')

  const platformId = params.platform as string
  const platform = PLATFORMS.find(p => p.id === platformId)

  useEffect(() => {
    if (platform) {
      setPlatform(platform.id)
    }
  }, [platform, setPlatform])

  if (!platform) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-surface-900 mb-4">Platform not found</h1>
        <Link href="/stuck" className="text-primary-600 hover:underline">
          Select a platform
        </Link>
      </div>
    )
  }

  const filteredCategories = searchQuery
    ? PROBLEM_CATEGORIES.map(cat => ({
        ...cat,
        problems: cat.problems.filter(
          p =>
            p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.description.toLowerCase().includes(searchQuery.toLowerCase())
        ),
      })).filter(cat => cat.problems.length > 0)
    : PROBLEM_CATEGORIES

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => router.push('/stuck')}
          className="p-2 hover:bg-surface-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-surface-900">
            What's going wrong?
          </h1>
          <p className="text-surface-600">
            Using <span className="font-medium">{platform.name}</span>
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
        <input
          type="text"
          placeholder="Describe your problem..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-surface-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      {/* Problem Categories */}
      <div className="space-y-6">
        {filteredCategories.map(category => (
          <div key={category.id}>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">{category.icon}</span>
              <div>
                <h2 className="font-semibold text-surface-900">{category.title}</h2>
                <p className="text-sm text-surface-500">{category.description}</p>
              </div>
            </div>

            <div className="grid gap-2 ml-10">
              {category.problems.map(problem => (
                <Link
                  key={problem.slug}
                  href={`/prompts/${problem.slug}/${platformId}?mode=fix`}
                  className="flex items-center justify-between p-4 bg-surface-50 hover:bg-surface-100 rounded-lg transition-colors group"
                >
                  <div>
                    <h3 className="font-medium text-surface-900 group-hover:text-primary-600">
                      {problem.title}
                    </h3>
                    <p className="text-sm text-surface-500">{problem.description}</p>
                  </div>
                  <span className="text-surface-400 group-hover:text-primary-600">→</span>
                </Link>
              ))}
            </div>
          </div>
        ))}

        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-surface-500 mb-4">No problems match your search.</p>
            <button
              onClick={() => setSearchQuery('')}
              className="text-primary-600 hover:underline"
            >
              Clear search
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
