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


-- DataLab: usuarios de prueba y asignación de cursos sin inicio de sesión.
-- Solo para datos ficticios y entorno de pruebas. No usar información personal real.
create table if not exists public.course_test_users (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) between 1 and 80),
  created_at timestamptz not null default now()
);
create unique index if not exists course_test_users_name_lower_uidx
  on public.course_test_users (lower(full_name));

create table if not exists public.course_test_enrollments (
  user_id uuid not null references public.course_test_users(id) on delete cascade,
  course_id text not null,
  assigned_at timestamptz not null default now(),
  primary key (user_id, course_id)
);

create table if not exists public.course_test_progress (
  user_id uuid primary key references public.course_test_users(id) on delete cascade,
  completed_lessons integer[] not null default '{}',
  current_lesson integer not null default 0 check (current_lesson between 0 and 7),
  quiz_results jsonb not null default '{}'::jsonb,
  reflections jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.course_test_users enable row level security;
alter table public.course_test_enrollments enable row level security;
alter table public.course_test_progress enable row level security;

drop policy if exists "test users public select" on public.course_test_users;
create policy "test users public select" on public.course_test_users for select to anon, authenticated using (true);
drop policy if exists "test users public insert" on public.course_test_users;
create policy "test users public insert" on public.course_test_users for insert to anon, authenticated with check (true);

drop policy if exists "test enrollments public select" on public.course_test_enrollments;
create policy "test enrollments public select" on public.course_test_enrollments for select to anon, authenticated using (true);
drop policy if exists "test enrollments public insert" on public.course_test_enrollments;
create policy "test enrollments public insert" on public.course_test_enrollments for insert to anon, authenticated with check (true);
drop policy if exists "test enrollments public update" on public.course_test_enrollments;
create policy "test enrollments public update" on public.course_test_enrollments for update to anon, authenticated using (true) with check (true);
drop policy if exists "test enrollments public delete" on public.course_test_enrollments;
create policy "test enrollments public delete" on public.course_test_enrollments for delete to anon, authenticated using (true);

drop policy if exists "test progress public select" on public.course_test_progress;
create policy "test progress public select" on public.course_test_progress for select to anon, authenticated using (true);
drop policy if exists "test progress public insert" on public.course_test_progress;
create policy "test progress public insert" on public.course_test_progress for insert to anon, authenticated with check (true);
drop policy if exists "test progress public update" on public.course_test_progress;
create policy "test progress public update" on public.course_test_progress for update to anon, authenticated using (true) with check (true);

grant select, insert on public.course_test_users to anon, authenticated;
grant select, insert, update, delete on public.course_test_enrollments to anon, authenticated;
grant select, insert, update on public.course_test_progress to anon, authenticated;
