export type ExperienceLevel = 'beginner' | 'builder' | 'technical'

export type Platform = 'lovable' | 'bolt' | 'v0' | 'replit' | 'cursor'

export type Mode = 'fix' | 'learn'

export interface PersonalizationState {
  experienceLevel: ExperienceLevel | null
  platform: Platform | null
  mode: Mode
  hasCompletedOnboarding: boolean
}

export interface PromptVariant {
  beginner: string
  builder: string
  technical: string
}

export interface StuckFix {
  symptom: string
  fix: PromptVariant
}

export interface WhatBreaksNext {
  symptom: string
  why: PromptVariant
  fix: PromptVariant
}

export interface BuildStep {
  step: string
  description: string
  link: string | null
}

export interface PlatformRating {
  rating: number
  note: string
}

export interface RelatedPrompt {
  slug: string
  platform: Platform
  relationship: 'next' | 'previous' | 'alternative' | 'optional-next'
  description: string
}

export interface PromptEntry {
  title: string
  slug: string
  platform: Platform
  category: string
  tier: number
  keywords: string[]
  prerequisites: string[]
  prompts: PromptVariant
  stuckFixes: StuckFix[]
  whyThisWorks: PromptVariant
  commonMistakes: {
    naivePrompt: string
    reasons: string[]
  }
  whatBreaksNext: WhatBreaksNext[]
  buildSequence: BuildStep[]
  platformComparison: Record<Platform, PlatformRating>
  bestFor: string
  avoidFor: string
  relatedPrompts: RelatedPrompt[]
}

export interface UseCase {
  id: string
  title: string
  description: string
  slug: string
  category: string
  tier: number
  platforms: Platform[]
}

export interface Category {
  id: string
  letter: string
  title: string
  description: string
  icon: string
  useCases: UseCase[]
}

export interface ProblemCategory {
  id: string
  title: string
  description: string
  icon: string
  problems: {
    title: string
    description: string
    slug: string
  }[]
}

export const PLATFORMS: { id: Platform; name: string; description: string }[] = [
  { id: 'lovable', name: 'Lovable', description: 'Full-stack app builder, best for non-coders' },
  { id: 'bolt', name: 'Bolt', description: 'Full-stack, fast MVPs' },
  { id: 'v0', name: 'v0', description: 'UI component generator only' },
  { id: 'replit', name: 'Replit', description: 'Cloud IDE, multiple languages' },
  { id: 'cursor', name: 'Cursor', description: 'AI-powered IDE for developers' },
]

export const EXPERIENCE_LEVELS: { id: ExperienceLevel; title: string; description: string }[] = [
  { id: 'beginner', title: 'This is my first time', description: "I'll show you the basics" },
  { id: 'builder', title: "I've shipped a few things", description: "I'll skip the basics" },
  { id: 'technical', title: 'I can code, using these for speed', description: "I'll be technical and concise" },
]
