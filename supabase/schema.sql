-- Client portal database. Run once in Supabase: SQL Editor -> New query -> paste -> Run.

-- People who run the portal. Add your own email after running this file:
--   insert into admins (email) values ('you@example.com');
create table if not exists admins (
  email text primary key
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  client_email text not null,
  business text not null,
  site_url text,
  created_at timestamptz not null default now()
);

create table if not exists steps (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  kind text not null check (kind in ('website', 'business')),
  title text not null,
  status text not null default 'todo' check (status in ('todo', 'doing', 'done')),
  owner text not null default 'us' check (owner in ('us', 'client')),
  sort int not null default 0
);

create table if not exists updates (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where email = lower(auth.jwt() ->> 'email'));
$$;

alter table admins enable row level security;
alter table projects enable row level security;
alter table steps enable row level security;
alter table updates enable row level security;

-- Admins see and change everything. A client only reads projects sent to their own email.
drop policy if exists admin_all on projects;
create policy admin_all on projects for all using (is_admin()) with check (is_admin());
drop policy if exists client_read on projects;
create policy client_read on projects for select using (lower(client_email) = lower(auth.jwt() ->> 'email'));

drop policy if exists admin_all on steps;
create policy admin_all on steps for all using (is_admin()) with check (is_admin());
drop policy if exists client_read on steps;
create policy client_read on steps for select using (
  exists (select 1 from projects p where p.id = project_id and lower(p.client_email) = lower(auth.jwt() ->> 'email'))
);

drop policy if exists admin_all on updates;
create policy admin_all on updates for all using (is_admin()) with check (is_admin());
drop policy if exists client_read on updates;
create policy client_read on updates for select using (
  exists (select 1 from projects p where p.id = project_id and lower(p.client_email) = lower(auth.jwt() ->> 'email'))
);

drop policy if exists admin_read on admins;
create policy admin_read on admins for select using (is_admin());

-- New Supabase projects give signed-in users no table access by default; row level security above still decides which rows.
grant select, insert, update, delete on projects, steps, updates to authenticated;
grant select on admins to authenticated;
grant execute on function is_admin() to authenticated;
