import { supabase } from '../lib/supabase';
import { logger } from '../lib/logger';

export interface FollowRelationship {
  follower_id: string;
  following_id: string;
  created_at: string;
}

export const followService = {
  /**
   * Follow a user
   */
  async followUser(followerId: string, followingId: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('user_follows')
        .insert({
          follower_id: followerId,
          following_id: followingId,
        });

      if (error) {
        // If already following, that's okay
        if (error.code === '23505') {
          return true;
        }
        throw error;
      }

      // Update follower count
      await this.updateFollowerCount(followingId, 1);
      // Update following count
      await this.updateFollowingCount(followerId, 1);

      return true;
    } catch (error) {
      logger.error('Error following user:', error, 'followService');
      return false;
    }
  },

  /**
   * Unfollow a user
   */
  async unfollowUser(followerId: string, followingId: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('user_follows')
        .delete()
        .eq('follower_id', followerId)
        .eq('following_id', followingId);

      if (error) throw error;

      // Update follower count
      await this.updateFollowerCount(followingId, -1);
      // Update following count
      await this.updateFollowingCount(followerId, -1);

      return true;
    } catch (error) {
      logger.error('Error unfollowing user:', error, 'followService');
      return false;
    }
  },

  /**
   * Check if user is following another user
   */
  async isFollowing(followerId: string, followingId: string): Promise<boolean> {
    try {
      const { data, error } = await supabase
        .from('user_follows')
        .select('*')
        .eq('follower_id', followerId)
        .eq('following_id', followingId)
        .single();

      if (error && error.code !== 'PGRST116') {
        throw error;
      }

      return !!data;
    } catch (error) {
      logger.error('Error checking follow status:', error, 'followService');
      return false;
    }
  },

  /**
   * Get followers list
   */
  async getFollowers(userId: string): Promise<FollowRelationship[]> {
    try {
      const { data, error } = await supabase
        .from('user_follows')
        .select('*')
        .eq('following_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      logger.error('Error getting followers:', error, 'followService');
      return [];
    }
  },

  /**
   * Get following list
   */
  async getFollowing(userId: string): Promise<FollowRelationship[]> {
    try {
      const { data, error } = await supabase
        .from('user_follows')
        .select('*')
        .eq('follower_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      logger.error('Error getting following:', error, 'followService');
      return [];
    }
  },

  /**
   * Update follower count (helper)
   */
  async updateFollowerCount(userId: string, delta: number): Promise<void> {
    try {
      const { data } = await supabase
        .from('profiles')
        .select('followers_count')
        .eq('id', userId)
        .single();

      if (data) {
        const newCount = Math.max(0, (data.followers_count || 0) + delta);
        await supabase
          .from('profiles')
          .update({ followers_count: newCount })
          .eq('id', userId);
      }
    } catch (error) {
      logger.error('Error updating follower count:', error, 'followService');
    }
  },

  /**
   * Update following count (helper)
   */
  async updateFollowingCount(userId: string, delta: number): Promise<void> {
    try {
      const { data } = await supabase
        .from('profiles')
        .select('following_count')
        .eq('id', userId)
        .single();

      if (data) {
        const newCount = Math.max(0, (data.following_count || 0) + delta);
        await supabase
          .from('profiles')
          .update({ following_count: newCount })
          .eq('id', userId);
      }
    } catch (error) {
      logger.error('Error updating following count:', error, 'followService');
    }
  },
};

