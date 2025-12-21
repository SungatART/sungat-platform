-- ==========================================
-- CASTING APPLICATIONS & MATCHING SCHEMA
-- ==========================================

-- 1. Create Casting Calls Table (if not already exists)
create table if not exists public.casting_calls (
  id uuid default uuid_generate_v4() primary key,
  producer_id uuid references auth.users(id) not null,
  production_house_id uuid, -- Optional link to production_houses table
  title text not null,
  project_type text not null,
  description text,
  requirements text[],
  location text,
  deadline date,
  compensation text,
  status text default 'open' check (status in ('open', 'closed', 'cancelled')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Create Applications Table
create table if not exists public.applications (
  id uuid default uuid_generate_v4() primary key,
  casting_call_id uuid references public.casting_calls(id) on delete cascade not null,
  applicant_id uuid references auth.users(id) not null,
  status text default 'pending' check (status in ('pending', 'reviewed', 'shortlisted', 'rejected', 'hired')),
  note text, -- Optional note from the applicant
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(casting_call_id, applicant_id) -- Prevent duplicate applications
);

-- 3. Enable RLS
alter table public.casting_calls enable row level security;
alter table public.applications enable row level security;

-- 4. Casting Call Policies
create policy "Anyone can view open casting calls"
  on public.casting_calls for select
  using ( status = 'open' );

create policy "Producers can manage their own casting calls"
  on public.casting_calls for all
  using ( auth.uid() = producer_id );

-- 5. Application Policies
create policy "Applicants can view their own applications"
  on public.applications for select
  using ( auth.uid() = applicant_id );

create policy "Applicants can submit applications"
  on public.applications for insert
  with check ( auth.uid() = applicant_id );

create policy "Producers can view applications for their casting calls"
  on public.applications for select
  using ( 
    exists (
      select 1 from public.casting_calls 
      where id = public.applications.casting_call_id 
      and producer_id = auth.uid()
    )
  );

create policy "Producers can update application status"
  on public.applications for update
  using ( 
    exists (
      select 1 from public.casting_calls 
      where id = public.applications.casting_call_id 
      and producer_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.casting_calls 
      where id = public.applications.casting_call_id 
      and producer_id = auth.uid()
    )
  );
