-- Add onboarding_completed flag to profiles table
ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS onboarding_completed boolean DEFAULT false;
-- Add a comment to the column
COMMENT ON COLUMN public.profiles.onboarding_completed IS 'Flag to track if a user has completed the onboarding wizard';