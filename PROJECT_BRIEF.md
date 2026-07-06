# BatchIQ — project brief

## What BatchIQ is

BatchIQ = planned SaaS tool for manufacturers who run batch production
(chemical, textile, food industries) and track quality data in Excel today.

**Core idea:** manufacturer uploads their existing quality/batch Excel file
(accept/reject results, sensor readings, parameters per batch) → tool
analyzes it → outputs plain-language report telling them which batches are
risky and why, before rejection happens.

**Problem it solves:** SME manufacturers (20-500 employees) have no ERP, no
data scientist, no budget for enterprise QM platforms (SAP QM, Sight
Machine). They currently only find out a batch failed *after* it's
rejected — no early warning. Data sits scattered across spreadsheets.

**Pitch angle:** works directly on Excel they already have, no ERP
integration, no IT project, deployable in days — not months.

## What exists right now (this repo)

Only the pre-launch waitlist page, not the actual analysis product. Purpose:
collect emails from interested manufacturers to validate demand before
building the real tool.

- Landing page explains the future product, collects email + optional
  company info
- Stores signups in Postgres (Supabase)
- No file upload, no analysis engine yet — that's the real product, still
  to be built

See `README.md` for stack, setup, API, and decisions made during the build.
See `prompts_used_for_this_project.txt` for the original build spec.

## Where it's headed (v2+)

1. Build actual upload → analysis → report pipeline (the real product)
2. Harden waitlist infra: Redis rate-limiting, email confirmation, admin
   dashboard, anti-spam
3. Add real case study/pilot data once available
4. Legal review of privacy/terms before public launch

Today's repo is marketing/lead-capture only. The AI analysis product itself
is future work.
