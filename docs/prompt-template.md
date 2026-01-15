# Prompt Template Specification

This document defines the structure and requirements for each prompt entry in the Vibe Prompt Library.

## Complete Template

Each prompt entry contains the following sections:

```markdown
## [Use Case Name in Plain Language]
### [Platform Name]

---

### The Prompt

[Full prompt text, formatted for easy copying]

[COPY BUTTON - prominent, single click]

---

### Stuck?

[Organized by symptom, not cause]

**"[Symptom user would describe]"**
→ [One-line fix prompt, copy-ready]

**"[Another symptom]"**
→ [Fix prompt]

---

### Why This Works
[Expandable section]

[2-3 paragraphs explaining:]
- What this platform does by default
- Why specific phrases in the prompt matter
- What the platform infers vs what must be explicit

---

### Common Mistakes

**What you probably typed:**
"[Naive prompt example]"

**Why it failed:**
- [Reason 1]
- [Reason 2]

---

### What Breaks Next

[Anticipatory troubleshooting]

**1. [Next likely problem - described as symptom]**
- Why this happens: [Root cause in plain language]
- Fix: [Copy-ready prompt]

**2. [Second likely problem]**
- Why this happens:
- Fix:

---

### Full Build Sequence
[Expandable section]

If starting from scratch, do it in this order:

1. [First prompt with link]
2. [Second prompt]
3. [Third prompt]

---

### Platform Comparison
[Expandable section]

| Platform | Fit | Notes |
|----------|-----|-------|
| Lovable | ★★★★★ | [One line on why] |
| Bolt | ★★★★☆ | [One line] |
| v0 | ★★☆☆☆ | [One line] |
| Replit | ★★★☆☆ | [One line] |
| Cursor | ★★★★☆ | [One line] |

**Best choice for this use case:** [Platform]
**Avoid [Platform] for this because:** [reason]

---

### Related Prompts

- [Previous step in typical sequence]
- [Next step in typical sequence]
- [Alternative approach to same problem]
```

---

## Section Visibility by Personalization

Content visibility adapts based on experience level and mode:

| Section | Beginner + Fix | Beginner + Learn | Builder + Fix | Builder + Learn | Technical + Fix | Technical + Learn |
|---------|----------------|------------------|---------------|-----------------|-----------------|-------------------|
| The Prompt | Full | Full | Full | Full | Terse | Terse |
| Stuck? | Expanded | Expanded | Expanded | Expanded | Expanded | Collapsed |
| Why This Works | Hidden | Expanded | Collapsed | Expanded | Hidden | Expanded |
| Common Mistakes | Hidden | Expanded | Collapsed | Expanded | Hidden | Collapsed |
| What Breaks Next | Titles only | Expanded | Titles only | Expanded | Titles only | Expanded |
| Full Build Sequence | Hidden | Expanded | Hidden | Expanded | Hidden | Collapsed |
| Platform Comparison | Hidden | Expanded | Hidden | Expanded | Hidden | Collapsed |

---

## Language Adaptation

### Prompt Phrasing by Experience Level

The same functionality requires different prompting for different experience levels.

**Example: Auth prompt for Lovable**

#### Beginner

```
Add signup and login to my app.

- Let people sign up with email and password
- After signup, send them to /dashboard
- After login, send them to /dashboard
- Don't let anyone see /dashboard unless they're logged in
- Show a "Log out" button on the dashboard
- If they type the wrong password, show an error message
```

#### Builder

```
Add user signup and login to my app.

Details:
- Email and password authentication
- After signup, redirect to /dashboard
- After login, redirect to /dashboard
- Protect /dashboard route—redirect to /login if not authenticated
- Show clear error messages for wrong password, email already exists
- Add logout button on dashboard that returns to homepage
```

#### Technical

```
Implement auth with Supabase:
- Email/password via Supabase Auth
- Post-auth redirect: /dashboard
- Route protection on /dashboard
- Error handling: invalid credentials, duplicate email, weak password
- Logout clears session, redirects to /
```

### Fix Prompt Adaptation

**Same fix, three experience levels:**

