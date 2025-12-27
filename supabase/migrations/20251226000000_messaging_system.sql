-- ==========================================
-- MESSAGING & COLLABORATION SCHEMA
-- ==========================================
-- 1. Create Conversations Table
CREATE TABLE IF NOT EXISTS public.conversations (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    title text,
    -- Optional: for group chats or project context
    project_id uuid REFERENCES public.casting_calls(id),
    -- Optional: context
    created_at timestamptz DEFAULT now() NOT NULL,
    updated_at timestamptz DEFAULT now() NOT NULL
);
-- 2. Create Conversation Participants Table
CREATE TABLE IF NOT EXISTS public.conversation_participants (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    conversation_id uuid REFERENCES public.conversations(id) ON DELETE CASCADE NOT NULL,
    user_id uuid REFERENCES auth.users(id) NOT NULL,
    last_read_at timestamptz DEFAULT now(),
    joined_at timestamptz DEFAULT now() NOT NULL,
    UNIQUE(conversation_id, user_id)
);
-- 3. Create Messages Table
CREATE TABLE IF NOT EXISTS public.messages (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    conversation_id uuid REFERENCES public.conversations(id) ON DELETE CASCADE NOT NULL,
    sender_id uuid REFERENCES auth.users(id) NOT NULL,
    content text NOT NULL,
    attachments jsonb DEFAULT '[]'::jsonb,
    is_read boolean DEFAULT false,
    created_at timestamptz DEFAULT now() NOT NULL
);
-- 4. Enable RLS
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversation_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
-- 5. Policies for Conversations
CREATE POLICY "Users can view conversations they are part of" ON public.conversations FOR
SELECT USING (
        EXISTS (
            SELECT 1
            FROM public.conversation_participants
            WHERE conversation_id = public.conversations.id
                AND user_id = auth.uid()
        )
    );
-- 6. Policies for Participants
CREATE POLICY "Users can view participants of their conversations" ON public.conversation_participants FOR
SELECT USING (
        EXISTS (
            SELECT 1
            FROM public.conversation_participants AS p2
            WHERE p2.conversation_id = public.conversation_participants.conversation_id
                AND p2.user_id = auth.uid()
        )
    );
-- 7. Policies for Messages
CREATE POLICY "Users can view messages in their conversations" ON public.messages FOR
SELECT USING (
        EXISTS (
            SELECT 1
            FROM public.conversation_participants
            WHERE conversation_id = public.messages.conversation_id
                AND user_id = auth.uid()
        )
    );
CREATE POLICY "Users can send messages to their conversations" ON public.messages FOR
INSERT WITH CHECK (
        EXISTS (
            SELECT 1
            FROM public.conversation_participants
            WHERE conversation_id = public.messages.conversation_id
                AND user_id = auth.uid()
        )
        AND sender_id = auth.uid()
    );
-- 8. Triggers for updated_at
CREATE OR REPLACE FUNCTION public.handle_updated_at() RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = now();
RETURN NEW;
END;
$$ LANGUAGE plpgsql;
CREATE TRIGGER set_conversations_updated_at BEFORE
UPDATE ON public.conversations FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();