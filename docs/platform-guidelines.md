# Platform-Specific Guidelines

This document provides detailed guidance for each supported platform, including default behaviors, prompt best practices, common failure modes, and platform-specific vocabulary.

## Lovable

### Overview

| Attribute | Value |
|-----------|-------|
| Type | Full-stack app builder |
| Backend | Supabase (automatic) |
| Best For | Non-coders wanting complete apps |
| Limitations | Complex customization |

### Default Behavior

- Uses Supabase for database and auth automatically
- Generates React with Tailwind CSS
- Creates full-stack apps with backend logic
- Infers a lot from natural language

### Prompt Best Practices

1. **Specify redirect destinations explicitly**
   - Good: "send them to /dashboard"
   - Bad: "send them somewhere after login"

2. **Name database tables if you care**
   - Good: "save to a table called waitlist"
   - Bad: "save the emails"

3. **Request error messages explicitly**
   - Good: "show error if email already exists"
   - Bad: (assumes it will handle errors)

4. **Be specific about outcomes you care about**
   - Lovable infers a lot—only specify what matters
   - Over-specification can confuse it

### Common Failure Modes

| Problem | Cause | Prevention |
|---------|-------|------------|
| Vague redirects | "after login" without saying where | Always specify redirect paths |
| Missing route protection | Doesn't automatically protect pages | Explicitly request protection |
| Data scope issues | Doesn't filter by user automatically | Explicitly request user scoping |
| Silent errors | Doesn't show error messages by default | Request specific error handling |

### Platform-Specific Vocabulary

| Term | Notes |
|------|-------|
| Supabase | Can mention or let it default |
| RLS | Use plain language instead ("only show their own data") |
| Auth | Understood, maps to Supabase Auth |

---

## Bolt

### Overview

| Attribute | Value |
|-----------|-------|
| Type | Full-stack app builder |
| Backend | Auto-selected |
| Best For | Fast MVPs, standard patterns |
| Limitations | Less predictable infrastructure choices |

### Default Behavior

- Auto-selects infrastructure (may not be Supabase)
- More opinionated about architecture
- Prefers outcome-oriented prompts
- Makes more assumptions than Lovable

### Prompt Best Practices

1. **Focus on outcomes, not implementation**
   - Good: "Make this production-ready"
   - Bad: "Use Supabase with RLS policies"

2. **Don't over-specify database schema**
   - Let it choose the structure
   - Only specify if you have strong preferences

3. **Use "production-ready" to trigger error handling**
   - This phrase activates more robust defaults

4. **Ask it to explain what it built**
   - Useful when you need to understand infrastructure choices

### Common Failure Modes

| Problem | Cause | Prevention |
|---------|-------|------------|
| Over-specification confusion | Too many technical details | Focus on outcomes |
| Unexpected auth solutions | May pick different providers | Specify if you care |
| Infrastructure surprises | Auto-selects unfamiliar tools | Ask it to explain choices |

### Platform-Specific Vocabulary

| Term | Notes |
|------|-------|
| Production-ready | Useful trigger phrase for quality |
| Avoid specifying Supabase | Unless you specifically need it |

---

## v0

### Overview

| Attribute | Value |
|-----------|-------|
| Type | UI component generator |
| Backend | None |
| Best For | Developers needing UI components |
| Limitations | No backend, no logic |

### Default Behavior

- Generates UI components only (React, Tailwind, shadcn/ui)
- No backend, no database, no auth logic
- Excellent for design, useless for functionality
- Thinks in components, not pages

### Prompt Best Practices

1. **Focus entirely on visual/UI description**
   - Describe what it should look like
   - Include layout, colors, spacing

2. **Mention "shadcn/ui" explicitly**
   - Gets better component output
   - Leverages its component library

3. **Describe states**
   - Loading, error, success, empty states
   - Hover, focus, active states

4. **Request mobile responsiveness explicitly**
   - Not always automatic

### Common Failure Modes

| Problem | Cause | Prevention |
|---------|-------|------------|
| "It doesn't work" | Users expect functionality | Set expectations—UI only |
| No form submission | Generates appearance only | Combine with Lovable/Bolt/Cursor |
| No data storage | UI generator, not app builder | Use different platform for logic |

### Platform-Specific Vocabulary

| Term | Notes |
|------|-------|
| shadcn/ui | Mention for better components |
| Component | It thinks in components, not pages |

