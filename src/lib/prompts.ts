import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { Platform, PromptEntry } from '@/types'

const PROMPTS_DIR = path.join(process.cwd(), 'content/prompts')

export interface PromptFrontmatter {
  title: string
  slug: string
  platform: Platform
  category: string
  tier: number
  keywords: string[]
  prerequisites: string[]
  prompts: {
    beginner: string
    builder: string
    technical: string
  }
  stuckFixes: {
    symptom: string
    fix: {
      beginner: string
      builder: string
      technical: string
    }
  }[]
  whyThisWorks: {
    beginner: string
    builder: string
    technical: string
  }
  commonMistakes: {
    naivePrompt: string
    reasons: string[]
  }
  whatBreaksNext: {
    symptom: string
    why: {
      beginner: string
      builder: string
      technical: string
    }
    fix: {
      beginner: string
      builder: string
      technical: string
    }
  }[]
  buildSequence: {
    step: string
    description: string
    link: string | null
  }[]
  platformComparison: Record<Platform, {
    rating: number
    note: string
  }>
  bestFor: string
  avoidFor: string
  relatedPrompts: {
    slug: string
    platform: Platform
    relationship: string
    description: string
  }[]
}

export function getPromptBySlugAndPlatform(
  slug: string,
  platform: Platform
): { frontmatter: PromptFrontmatter; content: string } | null {
  const filePath = path.join(PROMPTS_DIR, slug, `${platform}.mdx`)

  if (!fs.existsSync(filePath)) {
    return null
  }

  const fileContent = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(fileContent)

  return {
    frontmatter: data as PromptFrontmatter,
    content,
  }
}

export function getAllPromptSlugs(): { slug: string; platform: Platform }[] {
  if (!fs.existsSync(PROMPTS_DIR)) {
    return []
  }

  const slugs: { slug: string; platform: Platform }[] = []
  const slugDirs = fs.readdirSync(PROMPTS_DIR)

  for (const slugDir of slugDirs) {
    const slugPath = path.join(PROMPTS_DIR, slugDir)
    if (!fs.statSync(slugPath).isDirectory()) continue

    const files = fs.readdirSync(slugPath)
    for (const file of files) {
      if (file.endsWith('.mdx')) {
        const platform = file.replace('.mdx', '') as Platform
        slugs.push({ slug: slugDir, platform })
      }
    }
  }

  return slugs
}

export function getPromptPlatforms(slug: string): Platform[] {
  const slugPath = path.join(PROMPTS_DIR, slug)

  if (!fs.existsSync(slugPath)) {
    return []
  }

  const files = fs.readdirSync(slugPath)
  return files
    .filter(f => f.endsWith('.mdx'))
    .map(f => f.replace('.mdx', '') as Platform)
}

export function searchPrompts(query: string): { slug: string; platform: Platform; title: string }[] {
  const allPrompts = getAllPromptSlugs()
  const results: { slug: string; platform: Platform; title: string }[] = []

  for (const { slug, platform } of allPrompts) {
    const prompt = getPromptBySlugAndPlatform(slug, platform)
    if (!prompt) continue

    const { frontmatter } = prompt
    const searchableText = [
      frontmatter.title,
      ...frontmatter.keywords,
      frontmatter.prompts.beginner,
      frontmatter.prompts.builder,
      frontmatter.prompts.technical,
    ].join(' ').toLowerCase()

    if (searchableText.includes(query.toLowerCase())) {
      results.push({
        slug,
        platform,
        title: frontmatter.title,
      })
    }
  }

  return results
}
