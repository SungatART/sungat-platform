import { supabase } from "../lib/supabase";
import { Database } from "../lib/supabase";
import { PostgrestError } from "@supabase/supabase-js";

export type CommunityPostRaw =
  Database["public"]["Tables"]["community_posts"]["Row"] & {
    profiles: {
      full_name: string;
      avatar_url: string | null;
      role: string;
      is_verified: boolean;
    };
    community_post_likes: { count: number }[];
    community_post_comments: { count: number }[];
  };

export type CommunityPost =
  Database["public"]["Tables"]["community_posts"]["Row"] & {
    profiles: {
      full_name: string;
      avatar_url: string | null;
      role: string;
      is_verified: boolean;
    };
    likes_count: number;
    comments_count: number;
    user_has_liked: boolean;
  };

export type CommunityComment =
  Database["public"]["Tables"]["community_post_comments"]["Row"] & {
    profiles: {
      full_name: string;
      avatar_url: string | null;
    };
  };

export const communityService = {
  async getPosts(): Promise<{
    data: CommunityPost[] | null;
    error: PostgrestError | null;
  }> {
    const { data, error } = await supabase
      .from("community_posts")
      .select(
        `
                *,
                profiles (
                    full_name,
                    avatar_url,
                    role,
                    is_verified
                ),
                community_post_likes (count),
                community_post_comments (count)
            `
      )
      .order("created_at", { ascending: false });

    if (error) return { data: null, error };

    // We need to fetch user's like status separately or process it if we could do a left join with specific filter.
    // For simplicity with RLS and types, we'll assume we can't get "user_has_liked" cleanly in one simple query without a specific view or RPC.
    // But we can do a second query for the current user's likes.

    const { data: userLikes } = await supabase
      .from("community_post_likes")
      .select("post_id");
    const userLikedObj = new Set(userLikes?.map((l) => l.post_id));

    const formattedData: CommunityPost[] = (
      data as unknown as CommunityPostRaw[]
    ).map((post) => ({
      ...post,
      community_post_likes: undefined, // remove raw
      community_post_comments: undefined, // remove raw
      likes_count: post.community_post_likes[0]?.count || 0,
      comments_count: post.community_post_comments[0]?.count || 0,
      user_has_liked: userLikedObj.has(post.id),
    })) as unknown as CommunityPost[];

    return { data: formattedData, error: null };
  },

  async createPost(
    content: string,
    type: string,
    location?: string,
    image_url?: string
  ) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) throw new Error("Not authenticated");

    return await supabase
      .from("community_posts")
      .insert({
        author_id: user.id,
        content,
        type: type as Database["public"]["Tables"]["community_posts"]["Row"]["type"],
        location,
        image_url,
      })
      .select()
      .single();
  },

  async toggleLike(postId: string) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) throw new Error("Not authenticated");

    // Check if exists
    const { data: existing } = await supabase
      .from("community_post_likes")
      .select()
      .eq("post_id", postId)
      .eq("user_id", user.id)
      .single();

    if (existing) {
      return await supabase
        .from("community_post_likes")
        .delete()
        .eq("id", existing.id);
    } else {
      return await supabase.from("community_post_likes").insert({
        post_id: postId,
        user_id: user.id,
      });
    }
  },

  async getComments(postId: string) {
    return await supabase
      .from("community_post_comments")
      .select(
        `
                *,
                profiles (
                    full_name,
                    avatar_url
                )
            `
      )
      .eq("post_id", postId)
      .order("created_at", { ascending: true });
  },

  async addComment(postId: string, content: string) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) throw new Error("Not authenticated");

    return await supabase
      .from("community_post_comments")
      .insert({
        post_id: postId,
        author_id: user.id,
        content,
      })
      .select()
      .single();
  },
};
