# Vibe Prompt Library

A personalized, platform-specific prompt reference that helps non-technical users ("vibe coders") build functional applications using AI-powered tools.

## Vision

**Faster than asking an LLM.** Find a working prompt in under 30 seconds, copy it, paste it, and it works—compared to 15-45 minutes of iterating with ChatGPT or Claude.

## Supported Platforms

| Platform | Type | Best For |
|----------|------|----------|
| **Lovable** | Full-stack builder | Non-coders wanting complete apps |
| **Bolt** | Full-stack builder | Fast MVPs, standard patterns |
| **v0** | UI generator | Developers needing UI components |
| **Replit** | Cloud IDE | Technical users, experimentation |
| **Cursor** | AI IDE | Developers with existing codebases |

## Key Differentiators

1. **Platform-specific prompts** — Same user intent, different prompt per platform, with explanations of why each platform needs different phrasing
2. **Anticipatory troubleshooting** — Every prompt includes "What breaks next" with pre-written fixes
3. **Embedded learning** — Users absorb technical concepts passively through parenthetical translations and pattern naming
4. **Personalized by experience level** — Content adapts to beginner/builder/technical users and "just fix it" vs "teach me" modes

## Documentation

- [Full PRD](docs/PRD.md) — Complete product requirements document
- [Content Model](docs/content-model.md) — Use case categories and complexity tiers
- [Prompt Template](docs/prompt-template.md) — Template specification for prompt entries
- [Personalization Framework](docs/personalization.md) — How content adapts to users
- [Platform Guidelines](docs/platform-guidelines.md) — Platform-specific best practices
- [Glossary](docs/glossary.md) — Technical term translations for beginners

## Content Structure

```
content/
└── prompts/
    ├── signup-login/
    │   ├── lovable.mdx
    │   ├── bolt.mdx
    │   ├── v0.mdx
    │   ├── replit.mdx
    │   └── cursor.mdx
    ├── waitlist-page/
    │   └── ...
    └── ...
```

## Target Users

### Beginner (50% of users)
Never built an app before. Needs plain language, no jargon, encouragement.

### Builder (35% of users)
Has shipped 1-3 projects. Gets stuck on complex features like auth, payments, permissions.

### Technical (15% of users)
Developer using tools for speed. Wants terse prompts and debug-oriented fixes.

## Use Case Categories

- **A. Get People Interested** — Waitlists, signups, lead capture
- **B. Show Who I Am** — Portfolios, blogs, landing pages
- **C. Sell Something** — Products, downloads, bookings, subscriptions
- **D. Let People Sign Up** — Accounts, login, permissions
- **E. Save and Organize** — Forms, lists, CRUD operations
- **F. Connect to Services** — Payments, emails, APIs
- **G. Make It Look Right** — Responsive, professional styling
- **H. Put It Online** — Deployment, domains, SEO
- **I. Build Complex Apps** — Marketplaces, dashboards, communities

## Quick Start

1. Choose your **mode**: "I'm stuck right now" or "I'm planning or learning"
2. Select your **platform**: Lovable, Bolt, v0, Replit, or Cursor
3. Find your **use case** by browsing categories or searching
4. **Copy** the prompt and paste it into your platform
5. If stuck, use the pre-written **fix prompts**

## Technical Stack (Recommended)

| Layer | Recommendation |
|-------|----------------|
| Framework | Next.js (App Router) or Astro |
| Hosting | Vercel |
| Content | MDX files or headless CMS |
| Styling | Tailwind CSS |
| Search | Algolia or Pagefind |
| Analytics | Plausible or PostHog |

## Success Metrics

- **Time to solution**: < 2 minutes
- **Fix success rate**: > 80%
- **Return visitor rate**: > 40% in 30 days
- **Organic sharing**: > 10% share a URL

## License

[Add license information]
