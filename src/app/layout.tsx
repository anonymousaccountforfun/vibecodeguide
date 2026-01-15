import type { Metadata } from 'next'
import { PersonalizationProvider } from '@/context/PersonalizationContext'
import { Header } from '@/components/Header'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vibe Prompt Library',
  description: 'Platform-specific prompts for vibe coders. Find working prompts in seconds.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <PersonalizationProvider>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <footer className="border-t border-surface-200 py-6 mt-12">
            <div className="max-w-6xl mx-auto px-4 text-center text-surface-500 text-sm">
              Vibe Prompt Library - Faster than asking an LLM
            </div>
          </footer>
        </PersonalizationProvider>
      </body>
    </html>
  )
}
