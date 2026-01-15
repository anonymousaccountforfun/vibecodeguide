'use client'

import Link from 'next/link'
import { usePersonalization } from '@/context/PersonalizationContext'
import { AlertCircle, BookOpen } from 'lucide-react'

export function ModeSelection() {
  const { setMode, platform } = usePersonalization()

  const handleStuckClick = () => {
    setMode('fix')
  }

  const handleLearnClick = () => {
    setMode('learn')
  }

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <Link
        href={platform ? `/stuck/${platform}` : '/stuck'}
        onClick={handleStuckClick}
        className="group relative bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200 hover:border-red-400 rounded-2xl p-6 sm:p-8 transition-all hover:shadow-lg"
      >
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
            <AlertCircle className="w-7 h-7 text-red-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-surface-900 mb-1">
              I'm stuck right now
            </h2>
            <p className="text-surface-600">
              Something isn't working. Get a fix and get back to building.
            </p>
          </div>
        </div>
        <div className="absolute bottom-4 right-4 text-red-600 font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
          Find a fix →
        </div>
      </Link>

      <Link
        href="/browse"
        onClick={handleLearnClick}
        className="group relative bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 hover:border-blue-400 rounded-2xl p-6 sm:p-8 transition-all hover:shadow-lg"
      >
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
            <BookOpen className="w-7 h-7 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-surface-900 mb-1">
              I'm planning or learning
            </h2>
            <p className="text-surface-600">
              Explore prompts, compare platforms, and understand patterns.
            </p>
          </div>
        </div>
        <div className="absolute bottom-4 right-4 text-blue-600 font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
          Browse prompts →
        </div>
      </Link>
    </div>
  )
}
