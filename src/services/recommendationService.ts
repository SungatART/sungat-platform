import { supabase } from '../lib/supabase';
import { logger } from '../lib/logger';

export interface Recommendation {
  id: string;
  type: 'talent' | 'location' | 'opportunity' | 'production';
  title: string;
  description: string;
  image: string;
  score: number;
  reason: string;
}

export const recommendationService = {
  /**
   * Get personalized recommendations for user
   */
  async getRecommendations(userId: string | null, limit: number = 12): Promise<Recommendation[]> {
    try {
      if (!userId) {
        // Return trending content for non-logged-in users
        return await this.getTrendingContent(limit);
      }

      const recommendations: Recommendation[] = [];

      // Get user profile for preferences
      const { data: profile } = await supabase
        .from('profiles')
        .select('city, role')
        .eq('id', userId)
        .single();

      // Get user's saved/liked content to understand preferences
      const { data: savedContent } = await supabase
        .from('saved_content')
        .select('content_type, content_id')
        .eq('user_id', userId)
        .limit(10);

      // Get user's following list
      const { data: following } = await supabase
        .from('user_follows')
        .select('following_id')
        .eq('follower_id', userId);

      const followingIds = following?.map(f => f.following_id) || [];

      // 1. Location-based recommendations (40% weight)
      if (profile?.city) {
        const locationBased = await this.getLocationBasedRecommendations(profile.city, limit * 0.4);
        recommendations.push(...locationBased);
      }

      // 2. Similar to saved content (30% weight)
      if (savedContent && savedContent.length > 0) {
        const similarContent = await this.getSimilarContent(savedContent, limit * 0.3);
        recommendations.push(...similarContent);
      }

      // 3. From followed accounts (20% weight)
      if (followingIds.length > 0) {
        const fromFollowing = await this.getContentFromFollowing(followingIds, limit * 0.2);
        recommendations.push(...fromFollowing);
      }

      // 4. Trending content (10% weight)
      const trending = await this.getTrendingContent(limit * 0.1);
      recommendations.push(...trending);

      // Remove duplicates and sort by score
      const unique = this.deduplicateRecommendations(recommendations);
      return unique.slice(0, limit);
    } catch (error) {
      logger.error('Error getting recommendations:', error, 'recommendationService');
      return await this.getTrendingContent(limit);
    }
  },

  /**
   * Get location-based recommendations
   */
  async getLocationBasedRecommendations(city: string, limit: number): Promise<Recommendation[]> {
    try {
      const recommendations: Recommendation[] = [];

      // Get talent from same city
      const { data: talent } = await supabase
        .from('talent_profiles')
        .select(`
          id,
          category,
          portfolio_images,
          profiles!inner(city, full_name)
        `)
        .eq('profiles.city', city)
        .eq('available', true)
        .eq('featured', true)
        .limit(Math.ceil(limit * 0.5));

      if (talent) {
        talent.forEach((t: any) => {
          if (t.portfolio_images && t.portfolio_images.length > 0) {
            recommendations.push({
              id: t.id,
              type: 'talent',
              title: t.profiles.full_name,
              description: `${t.category} in ${city}`,
              image: t.portfolio_images[0],
              score: 0.8,
              reason: `Popular in ${city}`,
            });
          }
        });
      }

      // Get locations in same city
      const { data: locations } = await supabase
        .from('locations')
        .select('id, name, description, images, city')
        .eq('city', city)
        .eq('available', true)
        .eq('featured', true)
        .limit(Math.ceil(limit * 0.5));

      if (locations) {
        locations.forEach((loc: any) => {
          if (loc.images && loc.images.length > 0) {
            recommendations.push({
              id: loc.id,
              type: 'location',
              title: loc.name,
              description: loc.description || `Location in ${city}`,
              image: loc.images[0],
              score: 0.8,
              reason: `Near you in ${city}`,
            });
          }
        });
      }

      return recommendations;
    } catch (error) {
      logger.error('Error getting location-based recommendations:', error, 'recommendationService');
      return [];
    }
  },

  /**
   * Get content similar to saved items
   */
  async getSimilarContent(savedContent: Array<{ content_type: string; content_id: string }>, limit: number): Promise<Recommendation[]> {
    // This is a simplified version - in production, you'd use ML algorithms
    // For now, we'll return featured content of similar types
    const typeCounts: Record<string, number> = {};
    savedContent.forEach(item => {
      typeCounts[item.content_type] = (typeCounts[item.content_type] || 0) + 1;
    });

    const mostCommonType = Object.keys(typeCounts).reduce((a, b) => 
      typeCounts[a] > typeCounts[b] ? a : b
    );

    try {
      if (mostCommonType === 'talent') {
        const { data } = await supabase
          .from('talent_profiles')
          .select(`
            id,
            category,
            portfolio_images,
            profiles(full_name, city)
          `)
          .eq('featured', true)
          .eq('available', true)
          .limit(limit);

        return (data || []).map((t: any) => ({
          id: t.id,
          type: 'talent' as const,
          title: t.profiles?.full_name || 'Talent',
          description: t.category,
          image: t.portfolio_images?.[0] || '',
          score: 0.7,
          reason: 'Similar to your interests',
        }));
      }
    } catch (error) {
      logger.error('Error getting similar content:', error, 'recommendationService');
    }

    return [];
  },

  /**
   * Get content from followed accounts
   */
  async getContentFromFollowing(followingIds: string[], limit: number): Promise<Recommendation[]> {
    try {
      const { data: talent } = await supabase
        .from('talent_profiles')
        .select(`
          id,
          category,
          portfolio_images,
          user_id,
          profiles(full_name, city)
        `)
        .in('user_id', followingIds)
        .eq('available', true)
        .limit(limit);

      return (talent || []).map((t: any) => ({
        id: t.id,
        type: 'talent' as const,
        title: t.profiles?.full_name || 'Talent',
        description: t.category,
        image: t.portfolio_images?.[0] || '',
        score: 0.9,
        reason: 'From someone you follow',
      }));
    } catch (error) {
      logger.error('Error getting content from following:', error, 'recommendationService');
      return [];
    }
  },

  /**
   * Get trending content
   */
  async getTrendingContent(limit: number): Promise<Recommendation[]> {
    try {
      const recommendations: Recommendation[] = [];

      // Get featured talent
      const { data: talent } = await supabase
        .from('talent_profiles')
        .select(`
          id,
          category,
          portfolio_images,
          profiles(full_name, city)
        `)
        .eq('featured', true)
        .eq('available', true)
        .order('created_at', { ascending: false })
        .limit(Math.ceil(limit * 0.4));

      if (talent) {
        talent.forEach((t: any) => {
          if (t.portfolio_images && t.portfolio_images.length > 0) {
            recommendations.push({
              id: t.id,
              type: 'talent',
              title: t.profiles?.full_name || 'Talent',
              description: t.category,
              image: t.portfolio_images[0],
              score: 0.6,
              reason: 'Trending now',
            });
          }
        });
      }

      // Get featured locations
      const { data: locations } = await supabase
        .from('locations')
        .select('id, name, description, images, city')
        .eq('featured', true)
        .eq('available', true)
        .order('created_at', { ascending: false })
        .limit(Math.ceil(limit * 0.3));

      if (locations) {
        locations.forEach((loc: any) => {
          if (loc.images && loc.images.length > 0) {
            recommendations.push({
              id: loc.id,
              type: 'location',
              title: loc.name,
              description: loc.description || 'Featured location',
              image: loc.images[0],
              score: 0.6,
              reason: 'Popular location',
            });
          }
        });
      }

      // Get featured opportunities
      const { data: opportunities } = await supabase
        .from('casting_calls')
        .select('id, title, description, location, is_featured')
        .eq('status', 'open')
        .eq('is_featured', true)
        .order('created_at', { ascending: false })
        .limit(Math.ceil(limit * 0.3));

      if (opportunities) {
        opportunities.forEach((opp: any) => {
          recommendations.push({
            id: opp.id,
            type: 'opportunity',
            title: opp.title,
            description: opp.description || 'New opportunity',
            image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800',
            score: 0.6,
            reason: 'Hot opportunity',
          });
        });
      }

      return recommendations;
    } catch (error) {
      logger.error('Error getting trending content:', error, 'recommendationService');
      return [];
    }
  },

  /**
   * Remove duplicate recommendations
   */
  deduplicateRecommendations(recommendations: Recommendation[]): Recommendation[] {
    const seen = new Set<string>();
    return recommendations.filter(rec => {
      const key = `${rec.type}-${rec.id}`;
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    }).sort((a, b) => b.score - a.score);
  },
};