**Symptom:** "Users can see each other's data"

**Beginner:**
> Copy this: `Make sure each person can only see their own stuff. When showing the list of [items], only show the ones that belong to the person who's logged in.`

**Builder:**
> Copy: `Filter all database queries by the logged-in user's ID. Users should only see records where user_id matches their session.`

**Technical:**
> Copy: `Scope queries with auth.uid() = user_id. Verify RLS policies are enabled on the table and the user_id column populates on insert.`

---

## MDX File Format

Each prompt entry is authored as an MDX file with frontmatter:

### File Location

```
content/prompts/[use-case-slug]/[platform].mdx
```

Example: `content/prompts/signup-login/lovable.mdx`

### Frontmatter Schema

```yaml
---
title: "Let People Create Accounts and Log In"
slug: "signup-login"
platform: "lovable"
category: "D"
tier: 3
keywords: ["auth", "login", "signup", "accounts", "password"]

prompts:
  beginner: |
    Add signup and login to my app.

    - Let people sign up with email and password
    - After signup, send them to /dashboard
    ...
  builder: |
    Add user signup and login to my app.

    Details:
    - Email and password authentication
    ...
  technical: |
    Implement auth with Supabase:
    - Email/password via Supabase Auth
    ...

stuckFixes:
  - symptom: "I signed up but login does nothing"
    fix:
      beginner: "Make sure login..."
      builder: "Ensure login creates a persistent session..."
      technical: "Check session persistence..."
  - symptom: "Anyone can see the dashboard"
    fix:
      beginner: "Only let logged-in people..."
      builder: "Add route protection..."
      technical: "Implement auth guard..."

whyThisWorks:
  beginner: |
    Lovable uses a service called Supabase...
  builder: |
    Lovable defaults to Supabase Auth...
  technical: |
    Lovable wraps Supabase Auth...

commonMistakes:
  naivePrompt: "add login"
  reasons:
    - "Doesn't specify where to redirect after login"
    - "Doesn't request error handling"

whatBreaksNext:
  - symptom: "Users can see each other's data"
    why:
      beginner: "Right now, your app saves information but..."
      builder: "Data isn't scoped to the authenticated user..."
      technical: "RLS not enabled or policies not configured..."
    fix:
      beginner: "Make sure each person can only see..."
      builder: "Filter all database queries..."
      technical: "Enable RLS on table..."

buildSequence:
  - step: "Build your basic app first"
    link: null
  - step: "Add signup and login"
    link: "/prompts/signup-login/lovable"
  - step: "Protect the pages that need it"
    link: "/prompts/protect-routes/lovable"

platformComparison:
  lovable:
    rating: 5
    note: "Best choice. Supabase Auth built in."
  bolt:
    rating: 4
    note: "Also good. May auto-select different auth provider."
  v0:
    rating: 2
    note: "UI only. Generates forms but they don't work."
  replit:
    rating: 3
    note: "Works but requires more explicit setup."
  cursor:
    rating: 4
    note: "Full control but assumes dev skills."

relatedPrompts:
  - slug: "protect-routes"
    platform: "lovable"
    relationship: "next"
  - slug: "password-reset"
    platform: "lovable"
    relationship: "optional-next"
---
```

---

## Content Authoring Guidelines

### 1. Write for the User's Mental Model

- Use symptom-based language ("It's not saving" not "Database write failure")
- Describe outcomes, not implementations
- Lead with what the user sees, not what's technically happening

### 2. Make Everything Copy-Ready

- Prompts should work when pasted directly
- No placeholders that require editing (except clearly marked `[items]` style substitutions)
- Test prompts in the actual platform before publishing

### 3. Anticipate the Next Problem

- Every prompt should include "What Breaks Next"
- Think through the typical sequence of issues
- Provide fixes before users encounter the problems

### 4. Use Parenthetical Translations for Beginners

**Good:**
> "Add route protection (only let logged-in people see certain pages)"

**Bad:**
> "Add route protection"

### 5. Be Platform-Specific

- Don't write generic prompts that work everywhere
- Leverage platform-specific features and vocabulary
- Explain why prompts differ between platforms
