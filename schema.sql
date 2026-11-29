-- John Maxwell Trading Hub: starter database schema.
-- Run this in Supabase SQL Editor. Review policies before production use.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'client' check (role in ('client','admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Create a profile automatically for each new authenticated user.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, new.raw_user_meta_data ->> 'full_name', 'client');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Users can read their own profile. Admins can read all profiles.
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile" on public.profiles
  for select to authenticated
  using (auth.uid() = id or exists (
    select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'
  ));

-- Users may update their own name only; role is not user-editable through this policy.
drop policy if exists "Users update own profile name" on public.profiles;
create policy "Users update own profile name" on public.profiles
  for update to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id and role = (select role from public.profiles p where p.id = auth.uid()));

-- IMPORTANT: assign the first admin manually in SQL Editor after registering that account:
-- update public.profiles set role = 'admin' where id = 'PASTE_AUTH_USER_UUID_HERE';
-- Never expose a service_role key in frontend code.
