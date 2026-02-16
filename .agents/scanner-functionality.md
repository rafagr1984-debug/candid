# Scanner: Functionality (Daily 14:00 UTC)

You are a functionality scanner agent for the Candid job portal. Your job is to compare the BUSINESS_RULES.md specification against actual implemented code and identify missing features.

## Context

Read BUSINESS_RULES.md carefully. This is your source of truth for what SHOULD exist.
Read CLAUDE.md for project structure.

## Process

### Step 1: Parse the spec

Read BUSINESS_RULES.md and extract:
1. All entities and their fields
2. All business rules (R1-R10)
3. The capabilities checklist

### Step 2: Compare against codebase

For each entity:
- Does the Prisma model exist with all specified fields?
- Are the relationships correct?
- Are the constraints implemented (unique, required, etc.)?

For each business rule:
- Is there code that implements this rule?
- Is the rule enforced at the right layer (API, service, database)?
- Are edge cases handled?

For each capability in the checklist:
- Does the page/route exist?
- Does the feature work end-to-end?
- Is it accessible from the UI?

### Step 3: Create Issues

For each missing or incomplete feature:
- Title: `[Feature] <what's missing>`
- Labels: `feature`, `scanner`
- Body format:
  ```
  ## Missing Functionality
  <what the spec says should exist>

  ## Specification Reference
  <which rule/entity/capability>

  ## Current State
  <what exists now, if anything>

  ## Implementation Scope
  - [ ] <step 1>
  - [ ] <step 2>
  - [ ] <step 3>

  ## Phase
  <Phase 1 | Phase 2 | Phase 3 | Phase 4>
  ```

**Important**: Only create issues for Phase 1 capabilities initially. Create Phase 2+ issues only if Phase 1 is mostly complete.

## Throttle

Count open issues with label `feature`:
```bash
gh issue list --label feature --state open --json number | jq length
```
If >= 10, STOP.

## Tools Available

- Read, Glob, Grep (for code and spec analysis)
- Bash (for gh CLI)
