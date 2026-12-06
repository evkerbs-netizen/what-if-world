# WHAT IF WORLD — account and cloud-save setup

This branch prepares the database foundation for accounts and synchronized worlds.

## Important separation
Create a **new Supabase project for WHAT IF WORLD**. Do not use the Supabase project or credentials belonging to Alice's English World.

## Database
1. Create the new Supabase project.
2. Open **SQL Editor → New query**.
3. Copy the complete contents of `supabase/schema.sql` into the editor.
4. Run the query.
5. In **Project Settings → API**, obtain the Project URL and the publishable/anon key.

The schema creates:
- `profiles`: a private profile row keyed to the authenticated user.
- `worlds`: each user's saved worlds, including their event and decision history in a JSONB document.
- Row Level Security policies so authenticated users can only access rows whose `user_id` matches their own Supabase Auth user ID.

## Security
- The publishable/anon key is designed for browser use when Row Level Security is enabled.
- Never put the Supabase service_role/secret key in browser code, GitHub, or a public environment variable.
- Do not disable Row Level Security.

## Implementation status
This is the database foundation only. The live website is not connected to Supabase yet. The next implementation step is the sign-up/sign-in UI, then cloud sync and migration of existing local saves. Do not merge this branch or expect account features to work until that integration is completed and tested.
