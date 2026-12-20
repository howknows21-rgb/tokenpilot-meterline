# Deployment checklist

1. Create a Supabase project and run `supabase/schema.sql`.
2. Configure Vercel environment variables from `.env.example`.
3. Set `NEXT_PUBLIC_SITE_URL` to the deployed canonical URL.
4. Set an OpenAI project spend limit of no more than $5/day and a restricted API key. The in-app daily request cap is a secondary guard; use a durable shared limiter before public launch.
5. Configure Resend sender-domain verification and `RESEND_FROM`.
6. Deploy, then test a report URL from a second browser/session.
7. Confirm OG image, Twitter metadata, email delivery, RLS and rate limits.
8. Run Lighthouse on the deployed URL and record real scores. No score is claimed by this repository.
