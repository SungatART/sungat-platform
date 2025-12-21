-- Agency Mode Enhancements

-- 1. Enhance Talent Profiles to support "Shadow Profiles" managed by an Agency
-- We allow user_id to be nullable so an agency can add talent who haven't signed up yet.
alter table public.talent_profiles alter column user_id drop not null;

-- Add manager_id to link talent to a specific agency/manager (User)
alter table public.talent_profiles add column manager_id uuid references public.profiles(id);

-- 2. Create Agency Tasks Table
create table public.agency_tasks (
  id uuid default uuid_generate_v4() primary key,
  agent_id uuid references public.profiles(id) not null,
  title text not null,
  subtitle text,
  due_time text, -- storing as text for "10:00 AM" or timestamp if preferred. Text is easier for simple display.
  task_type text check (task_type in ('meeting', 'audition', 'deadline')),
  completed boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for Agency Tasks
alter table public.agency_tasks enable row level security;

create policy "Agents can see their own tasks"
  on agency_tasks for select
  using ( auth.uid() = agent_id );

create policy "Agents can insert their own tasks"
  on agency_tasks for insert
  with check ( auth.uid() = agent_id );

create policy "Agents can update their own tasks"
  on agency_tasks for update
  using ( auth.uid() = agent_id );

create policy "Agents can delete their own tasks"
  on agency_tasks for delete
  using ( auth.uid() = agent_id );

-- Enable Realtime for tasks
alter publication supabase_realtime add table agency_tasks;

-- 3. Policy Update for Talent Profiles to allow Managers to view/edit their managed talent
create policy "Managers can view their managed talent"
  on talent_profiles for select
  using ( auth.uid() = manager_id );

create policy "Managers can insert managed talent"
  on talent_profiles for insert
  with check ( auth.uid() = manager_id );

create policy "Managers can update managed talent"
  on talent_profiles for update
  using ( auth.uid() = manager_id );
