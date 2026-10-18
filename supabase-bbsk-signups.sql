-- ============================================================================
-- BBSK SIGNUPS: emails from the free Buy a Business Starter Kit form
-- Run this once in the Supabase dashboard: SQL Editor, paste, Run.
-- Project: vsl-funnel-system-builder
-- ============================================================================

create table if not exists bbsk_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  source text not null default 'buy-a-business',
  created_at timestamptz not null default now()
);

-- One row per email address, no matter how it is capitalised
create unique index if not exists bbsk_signups_email_key on bbsk_signups (lower(email));

-- Lock the table down. The public key can ADD an email but can never read the list.
alter table bbsk_signups enable row level security;

drop policy if exists "Anyone can sign up for the kit" on bbsk_signups;
create policy "Anyone can sign up for the kit"
  on bbsk_signups
  for insert
  to anon
  with check (true);

-- There is intentionally no select, update, or delete policy for anon.
-- You read the list in the dashboard: Table Editor, bbsk_signups.
