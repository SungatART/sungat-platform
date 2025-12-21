-- ==========================================
-- DASHBOARD & OPPORTUNITIES SCHEMA EXTENSION
-- ==========================================

-- 1. Create Casting Calls Table
CREATE TABLE IF NOT EXISTS public.casting_calls (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  producer_id uuid REFERENCES auth.users(id) NOT NULL,
  production_house_id uuid REFERENCES public.production_houses(id),
  title text NOT NULL,
  project_type text NOT NULL,
  description text,
  requirements text[],
  location text,
  deadline date,
  compensation text,
  status text DEFAULT 'open' CHECK (status IN ('open', 'closed', 'cancelled')),
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

-- 2. Create Applications Table
CREATE TABLE IF NOT EXISTS public.applications (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  casting_call_id uuid REFERENCES public.casting_calls(id) ON DELETE CASCADE NOT NULL,
  applicant_id uuid REFERENCES auth.users(id) NOT NULL,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'shortlisted', 'rejected', 'hired')),
  note text,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL,
  UNIQUE(casting_call_id, applicant_id)
);

-- 3. Create Agency Tasks Table
CREATE TABLE IF NOT EXISTS public.agency_tasks (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  agent_id uuid REFERENCES auth.users(id) NOT NULL,
  title text NOT NULL,
  subtitle text,
  due_time text,
  task_type text CHECK (task_type IN ('meeting', 'audition', 'deadline')),
  completed boolean DEFAULT false,
  time_sort_key int DEFAULT 0,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- 4. Create Notifications Table
CREATE TABLE IF NOT EXISTS public.notifications (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  title text NOT NULL,
  content text NOT NULL,
  type text DEFAULT 'info',
  is_read boolean DEFAULT false,
  link text,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- 5. Enable RLS
ALTER TABLE public.casting_calls ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agency_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- 6. Policies for Casting Calls
CREATE POLICY "Public casting calls are viewable by everyone"
  ON public.casting_calls FOR SELECT
  USING (true);

CREATE POLICY "Producers can manage their own casting calls"
  ON public.casting_calls FOR ALL
  USING (auth.uid() = producer_id);

-- 7. Policies for Applications
CREATE POLICY "Applicants can view their own applications"
  ON public.applications FOR SELECT
  USING (auth.uid() = applicant_id);

CREATE POLICY "Applicants can submit applications"
  ON public.applications FOR INSERT
  WITH CHECK (auth.uid() = applicant_id);

CREATE POLICY "Producers can view applications for their casting calls"
  ON public.applications FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.casting_calls 
      WHERE id = public.applications.casting_call_id 
      AND producer_id = auth.uid()
    )
  );

CREATE POLICY "Producers can update application status"
  ON public.applications FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.casting_calls 
      WHERE id = public.applications.casting_call_id 
      AND producer_id = auth.uid()
    )
  );

-- 8. Policies for Agency Tasks
CREATE POLICY "Users can manage their own tasks"
  ON public.agency_tasks FOR ALL
  USING (auth.uid() = agent_id);

-- 9. Policies for Notifications
CREATE POLICY "Users can manage their own notifications"
  ON public.notifications FOR ALL
  USING (auth.uid() = user_id);
