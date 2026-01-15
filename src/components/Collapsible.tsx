'use client'

import { useState, ReactNode } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'

interface CollapsibleProps {
  title: string
  children: ReactNode
  defaultOpen?: boolean
}

export function Collapsible({ title, children, defaultOpen = false }: CollapsibleProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="border border-surface-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-surface-50 hover:bg-surface-100 transition-colors"
      >
        <span className="font-medium text-surface-900">{title}</span>
        {isOpen ? (
          <ChevronDown className="w-5 h-5 text-surface-500" />
        ) : (
          <ChevronRight className="w-5 h-5 text-surface-500" />
        )}
      </button>
      {isOpen && (
        <div className="p-4 border-t border-surface-200">
          {children}
        </div>
      )}
    </div>
  )
}
