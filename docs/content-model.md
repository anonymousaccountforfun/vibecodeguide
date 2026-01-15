# Content Model

This document defines how content is organized in the Vibe Prompt Library across three dimensions: use case categories, complexity tiers, and platforms.

## Use Case Categories

Content is organized by user intent in plain language. Each category answers "What do you want to build?"

### A. Get People Interested

Prompts for capturing leads and building an audience before or during launch.

| Use Case | Description |
|----------|-------------|
| Collect emails before launch | Email waitlist signup |
| Announce something coming soon | Coming soon / pre-launch page |
| Get signups for a webinar or event | Event registration |
| Give away something in exchange for email | Lead magnet / gated download |
| Let people refer their friends | Referral system |
| Create a quiz or assessment | Interactive lead capture |
| Run a contest or giveaway | Contest entry system |

### B. Show Who I Am / What I Do

Prompts for personal and professional presence.

| Use Case | Description |
|----------|-------------|
| Show off my work | Portfolio |
| Write and publish articles | Blog |
| List my links in one place | Link-in-bio page |
| Explain what my company does | Landing page |
| Share my resume or CV | Resume / CV page |
| Document how something works | Docs / help center |

### C. Sell Something

Prompts for commerce and monetization.

| Use Case | Description |
|----------|-------------|
| Sell one product | Single product page |
| Sell multiple products | Store / catalog |
| Sell a digital download | PDF, template, course |
| Let people book time with me | Scheduling / booking |
| Take donations | Donation page |
| Offer subscriptions | Subscription billing |
| Sell tickets to an event | Ticketing |

### D. Let People Sign Up and Use the Thing

Prompts for authentication and authorization.

| Use Case | Description |
|----------|-------------|
| Let people create accounts | User signup |
| Let people log in and out | Login / logout |
| Let people log in with Google | OAuth / social login |
| Verify email addresses | Email verification |
| Reset forgotten passwords | Password reset flow |
| Show different things to different user types | Role-based UI |
| Let teams or companies sign up together | Team / org accounts |
| Control who can see and do what | Permissions / access control |

### E. Save and Organize Information

Prompts for data management (CRUD operations).

| Use Case | Description |
|----------|-------------|
| Save what users type into forms | Form submission to database |
| Show saved information in a list or table | Data display |
| Let users edit or delete their stuff | Update / delete records |
| Let users search or filter through stuff | Search and filtering |
| Make sure users only see their own stuff | Data scoping / RLS |
| Connect pieces of information together | Data relationships |
| Update in real-time without refreshing | Real-time updates |

### F. Connect to Other Services

Prompts for integrations and external APIs.

| Use Case | Description |
|----------|-------------|
| Take payments | Stripe integration |
| Send emails automatically | Transactional email |
| Connect to Airtable or Google Sheets | Spreadsheet integration |
| Pull info from another website | API consumption |
| Upload and store images or files | File uploads |
| Add AI features | AI integration (chatbot, image gen) |
| Send data to Zapier or Make | Webhook / automation triggers |

### G. Make It Look Right

Prompts for design and styling.

| Use Case | Description |
|----------|-------------|
| Make it work on phones | Responsive design |
| Make it look more professional | Professional styling |
| Match a screenshot or design I have | Design implementation |
| Add animations or transitions | Motion / animation |
| Fix spacing and layout issues | Layout fixes |
| Use a consistent style throughout | Design system / theming |
| Add a dark mode option | Dark mode |

### H. Put It on the Internet

Prompts for deployment and production.

| Use Case | Description |
|----------|-------------|
| Make it live with a link I can share | Basic deployment |
| Use my own domain name | Custom domain |
| Make sure it loads fast | Performance optimization |
| Show up in Google search | SEO basics |
| Add analytics to track visitors | Analytics integration |
| Set up different versions | Staging / production environments |

### I. Build Something More Complex

Prompts for complex application patterns.

