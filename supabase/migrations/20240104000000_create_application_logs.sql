
create table if not exists public.application_logs (
  id uuid default gen_random_uuid() primary key,
  level text not null check (level in ('debug', 'info', 'warn', 'error')),
  message text not null,
  timestamp timestamptz not null,
  data jsonb,
  context text,
  created_at timestamptz default now() not null
);

-- Enable Row Level Security (RLS)
alter table public.application_logs enable row level security;

-- Create policy to allow authenticated users to insert logs
create policy "Allow authenticated users to insert logs"
  on public.application_logs
  for insert
  to authenticated
  with check (true);

-- Create policy to allow anon users to insert logs (if needed for client-side logging)
create policy "Allow anon users to insert logs"
  on public.application_logs
  for insert
  to anon
  with check (true);

-- Create policy to allow admins to view logs (assuming an admin role or similar mechanism)
-- For now, we might restrict read access or allow it based on specific needs.
-- Here is an example of allowing read access to service_role only (which bypasses RLS anyway)
-- or specific users. Since RLS is enabled, by default no one can select.
