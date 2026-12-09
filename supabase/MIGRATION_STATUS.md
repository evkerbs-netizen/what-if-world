# Supabase migration status

Project: `what-if-world` (`ztxkgfzcvitzlotrkghh`).

## Recorded in the live database

The current migration ledger contains these eight versions:

- `20261209064210_secure_team_room_membership_and_invites`
- `20261209065745_secure_universal_team_rooms`
- `20261209065909_enable_team_progress_realtime`
- `20261209165658_restore_profiles_and_harden_world_access`
- `20261209165747_grant_authenticated_profile_access`
- `20261209170109_fix_world_share_owner_policy_helper`
- `20261209170159_allow_public_read_policy_helper_for_anon`
- `20261209170359_move_world_owner_helper_out_of_public_api`

The five remediation SQL files are tracked in this repository under the same versioned filenames.

## Existing repository SQL not reflected in the live ledger

These files are present in GitHub but their versions do not appear in the live migration ledger:

- `202612060001_generation_quotas.sql`
- `202612060002_owner_analytics.sql`
- `202612060003_generation_quota_status.sql`
- `202612070001_refund_failed_generation_quota.sql`

The related quota and analytics tables/functions exist in the live project. The exact original deployment history is not available from the current migration ledger, so these files have not been falsely marked as applied or replayed.

## Applied database migrations missing from GitHub

The first three live migration names listed above do not yet have corresponding SQL files in the repository. Their live database objects and policies were inspected, but the original migration source cannot be reconstructed byte-for-byte from the migration ledger alone.

## Safe operating rule

Do not run a blind `supabase db push`, reset, or retroactive migration repair against production. Reconstruct the historical migrations and validate them against a disposable database before reconciling the old history. New production changes must be committed with the exact version returned by Supabase.
