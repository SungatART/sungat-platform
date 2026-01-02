import { supabase } from '../lib/supabase';
import { logger } from '../lib/logger';

export type ContentType = 'talent' | 'location' | 'opportunity' | 'production' | 'post';

export const engagementService = {
  /**
   * Like content
   */
  async likeContent(userId: string, contentType: ContentType, contentId: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('content_likes')
        .insert({
          user_id: userId,
          content_type: contentType,
          content_id: contentId,
        });

      if (error) {
        // If already liked, that's okay
        if (error.code === '23505') {
          return true;
        }
        throw error;
      }

      return true;
    } catch (error) {
      logger.error('Error liking content:', error, 'engagementService');
      return false;
    }
  },

  /**
   * Unlike content
   */
  async unlikeContent(userId: string, contentType: ContentType, contentId: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('content_likes')
        .delete()
        .eq('user_id', userId)
        .eq('content_type', contentType)
        .eq('content_id', contentId);

      if (error) throw error;
      return true;
    } catch (error) {
      logger.error('Error unliking content:', error, 'engagementService');
      return false;
    }
  },

  /**
   * Check if content is liked
   */
  async isLiked(userId: string, contentType: ContentType, contentId: string): Promise<boolean> {
    try {
      const { data, error } = await supabase
        .from('content_likes')
        .select('*')
        .eq('user_id', userId)
        .eq('content_type', contentType)
        .eq('content_id', contentId)
        .single();

      if (error && error.code !== 'PGRST116') {
        throw error;
      }

      return !!data;
    } catch (error) {
      logger.error('Error checking like status:', error, 'engagementService');
      return false;
    }
  },

  /**
   * Get like count
   */
  async getLikeCount(contentType: ContentType, contentId: string): Promise<number> {
    try {
      const { count, error } = await supabase
        .from('content_likes')
        .select('*', { count: 'exact', head: true })
        .eq('content_type', contentType)
        .eq('content_id', contentId);

      if (error) throw error;
      return count || 0;
    } catch (error) {
      logger.error('Error getting like count:', error, 'engagementService');
      return 0;
    }
  },

  /**
   * Save content
   */
  async saveContent(userId: string, contentType: ContentType, contentId: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('saved_content')
        .insert({
          user_id: userId,
          content_type: contentType,
          content_id: contentId,
        });

      if (error) {
        if (error.code === '23505') {
          return true;
        }
        throw error;
      }

      return true;
    } catch (error) {
      logger.error('Error saving content:', error, 'engagementService');
      return false;
    }
  },

  /**
   * Unsave content
   */
  async unsaveContent(userId: string, contentType: ContentType, contentId: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('saved_content')
        .delete()
        .eq('user_id', userId)
        .eq('content_type', contentType)
        .eq('content_id', contentId);

      if (error) throw error;
      return true;
    } catch (error) {
      logger.error('Error unsaving content:', error, 'engagementService');
      return false;
    }
  },

  /**
   * Check if content is saved
   */
  async isSaved(userId: string, contentType: ContentType, contentId: string): Promise<boolean> {
    try {
      const { data, error } = await supabase
        .from('saved_content')
        .select('*')
        .eq('user_id', userId)
        .eq('content_type', contentType)
        .eq('content_id', contentId)
        .single();

      if (error && error.code !== 'PGRST116') {
        throw error;
      }

      return !!data;
    } catch (error) {
      logger.error('Error checking save status:', error, 'engagementService');
      return false;
    }
  },

  /**
   * Share content (track share)
   */
  async trackShare(userId: string | null, contentType: ContentType, contentId: string, method?: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('shares')
        .insert({
          user_id: userId,
          content_type: contentType,
          content_id: contentId,
          share_method: method || 'link',
        });

      if (error) throw error;
      return true;
    } catch (error) {
      logger.error('Error tracking share:', error, 'engagementService');
      return false;
    }
  },
};

