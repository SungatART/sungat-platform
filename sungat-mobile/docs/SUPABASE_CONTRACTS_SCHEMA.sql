-- ==========================================
-- CONTRACT MANAGEMENT SCHEMA
-- Supports digital signing and tracking of agreements
-- ==========================================

-- 1. Create Contracts Table
create table if not exists public.contracts (
  id uuid default uuid_generate_v4() primary key,
  project_id uuid, -- Link to a casting call or project if applicable
  producer_id uuid references auth.users(id) not null,
  talent_id uuid references auth.users(id) not null,
  title text not null,
  content text not null, -- The body of the contract in Markdown or Text
  status text default 'draft' check (status in ('draft', 'sent', 'signed', 'cancelled')),
  
  -- Signing Metadata
  producer_signed_at timestamp with time zone,
  talent_signed_at timestamp with time zone,
  
  -- Financials (Optional for this phase)
  amount decimal(12,2),
  currency text default 'PKR',
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Enable RLS
alter table public.contracts enable row level security;

-- 3. RLS Policies
create policy "Users can view their own contracts"
  on public.contracts for select
  using ( auth.uid() = producer_id or auth.uid() = talent_id );

create policy "Producers can create contracts"
  on public.contracts for insert
  with check ( auth.uid() = producer_id );

create policy "Parties can update their own contracts"
  on public.contracts for update
  using ( auth.uid() = producer_id or auth.uid() = talent_id );

-- 4. Automatically update updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_contracts_updated_at
  before update on public.contracts
  for each row
  execute function public.handle_updated_at();
