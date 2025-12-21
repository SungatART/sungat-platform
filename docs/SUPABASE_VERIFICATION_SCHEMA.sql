-- Create a 'verifications' table for identity docs
create table public.verifications (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) not null,
  cnic text,
  front_image_url text,
  back_image_url text,
  status text default 'pending' check (status in ('pending', 'verified', 'rejected')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS
alter table public.verifications enable row level security;

create policy "Users can insert their own verification"
  on verifications for insert
  with check ( auth.uid() = user_id );

create policy "Users can view their own verification"
  on verifications for select
  using ( auth.uid() = user_id );
