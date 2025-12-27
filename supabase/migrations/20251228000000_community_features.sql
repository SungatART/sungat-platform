-- Create community_posts table
CREATE TABLE IF NOT EXISTS public.community_posts (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    author_id UUID REFERENCES public.profiles(id) NOT NULL,
    content TEXT NOT NULL,
    image_url TEXT,
    type TEXT CHECK (
        type IN ('update', 'urgent', 'workshop', 'showcase')
    ) DEFAULT 'update',
    location TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
-- Create community_post_likes table
CREATE TABLE IF NOT EXISTS public.community_post_likes (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    post_id UUID REFERENCES public.community_posts(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(post_id, user_id)
);
-- Create community_post_comments table
CREATE TABLE IF NOT EXISTS public.community_post_comments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    post_id UUID REFERENCES public.community_posts(id) ON DELETE CASCADE NOT NULL,
    author_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
-- Enable RLS
ALTER TABLE public.community_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_post_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_post_comments ENABLE ROW LEVEL SECURITY;
-- Post Policies
CREATE POLICY "Posts are viewable by everyone" ON public.community_posts FOR
SELECT USING (true);
CREATE POLICY "Users can create posts" ON public.community_posts FOR
INSERT WITH CHECK (auth.uid() = author_id);
CREATE POLICY "Users can update own posts" ON public.community_posts FOR
UPDATE USING (auth.uid() = author_id);
CREATE POLICY "Users can delete own posts" ON public.community_posts FOR DELETE USING (auth.uid() = author_id);
-- Like Policies
CREATE POLICY "Likes are viewable by everyone" ON public.community_post_likes FOR
SELECT USING (true);
CREATE POLICY "Users can toggle likes" ON public.community_post_likes FOR
INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can remove likes" ON public.community_post_likes FOR DELETE USING (auth.uid() = user_id);
-- Comment Policies
CREATE POLICY "Comments are viewable by everyone" ON public.community_post_comments FOR
SELECT USING (true);
CREATE POLICY "Users can create comments" ON public.community_post_comments FOR
INSERT WITH CHECK (auth.uid() = author_id);
CREATE POLICY "Users can delete own comments" ON public.community_post_comments FOR DELETE USING (auth.uid() = author_id);