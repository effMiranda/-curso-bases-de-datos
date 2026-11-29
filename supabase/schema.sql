-- DataLab · Esquema inicial para el laboratorio
-- Ejecutar completo en Supabase > SQL Editor > New query.
-- Las claves privadas nunca deben ponerse aquí ni en el navegador.

create table if not exists public.lab_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  rut text,
  created_at timestamptz not null default now()
);

create table if not exists public.lab_projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lab_records (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.lab_projects(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists lab_projects_owner_idx on public.lab_projects(owner_id);
create index if not exists lab_records_project_idx on public.lab_records(project_id);
create index if not exists lab_records_owner_idx on public.lab_records(owner_id);

alter table public.lab_profiles enable row level security;
alter table public.lab_projects enable row level security;
alter table public.lab_records enable row level security;

drop policy if exists "profile read own" on public.lab_profiles;
create policy "profile read own" on public.lab_profiles for select to authenticated using (auth.uid() = id);
drop policy if exists "profile insert own" on public.lab_profiles;
create policy "profile insert own" on public.lab_profiles for insert to authenticated with check (auth.uid() = id);
drop policy if exists "profile update own" on public.lab_profiles;
create policy "profile update own" on public.lab_profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "projects select own" on public.lab_projects;
create policy "projects select own" on public.lab_projects for select to authenticated using (auth.uid() = owner_id);
drop policy if exists "projects insert own" on public.lab_projects;
create policy "projects insert own" on public.lab_projects for insert to authenticated with check (auth.uid() = owner_id);
drop policy if exists "projects update own" on public.lab_projects;
create policy "projects update own" on public.lab_projects for update to authenticated using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
drop policy if exists "projects delete own" on public.lab_projects;
create policy "projects delete own" on public.lab_projects for delete to authenticated using (auth.uid() = owner_id);

drop policy if exists "records select own" on public.lab_records;
create policy "records select own" on public.lab_records for select to authenticated using (auth.uid() = owner_id);
drop policy if exists "records insert own" on public.lab_records;
create policy "records insert own" on public.lab_records for insert to authenticated with check (auth.uid() = owner_id);
drop policy if exists "records update own" on public.lab_records;
create policy "records update own" on public.lab_records for update to authenticated using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
drop policy if exists "records delete own" on public.lab_records;
create policy "records delete own" on public.lab_records for delete to authenticated using (auth.uid() = owner_id);

-- Nota: cada cuenta solo puede consultar y modificar sus propios proyectos y registros.

-- Permisos SQL: RLS sigue controlando qué filas puede ver cada usuario.
grant usage on schema public to authenticated;
grant select, insert, update on public.lab_profiles to authenticated;
grant select, insert, update, delete on public.lab_projects to authenticated;
grant select, insert, update, delete on public.lab_records to authenticated;

-- Progreso académico por cuenta: clases, evaluaciones y notas/reflexiones.
create table if not exists public.course_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  completed_lessons integer[] not null default '{}',
  current_lesson integer not null default 0 check (current_lesson between 0 and 7),
  quiz_results jsonb not null default '{}'::jsonb,
  reflections jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.course_progress enable row level security;
drop policy if exists "course progress select own" on public.course_progress;
create policy "course progress select own" on public.course_progress for select to authenticated using (auth.uid() = user_id);
drop policy if exists "course progress insert own" on public.course_progress;
create policy "course progress insert own" on public.course_progress for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "course progress update own" on public.course_progress;
create policy "course progress update own" on public.course_progress for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update on public.course_progress to authenticated;
