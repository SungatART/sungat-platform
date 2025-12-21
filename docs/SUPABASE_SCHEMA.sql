-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Profiles Table (Public user data)
-- This table mirrors the auth.users for public access
create table public.profiles (
  id uuid references auth.users not null primary key,
  full_name text,
  avatar_url text,
  city text,
  bio text,
  user_type text check (user_type in ('talent', 'producer', 'location', 'production')),
  updated_at timestamp with time zone,
  
  constraint username_length check (char_length(full_name) >= 3)
);

-- Enable RLS
alter table public.profiles enable row level security;

-- Policies for Profiles
create policy "Public profiles are viewable by everyone."
  on profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on profiles for update
  using ( auth.uid() = id );

-- 2. Talent Profiles
create table public.talent_profiles (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  category text not null,
  skills text[],
  experience_years integer default 0,
  portfolio_images text[],
  rating numeric default 0,
  review_count integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.talent_profiles enable row level security;

create policy "Talent profiles are viewable by everyone."
  on talent_profiles for select
  using ( true );

create policy "Users can update their own talent profile."
  on talent_profiles for all
  using ( auth.uid() = user_id );

-- 3. Production Houses
create table public.production_houses (
  id uuid default uuid_generate_v4() primary key,
  owner_id uuid references public.profiles(id),
  company_name text not null,
  address text,
  logo_url text,
  description text,
  services_offered text[],
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.production_houses enable row level security;

create policy "Production houses are viewable by everyone."
  on production_houses for select
  using ( true );

-- 4. Casting Calls / Opportunities
create table public.casting_calls (
  id uuid default uuid_generate_v4() primary key,
  production_house_id uuid references public.production_houses(id),
  title text not null,
  project_type text,
  description text,
  requirements text[],
  location text,
  deadline date,
  compensation text,
  status text default 'open',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.casting_calls enable row level security;

create policy "Casting calls are viewable by everyone."
  on casting_calls for select
  using ( true );

-- 5. Locations
create table public.locations (
  id uuid default uuid_generate_v4() primary key,
  owner_id uuid references public.profiles(id),
  name text not null,
  location_type text,
  city text,
  description text,
  amenities text[],
  capacity text,
  images text[],
  daily_rate numeric,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.locations enable row level security;

create policy "Locations are viewable by everyone."
  on locations for select
  using ( true );

-- 6. Messages
create table public.messages (
  id uuid default uuid_generate_v4() primary key,
  sender_id uuid references auth.users(id) not null,
  receiver_id uuid references auth.users(id) not null,
  content text not null,
  read boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.messages enable row level security;

create policy "Users can see their own messages."
  on messages for select
  using ( auth.uid() = sender_id or auth.uid() = receiver_id );

create policy "Users can send messages."
  on messages for insert
  with check ( auth.uid() = sender_id );

-- Function to handle new user creation automatically
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url, city, bio)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url',
    new.raw_user_meta_data->>'city',
    new.raw_user_meta_data->>'bio'
  );
  return new;
end;
$$;

-- Trigger to call the function on new auth.users
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Setup Realtime
begin;
  drop publication if exists supabase_realtime;
  create publication supabase_realtime;
commit;
alter publication supabase_realtime add table messages;
alter publication supabase_realtime add table casting_calls;
