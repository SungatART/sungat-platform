-- ==========================================
-- SEED DATA FOR TESTING
-- ==========================================
-- 1. Ensure we have some profiles to work with
-- (This assumes profiles with these IDs exist or we use subqueries)
-- Add some seed posts to community_posts
INSERT INTO public.community_posts (
        id,
        author_id,
        content,
        type,
        location,
        image_url
    )
SELECT gen_random_uuid(),
    p.id,
    CASE
        WHEN mod(row_number() OVER (), 4) = 0 THEN 'Urgent! Looking for a DOP for a commercial shoot in Karachi this weekend. DM for details!'
        WHEN mod(row_number() OVER (), 4) = 1 THEN 'Just finished a 12-hour shift on set. The creative energy was insane today! #BTS #Filmmaking'
        WHEN mod(row_number() OVER (), 4) = 2 THEN 'Hosting a screenwriting workshop next Tuesday. Open to all aspiring writers in Lahore.'
        ELSE 'Check out this new color grading test I did for my latest short film. Feedback appreciated!'
    END,
    CASE
        WHEN mod(row_number() OVER (), 4) = 0 THEN 'urgent'
        WHEN mod(row_number() OVER (), 4) = 1 THEN 'update'
        WHEN mod(row_number() OVER (), 4) = 2 THEN 'workshop'
        ELSE 'showcase'
    END,
    CASE
        WHEN mod(row_number() OVER (), 4) = 0 THEN 'Karachi, Pakistan'
        WHEN mod(row_number() OVER (), 4) = 1 THEN 'Islamabad Studios'
        WHEN mod(row_number() OVER (), 4) = 2 THEN 'Lahore Creative Hub'
        ELSE 'Remote'
    END,
    CASE
        WHEN mod(row_number() OVER (), 4) = 3 THEN 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80'
        ELSE NULL
    END
FROM public.profiles p
LIMIT 10;
-- 2. Add some likes
INSERT INTO public.community_post_likes (post_id, user_id)
SELECT cp.id,
    p.id
FROM public.community_posts cp,
    public.profiles p
LIMIT 20 ON CONFLICT DO NOTHING;
-- 3. Add some comments
INSERT INTO public.community_post_comments (post_id, author_id, content)
SELECT cp.id,
    p.id,
    CASE
        WHEN mod(row_number() OVER (), 3) = 0 THEN 'This looks amazing! Good luck!'
        WHEN mod(row_number() OVER (), 3) = 1 THEN 'I would love to join the workshop. Where can I sign up?'
        ELSE 'Great work, keep it up!'
    END
FROM public.community_posts cp,
    public.profiles p
LIMIT 15;
-- 4. Create some active conversations
-- Note: This part is tricky because it requires two different users. 
-- For seeding purposes, we'll just set up the structure if users exist.
DO $$
DECLARE u1 uuid;
u2 uuid;
conv_id uuid;
BEGIN
SELECT id INTO u1
FROM public.profiles
LIMIT 1;
SELECT id INTO u2
FROM public.profiles OFFSET 1
LIMIT 1;
IF u1 IS NOT NULL
AND u2 IS NOT NULL THEN -- Create conversation
INSERT INTO public.conversations (id, title)
VALUES (gen_random_uuid(), 'Project Collaboration')
RETURNING id INTO conv_id;
-- Add participants
INSERT INTO public.conversation_participants (conversation_id, user_id)
VALUES (conv_id, u1),
    (conv_id, u2);
-- Add initial message
INSERT INTO public.messages (conversation_id, sender_id, content)
VALUES (
        conv_id,
        u1,
        'Hey! I saw your post in the community feed. Are you still looking for a DOP?'
    );
END IF;
END $$;