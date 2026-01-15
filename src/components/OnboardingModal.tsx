'use client'

import { useState } from 'react'
import { usePersonalization } from '@/context/PersonalizationContext'
import { EXPERIENCE_LEVELS } from '@/types'
import type { ExperienceLevel } from '@/types'
import { Sparkles, Wrench, Code } from 'lucide-react'

const ICONS = {
  beginner: Sparkles,
  builder: Wrench,
  technical: Code,
}

export function OnboardingModal() {
  const { setExperienceLevel, completeOnboarding } = usePersonalization()
  const [selected, setSelected] = useState<ExperienceLevel | null>(null)

  const handleContinue = () => {
    if (selected) {
      setExperienceLevel(selected)
      completeOnboarding()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 sm:p-8">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-surface-900 mb-2">
            Quick question to personalize your experience
          </h2>
          <p className="text-surface-600">
            How much have you built with AI coding tools?
          </p>
        </div>

        <div className="space-y-3 mb-6">
          {EXPERIENCE_LEVELS.map(level => {
            const Icon = ICONS[level.id]
            return (
              <button
                key={level.id}
                onClick={() => setSelected(level.id)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  selected === level.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-surface-200 hover:border-surface-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      selected === level.id ? 'bg-primary-100' : 'bg-surface-100'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 ${
                        selected === level.id ? 'text-primary-600' : 'text-surface-500'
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

        <button
          onClick={handleContinue}
          disabled={!selected}
          className={`w-full btn btn-large ${
            selected
              ? 'btn-primary'
              : 'bg-surface-200 text-surface-400 cursor-not-allowed'
          }`}
        >
          Continue
        </button>

        <p className="text-center text-xs text-surface-500 mt-4">
          You can change this anytime in Settings
        </p>
      </div>
    </div>
  )
}
