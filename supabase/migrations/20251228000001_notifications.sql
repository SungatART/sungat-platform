create table if not exists notifications (
    id uuid default gen_random_uuid() primary key,
    user_id uuid references auth.users(id) not null,
    type text not null check (
        type in (
            'like',
            'comment',
            'system',
            'booking',
            'message'
        )
    ),
    title text not null,
    message text not null,
    link text,
    read boolean default false,
    created_at timestamptz default now()
);
-- RLS
alter table notifications enable row level security;
create policy "Users can view their own notifications" on notifications for
select using (auth.uid() = user_id);
create policy "Users can update their own notifications" on notifications for
update using (auth.uid() = user_id);
-- Allow authenticated users to create notifications (e.g. when liking a post)
-- ideally this should be done via database triggers to avoid client-side spoofing,
-- but for this MVP architecture, client-side creation is acceptable.
create policy "Users can create notifications" on notifications for
insert with check (auth.role() = 'authenticated');
-- Indexes
create index notifications_user_id_idx on notifications(user_id);
create index notifications_created_at_idx on notifications(created_at desc);