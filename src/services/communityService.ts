import { supabase } from "../lib/supabase";
import { Database } from "../lib/supabase";
import { PostgrestError } from "@supabase/supabase-js";
import { logger } from "../lib/logger";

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
  /**
   * Fetches all community posts with author profiles, like counts, and comment counts.
   * Also identifies if the current user has liked each post.
   * @returns {Promise<{ data: CommunityPost[] | null; error: PostgrestError | null }>}
   */
  async getPosts(): Promise<{
    data: CommunityPost[] | null;
    error: PostgrestError | null;
  }> {
    try {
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

      // Fetch user's like status separately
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

      logger.debug(
        "Community posts fetched",
        { count: formattedData.length },
        "communityService"
      );
      return { data: formattedData, error: null };
    } catch (error) {
      logger.error(
        "Failed to fetch community posts",
        error,
        "communityService"
      );
      return { data: null, error: error as PostgrestError };
    }
  },

  /**
   * Creates a new community post for the authenticated user.
   * @param {string} content - The text content of the post.
   * @param {string} type - The type of post (e.g., 'general', 'achievement', 'casting').
   * @param {string} [location] - Optional location associated with the post.
   * @param {string} [image_url] - Optional image URL for the post.
   * @returns {Promise<any>} The result of the insert operation.
   */
  async createPost(
    content: string,
    type: string,
    location?: string,
    image_url?: string
  ) {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const result = await supabase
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

      if (result.data) {
        logger.action(
          "Community post created",
          { postId: result.data.id, type },
          "communityService"
        );
      }

      return result;
    } catch (error) {
      logger.error(
        "Failed to create community post",
        error,
        "communityService"
      );
      throw error;
    }
  },

  /**
   * Toggles the like status of a post for the authenticated user.
   * If already liked, it removes the like; otherwise, it adds one.
   * @param {string} postId - The ID of the post to toggle.
   * @returns {Promise<any>} The result of the toggle operation.
   */
  async toggleLike(postId: string) {
    try {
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
        const result = await supabase
          .from("community_post_likes")
          .delete()
          .eq("id", existing.id);

        logger.action("Post unliked", { postId }, "communityService");
        return result;
      } else {
        const result = await supabase.from("community_post_likes").insert({
          post_id: postId,
          user_id: user.id,
        });

        logger.action("Post liked", { postId }, "communityService");
        return result;
      }
    } catch (error) {
      logger.error("Failed to toggle like", error, "communityService");
      throw error;
    }
  },

  /**
   * Fetches all comments for a specific community post.
   * @param {string} postId - The ID of the post.
   * @returns {Promise<any>} The result containing the comments and author profiles.
   */
  async getComments(postId: string) {
    try {
      const result = await supabase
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

      if (result.data) {
        logger.debug(
          "Comments fetched",
          { postId, count: result.data.length },
          "communityService"
        );
      }

      return result;
    } catch (error) {
      logger.error("Failed to fetch comments", error, "communityService");
      throw error;
    }
  },

  /**
   * Adds a new comment to a community post for the authenticated user.
   * @param {string} postId - The ID of the post.
   * @param {string} content - The text content of the comment.
   * @returns {Promise<any>} The result of the insert operation.
   */
  async addComment(postId: string, content: string) {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const result = await supabase
        .from("community_post_comments")
        .insert({
          post_id: postId,
          author_id: user.id,
          content,
        })
        .select()
        .single();

      if (result.data) {
        logger.action(
          "Comment added",
          { postId, commentId: result.data.id },
          "communityService"
        );
      }

      return result;
    } catch (error) {
      logger.error("Failed to add comment", error, "communityService");
      throw error;
    }
  },
};
