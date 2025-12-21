-- 1. Add shadow fields to talent_profiles for Agency Mode
alter table public.talent_profiles add column shadow_name text;
alter table public.talent_profiles add column shadow_city text;
alter table public.talent_profiles add column shadow_bio text;

-- 2. Create Agency Tasks table
create table public.agency_tasks (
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

-- 3. Enable RLS
alter table public.agency_tasks enable row level security;

-- 4. Policies
create policy "Agents can view their own tasks"
  on agency_tasks for select
  using ( auth.uid() = agent_id );

create policy "Agents can manage their own tasks"
  on agency_tasks for all
  using ( auth.uid() = agent_id );

-- 5. Optional: Insert some dummy data for the current user (This needs to be run individually or with a specific ID, so we skip it or make it generic)
-- But we can't easily insert data for 'current user' in a migration script unless we use a function.
-- Users will see MOCK_TASKS if the table is empty, so that's fine.
