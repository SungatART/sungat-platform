import { useState, useEffect } from 'react';
import { UserPlus, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { followService } from '../../services/followService';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

interface FollowButtonProps {
  userId: string;
  variant?: 'default' | 'compact' | 'icon';
  className?: string;
}

export function FollowButton({ userId, variant = 'default', className = '' }: FollowButtonProps) {
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user && userId !== user.id) {
      checkFollowStatus();
    }
  }, [user, userId]);

  const checkFollowStatus = async () => {
    if (!user) return;
    const following = await followService.isFollowing(user.id, userId);
    setIsFollowing(following);
  };

  const handleFollow = async () => {
    if (!user) {
      showError('Please sign in to follow users');
      return;
    }

    if (userId === user.id) {
      return;
    }

    setIsLoading(true);
    try {
      if (isFollowing) {
        const success = await followService.unfollowUser(user.id, userId);
        if (success) {
          setIsFollowing(false);
          showSuccess('Unfollowed');
        } else {
          showError('Failed to unfollow');
        }
      } else {
        const success = await followService.followUser(user.id, userId);
        if (success) {
          setIsFollowing(true);
          showSuccess('Following');
        } else {
          showError('Failed to follow');
        }
      }
    } catch (error) {
      showError('Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  if (!user || userId === user.id) {
    return null;
  }

  if (variant === 'icon') {
    return (
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleFollow}
        disabled={isLoading}
        className={`p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-brand-gold hover:border-brand-gold transition-all ${className}`}
        aria-label={isFollowing ? 'Unfollow' : 'Follow'}
      >
        {isFollowing ? (
          <UserCheck className="w-4 h-4 text-brand-gold" />
        ) : (
          <UserPlus className="w-4 h-4 text-white" />
        )}
      </motion.button>
    );
  }

  if (variant === 'compact') {
    return (
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleFollow}
        disabled={isLoading}
        className={`px-4 py-2 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${
          isFollowing
            ? 'bg-white/5 border border-white/10 text-gray-500 hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/30'
            : 'bg-brand-gold text-black hover:bg-brand-gold/90'
        } ${className}`}
      >
        {isLoading ? '...' : isFollowing ? 'Following' : 'Follow'}
      </motion.button>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleFollow}
      disabled={isLoading}
      className={`px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center gap-2 ${
        isFollowing
          ? 'bg-white/5 border border-white/10 text-gray-500 hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/30'
          : 'bg-brand-gold text-black hover:bg-brand-gold/90'
      } ${className}`}
    >
      {isFollowing ? (
        <>
          <UserCheck className="w-4 h-4" />
          <span>Following</span>
        </>
      ) : (
        <>
          <UserPlus className="w-4 h-4" />
          <span>Follow</span>
        </>
      )}
    </motion.button>
  );
}

