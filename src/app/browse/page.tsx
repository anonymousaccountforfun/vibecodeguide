'use client'

import Link from 'next/link'
import { USE_CASE_CATEGORIES } from '@/data/categories'
import { usePersonalization } from '@/context/PersonalizationContext'

export default function BrowsePage() {
  const { platform } = usePersonalization()

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-surface-900 mb-2">
          What do you want to build?
        </h1>
        <p className="text-surface-600">
          Browse prompts by what you're trying to accomplish
        </p>
      </div>

      <div className="space-y-8">
        {USE_CASE_CATEGORIES.map(category => (
          <div key={category.id} className="card">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-surface-100 rounded-xl flex items-center justify-center text-2xl">
                {category.icon}
              </div>
              <div>
                <h2 className="text-xl font-semibold text-surface-900">
                  {category.letter}. {category.title}
                </h2>
                <p className="text-surface-500">{category.description}</p>
              </div>
            </div>

            <div className="grid gap-2">
              {category.useCases.map(useCase => (
                <Link
                  key={useCase.id}
                  href={
                    platform
                      ? `/prompts/${useCase.slug}/${platform}`
                      : `/prompts/${useCase.slug}`
                  }
                  className="flex items-center justify-between p-4 bg-surface-50 hover:bg-surface-100 rounded-lg transition-colors group"
                >
                  <div>
                    <h3 className="font-medium text-surface-900 group-hover:text-primary-600">
                      {useCase.title}
                    </h3>
                    <p className="text-sm text-surface-500">{useCase.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <TierBadge tier={useCase.tier} />
                    <span className="text-surface-400 group-hover:text-primary-600">→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function TierBadge({ tier }: { tier: number }) {
  const labels: Record<number, { label: string; color: string }> = {
    1: { label: 'Simple', color: 'bg-green-100 text-green-700' },
    2: { label: 'Basic', color: 'bg-blue-100 text-blue-700' },
    3: { label: 'Medium', color: 'bg-yellow-100 text-yellow-700' },
    4: { label: 'Complex', color: 'bg-orange-100 text-orange-700' },
    5: { label: 'Advanced', color: 'bg-red-100 text-red-700' },
  }

  const { label, color } = labels[tier] || labels[3]

  return (
    <span className={`text-xs px-2 py-1 rounded-full ${color}`}>
      {label}
    </span>
  )
}
