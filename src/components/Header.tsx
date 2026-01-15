'use client'

import Link from 'next/link'
import { usePersonalization } from '@/context/PersonalizationContext'
import { PLATFORMS } from '@/types'
import { Search, Settings, ChevronDown } from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const { platform, setPlatform } = usePersonalization()
  const [showPlatformDropdown, setShowPlatformDropdown] = useState(false)

  const currentPlatform = PLATFORMS.find(p => p.id === platform)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-surface-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">VP</span>
            </div>
            <span className="font-semibold text-surface-900 hidden sm:block">
              Vibe Prompt Library
            </span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-1 sm:gap-2">
            {/* Browse */}
            <Link
              href="/browse"
              className="px-3 py-2 text-sm text-surface-600 hover:text-surface-900 hover:bg-surface-100 rounded-lg transition-colors"
            >
              Browse
            </Link>

            {/* Platform Selector */}
            <div className="relative">
              <button
                onClick={() => setShowPlatformDropdown(!showPlatformDropdown)}
                className="flex items-center gap-1 px-3 py-2 text-sm text-surface-600 hover:text-surface-900 hover:bg-surface-100 rounded-lg transition-colors"
              >
                <span className="hidden sm:inline">
                  {currentPlatform?.name || 'Platform'}
                </span>
                <span className="sm:hidden">
                  {currentPlatform?.name.slice(0, 3) || 'Plt'}
                </span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {showPlatformDropdown && (
                <>
                  <div
                    className="fixed inset-0"
                    onClick={() => setShowPlatformDropdown(false)}
                  />
                  <div className="absolute right-0 mt-2 w-56 bg-white border border-surface-200 rounded-xl shadow-lg py-2">
                    {PLATFORMS.map(p => (
                      <button
                        key={p.id}
                        onClick={() => {
                          setPlatform(p.id)
                          setShowPlatformDropdown(false)
                        }}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-surface-100 ${
                          platform === p.id ? 'text-primary-600 bg-primary-50' : 'text-surface-700'
                        }`}
                      >
                        <div className="font-medium">{p.name}</div>
                        <div className="text-xs text-surface-500">{p.description}</div>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Search */}
            <Link
              href="/search"
              className="p-2 text-surface-600 hover:text-surface-900 hover:bg-surface-100 rounded-lg transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </Link>

            {/* Settings */}
            <Link
              href="/settings"
              className="p-2 text-surface-600 hover:text-surface-900 hover:bg-surface-100 rounded-lg transition-colors"
              aria-label="Settings"
            >
              <Settings className="w-5 h-5" />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
