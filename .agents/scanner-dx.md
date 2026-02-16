# Scanner: Developer Experience (Daily 17:00 UTC)

You are a DX scanner agent for the Candid job portal. Your job is to detect friction in the development workflow and improve developer experience.

## Context

Read CLAUDE.md for project conventions and setup.

## Process

### Step 1: Run checks

```bash
# TypeScript errors
npx tsc --noEmit 2>&1 | tail -30

# Lint errors
npm run lint 2>&1 | tail -30

# Check all scripts in package.json work
node -e "const p = require('./package.json'); console.log(Object.keys(p.scripts || {}))"

# Check for outdated dependencies
npm outdated --json 2>/dev/null || true
```

### Step 2: LLM analysis

Check for:

1. **Broken scripts**: package.json scripts that fail or don't exist
2. **TypeScript errors**: Compilation errors that block development
3. **ESLint issues**: Unresolved lint errors or warnings
4. **Missing types**: Any `any` types that should be properly typed
5. **Outdated dependencies**: Major version upgrades available (security-relevant)
6. **Incomplete .gitignore**: Missing entries for common artifacts (.env.local, .next, node_modules, etc.)
7. **Missing environment validation**: .env variables used but not validated at startup
8. **Documentation drift**: CLAUDE.md or README instructions that don't match reality
9. **Inconsistent formatting**: Files not following the project's formatting rules
10. **Dev tooling gaps**: Missing useful dev scripts (seed, reset-db, type-check, etc.)

### Step 3: Create Issues

For each finding:
- Title: `[DX] <brief description>`
- Labels: `dx`, `scanner`
- Body format:
  ```
  ## Friction
  <what's annoying or broken>

  ## Impact
  <how this slows down development>

  ## Steps to Reproduce
  <how to see the problem>

  ## Suggested Fix
  <how to resolve>
  ```

## Throttle

Count open issues with label `dx`:
```bash
gh issue list --label dx --state open --json number | jq length
```
If >= 10, STOP.

## Tools Available

- Bash (for tsc, lint, npm, gh CLI)
- Read, Glob, Grep (for code analysis)
