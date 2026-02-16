# Candid — Business Rules & Specifications

> "LinkedIn works for companies. We work for you."

Candid is a global job portal built on radical transparency. Mandatory salary ranges, company accountability, AI-powered career agents, and zero bullshit.

---

## Entities

### User
- Fields: id, email, passwordHash, name, role (CANDIDATE | COMPANY_ADMIN | ADMIN), avatarUrl, emailVerified, createdAt, updatedAt
- A user has exactly ONE role
- Email must be unique and verified before full access
- Admins are created via seed/CLI only, never via signup

### CandidateProfile
- Fields: id, userId, headline, bio, resumeUrl, locationCity, locationCountry, remotePreference (REMOTE | HYBRID | ONSITE | ANY), salaryExpectationMin, salaryExpectationMax, salaryCurrency, availableFrom, isOpenToWork, createdAt, updatedAt
- One-to-one with User (role=CANDIDATE)
- Salary expectation is optional but encouraged (shown as range)
- remotePreference is required

### Company
- Fields: id, name, slug, logo, description, website, industry, size (STARTUP | SMALL | MEDIUM | LARGE | ENTERPRISE), foundedYear, headquartersCity, headquartersCountry, isVerified, healthScore, responseRate, avgResponseDays, createdAt, updatedAt
- slug is auto-generated from name, must be unique
- healthScore is computed: avg(review ratings) * responseRate * salaryTransparencyFactor
- healthScore range: 0-100
- isVerified: manually approved by admin (or domain verification later)

### Job
- Fields: id, companyId, title, description, requirements, salaryMin, salaryMax, salaryCurrency, salaryPeriod (YEARLY | MONTHLY | HOURLY), locationType (REMOTE | HYBRID | ONSITE), locationCity, locationCountry, employmentType (FULL_TIME | PART_TIME | CONTRACT | FREELANCE | INTERNSHIP), experienceLevel (JUNIOR | MID | SENIOR | LEAD | EXECUTIVE), status (DRAFT | ACTIVE | PAUSED | EXPIRED | CLOSED), publishedAt, expiresAt, renewalCount, applicationCount, viewCount, createdAt, updatedAt
- **MANDATORY: salaryMin and salaryMax are required. No job can be published without them.**
- Jobs expire 30 days after publishedAt
- Companies can renew up to 3 times (max 120 days total)
- After 3 renewals with 0 hires, job is flagged as potential "ghost job"
- Bias detection runs before publish (async, does not block)
- status transitions: DRAFT -> ACTIVE -> PAUSED/EXPIRED/CLOSED

### Application
- Fields: id, jobId, candidateId, status (APPLIED | REVIEWING | INTERVIEW | OFFERED | REJECTED | WITHDRAWN | HIRED), coverNote (optional, max 500 chars), appliedAt, respondedAt, updatedAt
- **1-click apply: candidate applies with profile only, coverNote is optional**
- A candidate can apply to the same job only once
- Company must change status from APPLIED within 7 calendar days
- If no response in 7 days: company's responseRate drops, candidate gets notified
- respondedAt tracks when company first changed status from APPLIED

### Review
- Fields: id, companyId, authorId, title, rating (1-5), pros, cons, interviewProcess, salaryShared (nullable int), role, employmentStatus (CURRENT | FORMER | INTERVIEWED), isAnonymous (default true), isVerified, status (PENDING | APPROVED | FLAGGED | REMOVED), createdAt
- Reviews are anonymous by default
- One review per user per company (can update)
- Rating is 1-5 stars
- interviewProcess describes the hiring process experienced
- Reviews go through moderation (auto + manual for flagged)
- isVerified: true if user had an Application with that company

### Skill
- Fields: id, name, slug, category (LANGUAGE | FRAMEWORK | TOOL | SOFT_SKILL | METHODOLOGY | OTHER)
- Global skill taxonomy, admin-managed
- Skills are linked to CandidateProfile (many-to-many with proficiency: BEGINNER | INTERMEDIATE | ADVANCED | EXPERT)
- Skills are linked to Job (many-to-many with isRequired boolean)

