# ProposalPilot AI

AI Grant and RFP Response Automation Platform. No mandatory requirement left behind. Every bid, checked before deadline.

Live: https://proposalpilot-ai-8gi.pages.dev

## Run locally

```bash
npm install
npm run dev
```

## Build and verify

```bash
npm run build
node scripts/verify.mjs https://proposalpilot-ai-8gi.pages.dev
```

## Deploy (Cloudflare Pages + D1)

```bash
npx wrangler d1 create proposalpilot-db
# put the returned database_id into wrangler.toml
node scripts/generate-seed.mjs
npx wrangler d1 migrations apply proposalpilot-db --remote
npx wrangler d1 execute proposalpilot-db --remote --file=seed.sql
npm run build
npx wrangler pages deploy dist --project-name proposalpilot-ai --branch main
```

Secrets live only in the local environment (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`) or Cloudflare settings. `.env` is gitignored; see `.env.example` for names only.

## Feature claims F1 to F10

Published live at `/features`, each with a working link:

- F1 Opportunity intake - /app/intake
- F2 Compliance matrix - /app/matrix
- F3 Eligibility checker - /app/intake
- F4 Deadline control - /app
- F5 Evidence matcher - /app/evidence
- F6 Draft generator - /app/draft
- F7 Budget builder - /app/budget
- F8 Readiness gate - /app/matrix
- F9 Admin templates and policy - /admin
- F10 Evaluation and audit - /audit

## Honest limits

Synthetic sample data and fictional funders, labelled everywhere. Deterministic rule engine in the API layer (Agents A to E, rules R01 to R18), no external model key. No live portal submission, no real funder integration, no real customers. Production swap points are documented at `/architecture`.
