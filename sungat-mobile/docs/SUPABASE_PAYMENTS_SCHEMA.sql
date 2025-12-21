-- ==========================================
-- PAYMENTS & WALLET SCHEMA
-- Supports local Pakistani payment methods (EasyPaisa/JazzCash)
-- ==========================================

-- 1. Create Wallets Table
create table if not exists public.wallets (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) not null unique,
  balance decimal(12,2) default 0.00,
  currency text default 'PKR',
  easypaisa_number text,
  jazzcash_number text,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Create Transactions Table
create table if not exists public.transactions (
  id uuid default uuid_generate_v4() primary key,
  wallet_id uuid references public.wallets(id) not null,
  amount decimal(12,2) not null,
  type text check (type in ('deposit', 'withdrawal', 'payment', 'payout')),
  method text check (method in ('easypaisa', 'jazzcash', 'bank_transfer', 'internal')),
  status text default 'pending' check (status in ('pending', 'completed', 'failed', 'cancelled')),
  reference_id text, -- External transaction reference
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Enable RLS
alter table public.wallets enable row level security;
alter table public.transactions enable row level security;

-- 4. RLS Policies
create policy "Users can view their own wallet"
  on public.wallets for select
  using ( auth.uid() = user_id );

create policy "Users can view their own transactions"
  on public.transactions for select
  using ( 
    wallet_id in (
      select id from public.wallets where user_id = auth.uid()
    )
  );

-- 5. Trigger for updated_at in wallets
create trigger set_wallets_updated_at
  before update on public.wallets
  for each row
  execute function public.handle_updated_at();
