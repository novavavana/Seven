# SEVEN — Public Website

Public-facing website for **SEVEN**, a fintech company developing a portfolio-backed NGN revolving credit facility and payment card.

## Technology Stack

- **Framework:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS v4 with editorial design tokens (`src/app/globals.css`)
- **Typography:** Instrument Serif (display & editorial headlines), Manrope (UI & body), IBM Plex Mono (indices & technical labels)
- **Validation:** React Hook Form + Zod (`src/lib/validation.ts`) shared across client forms and server API routes
- **Motion:** Framer Motion with centralized tokens (`src/lib/motion.ts`) and `MotionConfig reducedMotion="user"` (`src/components/MotionPrimitives.tsx`)

## Persistence Integration Boundary

Waitlist registrations (`POST /api/waitlist`) and partnership enquiries (`POST /api/partnerships`) run full server-side Zod validation, honeypot spam checks, and basic IP rate limiting.

If backend persistence credentials are not configured, the API returns HTTP `503` (`PERSISTENCE_NOT_CONFIGURED`) and the UI surfaces an explicit notice instead of faking a successful submission.

### Enabling Live Persistence (Supabase / PostgreSQL)

1. Run [`supabase/schema.sql`](./supabase/schema.sql) in your Supabase SQL editor to create `waitlist_submissions` (with unique email constraint) and `partnership_enquiries`.
2. Copy `.env.example` to `.env.local` and set:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
3. Alternatively, set `SUBMISSIONS_WEBHOOK_URL` (and optionally `SUBMISSIONS_WEBHOOK_SECRET`) to forward validated submissions to an external ingestion endpoint.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.
