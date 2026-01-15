'use client'

import { useParams, useRouter } from 'next/navigation'
import { usePersonalization } from '@/context/PersonalizationContext'
import { PlatformSelector } from '@/components/PlatformSelector'
import { USE_CASE_CATEGORIES } from '@/data/categories'
import { PLATFORMS } from '@/types'
import { useEffect } from 'react'

export default function PromptSlugPage() {
  const params = useParams()
  const router = useRouter()
  const { platform } = usePersonalization()
  const slug = params.slug as string

  // Find the use case info
  const useCase = USE_CASE_CATEGORIES
    .flatMap(cat => cat.useCases)
    .find(uc => uc.slug === slug)

  // If platform is selected, redirect to full prompt page
  useEffect(() => {
    if (platform) {
      router.push(`/prompts/${slug}/${platform}`)
    }
  }, [platform, router, slug])

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-surface-900 mb-2">
          {useCase?.title || 'Select Platform'}
        </h1>
        <p className="text-surface-600">
          {useCase?.description || 'Choose your platform to see the prompt'}
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-lg font-semibold text-surface-900 mb-4 text-center">
          Which tool are you using?
        </h2>
        <PlatformSelector redirectTo={`/prompts/${slug}`} />
      </div>

      {/* Platform comparison for this use case */}
      {useCase && (
        <div className="mt-12">
          <h2 className="text-lg font-semibold text-surface-900 mb-4">
            Platform Comparison
          </h2>
          <div className="card">
            <table className="w-full">
              <thead>
                <tr className="border-b border-surface-200">
                  <th className="text-left py-2 text-surface-600 font-medium">Platform</th>
                  <th className="text-left py-2 text-surface-600 font-medium">Available</th>
                </tr>
              </thead>
              <tbody>
                {PLATFORMS.map(p => {
                  const available = useCase.platforms.includes(p.id)
                  return (
                    <tr key={p.id} className="border-b border-surface-100 last:border-0">
                      <td className="py-3">
                        <span className="font-medium text-surface-900">{p.name}</span>
                        <span className="text-sm text-surface-500 ml-2">{p.description}</span>
                      </td>
                      <td className="py-3">
                        {available ? (
                          <span className="text-green-600">Available</span>
                        ) : (
                          <span className="text-surface-400">Not available</span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
