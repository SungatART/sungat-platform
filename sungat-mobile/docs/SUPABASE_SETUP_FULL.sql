-- ==========================================
-- SUPER DATA SETUP SCRIPT
-- Run this in the Supabase SQL Editor to set up EVERYTHING at once.
-- ==========================================

-- 1. Create Verifications Table (for Identity Verification)
create table if not exists public.verifications (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) not null,
  cnic text,
  front_image_url text,
  back_image_url text,
  status text default 'pending' check (status in ('pending', 'verified', 'rejected')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for Verifications
alter table public.verifications enable row level security;

create policy "Users can insert their own verification"
  on public.verifications for insert
  with check ( auth.uid() = user_id );

create policy "Users can view their own verification"
  on public.verifications for select
  using ( auth.uid() = user_id );


-- 2. Add Shadow Fields to Talent Profiles (for Agency Mode)
-- We use a DO block to avoid errors if columns already exist
do $$
begin
  if not exists (select 1 from information_schema.columns where table_name = 'talent_profiles' and column_name = 'shadow_name') then
    alter table public.talent_profiles add column shadow_name text;
    alter table public.talent_profiles add column shadow_city text;
    alter table public.talent_profiles add column shadow_bio text;
  end if;
end $$;


-- 3. Create Agency Tasks Table (for Dashboard)
create table if not exists public.agency_tasks (
  id uuid default uuid_generate_v4() primary key,
  agent_id uuid references auth.users(id) not null,
  title text not null,
  subtitle text,
  due_time text,
  task_type text check (task_type in ('meeting', 'audition', 'deadline')),
  completed boolean default false,
  time_sort_key int default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for Agency Tasks
alter table public.agency_tasks enable row level security;

create policy "Agents can view their own tasks"
  on public.agency_tasks for select
  using ( auth.uid() = agent_id );

create policy "Agents can manage their own tasks"
  on public.agency_tasks for all
  using ( auth.uid() = agent_id );


-- 4. Create Storage Bucket 'portfolio' (Public)
-- This inserts directly into the storage.buckets table
insert into storage.buckets (id, name, public)
values ('portfolio', 'portfolio', true)
on conflict (id) do nothing;

-- Storage Policies (Allows anyone to read, Authenticated users to upload)
create policy "Public Access"
  on storage.objects for select
  using ( bucket_id = 'portfolio' );

create policy "Authenticated Uploads"
  on storage.objects for insert
  to authenticated
  with check ( bucket_id = 'portfolio' );