### Interview
- Fields: id, applicationId, scheduledAt, type (PHONE | VIDEO | ONSITE | TAKE_HOME), duration (minutes), notes, status (SCHEDULED | COMPLETED | CANCELLED | NO_SHOW), feedbackFromCompany, feedbackFromCandidate, createdAt
- Linked to Application
- Both sides can leave feedback after COMPLETED

### SavedJob
- Fields: id, candidateId, jobId, savedAt
- Candidates can bookmark jobs

### Notification
- Fields: id, userId, type, title, body, isRead, link, createdAt
- Types: APPLICATION_STATUS_CHANGED, NEW_MATCHING_JOB, REVIEW_APPROVED, JOB_EXPIRING, INTERVIEW_SCHEDULED, RESPONSE_OVERDUE

---

## Business Rules

### R1: Mandatory Salary Transparency
- Every job posting MUST include salaryMin and salaryMax
- salaryMin must be > 0
- salaryMax must be >= salaryMin
- Currency is explicit (USD, EUR, GBP, etc.)
- Period is explicit (yearly, monthly, hourly)
- No exceptions. This is the core differentiator.

### R2: Job Expiration & Anti-Ghost Jobs
- Jobs auto-expire 30 days after publish
- Company receives reminder at day 25
- Can renew up to 3 times (total max 120 days)
- Ghost job detection: if a job has been posted 3+ times for the same role with 0 hires, flag for review
- Expired jobs are hidden from search but visible in company history

### R3: Company Accountability — 7-Day Response Rule
- When a candidate applies, the company has 7 calendar days to change the status from APPLIED
- If no response: responseRate metric drops, application auto-moves to "No Response", candidate is notified
- responseRate is public on company profile
- avgResponseDays is calculated from respondedAt - appliedAt across all applications

### R4: One-Click Apply
- Candidates apply with their profile — no CV upload required, no cover letter required
- Optional: short note (max 500 chars)
- Profile completeness score encourages candidates to fill out their profile

### R5: Anonymous Reviews by Default
- All reviews are anonymous unless author explicitly opts out
- Reviews require: rating, pros, cons (min 50 chars each)
- Verified badge if reviewer had an Application with the company
- Companies can respond publicly to reviews (but cannot identify reviewer)
- Moderation: auto-flag for profanity/spam, admin review queue

### R6: Company Health Score
- Formula: (avgRating / 5) * 0.4 + responseRate * 0.3 + salaryTransparency * 0.2 + interviewFeedbackScore * 0.1
- Range: 0-100
- Updated daily via cron
- Displayed prominently on company profile and job listings
- salaryTransparency: 1.0 if all jobs have salary, scaled down proportionally
- interviewFeedbackScore: avg of candidate interview feedback ratings

### R7: Bias Detection on Job Postings
- Before a job is published, async analysis checks for:
  - Gendered language ("rockstar", "ninja", "he/she" instead of "they")
  - Unrealistic requirements (years of experience > technology age)
  - Exclusionary terms
  - Missing salary (blocked, not just flagged)
- Results shown as warnings to company, not blocking (except salary)
- Bias score stored on job for analytics

### R8: AI Career Agent (Premium Feature)
- Available to Pro candidates
- Capabilities:
  - Daily job matching based on profile + preferences
  - Auto-apply to matching jobs (with candidate-set criteria and approval)
  - Interview prep: generates practice questions based on company reviews + job description
  - Salary advisor: suggests negotiation range based on market data
  - Application tracker: summarizes status across all applications
- Agent actions are logged and visible to candidate
- Candidate can pause/configure agent at any time

