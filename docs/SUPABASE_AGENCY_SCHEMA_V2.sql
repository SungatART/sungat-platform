-- Add shadow fields to talent_profiles to support agency managed talent without user accounts
alter table public.talent_profiles add column shadow_name text;
alter table public.talent_profiles add column shadow_city text;
alter table public.talent_profiles add column shadow_bio text;
