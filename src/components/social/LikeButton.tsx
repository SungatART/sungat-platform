import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { engagementService, ContentType } from '../../services/engagementService';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

interface LikeButtonProps {
  contentType: ContentType;
  contentId: string;
  initialLikes?: number;
  variant?: 'default' | 'compact';
  className?: string;
}

export function LikeButton({ 
  contentType, 
  contentId, 
  initialLikes = 0,
  variant = 'default',
  className = '' 
}: LikeButtonProps) {
  const { user } = useAuth();
  const { showError } = useToast();
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(initialLikes);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      checkLikeStatus();
      fetchLikeCount();
    }
  }, [user, contentType, contentId]);

  const checkLikeStatus = async () => {
    if (!user) return;
    const liked = await engagementService.isLiked(user.id, contentType, contentId);
    setIsLiked(liked);
  };

  const fetchLikeCount = async () => {
    const count = await engagementService.getLikeCount(contentType, contentId);
    setLikeCount(count);
  };

  const handleLike = async () => {
    if (!user) {
      showError('Please sign in to like content');
      return;
    }

    setIsLoading(true);
    try {
      if (isLiked) {
        const success = await engagementService.unlikeContent(user.id, contentType, contentId);
        if (success) {
          setIsLiked(false);
          setLikeCount(prev => Math.max(0, prev - 1));
        }
      } else {
        const success = await engagementService.likeContent(user.id, contentType, contentId);
        if (success) {
          setIsLiked(true);
          setLikeCount(prev => prev + 1);
        }
      }
    } catch (error) {
      showError('Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  if (variant === 'compact') {
    return (
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleLike}
        disabled={isLoading}
        className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all ${
          isLiked
            ? 'bg-red-500/20 text-red-500'
            : 'bg-white/5 text-gray-500 hover:bg-red-500/10 hover:text-red-500'
        } ${className}`}
        aria-label={isLiked ? 'Unlike' : 'Like'}
      >
        <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
        <span className="text-xs font-black">{likeCount}</span>
      </motion.button>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleLike}
      disabled={isLoading}
      className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
        isLiked
          ? 'bg-red-500/20 text-red-500 border border-red-500/30'
          : 'bg-white/5 text-gray-500 border border-white/10 hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/30'
      } ${className}`}
      aria-label={isLiked ? 'Unlike' : 'Like'}
    >
      <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
      <span>{likeCount}</span>
    </motion.button>
  );
}