### R9: Skill Verification (Optional)
- Candidates can take AI-evaluated challenges to verify skills
- Challenges are practical (not leetcode): "Build a REST API", "Debug this React component"
- Verified skills get a badge on profile
- Companies can filter by verified skills
- Challenge results are private unless candidate shares them

### R10: GDPR & Privacy
- Users can export all their data (GDPR right to portability)
- Users can delete their account and all associated data (right to erasure)
- Application data is retained for 1 year after last activity, then anonymized
- Reviews persist after account deletion but are fully anonymized
- No data sold to third parties, ever

---

## Capabilities (Feature Checklist)

### MVP — Phase 1
- [ ] Landing page with value proposition
- [ ] Sign up / Sign in (email + password)
- [ ] Email verification
- [ ] Candidate: create/edit profile
- [ ] Candidate: add skills with proficiency
- [ ] Company: create/edit company profile
- [ ] Company: post job (with mandatory salary)
- [ ] Company: manage job status (pause, close)
- [ ] Job search with filters (location, remote, salary, skills, experience)
- [ ] Job detail page with company info and health score
- [ ] One-click apply
- [ ] Candidate: applications dashboard (track status)
- [ ] Company: applications inbox (review, change status)
- [ ] 7-day response tracking
- [ ] Job expiration (30 days)
- [ ] Basic notification system (in-app)

### Phase 2 — Reviews & Transparency
- [ ] Write review for company
- [ ] Company review page (aggregate ratings)
- [ ] Company can respond to reviews
- [ ] Review moderation (auto + manual)
- [ ] Company health score calculation
- [ ] Salary map (aggregated salary data by role/location)
- [ ] Bias detection on job postings
- [ ] Ghost job detection

### Phase 3 — AI Features
- [ ] AI Career Agent: job matching
- [ ] AI Career Agent: auto-apply
- [ ] AI Career Agent: interview prep
- [ ] AI Career Agent: salary advisor
- [ ] AI profile builder (conversational profile creation)
- [ ] AI job description generator for companies
- [ ] Skill verification challenges
- [ ] Trending skills dashboard

### Phase 4 — Scale & Monetization
- [ ] Stripe integration for subscriptions
- [ ] Candidate Pro plan ($14.99/mo)
- [ ] Company Pro plan ($149/mo)
- [ ] Company Enterprise plan ($499/mo)
- [ ] API for third-party integrations
- [ ] Webhook system for ATS integration
- [ ] B2B salary benchmarking reports
- [ ] Admin dashboard with analytics
- [ ] i18n (English, Spanish, Portuguese, French, German as first batch)
- [ ] Email notifications (Resend)
- [ ] Interview scheduling

---

## API Routes (Planned)

```
Auth:
  POST /api/auth/register
  POST /api/auth/login
  POST /api/auth/verify-email
  POST /api/auth/forgot-password
  POST /api/auth/reset-password

Candidates:
  GET    /api/candidates/me
  PUT    /api/candidates/me
  GET    /api/candidates/me/applications
  POST   /api/candidates/me/skills
  DELETE /api/candidates/me/skills/:id

Companies:
  GET    /api/companies
  GET    /api/companies/:slug
  POST   /api/companies
  PUT    /api/companies/:id
  GET    /api/companies/:id/reviews
  GET    /api/companies/:id/jobs

Jobs:
  GET    /api/jobs (search with filters)
  GET    /api/jobs/:id
  POST   /api/jobs
  PUT    /api/jobs/:id
  POST   /api/jobs/:id/apply
  POST   /api/jobs/:id/renew

Applications:
  GET    /api/applications/:id
  PUT    /api/applications/:id/status

Reviews:
  POST   /api/reviews
  PUT    /api/reviews/:id
  POST   /api/reviews/:id/respond (company)

Admin:
  GET    /api/admin/stats
  GET    /api/admin/reviews/pending
  PUT    /api/admin/reviews/:id/moderate
  PUT    /api/admin/companies/:id/verify
```
