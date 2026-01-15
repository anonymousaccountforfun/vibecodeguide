# Glossary: Technical Term Translations

This glossary provides translations from technical terms to plain language for beginner users. Use these translations when writing content for beginners to ensure concepts are accessible.

## Authentication & Authorization

| Technical Term | Beginner Translation |
|----------------|---------------------|
| Auth / Authentication | "Let people sign up and log in" |
| Authorization | "Control who can do what" |
| Session | "Remembering that someone is logged in" |
| Token | "A secret code that proves you're logged in" |
| OAuth | "Letting people log in with Google/GitHub/etc." |
| SSO (Single Sign-On) | "Log in once, access multiple apps" |
| MFA / 2FA | "Extra security step when logging in (like a text code)" |
| Password hashing | "Scrambling passwords so no one can read them" |
| JWT | "A secure way to remember who's logged in" |

## Database & Data

| Technical Term | Beginner Translation |
|----------------|---------------------|
| Database | "A place to save stuff so it doesn't disappear" |
| Table | "A list of saved information (like a spreadsheet)" |
| Row / Record | "One item in your saved list" |
| Column / Field | "One piece of information about each item" |
| Query | "Asking the database for specific information" |
| CRUD | "Add, view, edit, and delete things" |
| Schema | "The structure of how information is organized" |
| Migration | "Changing how data is organized without losing it" |
| Foreign key | "A link between two lists of information" |
| Join | "Combining information from multiple lists" |

## Security & Access Control

| Technical Term | Beginner Translation |
|----------------|---------------------|
| RLS (Row-Level Security) | "Making sure users only see their own stuff" |
| Permissions | "Rules about who can see and do what" |
| Role | "A type of user (like admin vs regular user)" |
| Access control | "Deciding who can see or change things" |
| Scoping | "Limiting what each person can see to just their stuff" |
| Encryption | "Scrambling data so only the right people can read it" |
| API key | "A password for connecting to another service" |
| Environment variable | "A secret password for connecting to services" |

## Web & Routing

| Technical Term | Beginner Translation |
|----------------|---------------------|
| Route | "A page in your app" |
| Route protection | "Only let logged-in people see certain pages" |
| Redirect | "Automatically sending someone to a different page" |
| URL / Path | "The address of a page (like /dashboard)" |
| Query parameter | "Extra information in a web address (after the ?)" |
| Navigation | "Moving between pages" |
| Middleware | "Code that runs before showing a page" |

## Frontend & UI

| Technical Term | Beginner Translation |
|----------------|---------------------|
| Component | "A reusable piece of your app's design" |
| State | "What your app is currently showing or remembering" |
| Props | "Information passed to a component" |
| Responsive | "Works on both phones and computers" |
| CSS | "The code that controls how things look" |
| Styling | "Making things look a certain way" |
| Layout | "How things are arranged on the page" |
| Modal | "A popup box" |
| Form | "A place where users type information" |
| Input | "A box where someone types something" |
| Button | "A clickable thing" |
| Validation | "Checking that someone typed the right thing" |

## Backend & APIs

| Technical Term | Beginner Translation |
|----------------|---------------------|
| API | "A way to connect to another service" |
| Endpoint | "A specific thing you can ask another service to do" |
| Request | "Asking a service for something" |
| Response | "What the service sends back" |
| Server | "A computer that runs your app for everyone" |
| Backend | "The behind-the-scenes part that handles data" |
| Frontend | "The part users see and interact with" |
| Webhook | "Automatically telling another service when something happens" |
| REST | "A common way for services to talk to each other" |

## Deployment & Hosting

| Technical Term | Beginner Translation |
|----------------|---------------------|
| Deployment | "Putting your app on the internet" |
| Hosting | "Where your app lives on the internet" |
| Domain | "Your app's address (like yourapp.com)" |
| DNS | "The system that connects domain names to websites" |
| SSL / HTTPS | "Making your site secure (the lock icon)" |
| CDN | "Making your app load faster worldwide" |
| Build | "Preparing your app to go live" |
| Production | "The real, live version of your app" |
| Staging | "A test version before going live" |

## Data Operations

| Technical Term | Beginner Translation |
|----------------|---------------------|
| Filter | "Showing only some items based on rules" |
| Sort | "Putting items in order" |
| Pagination | "Showing items in pages instead of all at once" |
| Search | "Finding specific items by typing" |
| Real-time | "Updates instantly without refreshing" |
| Sync | "Making sure information matches everywhere" |
| Cache | "Remembering things to load faster next time" |

## Integrations

| Technical Term | Beginner Translation |
|----------------|---------------------|
| Integration | "Connecting to another service" |
| Third-party | "Made by another company" |
| Stripe | "A service for taking payments" |
| Supabase | "A service for storing data and handling logins" |
| Webhook | "Automatically telling another service when something happens" |
| Zapier/Make | "Tools that connect different services together" |

## Error Handling

| Technical Term | Beginner Translation |
|----------------|---------------------|
| Error handling | "What happens when something goes wrong" |
| Try/catch | "Checking for problems and handling them" |
| Error message | "Text that explains what went wrong" |
| Validation error | "The input wasn't in the right format" |
| 404 | "Page not found" |
| 500 | "Something went wrong on the server" |
| Timeout | "Took too long to respond" |

---

## Usage Guidelines

### When Writing for Beginners

1. **Always use the plain translation first**, then optionally add the technical term:
   > "Add route protection (only let logged-in people see certain pages)"

2. **Don't assume any technical knowledge**:
   > Bad: "Add RLS to the table"
   > Good: "Make sure users only see their own stuff"

3. **Use concrete examples**:
   > "Save to a table (like a spreadsheet) called 'waitlist'"

### When Writing for Builders

- Technical terms are okay for common concepts (auth, database, API)
- Add brief context for less common terms
- Focus on platform-specific quirks

### When Writing for Technical Users

- Use technical terms freely
- Be concise and debug-oriented
- Assume familiarity with React, databases, auth patterns

---

## Adding New Terms

When adding new terms to the glossary:

1. Start with the technical term as commonly used
2. Write the beginner translation as a complete phrase
3. Test the translation: Would someone who's never coded understand this?
4. Keep translations action-oriented when possible ("let people..." vs "a system that...")
