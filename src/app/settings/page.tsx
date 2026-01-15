'use client'

import { usePersonalization } from '@/context/PersonalizationContext'
import { EXPERIENCE_LEVELS, PLATFORMS } from '@/types'
import { Sparkles, Wrench, Code, RotateCcw } from 'lucide-react'

const EXPERIENCE_ICONS = {
  beginner: Sparkles,
  builder: Wrench,
  technical: Code,
}

export default function SettingsPage() {
  const {
    experienceLevel,
    platform,
    setExperienceLevel,
    setPlatform,
    resetPreferences,
  } = usePersonalization()

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-surface-900 mb-2">Settings</h1>
        <p className="text-surface-600">Customize your Vibe Prompt Library experience</p>
      </div>

      {/* Experience Level */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-surface-900 mb-4">Experience Level</h2>
        <p className="text-surface-600 mb-4">
          This controls the language and detail level of prompts shown to you.
        </p>
        <div className="space-y-3">
          {EXPERIENCE_LEVELS.map(level => {
            const Icon = EXPERIENCE_ICONS[level.id]
            return (
              <button
                key={level.id}
                onClick={() => setExperienceLevel(level.id)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  experienceLevel === level.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-surface-200 hover:border-surface-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      experienceLevel === level.id ? 'bg-primary-100' : 'bg-surface-100'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 ${
                        experienceLevel === level.id ? 'text-primary-600' : 'text-surface-500'
                      }`}
                    />
                  </div>
                  <div>
                    <div className="font-medium text-surface-900">{level.title}</div>
                    <div className="text-sm text-surface-500">{level.description}</div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* Default Platform */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-surface-900 mb-4">Default Platform</h2>
        <p className="text-surface-600 mb-4">
          This is your default platform when browsing prompts. You can always switch.
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          {PLATFORMS.map(p => (
            <button
              key={p.id}
              onClick={() => setPlatform(p.id)}
              className={`text-left p-4 rounded-xl border-2 transition-all ${
                platform === p.id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-surface-200 hover:border-surface-300'
              }`}
            >
              <div className="font-medium text-surface-900">{p.name}</div>
              <div className="text-sm text-surface-500">{p.description}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Reset */}
      <section className="pt-8 border-t border-surface-200">
        <h2 className="text-xl font-semibold text-surface-900 mb-4">Reset Preferences</h2>
        <p className="text-surface-600 mb-4">
          Clear all saved preferences and start fresh.
        </p>
        <button
          onClick={resetPreferences}
          className="btn btn-secondary flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Reset All Preferences
        </button>
      </section>
    </div>
  )
}
