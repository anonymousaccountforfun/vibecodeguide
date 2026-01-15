'use client'

import { useState } from 'react'
import { Copy, Check } from 'lucide-react'

interface CopyButtonProps {
  text: string
  className?: string
  variant?: 'default' | 'large'
}

export function CopyButton({ text, className = '', variant = 'default' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (variant === 'large') {
    return (
      <button
        onClick={handleCopy}
        className={`btn btn-primary ${className}`}
      >
        {copied ? (
          <>
            <Check className="w-5 h-5 mr-2" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="w-5 h-5 mr-2" />
            Copy Prompt
          </>
        )}
      </button>
    )
  }

  return (
    <button
      onClick={handleCopy}
      className={`p-2 hover:bg-surface-200 rounded-lg transition-colors ${className}`}
      title="Copy to clipboard"
    >
      {copied ? (
        <Check className="w-4 h-4 text-green-600" />
      ) : (
        <Copy className="w-4 h-4 text-surface-500" />
      )}
    </button>
  )
}
