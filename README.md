# TokenPilot

TokenPilot is a free LLM workload cost estimator for founders and engineers who want to compare model costs and identify potential savings from model selection, prompt caching, batch processing, routing and committed capacity.

**Live URL:** Deploy this repository to Vercel and set `NEXT_PUBLIC_SITE_URL`; no public deployment has been created from this environment.

## Screenshots and demo
Add at least three screenshots after running locally:
- `docs/screenshots/landing.png`
- `docs/screenshots/workload-form.png`
- `docs/screenshots/report.png`

Demo video: record a walkthrough and replace this placeholder with its URL.

## Quick start
1. Install Node.js 20+.
2. `npm install`
3. Copy `.env.example` to `.env.local` and configure optional services.
4. `npm run dev` and open `http://localhost:3000`.
5. Run `npm run lint && npm run typecheck && npm test && npm run build`.

## Environment variables
See `.env.example`. `OPENAI_API_KEY` enables optional plain-English intake. Supabase variables enable persistent reports and leads. Resend variables enable transactional email. Without external services, manual cost analysis works; in-memory report storage is only suitable for local development and will not survive restart or work across serverless instances.

## Decisions
1. **Next.js App Router:** one TypeScript codebase for UI, server endpoints and report metadata; trade-off is framework coupling.
2. **Deterministic cost engine:** all pricing math runs in code, not an LLM; trade-off is explicit static assumptions and ongoing catalog maintenance.
3. **AI only for intake:** JSON extraction is optional and schema-validated; trade-off is that token counts may be inferred and require user review.
4. **Sequential lever math:** model downgrade first, then cache, batch, routing and committed discount; trade-off is a documented order rather than global optimization across all combinations.
5. **Supabase/Resend optional:** local manual mode stays usable without credentials; trade-off is production persistence and email require external setup.

## Screenshots
The screenshots and video are intentionally not fabricated. Capture them from the running application before public launch.
