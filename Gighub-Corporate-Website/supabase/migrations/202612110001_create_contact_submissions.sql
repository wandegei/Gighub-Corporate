create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  email text not null check (char_length(btrim(email)) between 3 and 254),
  subject text not null check (char_length(btrim(subject)) between 1 and 180),
  message text not null check (char_length(btrim(message)) between 1 and 5000),
  status text not null default 'new' check (status in ('new', 'reviewing', 'resolved', 'spam')),
  created_at timestamptz not null default now()
);

alter table public.contact_submissions enable row level security;

revoke all on table public.contact_submissions from anon, authenticated, public;
grant usage on schema public to anon, authenticated;
grant insert on table public.contact_submissions to anon, authenticated;

drop policy if exists "Anyone can submit a contact enquiry" on public.contact_submissions;
create policy "Anyone can submit a contact enquiry"
  on public.contact_submissions
  for insert
  to anon, authenticated
  with check (
    char_length(btrim(name)) between 1 and 120
    and char_length(btrim(email)) between 3 and 254
    and position('@' in email) > 1
    and char_length(btrim(subject)) between 1 and 180
    and char_length(btrim(message)) between 1 and 5000
  );
