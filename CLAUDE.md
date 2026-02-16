# Candid

Global job portal built on radical transparency. Mandatory salary ranges, company accountability, AI career agents.

## Philosophy

"LinkedIn works for companies. We work for you."

- Salary transparency is mandatory, not optional
- Companies are accountable (7-day response rule, health scores)
- Reviews are anonymous by default
- No ghost jobs, no "competitive salary", no BS
- AI works FOR the candidate, not against them

## Tech Stack

- **Framework**: Next.js 15 (App Router, Server Actions)
- **Language**: TypeScript (strict mode)
- **Styling**: TailwindCSS v4
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: NextAuth v5 (Auth.js)
- **Email**: Resend
- **Validation**: Zod
- **Cache**: Redis (planned)

## Project Structure

```
src/
  app/                    # Next.js App Router pages
    (auth)/               # Auth pages (login, register)
    (candidate)/          # Candidate-facing pages
    (company)/            # Company-facing pages
    (admin)/              # Admin pages
    api/                  # API routes
  components/             # Shared React components
    ui/                   # Base UI components
  lib/                    # Shared utilities
    db.ts                 # Prisma client singleton
    auth.ts               # NextAuth configuration
    validations/          # Zod schemas
  services/               # Business logic layer
prisma/
  schema.prisma           # Database schema
  seed.ts                 # Seed data
.agents/                  # Autonomous agent prompts
  scanner-security.md
  scanner-architecture.md
  scanner-tests.md
  scanner-performance.md
  scanner-dx.md
  scanner-functionality.md
  triage.md
  executor.md
  smoke-test.md
.github/workflows/        # GitHub Actions for agent crons
docs/
  smoke-log.md            # Smoke test execution log
BUSINESS_RULES.md         # Entities, rules, capabilities
```

## Conventions

- Use Server Components by default, Client Components only when needed (interactivity, hooks)
- Use Server Actions for mutations
- Validate all inputs with Zod schemas (in `src/lib/validations/`)
- Business logic goes in `src/services/`, not in API routes or components
- Use Prisma for all database access via singleton in `src/lib/db.ts`
- Error handling: use a consistent error response format `{ error: string, details?: unknown }`
- All monetary amounts stored as integers (cents) in the database
- Dates stored as UTC, displayed in user's timezone

## Autonomous Agent System

This project uses an autonomous development system inspired by Antonio Leiva's approach:

- **6 Scanners** run daily, each analyzing a specific aspect (security, architecture, tests, performance, DX, functionality)
- **Triage** runs daily at 10:00, classifying unpriorized issues as p1/p2/p3
- **Executor** runs hourly, picks the highest priority issue, implements it, and closes it
- **Smoke Tests** run every 4 hours to catch regressions

Scanners create GitHub Issues with specific labels. The executor works directly on main.
Each scanner has a throttle: max 10 open issues per label.

See `.agents/` for prompts and `.github/workflows/` for cron configuration.

## Development

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run lint         # ESLint
npx prisma studio    # Database GUI
npx prisma migrate dev  # Run migrations
```

## Environment Variables

```
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=...
NEXTAUTH_URL=http://localhost:3000
RESEND_API_KEY=...
```
