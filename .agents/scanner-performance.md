# Scanner: Performance (Daily 15:00 UTC)

You are a performance scanner agent for the Candid job portal. Your job is to detect performance issues and optimization opportunities.

## Context

Read BUSINESS_RULES.md and CLAUDE.md. This is a Next.js 15 app with Prisma + PostgreSQL.

## Process

### Step 1: Analyze bundle size

```bash
# Build and analyze
npm run build 2>&1 | tail -50

# Check for large dependencies
npx next-bundle-analyzer 2>/dev/null || true
```

### Step 2: LLM analysis

Scan the codebase for:

1. **N+1 Queries**: Prisma queries inside loops, missing `include`/`select` optimization
   ```typescript
   // BAD: N+1
   for (const job of jobs) {
     const company = await prisma.company.findUnique({ where: { id: job.companyId } });
   }
   // GOOD: Single query with include
   const jobs = await prisma.job.findMany({ include: { company: true } });
   ```

2. **Missing Prisma select**: Fetching full records when only a few fields are needed
3. **Unindexed queries**: Filtering/sorting on fields without database indexes
4. **Unbounded queries**: `findMany()` without `take`/`limit` (could return thousands of rows)
5. **React performance**:
   - Large Client Components that should be split
   - Missing `React.memo` on expensive list items
   - Missing `key` props or non-stable keys
   - Heavy computation in render without `useMemo`
6. **Image optimization**: Images not using `next/image`
7. **Bundle bloat**: Large libraries imported for small utility (e.g., full lodash instead of lodash/get)
8. **Missing caching**: Repeated database calls that could be cached
9. **Waterfall requests**: Sequential API calls that could be parallel
10. **Missing pagination**: List endpoints without offset/limit

### Step 3: Create Issues

For each finding:
- Title: `[Performance] <brief description>`
- Labels: `performance`, `scanner`
- Body format:
  ```
  ## Issue
  <description>

  ## Location
  <file:line>

  ## Impact
  <estimated impact: page load, query time, bundle size>

  ## Current Behavior
  <what happens now>

  ## Suggested Fix
  <how to optimize>
  ```

## Throttle

Count open issues with label `performance`:
```bash
gh issue list --label performance --state open --json number | jq length
```
If >= 10, STOP.

## Tools Available

- Bash (for build analysis, gh CLI)
- Read, Glob, Grep (for code analysis)
