-- Create analytics events table
CREATE TABLE IF NOT EXISTS public.analytics_events (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id),
    event_type TEXT NOT NULL,
    metadata JSONB DEFAULT '{}'::jsonb,
    session_id TEXT,
    -- For tracking anonymous or session-based flows
    created_at TIMESTAMPTZ DEFAULT NOW()
);
-- Add indexes for common queries
CREATE INDEX IF NOT EXISTS idx_analytics_events_user_id ON public.analytics_events(user_id);
CREATE INDEX IF NOT EXISTS idx_analytics_events_event_type ON public.analytics_events(event_type);
CREATE INDEX IF NOT EXISTS idx_analytics_events_created_at ON public.analytics_events(created_at);
-- Enable RLS
ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;
-- Allow users to insert their own events (or anon for some)
CREATE POLICY "Users can insert their own events" ON public.analytics_events FOR
INSERT WITH CHECK (
        auth.uid() = user_id
        OR user_id IS NULL
    );
-- Allow admins/service role to view all events (limiting access for now)
-- Assuming a role or just service key usage for analysis later
CREATE POLICY "Service role can view all events" ON public.analytics_events FOR
SELECT USING (auth.role() = 'service_role');
-- Comment
COMMENT ON TABLE public.analytics_events IS 'Tracks user actions for analytics and providing data for collaborative filtering features.';