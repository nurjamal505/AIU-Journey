-- Draft schema for the next MVP iteration.
-- Review and test all policies in Supabase before using real student data.
-- Assumption: students.id equals auth.users.id.

create table public.students (
  id uuid primary key references auth.users(id) on delete cascade,
  student_number text unique,
  full_name text not null,
  faculty text,
  program text,
  semester integer not null default 1 check (semester > 0),
  gpa numeric(3,2) not null default 0 check (gpa between 0 and 4)
);

create table public.academic_records (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  semester integer not null,
  course text not null,
  grade text,
  credits integer not null default 0
);

create table public.achievements (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  title text not null,
  badge_type text,
  awarded_at date
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  event_date date,
  description text
);

create table public.student_events (
  student_id uuid not null references public.students(id) on delete cascade,
  event_id uuid not null references public.events(id) on delete cascade,
  attended_at timestamptz,
  primary key (student_id, event_id)
);

create table public.journey_milestones (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  title text not null,
  order_no integer not null,
  unlocked boolean not null default false,
  unlocked_at timestamptz,
  unique (student_id, order_no)
);

alter table public.students enable row level security;
alter table public.academic_records enable row level security;
alter table public.achievements enable row level security;
alter table public.student_events enable row level security;
alter table public.journey_milestones enable row level security;

create policy "students read own profile" on public.students
for select to authenticated using (auth.uid() = id);

create policy "students update own profile" on public.students
for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

create policy "students read own academic records" on public.academic_records
for select to authenticated using (auth.uid() = student_id);

create policy "students read own achievements" on public.achievements
for select to authenticated using (auth.uid() = student_id);

create policy "students read own event attendance" on public.student_events
for select to authenticated using (auth.uid() = student_id);

create policy "students read own milestones" on public.journey_milestones
for select to authenticated using (auth.uid() = student_id);

-- events are reference data; decide whether public or authenticated read access is appropriate.
