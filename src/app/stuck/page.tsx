'use client'

import { usePersonalization } from '@/context/PersonalizationContext'
import { PlatformSelector } from '@/components/PlatformSelector'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function StuckPage() {
  const { platform } = usePersonalization()
  const router = useRouter()

  // If platform is already selected, redirect to platform-specific stuck page
  useEffect(() => {
    if (platform) {
      router.push(`/stuck/${platform}`)
    }
  }, [platform, router])

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-surface-900 mb-2">
          What tool are you using?
        </h1>
        <p className="text-surface-600">
          Select your platform to see relevant fixes
        </p>
      </div>

      <PlatformSelector redirectTo="/stuck" />
    </div>
  )
}
