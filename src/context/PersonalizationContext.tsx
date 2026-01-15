'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import Cookies from 'js-cookie'
import type { ExperienceLevel, Platform, Mode, PersonalizationState } from '@/types'

interface PersonalizationContextType extends PersonalizationState {
  setExperienceLevel: (level: ExperienceLevel) => void
  setPlatform: (platform: Platform) => void
  setMode: (mode: Mode) => void
  completeOnboarding: () => void
  resetPreferences: () => void
}

const defaultState: PersonalizationState = {
  experienceLevel: null,
  platform: null,
  mode: 'fix',
  hasCompletedOnboarding: false,
}

const PersonalizationContext = createContext<PersonalizationContextType | undefined>(undefined)

const COOKIE_KEYS = {
  experienceLevel: 'vpl_experience_level',
  platform: 'vpl_platform',
  hasCompletedOnboarding: 'vpl_onboarded',
}

export function PersonalizationProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersonalizationState>(defaultState)
  const [isHydrated, setIsHydrated] = useState(false)

  // Load from cookies on mount
  useEffect(() => {
    const experienceLevel = Cookies.get(COOKIE_KEYS.experienceLevel) as ExperienceLevel | undefined
    const platform = Cookies.get(COOKIE_KEYS.platform) as Platform | undefined
    const hasCompletedOnboarding = Cookies.get(COOKIE_KEYS.hasCompletedOnboarding) === 'true'

    setState({
      experienceLevel: experienceLevel || null,
      platform: platform || null,
      mode: 'fix',
      hasCompletedOnboarding,
    })
    setIsHydrated(true)
  }, [])

  const setExperienceLevel = (level: ExperienceLevel) => {
    Cookies.set(COOKIE_KEYS.experienceLevel, level, { expires: 365 })
    setState(prev => ({ ...prev, experienceLevel: level }))
  }

  const setPlatform = (platform: Platform) => {
    Cookies.set(COOKIE_KEYS.platform, platform, { expires: 30 })
    setState(prev => ({ ...prev, platform }))
  }

  const setMode = (mode: Mode) => {
    setState(prev => ({ ...prev, mode }))
  }

  const completeOnboarding = () => {
    Cookies.set(COOKIE_KEYS.hasCompletedOnboarding, 'true', { expires: 365 })
    setState(prev => ({ ...prev, hasCompletedOnboarding: true }))
  }

  const resetPreferences = () => {
    Object.values(COOKIE_KEYS).forEach(key => Cookies.remove(key))
    setState(defaultState)
  }

  // Prevent hydration mismatch by not rendering children until cookies are loaded
  if (!isHydrated) {
    return null
  }

  return (
    <PersonalizationContext.Provider
      value={{
        ...state,
        setExperienceLevel,
        setPlatform,
        setMode,
        completeOnboarding,
        resetPreferences,
      }}
    >
      {children}
    </PersonalizationContext.Provider>
  )
}

export function usePersonalization() {
  const context = useContext(PersonalizationContext)
  if (context === undefined) {
    throw new Error('usePersonalization must be used within a PersonalizationProvider')
  }
  return context
}
