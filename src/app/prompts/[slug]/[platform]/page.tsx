import { notFound } from 'next/navigation'
import { getPromptBySlugAndPlatform, getPromptPlatforms } from '@/lib/prompts'
import { PromptContent } from '@/components/PromptContent'
import type { Platform } from '@/types'
import { PLATFORMS } from '@/types'
import Link from 'next/link'

interface Props {
  params: Promise<{
    slug: string
    platform: string
  }>
}

export default async function PromptPage({ params }: Props) {
  const { slug, platform } = await params
  const platformId = platform as Platform

  // Validate platform
  if (!PLATFORMS.find(p => p.id === platformId)) {
    notFound()
  }

  // Try to load the prompt from MDX
  const prompt = getPromptBySlugAndPlatform(slug, platformId)

  // Get available platforms for this slug
  const availablePlatforms = getPromptPlatforms(slug)

  // If prompt exists, show full content
  if (prompt) {
    return (
      <PromptContent
        frontmatter={prompt.frontmatter}
        availablePlatforms={availablePlatforms}
        currentPlatform={platformId}
        slug={slug}
      />
    )
  }

  // Otherwise show placeholder
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <nav className="text-sm text-surface-500 mb-4">
          <Link href="/browse" className="hover:text-primary-600">Browse</Link>
          <span className="mx-2">/</span>
          <Link href={`/prompts/${slug}`} className="hover:text-primary-600">{slug}</Link>
          <span className="mx-2">/</span>
          <span className="text-surface-900">{PLATFORMS.find(p => p.id === platformId)?.name}</span>
        </nav>

        <h1 className="text-3xl font-bold text-surface-900 mb-2">
          {slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
        </h1>
        <p className="text-surface-600">
          Using {PLATFORMS.find(p => p.id === platformId)?.name}
        </p>
      </div>

      {/* Platform tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {PLATFORMS.map(p => (
          <Link
            key={p.id}
            href={`/prompts/${slug}/${p.id}`}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              p.id === platformId
                ? 'bg-primary-100 text-primary-700'
                : 'bg-surface-100 text-surface-600 hover:bg-surface-200'
            }`}
          >
            {p.name}
          </Link>
        ))}
      </div>

      {/* Placeholder content */}
      <div className="card bg-surface-50 text-center py-12">
        <p className="text-surface-500 mb-4">
          Prompt content coming soon for this platform.
        </p>
        <p className="text-sm text-surface-400">
          Check back later or view available prompts in the{' '}
          <Link href="/browse" className="text-primary-600 hover:underline">
            browse section
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
