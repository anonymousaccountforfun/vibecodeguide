# Personalization Framework

This document describes how content adapts to users based on their experience level, platform choice, and current mode.

## Personalization Inputs

The user experience adapts based on three inputs:

### Input 1: Experience Level

| Level | Description | Detection |
|-------|-------------|-----------|
| Beginner | Never built an app | Self-selected on first visit |
| Builder | Shipped 1-3 projects | Self-selected on first visit |
| Technical | Developer using tools for speed | Self-selected on first visit |

**Selection prompt (shown once, stored in cookie):**

> "How much have you built with AI coding tools?"
> - "This is my first time" → Beginner
> - "I've shipped a few things" → Builder
> - "I can code, just using these for speed" → Technical

### Input 2: Platform

| Platform | Description |
|----------|-------------|
| Lovable | Full-stack app builder, Supabase backend, best for non-coders |
| Bolt | Full-stack, more opinionated, auto-selects infrastructure |
| v0 | UI component generator only, no backend |
| Replit | Cloud IDE, multiple languages, has its own auth system |
| Cursor | AI-powered IDE, assumes existing codebase and dev knowledge |

**Selection method:** Explicit selection (required)

### Input 3: Mode

| Mode | Description | Trigger |
|------|-------------|---------|
| Just fix it | Stuck, needs immediate solution | "I'm stuck right now" CTA |
| Teach me | Planning, learning, exploring | "I'm planning or learning" CTA |

---

## Personalization Matrix

### Language Complexity

How technical language adapts to experience level and mode:

| | Beginner | Builder | Technical |
|---|----------|---------|-----------|
| **Just fix it** | Plain language only. No jargon. Friendly error descriptions. | Standard terms. Concise. Jargon okay if common. | Terse. Technical terms. Debug-oriented. |
| **Teach me** | Plain language + parenthetical translations. Full explanations. | Technical terms with brief context. Platform quirks focus. | Deep implementation detail. Tradeoffs discussed. |

### Content Visibility

Which sections are shown/hidden based on mode:

| Element | Just Fix It | Teach Me |
|---------|-------------|----------|
| Main prompt | Prominent, top of page | Prominent |
| "Stuck?" fixes | Immediately visible | Visible |
| "Why this works" | Collapsed | Expanded |
| "What breaks next" | Collapsed, titles visible | Expanded with root causes |
| Platform comparison | Hidden | Visible |
| Full build sequence | Hidden | Visible |

---

## Language Examples by Experience Level

### Example: Describing Database Scoping

**Beginner:**
> "Right now, your app saves information but doesn't know to show each person only their own stuff. It shows everyone everything."

**Builder:**
> "Data isn't scoped to the authenticated user. Queries return all records instead of filtering by user_id."

**Technical:**
> "RLS not enabled or policies not configured. Queries lack WHERE user_id = auth.uid()."

### Example: Fix Prompt for "Users can see each other's data"

**Beginner:**
```
Make sure each person can only see their own stuff.
When showing the list of [items], only show the ones
that belong to the person who's logged in.
```

**Builder:**
```
Filter all database queries by the logged-in user's ID.
Users should only see records where user_id matches their session.
```

**Technical:**
```
Scope queries with auth.uid() = user_id. Verify RLS
policies are enabled on the table and the user_id
column populates on insert.
```

---

## Parenthetical Translations

For beginners, technical terms should always include plain-language translations:

| Technical Term | With Translation |
|----------------|-----------------|
| Route protection | "route protection (only let logged-in people see certain pages)" |
| RLS | "RLS (rules that make sure users only see their own stuff)" |
| Session | "session (remembering that someone is logged in)" |
| Query | "query (asking the database for specific information)" |
| OAuth | "OAuth (letting people log in with Google/GitHub)" |

### When to Use Translations

- **Always** for Beginners in both modes
- **Sometimes** for Builders in "Teach Me" mode (only for less common terms)
- **Never** for Technical users

---

## Storage and Persistence

| Data | Storage Method | Expiration |
|------|----------------|------------|
| Experience level | Cookie | 1 year |
| Platform preference | Cookie | 30 days (may change per project) |
| Mode | Session | Per visit |
| Last visited prompts | Cookie | 30 days |

### URL Parameters

Users can override personalization via URL parameters:

- `?level=beginner` / `?level=builder` / `?level=technical`
- `?mode=fix` / `?mode=learn`

This enables shareable links with specific personalization:
```
/prompts/signup-login/lovable?level=beginner&mode=fix
```

---

## Implementation Notes

### First-Time User Flow

1. User lands on site
2. Modal appears asking experience level
3. User selects level (stored in cookie)
4. User continues to mode selection ("stuck" vs "planning")
5. If "stuck", user selects platform
6. Content renders with appropriate personalization

### Returning User Flow

1. User lands on site (cookie detected)
2. Skip experience level modal
3. Proceed directly to mode selection or browse
4. Platform preference may be pre-selected from cookie

### Settings Page

Users can always change:
- Experience level
- Default platform
- Clear preferences and start fresh

### Analytics Considerations

Track personalization choices to understand:
- Distribution across experience levels
- Most popular platforms
- Mode preference by experience level
- Conversion from "fix" mode to "learn" mode
