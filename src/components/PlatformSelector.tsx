'use client'

import { usePersonalization } from '@/context/PersonalizationContext'
import { PLATFORMS } from '@/types'
import { useRouter } from 'next/navigation'

interface PlatformSelectorProps {
  redirectTo?: string
  onSelect?: () => void
}

export function PlatformSelector({ redirectTo, onSelect }: PlatformSelectorProps) {
  const { platform, setPlatform } = usePersonalization()
  const router = useRouter()

  const handleSelect = (platformId: typeof PLATFORMS[number]['id']) => {
    setPlatform(platformId)
    if (onSelect) {
      onSelect()
    }
    if (redirectTo) {
      router.push(`${redirectTo}/${platformId}`)
    }
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {PLATFORMS.map(p => (
        <button
          key={p.id}
          onClick={() => handleSelect(p.id)}
          className={`text-left p-5 rounded-xl border-2 transition-all hover:shadow-md ${
            platform === p.id
              ? 'border-primary-500 bg-primary-50'
              : 'border-surface-200 hover:border-primary-300'
          }`}
        >
          <div className="flex items-center gap-3 mb-2">
            <PlatformIcon platform={p.id} />
            <span className="font-semibold text-surface-900">{p.name}</span>
          </div>
          <p className="text-sm text-surface-600">{p.description}</p>
        </button>
      ))}
    </div>
  )
}

function PlatformIcon({ platform }: { platform: string }) {
  const icons: Record<string, string> = {
    lovable: '💜',
    bolt: '⚡',
    v0: '▲',
    replit: '🔄',
    cursor: '🖱️',
  }

  return (
    <div className="w-10 h-10 bg-surface-100 rounded-lg flex items-center justify-center text-xl">
      {icons[platform] || '📦'}
    </div>
  )
}
