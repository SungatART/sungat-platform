-- Migration: Add Social Features
-- Description: Adds tables for following, likes, saves, and shares

-- Add follower/following counts to profiles
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS followers_count INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS following_count INTEGER DEFAULT 0;

-- Create user_follows table
CREATE TABLE IF NOT EXISTS user_follows (
  follower_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  following_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  PRIMARY KEY (follower_id, following_id),
  CHECK (follower_id != following_id)
);

-- Create indexes for user_follows
CREATE INDEX IF NOT EXISTS idx_user_follows_follower ON user_follows(follower_id);
CREATE INDEX IF NOT EXISTS idx_user_follows_following ON user_follows(following_id);

-- Enable RLS on user_follows
ALTER TABLE user_follows ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_follows
CREATE POLICY "Users can view all follow relationships"
  ON user_follows FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create their own follow relationships"
  ON user_follows FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = follower_id);

CREATE POLICY "Users can delete their own follow relationships"
  ON user_follows FOR DELETE
  TO authenticated
  USING (auth.uid() = follower_id);

-- Create content_likes table
CREATE TABLE IF NOT EXISTS content_likes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  content_type TEXT NOT NULL CHECK (content_type IN ('talent', 'location', 'opportunity', 'production', 'post')),
  content_id UUID NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id, content_type, content_id)
);

-- Create indexes for content_likes
CREATE INDEX IF NOT EXISTS idx_content_likes_user ON content_likes(user_id);
CREATE INDEX IF NOT EXISTS idx_content_likes_content ON content_likes(content_type, content_id);

-- Enable RLS on content_likes
ALTER TABLE content_likes ENABLE ROW LEVEL SECURITY;

-- RLS Policies for content_likes
CREATE POLICY "Users can view all likes"
  ON content_likes FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create their own likes"
  ON content_likes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own likes"
  ON content_likes FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create saved_content table
CREATE TABLE IF NOT EXISTS saved_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  content_type TEXT NOT NULL CHECK (content_type IN ('talent', 'location', 'opportunity', 'production', 'post')),
  content_id UUID NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id, content_type, content_id)
);

-- Create indexes for saved_content
CREATE INDEX IF NOT EXISTS idx_saved_content_user ON saved_content(user_id);
CREATE INDEX IF NOT EXISTS idx_saved_content_content ON saved_content(content_type, content_id);

-- Enable RLS on saved_content
ALTER TABLE saved_content ENABLE ROW LEVEL SECURITY;

-- RLS Policies for saved_content
CREATE POLICY "Users can view their own saved content"
  ON saved_content FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own saved content"
  ON saved_content FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own saved content"
  ON saved_content FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create shares table
CREATE TABLE IF NOT EXISTS shares (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  content_type TEXT NOT NULL CHECK (content_type IN ('talent', 'location', 'opportunity', 'production', 'post')),
  content_id UUID NOT NULL,
  share_method TEXT DEFAULT 'link' CHECK (share_method IN ('link', 'facebook', 'twitter', 'native', 'copy')),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Create indexes for shares
CREATE INDEX IF NOT EXISTS idx_shares_user ON shares(user_id);
CREATE INDEX IF NOT EXISTS idx_shares_content ON shares(content_type, content_id);

-- Enable RLS on shares
ALTER TABLE shares ENABLE ROW LEVEL SECURITY;

-- RLS Policies for shares
CREATE POLICY "Users can view all shares"
  ON shares FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Anyone can create shares"
  ON shares FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create function to update follower count
CREATE OR REPLACE FUNCTION update_follower_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE profiles 
    SET followers_count = COALESCE(followers_count, 0) + 1 
    WHERE id = NEW.following_id;
    
    UPDATE profiles 
    SET following_count = COALESCE(following_count, 0) + 1 
    WHERE id = NEW.follower_id;
    
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE profiles 
    SET followers_count = GREATEST(COALESCE(followers_count, 0) - 1, 0) 
    WHERE id = OLD.following_id;
    
    UPDATE profiles 
    SET following_count = GREATEST(COALESCE(following_count, 0) - 1, 0) 
    WHERE id = OLD.follower_id;
    
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for follower count updates
DROP TRIGGER IF EXISTS trigger_update_follower_count ON user_follows;
CREATE TRIGGER trigger_update_follower_count
  AFTER INSERT OR DELETE ON user_follows
  FOR EACH ROW
  EXECUTE FUNCTION update_follower_count();

