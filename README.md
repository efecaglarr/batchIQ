# BatchIQ — waitlist landing page

Public waitlist capture page for BatchIQ, an analysis tool that reads batch/quality
Excel files from SME manufacturers and produces plain-language quality risk reports.

## Stack

- Next.js 14 (App Router) + TypeScript (strict)
- Tailwind CSS — no component library, all components hand-built (no shadcn/ui)
- Postgres on **Supabase** (Vercel hosts the app; Supabase hosts the database)
- `postgres` (postgres.js) for DB access, Zod for validation on client and server

## Setup

1. **Provision the database (Supabase)**
   - Create a project at [supabase.com](https://supabase.com) (free tier is fine).
   - Open the SQL Editor and run the migrations in `db/migrations/` in order
     (001 then 002), or run `schema.sql` which is the two combined.
   - Get the connection string from **Project Settings → Database**. For serverless
     (Vercel) use the **transaction pooler** URL on port `6543`. The code already
     sets `prepare: false`, which the transaction pooler requires.

2. **Configure environment**
   ```bash
   cp .env.example .env.local
   # fill in DATABASE_URL
   ```

3. **Email (optional, Resend)**
   - Create a free account at [resend.com](https://resend.com), get an API key.
   - Set `RESEND_API_KEY`. Set `EMAIL_FROM` once a sending domain is verified
     in Resend (until then falls back to the shared `onboarding@resend.dev`
     test sender). Set `CONTACT_NOTIFY_EMAIL` to get contact-form messages
     forwarded to an inbox.
   - Without `RESEND_API_KEY`, sends are skipped (logged only) — signups and
     contact messages still save to the DB either way.

4. **Run locally**
   ```bash
   npm install
   npm run dev
   # http://localhost:3000
   ```

   Any Postgres 14+ works for local dev, e.g.:
   ```bash
   createdb batchiq && psql batchiq -f schema.sql
   # DATABASE_URL=postgresql://localhost:5432/batchiq
   ```

## Deploy to Vercel

1. Push this directory to a Git repository.
2. Import the repo in Vercel (framework preset: Next.js — auto-detected).
3. Add the `DATABASE_URL` environment variable (the Supabase pooler URL). Run
   `schema.sql` against that database first — every insert 500s until the
   tables exist.
4. Optionally add `RESEND_API_KEY`, `EMAIL_FROM`, `CONTACT_NOTIFY_EMAIL`.
5. Deploy.

Note: Vercel hosts only the Next.js app. The database stays on Supabase — Vercel
does not host Postgres itself.

## API

`POST /api/waitlist` — JSON body:

```json
{ "email": "required", "industry": "chemical|textile|food|other (optional)", "companyName": "optional", "companySize": "1-20|21-50|51-200|200+ (optional)", "source": "optional" }
```

Returns `201 {"ok":true}` on success (including duplicate emails — existence is
never leaked), `400` on validation failure, `429` when rate-limited, `500` on
DB failure. On a genuine new signup (not a duplicate), sends a confirmation
email via Resend — see `lib/email.ts`.

`POST /api/contact` — JSON body:

```json
{ "email": "required", "message": "required, max 5000 chars" }
```

Stores the message in `contact_messages`. Same status codes and rate limiter
as `/api/waitlist`. Sends a receipt email to the sender and, if
`CONTACT_NOTIFY_EMAIL` is set, forwards the message there.

## Pages

- `/` — landing page with the waitlist form
- `/about` — problem framing + reused how-it-works section
  (`{{FOUNDER_BLURB_PLACEHOLDER}}` comment for a real bio)
- `/contact` — mailto link + contact form backed by `/api/contact`
- `/privacy`, `/terms` — plain-language placeholders, marked in code comments
  for lawyer review before launch

## Decisions made (in lieu of clarifying questions)

- **Product name:** the brief left `[PRODUCT NAME]` as a placeholder; chose
  **BatchIQ** (batch + IQ). Rename by grepping for `BatchIQ`/`batchiq`.
- **DB provider:** Supabase over Railway — free tier, built-in SQL editor for
  running the migration, and a pooler suited to Vercel serverless.
- **DB client:** raw SQL via postgres.js instead of `@supabase/supabase-js`, so
  the app is portable to any Postgres (Railway/RDS/local) by swapping
  `DATABASE_URL`.
- **Form fields:** the visible form captures email + optional industry, per the
  brief. The API also accepts optional `companyName`/`companySize` (validated),
  so those columns can be populated later without an API change.
- **`source` column:** the client captures `utm_source/utm_medium/utm_campaign`
  from the URL if present, else `document.referrer`, and sends it with the signup.
- **Theme:** light "engineering document" look (paper ground, graphite ink, one
  signal color). Rationale in a comment at the top of `app/page.tsx`.
- **Fonts:** Archivo (headings) + IBM Plex Sans (body) + IBM Plex Mono (data
  labels), self-hosted via `next/font` — no external font requests, no layout shift.
- **FAQ accordion:** native `<details>/<summary>` — accessible with zero JS.
- **Duplicate emails:** `INSERT … ON CONFLICT (email) DO NOTHING`, always
  returning success, so responses never reveal whether an email already exists.
- **`{{CASE_STUDY_PLACEHOLDER}}`:** marked as a comment in
  `components/Credibility.tsx` where the first real pilot case study goes.

## Known limitations / v2 ideas

- **Rate limiter is in-memory** (`lib/rate-limit.ts`): per-process fixed window,
  10 requests / 10 minutes / IP. On Vercel each serverless instance has its own
  counter and state resets on cold start, so it only blunts naive abuse. v2:
  Upstash Redis or Vercel WAF rules.
- **No double opt-in.** Signup sends a confirmation *notice* (Resend), but
  anyone can submit any address — no click-to-confirm link yet. v2: add a
  confirmation link and a `confirmed_at` column.
- **No admin view.** Read signups via the Supabase table editor or SQL. v2: a
  simple authed `/admin` list + CSV export.
- **No CAPTCHA / honeypot.** Acceptable at pre-launch traffic. v2: honeypot field
  first (cheap), Turnstile if bots actually show up.
- **Contact email is a placeholder** (`hello@batchiq.example`, used in the
  footer, contact page, and legal pages) — replace before launch.
- **Privacy/terms copy is not legal advice** — both pages carry code comments
  requiring lawyer review before real launch.
- **Contact form has no spam protection beyond the rate limiter** — same
  v2 honeypot/Turnstile note as the waitlist form.
- **`schema.sql` and the migration are duplicated** intentionally (single source
  would need a migration tool; overkill for one table). Keep them in sync.
