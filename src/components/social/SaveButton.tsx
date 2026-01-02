import { useState, useEffect } from 'react';
import { Bookmark, BookmarkCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { engagementService, ContentType } from '../../services/engagementService';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

interface SaveButtonProps {
  contentType: ContentType;
  contentId: string;
  variant?: 'default' | 'icon';
  className?: string;
}

export function SaveButton({ 
  contentType, 
  contentId,
  variant = 'default',
  className = '' 
}: SaveButtonProps) {
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();
  const [isSaved, setIsSaved] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      checkSaveStatus();
    }
  }, [user, contentType, contentId]);

  const checkSaveStatus = async () => {
    if (!user) return;
    const saved = await engagementService.isSaved(user.id, contentType, contentId);
    setIsSaved(saved);
  };

  const handleSave = async () => {
    if (!user) {
      showError('Please sign in to save content');
      return;
    }

    setIsLoading(true);
    try {
      if (isSaved) {
        const success = await engagementService.unsaveContent(user.id, contentType, contentId);
        if (success) {
          setIsSaved(false);
          showSuccess('Removed from saved');
        }
      } else {
        const success = await engagementService.saveContent(user.id, contentType, contentId);
        if (success) {
          setIsSaved(true);
          showSuccess('Saved');
        }
      }
    } catch (error) {
      showError('Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  if (variant === 'icon') {
    return (
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleSave}
        disabled={isLoading}
        className={`p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-brand-gold hover:border-brand-gold transition-all ${className}`}
        aria-label={isSaved ? 'Unsave' : 'Save'}
      >
        {isSaved ? (
          <BookmarkCheck className="w-4 h-4 text-brand-gold" />
        ) : (
          <Bookmark className="w-4 h-4 text-white" />
        )}
      </motion.button>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleSave}
      disabled={isLoading}
      className={`flex items-center gap-2 px-4 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
        isSaved
          ? 'bg-brand-gold/20 text-brand-gold border border-brand-gold/30'
          : 'bg-white/5 text-gray-500 border border-white/10 hover:bg-brand-gold/10 hover:text-brand-gold hover:border-brand-gold/30'
      } ${className}`}
      aria-label={isSaved ? 'Unsave' : 'Save'}
    >
      {isSaved ? (
        <>
          <BookmarkCheck className="w-4 h-4" />
          <span>Saved</span>
        </>
      ) : (
        <>
          <Bookmark className="w-4 h-4" />
          <span>Save</span>
        </>
      )}
    </motion.button>
  );
}

