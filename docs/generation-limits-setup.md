# Generation limits — setup

The daily limits are enforced by the server and stored atomically in Supabase:
- Guest visitors: 3 successful generation requests per UTC day, keyed by a keyed hash of the visitor IP.
- Signed-in users: 20 generation requests per UTC day, keyed by the verified Supabase user ID.
- Guest limit screen links to account creation and preserves the selected interface language.

## Required one-time setup

1. In Supabase Dashboard → SQL Editor, run the migration:
   `supabase/migrations/202612060001_generation_quotas.sql`
2. In Vercel → Project → Settings → Environment Variables, add these **server-only** variables for Production (and Preview if needed):
   - `SUPABASE_URL`: project root URL only, e.g. `https://<project-ref>.supabase.co` (no `/rest/v1`).
   - `SUPABASE_SERVICE_ROLE_KEY`: the Supabase secret/service-role key. Never expose it with a `NEXT_PUBLIC_` prefix and never put it in browser code.
   - `QUOTA_HASH_SECRET`: a new random secret of at least 32 characters. Generate it privately; do not commit it to GitHub or send it in chat.
   - Keep the existing `GEMINI_API_KEY`.
3. Redeploy after the environment variables are saved.

## Important behavior

- Quota day boundaries use UTC.
- A generation request is counted before the AI provider is called. A provider failure may therefore consume an attempt.
- Invalid/missing quota configuration fails closed (503); the endpoint does not silently bypass limits.
- Guests are identified by a keyed hash; raw IP addresses are not stored.
- Limits are per guest IP hash and per account, not a payment/subscription system.
- This migration and code are not active on the public site until the SQL migration is applied and a new Vercel deployment succeeds.
