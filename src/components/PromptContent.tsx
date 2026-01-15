'use client'

import Link from 'next/link'
import { usePersonalization } from '@/context/PersonalizationContext'
import { CopyButton } from '@/components/CopyButton'
import { Collapsible } from '@/components/Collapsible'
import { PLATFORMS } from '@/types'
import type { Platform, ExperienceLevel } from '@/types'
import type { PromptFrontmatter } from '@/lib/prompts'

interface PromptContentProps {
  frontmatter: PromptFrontmatter
  availablePlatforms: Platform[]
  currentPlatform: Platform
  slug: string
}

export function PromptContent({
  frontmatter,
  availablePlatforms,
  currentPlatform,
  slug,
}: PromptContentProps) {
  const { experienceLevel, mode } = usePersonalization()
  const level = experienceLevel || 'beginner'
  const isLearnMode = mode === 'learn'

  // Get the right content variant based on experience level
  const getVariant = <T,>(variants: { beginner: T; builder: T; technical: T }): T => {
    return variants[level]
  }

  const mainPrompt = getVariant(frontmatter.prompts)

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-surface-500 mb-4">
        <Link href="/browse" className="hover:text-primary-600">Browse</Link>
        <span className="mx-2">/</span>
        <Link href={`/prompts/${slug}`} className="hover:text-primary-600">{frontmatter.title}</Link>
        <span className="mx-2">/</span>
        <span className="text-surface-900">{PLATFORMS.find(p => p.id === currentPlatform)?.name}</span>
      </nav>

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-surface-900 mb-2">
          {frontmatter.title}
        </h1>
        <p className="text-surface-600">
          Using {PLATFORMS.find(p => p.id === currentPlatform)?.name}
        </p>
      </div>

      {/* Platform tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {PLATFORMS.map(p => {
          const isAvailable = availablePlatforms.includes(p.id)
          return (
            <Link
              key={p.id}
              href={`/prompts/${slug}/${p.id}`}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                p.id === currentPlatform
                  ? 'bg-primary-100 text-primary-700'
                  : isAvailable
                  ? 'bg-surface-100 text-surface-600 hover:bg-surface-200'
                  : 'bg-surface-50 text-surface-300 cursor-not-allowed'
              }`}
              onClick={e => !isAvailable && e.preventDefault()}
            >
              {p.name}
            </Link>
          )
        })}
      </div>

      {/* Main Prompt Section */}
      <section className="mb-8">
        <h2 className="section-title">The Prompt</h2>
        <div className="prompt-block relative">
          <pre className="whitespace-pre-wrap text-surface-800 mb-4 bg-transparent p-0">
            {mainPrompt}
          </pre>
          <div className="flex justify-end">
            <CopyButton text={mainPrompt} variant="large" />
          </div>
        </div>
      </section>

      {/* Stuck? Section */}
      {frontmatter.stuckFixes && frontmatter.stuckFixes.length > 0 && (
        <section className="mb-8">
          <h2 className="section-title">Stuck?</h2>
          <div className="space-y-4">
            {frontmatter.stuckFixes.map((fix, index) => {
              const fixText = getVariant(fix.fix)
              return (
                <div key={index} className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="font-medium text-surface-900 mb-2">"{fix.symptom}"</p>
                  <div className="flex items-start gap-2">
                    <span className="text-red-600">→</span>
                    <div className="flex-1">
                      <code className="text-sm text-surface-700 block mb-2">{fixText}</code>
                      <CopyButton text={fixText} />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )}

      {/* Why This Works - conditional on mode */}
      {frontmatter.whyThisWorks && (isLearnMode || level !== 'beginner') && (
        <section className="mb-8">
          <Collapsible title="Why This Works" defaultOpen={isLearnMode}>
            <div className="prose prose-surface max-w-none">
              <p className="whitespace-pre-wrap text-surface-700">
                {getVariant(frontmatter.whyThisWorks)}
              </p>
            </div>
          </Collapsible>
        </section>
      )}

      {/* Common Mistakes */}
      {frontmatter.commonMistakes && isLearnMode && (
        <section className="mb-8">
          <Collapsible title="Common Mistakes" defaultOpen={isLearnMode}>
            <div className="space-y-4">
              <div>
                <p className="font-medium text-surface-700 mb-2">What you probably typed:</p>
                <code className="block bg-surface-100 p-3 rounded-lg text-surface-600">
                  "{frontmatter.commonMistakes.naivePrompt}"
                </code>
              </div>
              <div>
                <p className="font-medium text-surface-700 mb-2">Why it failed:</p>
                <ul className="list-disc list-inside space-y-1 text-surface-600">
                  {frontmatter.commonMistakes.reasons.map((reason, i) => (
                    <li key={i}>{reason}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Collapsible>
        </section>
      )}

      {/* What Breaks Next */}
      {frontmatter.whatBreaksNext && frontmatter.whatBreaksNext.length > 0 && (
        <section className="mb-8">
          <h2 className="section-title">What Breaks Next</h2>
          <div className="space-y-4">
            {frontmatter.whatBreaksNext.map((item, index) => (
              <Collapsible
                key={index}
                title={`${index + 1}. ${item.symptom}`}
                defaultOpen={isLearnMode}
              >
                <div className="space-y-4">
                  <div>
                    <p className="font-medium text-surface-700 mb-1">Why this happens:</p>
                    <p className="text-surface-600">{getVariant(item.why)}</p>
                  </div>
                  <div>
                    <p className="font-medium text-surface-700 mb-1">Fix:</p>
                    <div className="bg-surface-50 p-3 rounded-lg flex items-start gap-2">
                      <code className="flex-1 text-sm text-surface-700">{getVariant(item.fix)}</code>
                      <CopyButton text={getVariant(item.fix)} />
                    </div>
                  </div>
                </div>
              </Collapsible>
            ))}
          </div>
        </section>
      )}

      {/* Full Build Sequence */}
      {frontmatter.buildSequence && isLearnMode && (
        <section className="mb-8">
          <Collapsible title="Full Build Sequence" defaultOpen={isLearnMode}>
            <p className="text-surface-600 mb-4">
              If starting from scratch, do it in this order:
            </p>
            <ol className="space-y-3">
              {frontmatter.buildSequence.map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </span>
                  <div>
                    {step.link ? (
                      <Link href={step.link} className="font-medium text-primary-600 hover:underline">
                        {step.step}
                      </Link>
                    ) : (
                      <span className="font-medium text-surface-900">{step.step}</span>
                    )}
                    <p className="text-sm text-surface-500">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Collapsible>
        </section>
      )}

      {/* Platform Comparison */}
      {frontmatter.platformComparison && isLearnMode && (
        <section className="mb-8">
          <Collapsible title="Platform Comparison" defaultOpen={isLearnMode}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-surface-200">
                    <th className="text-left py-2 text-surface-600 font-medium">Platform</th>
                    <th className="text-left py-2 text-surface-600 font-medium">Fit</th>
                    <th className="text-left py-2 text-surface-600 font-medium">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(frontmatter.platformComparison).map(([platform, info]) => (
                    <tr key={platform} className="border-b border-surface-100 last:border-0">
                      <td className="py-3 font-medium text-surface-900">
                        {PLATFORMS.find(p => p.id === platform)?.name || platform}
                      </td>
                      <td className="py-3">
                        <StarRating rating={info.rating} />
                      </td>
                      <td className="py-3 text-surface-600 text-sm">{info.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 space-y-2">
              <p className="text-sm">
                <span className="font-medium text-green-700">Best choice:</span>{' '}
                <span className="text-surface-600">{frontmatter.bestFor}</span>
              </p>
              <p className="text-sm">
                <span className="font-medium text-red-700">Avoid:</span>{' '}
                <span className="text-surface-600">{frontmatter.avoidFor}</span>
              </p>
            </div>
          </Collapsible>
        </section>
      )}

      {/* Related Prompts */}
      {frontmatter.relatedPrompts && frontmatter.relatedPrompts.length > 0 && (
        <section className="mb-8">
          <h2 className="section-title">Related Prompts</h2>
          <div className="grid gap-3">
            {frontmatter.relatedPrompts.map((related, index) => (
              <Link
                key={index}
                href={`/prompts/${related.slug}/${related.platform}`}
                className="flex items-center justify-between p-4 bg-surface-50 hover:bg-surface-100 rounded-lg transition-colors group"
              >
                <div>
                  <span className="font-medium text-surface-900 group-hover:text-primary-600">
                    {related.description}
                  </span>
                  <span className="text-xs text-surface-400 ml-2">
                    {related.relationship === 'next' && '→ Next step'}
                    {related.relationship === 'previous' && '← Previous step'}
                    {related.relationship === 'alternative' && '↔ Alternative'}
                    {related.relationship === 'optional-next' && '→ Optional'}
                  </span>
                </div>
                <span className="text-surface-400 group-hover:text-primary-600">→</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(star => (
        <span
          key={star}
          className={star <= rating ? 'text-yellow-500' : 'text-surface-300'}
        >
          ★
        </span>
      ))}
    </div>
  )
}
