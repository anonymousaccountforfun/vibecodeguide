'use client'

import { usePersonalization } from '@/context/PersonalizationContext'
import { OnboardingModal } from '@/components/OnboardingModal'
import { ModeSelection } from '@/components/ModeSelection'
import { AlertCircle, BookOpen } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const { hasCompletedOnboarding, experienceLevel } = usePersonalization()

  return (
    <>
      {!hasCompletedOnboarding && <OnboardingModal />}

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-surface-900 mb-4">
            Prompts that actually work
          </h1>
          <p className="text-xl text-surface-600 max-w-2xl mx-auto">
            Platform-specific prompts for Lovable, Bolt, v0, Replit, and Cursor.
            Copy, paste, and ship.
          </p>
        </div>

        {/* Mode Selection */}
        <ModeSelection />

        {/* Features */}
        <div className="mt-16 grid sm:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">30s</span>
            </div>
            <h3 className="font-semibold text-surface-900 mb-2">Find in seconds</h3>
            <p className="text-sm text-surface-600">
              No more iterating with ChatGPT. Find working prompts instantly.
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">5</span>
            </div>
            <h3 className="font-semibold text-surface-900 mb-2">Platform-specific</h3>
            <p className="text-sm text-surface-600">
              Same goal, different prompt. Tailored to each platform's quirks.
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">+</span>
            </div>
            <h3 className="font-semibold text-surface-900 mb-2">Pre-written fixes</h3>
            <p className="text-sm text-surface-600">
              Know what breaks next and have fixes ready before it happens.
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-16">
          <h2 className="text-lg font-semibold text-surface-900 mb-4 text-center">
            Popular Prompts
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link
              href="/prompts/signup-login/lovable"
              className="card card-hover flex items-start gap-4"
            >
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span>🔐</span>
              </div>
              <div>
                <h3 className="font-medium text-surface-900">Add signup and login</h3>
                <p className="text-sm text-surface-500">Let people create accounts</p>
              </div>
            </Link>
            <Link
              href="/prompts/waitlist/lovable"
              className="card card-hover flex items-start gap-4"
            >
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span>📧</span>
              </div>
              <div>
                <h3 className="font-medium text-surface-900">Create a waitlist</h3>
                <p className="text-sm text-surface-500">Collect emails before launch</p>
              </div>
            </Link>
            <Link
              href="/prompts/stripe-checkout/lovable"
              className="card card-hover flex items-start gap-4"
            >
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span>💳</span>
              </div>
              <div>
                <h3 className="font-medium text-surface-900">Add payments</h3>
                <p className="text-sm text-surface-500">Take payments with Stripe</p>
              </div>
            </Link>
            <Link
              href="/prompts/protect-routes/lovable"
              className="card card-hover flex items-start gap-4"
            >
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span>🛡️</span>
              </div>
              <div>
                <h3 className="font-medium text-surface-900">Protect pages</h3>
                <p className="text-sm text-surface-500">Only let logged-in users see pages</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
