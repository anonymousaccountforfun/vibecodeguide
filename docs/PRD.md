# Product Requirements Document: Vibe Prompt Library

## Document Information

| Field | Value |
|-------|-------|
| Product Name | Vibe Prompt Library |
| Version | 1.0 |
| Last Updated | January 2026 |
| Status | Draft |

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Target Users](#3-target-users)
4. [User Journeys](#4-user-journeys)
5. [Personalization Framework](#5-personalization-framework)
6. [Information Architecture](#6-information-architecture)
7. [Content Model](#7-content-model)
8. [Prompt Template Specification](#8-prompt-template-specification)
9. [User Experience Flows](#9-user-experience-flows)
10. [Platform-Specific Guidelines](#10-platform-specific-guidelines)
11. [Content Prioritization](#11-content-prioritization)
12. [Success Metrics](#12-success-metrics)
13. [Technical Requirements](#13-technical-requirements)
14. [Launch Strategy](#14-launch-strategy)
15. [Future Considerations](#15-future-considerations)

---

## 1. Executive Summary

### 1.1 Vision

The Vibe Prompt Library is a personalized, platform-specific prompt reference that helps non-technical users ("vibe coders") build functional applications using AI-powered tools like Lovable, Bolt, v0, Replit, and Cursor.

### 1.2 Core Value Proposition

**Faster than asking an LLM.** Users find a working prompt in under 30 seconds, copy it, paste it, and it works—compared to 15-45 minutes of iterating with ChatGPT or Claude.

### 1.3 Key Differentiators

1. **Platform-specific prompts**: Same user intent, different prompt per platform, with explanations of why each platform needs different phrasing
2. **Anticipatory troubleshooting**: Every prompt includes "What breaks next" with pre-written fixes
3. **Embedded learning**: Users absorb technical concepts passively through parenthetical translations and pattern naming, without friction
4. **Personalized by experience level and mode**: Content adapts to beginner/builder/technical users and "just fix it" vs "teach me" modes

### 1.4 Success Criteria for V1

- 50 complete prompt entries covering top use cases across 5 platforms
- Average time-to-solution under 2 minutes (measured via user feedback)
- 40% return visitor rate within 30 days
- Organic sharing rate: 10% of users share a specific prompt URL

---

## 2. Problem Statement

### 2.1 The Vibe Coder's Dilemma

Non-technical users are adopting AI-powered app builders (Lovable, Bolt, Replit, v0, Cursor) to build software without traditional coding skills. However, they face compounding friction:

1. **Generic prompts fail**: A prompt that works in Lovable fails in Bolt. Users don't know why.
2. **No shared vocabulary**: Users don't know terms like "auth," "database," or "route protection"—they think in outcomes ("let people log in").
3. **Unpredictable failures**: When something breaks, users can't diagnose it. They paste errors back into chat and often make things worse.
4. **Credit waste**: Each failed attempt burns platform credits. Users run out before finishing.
5. **No pattern recognition**: Users solve the same problem differently each time because they never build mental models.

### 2.2 Why Existing Solutions Fail

| Solution | Why It Falls Short |
|----------|-------------------|
| ChatGPT/Claude | Generic prompts. No platform-specific knowledge. Requires multiple iterations. |
| Platform docs | Written for developers. Assumes technical vocabulary. Doesn't show prompts. |
| YouTube tutorials | Time-consuming. Often outdated. Can't copy-paste from video. |
| Reddit/Discord | Scattered. Hard to search. Quality varies wildly. |
| Generic prompt libraries | Not platform-specific. Not tailored to vibe coding use cases. |

### 2.3 The Opportunity

A curated, platform-specific prompt library that:
- Speaks the user's language (plain English outcomes)
- Teaches technical vocabulary passively (parenthetical translations)
- Anticipates the next failure (pre-written fixes)
- Respects the user's time (copy-paste in seconds)

---

## 3. Target Users

### 3.1 User Personas

#### Persona 1: The Beginner

| Attribute | Description |
|-----------|-------------|
| Experience | Has never built an app before |
| Technical knowledge | None. Doesn't know what "database" or "API" means. |
| Motivation | Has an idea, saw a viral tweet about Lovable/Bolt, wants to try |
| Behavior | Cautious, easily overwhelmed, needs reassurance |
| Pain points | Doesn't know what they don't know. Gets stuck and doesn't know why. |
| Needs | Plain language. No jargon. Encouragement. Step-by-step guidance. |

**Quote:** "I typed 'make me an app where people can sign up' and it made something but I don't know if it's right."

#### Persona 2: The Builder

| Attribute | Description |
|-----------|-------------|
| Experience | Has shipped 1-3 projects with vibe coding tools |
| Technical knowledge | Basic. Understands pages, forms, "saving data." |
| Motivation | Building a side project, MVP, or internal tool |
| Behavior | Confident on basics, gets stuck on complex features |
| Pain points | Auth, payments, permissions, "users seeing each other's data" |
| Needs | Specific fixes. Platform quirks explained. Efficiency. |

**Quote:** "Login works but everyone can see everyone's stuff. I've tried three prompts and nothing fixes it."

#### Persona 3: The Technical User

| Attribute | Description |
|-----------|-------------|
| Experience | Developer or former developer |
| Technical knowledge | High. Knows React, databases, auth patterns. |
| Motivation | Using vibe tools for speed, not because they can't code |
| Behavior | Wants control and specificity. Comfortable reading code. |
| Pain points | Vibe tools make assumptions they disagree with. Need to override defaults. |
| Needs | Terse prompts. Debug-oriented fixes. File-level detail. |

**Quote:** "I know how to build this myself, I just don't want to. Tell me exactly what to say to get NextAuth configured correctly."

### 3.2 User Distribution Hypothesis

| Persona | Estimated % of Users |
|---------|---------------------|
| Beginner | 50% |
| Builder | 35% |
| Technical | 15% |

---

## 4. User Journeys

### 4.1 Journey 1: The Stuck User

**Trigger:** User is mid-project, something isn't working, frustration is high.

**Mental state:**
- Impatient
- Frustrated
- Possibly burning credits
- Wants immediate fix, not education

**Journey steps:**

1. Arrives (likely from Google search: "Lovable auth not working")
2. Sees: "I'm stuck right now" as primary CTA
3. Selects platform (if not detected)
4. Browses problem categories or searches
5. Finds relevant prompt entry
6. Copies fix prompt from "Stuck?" section
7. Pastes into platform
8. Problem solved → leaves or explores more

**Success criteria:**
- Time from landing to copying fix: < 60 seconds
- Fix works on first paste: > 80% of cases

**Content needs:**
- "Stuck?" section immediately visible
- Fix prompts copy-ready (no need to modify)
- Symptom-based organization ("It's not saving" vs "Database error")

### 4.2 Journey 2: The Browsing Optimizer

**Trigger:** User is planning a build, between projects, or wants to improve their process.

**Mental state:**
- Curious
- Open to learning
- Not time-pressured
- Building mental models

**Journey steps:**

1. Arrives (likely direct, from bookmark, or from referral)
2. Sees: "I'm planning or learning" as secondary CTA
3. Browses use case categories
4. Explores platform comparisons for a use case
5. Reads "Why this works" explanations
6. Studies "What breaks next" to anticipate issues
7. Bookmarks relevant prompts for future use
8. Returns when starting the actual build

**Success criteria:**
- Pages per session: > 3
- Return visit within 14 days: > 50%
- Bookmarks or shares a prompt: > 20%

**Content needs:**
- Full explanations expanded by default
- Platform comparison tables
- Full build sequences
- Pattern naming for recall

---

## 5. Personalization Framework

See [Personalization Framework](personalization.md) for complete details.

### 5.1 Overview

The user experience adapts based on three inputs:

1. **Experience Level**: Beginner, Builder, or Technical
2. **Platform**: Lovable, Bolt, v0, Replit, or Cursor
3. **Mode**: "Just fix it" or "Teach me"

---

## 6. Information Architecture

### 6.1 Site Structure

```
Home
├── [Mode Selection]
│   ├── "I'm stuck right now" → Stuck Flow
│   └── "I'm planning or learning" → Browse Flow
│
├── Stuck Flow
│   ├── [Platform Selection]
│   └── [Problem Categories]
│       ├── Signing up and logging in
│       ├── Saving and showing data
│       ├── Connecting to payments
│       ├── Making it look right
│       ├── Putting it on the internet
│       └── [Search]
│
├── Browse Flow
│   ├── [Use Case Categories]
│   │   ├── A. Get People Interested
│   │   ├── B. Show Who I Am / What I Do
│   │   ├── C. Sell Something
│   │   ├── D. Let People Sign Up and Use the Thing
│   │   ├── E. Save and Organize Information
│   │   ├── F. Connect to Other Services
│   │   ├── G. Make It Look Right
│   │   ├── H. Put It on the Internet
│   │   └── I. Build Something More Complex
│   │
│   └── [Platform Comparison Views]
│
├── Prompt Entry Pages
│   └── /prompts/[use-case-slug]/[platform]
│       ?level=beginner|builder|technical
│       &mode=fix|learn
│
├── Settings
│   ├── Experience level
│   └── Default platform
│
└── About / How to Use
```

### 6.2 URL Structure

**Pattern:** `/prompts/[use-case]/[platform]`

**Examples:**
- `/prompts/signup-login/lovable`
- `/prompts/stripe-checkout/bolt`
- `/prompts/protect-pages/replit`

**Query parameters (optional, for personalization override):**
- `?level=beginner`
- `?mode=fix`

**Shareable:** All URLs are shareable and will render with the specified personalization.

### 6.3 Navigation

**Primary navigation (header):**
- Logo / Home
- Browse Prompts (dropdown by category)
- Platform (dropdown: Lovable, Bolt, v0, Replit, Cursor)
- Search
- Settings (experience level, preferences)

**Contextual navigation (on prompt pages):**
- Breadcrumb: Category > Use Case > Platform
- Related prompts (same use case, different platform)
- Next steps (common follow-up prompts)

---

## 7. Content Model

See [Content Model](content-model.md) for complete details.

---

## 8. Prompt Template Specification

See [Prompt Template](prompt-template.md) for complete details.

---

## 9. User Experience Flows

### 9.1 Flow A: Stuck User (Primary Flow)

```
LANDING
   │
   ├── "I'M STUCK RIGHT NOW" [BIG BUTTON]
   │
   ▼
PLATFORM SELECTION
   │  What tool are you using?
   │  [Lovable] [Bolt] [v0] [Replit] [Cursor]
   │
   ▼
PROBLEM CATEGORIES
   │  What's going wrong?
   │  - Signing up and logging in
   │  - Saving and showing data
   │  - Connecting to payments
   │  - Making it look right
   │  - Putting it on the internet
   │  - [Search]
   │
   ▼
PROBLEM LIST
   │  (Within selected category)
   │
   ▼
PROMPT ENTRY PAGE
   │  - Main prompt with COPY button
   │  - STUCK? fixes (expanded)
   │  - Why this works (collapsed)
   │  - What breaks next (titles only)
```

### 9.2 Flow B: Browsing Optimizer

```
LANDING
   │
   ├── "I'M PLANNING OR LEARNING" [BIG BUTTON]
   │
   ▼
USE CASE BROWSER
   │  What do you want to build?
   │  - A. Get People Interested
   │  - B. Show Who I Am / What I Do
   │  - C. Sell Something
   │  - D. Let People Sign Up
   │  - ...
   │
   ▼
USE CASE DETAIL
   │  Platform comparison table
   │  Full build sequence
   │  [View] buttons per platform
   │
   ▼
PROMPT ENTRY PAGE
   │  (All sections expanded by default)
```

### 9.3 First-Time User Experience

On first visit, show modal:

> **Quick question to personalize your experience:**
>
> How much have you built with AI coding tools?
>
> - "This is my first time" → Beginner
> - "I've shipped a few things" → Builder
> - "I can code, using these for speed" → Technical
>
> *You can change this anytime in Settings*

---

## 10. Platform-Specific Guidelines

See [Platform Guidelines](platform-guidelines.md) for complete details.

---

## 11. Content Prioritization

### 11.1 V1 Content Priorities

| Priority | Category | Entries |
|----------|----------|---------|
| P1 | Authentication (Category D) | 23 |
| P2 | Lead Capture (Category A) | 13 |
| P3 | Data Basics (Category E) | 16 |
| P4 | Payments (Category F) | 11 |
| P5 | Polish (Category G) | 15 |
| **Total** | | **78** |

**Target for V1 launch:** 50 entries (highest-impact subset)

### 11.2 Prioritization Framework

Score each prompt entry by:

| Factor | Weight | Description |
|--------|--------|-------------|
| Frequency | 40% | How often do users attempt this? |
| Friction | 30% | How often do generic prompts fail here? |
| Value unlock | 20% | Does this enable meaningful functionality? |
| Platform variance | 10% | Does the prompt differ significantly across platforms? |

---

## 12. Success Metrics

### 12.1 Primary Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Time to solution | < 2 min | User feedback survey |
| Fix success rate | > 80% | User feedback ("Did this work?") |
| Return visitor rate | > 40% in 30 days | Analytics |
| Organic sharing | > 10% share a URL | Analytics |

### 12.2 Secondary Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Pages per session (Learn mode) | > 3 | Analytics |
| Copy button clicks | > 1 per session | Event tracking |
| Search-to-result success | > 70% | Search → prompt view → copy |
| Platform distribution | No > 50% single platform | Analytics |

---

## 13. Technical Requirements

### 13.1 Core Requirements

| Requirement | Priority | Notes |
|-------------|----------|-------|
| Fast page loads | P0 | < 1s to interactive |
| Copy button (one-click) | P0 | Core UX |
| Mobile responsive | P0 | Many users on mobile |
| Search | P0 | Full-text across prompts |
| Personalization (3 inputs) | P0 | Experience, platform, mode |
| Cookie-based preferences | P1 | Remember experience level |
| Expandable/collapsible sections | P1 | For mode-based visibility |
| Syntax highlighting (code blocks) | P1 | For prompt readability |
| URL-based personalization params | P2 | Shareable specific views |

### 13.2 Recommended Stack

| Layer | Recommendation | Rationale |
|-------|----------------|-----------|
| Framework | Next.js (App Router) or Astro | Fast, SEO-friendly, supports SSG |
| Hosting | Vercel | Easy deployment, fast CDN |
| Content | MDX files or headless CMS | Easy to author, version control |
| Styling | Tailwind CSS | Rapid development, consistent |
| Search | Algolia or Pagefind | Fast client-side search |
| Analytics | Plausible or PostHog | Privacy-friendly, event tracking |

---

## 14. Launch Strategy

### 14.1 Phase 1: Foundation (Weeks 1-2)

**Goals:**
- Site structure and navigation live
- Personalization working
- 10 prompt entries complete (auth focus)

### 14.2 Phase 2: Core Content (Weeks 3-4)

**Goals:**
- 30 total prompt entries
- All Priority 1 (Auth) complete
- Priority 2 (Lead Capture) complete

### 14.3 Phase 3: Expansion (Weeks 5-6)

**Goals:**
- 50 total prompt entries
- Priorities 3-5 started
- User feedback loop established

### 14.4 Phase 4: Launch (Week 7)

**Activities:**
- Post to Hacker News, Reddit (r/nocode, r/SideProject)
- Share in Lovable/Bolt/Replit communities
- Twitter/X thread with example prompts
- Request feedback and prompt suggestions

---

## 15. Future Considerations

### 15.1 V2 Features

| Feature | Description | Value |
|---------|-------------|-------|
| User accounts | Save favorite prompts, track history | Retention |
| Community contributions | Submit prompts, vote on quality | Scale content |
| Browser extension | Inject prompts directly into platforms | Reduce friction |
| Prompt chains | Multi-step guided builds | Complex use cases |
| Platform auto-detection | Detect platform from referrer | Reduce steps |
| AI search | Natural language problem description | Better matching |

### 15.2 Monetization Options

| Model | Description |
|-------|-------------|
| Free + Premium | Advanced prompts, chains, early access |
| Sponsorship | Platform sponsors their section |
| Affiliate | Links to platforms with referral codes |
| Courses | Deep-dive tutorials built on prompts |

### 15.3 Content Expansion

Future categories to add:
- Platform migration (Lovable → Cursor)
- Debugging guides (error message → fix)
- Architecture patterns (when to split, when to combine)
- Integration deep-dives (Stripe, Supabase, specific APIs)