| Use Case | Description |
|----------|-------------|
| Build a two-sided marketplace | Buyers + sellers |
| Build a dashboard with charts and data | Admin dashboard |
| Build a community with profiles | Social / community features |
| Build a job board | Job listing platform |
| Build a booking or reservation system | Booking system |
| Add real-time chat or messaging | Chat / messaging |
| Create a multi-step form or wizard | Multi-step forms |

---

## Complexity Tiers

Internal classification for prioritization and user expectation-setting.

### Tier 1: Static

| Attribute | Description |
|-----------|-------------|
| Data | None or browser storage only |
| Auth | None or email capture only |
| Interaction | Read-only or single anonymous user |
| External | None |
| Examples | Waitlist page, portfolio, link-in-bio |

### Tier 2: Personal Tool

| Attribute | Description |
|-----------|-------------|
| Data | Single table |
| Auth | Full auth (single user type) |
| Interaction | Single user reads/writes own data |
| External | May read from APIs |
| Examples | Personal dashboard, habit tracker, notes app |

### Tier 3: Multi-User App

| Attribute | Description |
|-----------|-------------|
| Data | Multiple tables with relationships |
| Auth | Auth + roles or OAuth |
| Interaction | Multiple users, data scoped per user |
| External | API read/write, file uploads |
| Examples | Team dashboard, simple CRM, job board |

### Tier 4: Transactional Platform

| Attribute | Description |
|-----------|-------------|
| Data | Transactional integrity required |
| Auth | Auth + roles + possibly teams/orgs |
| Interaction | Two-sided or public/private split |
| External | Payments, transactional email |
| Examples | E-commerce, booking system, subscription SaaS |

### Tier 5: Complex System

| Attribute | Description |
|-----------|-------------|
| Data | Real-time sync, complex relationships |
| Auth | Multiple user types with distinct permissions |
| Interaction | Two-sided with matching/discovery |
| External | Multiple integrations |
| Examples | Two-sided marketplace, multi-tenant SaaS |

---

## Platforms

### Overview

| Platform | Type | Backend | Best For | Limitations |
|----------|------|---------|----------|-------------|
| Lovable | Full-stack builder | Supabase (automatic) | Non-coders wanting complete apps | Complex customization |
| Bolt | Full-stack builder | Auto-selected | Fast MVPs, standard patterns | Less predictable infrastructure |
| v0 | UI generator | None | Developers needing UI components | No backend, no logic |
| Replit | Cloud IDE | Replit DB or custom | Technical users, experimentation | Requires explicit instructions |
| Cursor | AI IDE | Your choice | Developers with existing codebases | Assumes coding knowledge |

### Platform Selection Guidance

**Choose Lovable when:**
- You're new to building apps
- You want auth and database handled automatically
- You prefer not to think about infrastructure

**Choose Bolt when:**
- You want fast MVPs with standard patterns
- You're okay with the platform choosing infrastructure
- You prioritize speed over control

**Choose v0 when:**
- You only need UI components (no backend)
- You're a developer who will handle logic separately
- You want shadcn/ui components

**Choose Replit when:**
- You want more control over the stack
- You're comfortable with explicit configuration
- You want to experiment with multiple languages

**Choose Cursor when:**
- You have an existing codebase
- You're a developer wanting AI assistance
- You need file-level control

---

## Content Dimensions Matrix

Each prompt entry exists at the intersection of:

1. **Use Case** (what the user wants to accomplish)
2. **Platform** (which tool they're using)
3. **Experience Level** (beginner, builder, technical)
4. **Mode** (fix it vs. teach me)

This creates content variants like:

```
signup-login + lovable + beginner + fix-it
signup-login + lovable + beginner + teach-me
signup-login + lovable + builder + fix-it
signup-login + lovable + builder + teach-me
...
```

The content authoring system should:
1. Define the base prompt for each use case + platform combination
2. Provide variants for each experience level
3. Control section visibility based on mode