### Special Handling

Every v0 entry should include a "How to make this actually work" section that points users to Lovable, Bolt, or Cursor for implementation.

---

## Replit

### Overview

| Attribute | Value |
|-----------|-------|
| Type | Cloud IDE |
| Backend | Replit DB or custom |
| Best For | Technical users, experimentation |
| Limitations | Requires more explicit instructions |

### Default Behavior

- Cloud IDE supporting multiple languages
- Has its own "Replit Auth" system (users log in with Replit accounts)
- Has "Replit DB" for simple key-value storage
- May choose different frameworks/languages if not specified

### Prompt Best Practices

1. **Specify language/framework**
   - Good: "Use Next.js" or "Use Python Flask"
   - Bad: (assumes it will pick the right one)

2. **Decide: Replit Auth vs custom email/password**
   - Replit Auth: Simpler but requires Replit accounts
   - Custom: More work but standard login

3. **Mention "Replit DB" for simple storage**
   - Good for prototypes
   - May need real database for production

4. **Be more explicit than with Lovable/Bolt**
   - Less inference, more literal interpretation

### Common Failure Modes

| Problem | Cause | Prevention |
|---------|-------|------------|
| Language/framework surprises | Not specified | Always specify stack |
| Replit Auth confusion | Requires Replit accounts | Clarify auth approach |
| Session persistence issues | Not handled by default | Request explicit session handling |

### Platform-Specific Vocabulary

| Term | Notes |
|------|-------|
| Replit Auth | Built-in auth (requires Replit accounts) |
| Replit DB | Simple key-value storage |
| Specify framework | Always include (Next.js, Flask, etc.) |

---

## Cursor

### Overview

| Attribute | Value |
|-----------|-------|
| Type | AI-powered code editor |
| Backend | Your choice |
| Best For | Developers with existing codebases |
| Limitations | Assumes coding knowledge |

### Default Behavior

- AI-powered code editor
- Assumes existing codebase and project structure
- Generates file-by-file code
- No hosting, no deployment, no infrastructure

### Prompt Best Practices

1. **Specify exact file paths**
   - Good: "In src/components/Auth.tsx..."
   - Bad: "In the auth component..."

2. **Reference existing project structure**
   - Mention existing files, patterns, conventions
   - Cursor works best with context

3. **Request files separately**
   - Good: "Show me each file"
   - Bad: (may combine into one blob)

4. **Assume user handles dependencies, env vars, etc.**
   - Cursor generates code, not infrastructure

### Common Failure Modes

| Problem | Cause | Prevention |
|---------|-------|------------|
| "Where do I put this?" | Code without file paths | Always specify file locations |
| Missing dependencies | Not obvious from code | Include installation commands |
| Env var confusion | Not automatic | Document required env vars |

### Platform-Specific Vocabulary

| Term | Notes |
|------|-------|
| File paths | Always use full paths |
| Technical React/Next.js terms | Okay to use |
| Function names | Be specific |

### Special Handling

Every Cursor entry should include:
- Dependency installation commands
- Environment variable requirements
- File path specifications

---

## Platform Comparison Quick Reference

### When to Recommend Each Platform

| Use Case | Best Platform | Why |
|----------|---------------|-----|
| First-time builder, complete app | Lovable | Most hand-holding, automatic backend |
| Fast MVP, standard patterns | Bolt | Quick, opinionated, production-ready |
| UI components only | v0 | Best component generation |
| Technical user, experimentation | Replit | More control, multiple languages |
| Existing codebase, developer | Cursor | File-level control, integrates with IDE |

### Auth Implementation by Platform

| Platform | Default Auth | Notes |
|----------|--------------|-------|
| Lovable | Supabase Auth | Automatic, just describe what you want |
| Bolt | Varies | May auto-select different providers |
| v0 | None | UI only, no actual auth |
| Replit | Replit Auth or custom | Replit Auth requires Replit accounts |
| Cursor | Your choice | Full control, assumes you know auth |

### Data Storage by Platform

| Platform | Default Storage | Notes |
|----------|-----------------|-------|
| Lovable | Supabase (Postgres) | Automatic, powerful |
| Bolt | Varies | Auto-selected based on needs |
| v0 | None | UI only |
| Replit | Replit DB | Simple key-value, or bring your own |
| Cursor | Your choice | Full control |
