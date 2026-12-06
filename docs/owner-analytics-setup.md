# Owner analytics dashboard setup

The dashboard is private and is not active on the public site until the SQL migration and Vercel settings are applied and a deployment succeeds.

## What it measures
- Unique visitors today and across the lifetime of collected analytics data, using a random first-party browser ID.
- Online now: distinct browsers that sent a page ping in the last 5 minutes.
- Registrations: Supabase Auth user counts.
- Generations: attempts recorded by the existing quota counter (a failed AI provider request may still consume an attempt).
- Top countries: approximate two-letter country code supplied by Vercel; unavailable values are shown as Unknown.
- Languages: interface language selected by the visitor.
- A 30-day daily series for visitors, registrations, and generation attempts.

No raw IP address, name, email, or page query string is stored in analytics_events. The browser ID is pseudonymous, not a verified human identity; clearing browser storage or using another browser creates a new ID. Country is approximate. “Online” is an estimate based on recent page pings, not a live socket connection.

## One-time setup
1. In the WHAT IF WORLD Supabase project, open SQL Editor. First run `supabase/migrations/202612060001_generation_quotas.sql` if it has not been applied yet; then run `supabase/migrations/202612060002_owner_analytics.sql`.
2. In Vercel → Project → Settings → Environment Variables, add `ADMIN_EMAILS` as a server-only variable. Its value must be the email address used by the owner's Supabase account. Multiple emails may be comma-separated. Do not use a `NEXT_PUBLIC_` prefix.
3. Confirm `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are configured server-side. The service-role key must never be exposed in browser code.
4. Redeploy once the SQL and environment variables are ready.
5. Open `/admin.html` and sign in using the authorized Supabase account.

If the owner email is not in ADMIN_EMAILS, the API returns 403. If ADMIN_EMAILS is missing, it returns a setup message and does not grant access.
