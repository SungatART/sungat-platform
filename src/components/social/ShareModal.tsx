import { useState } from 'react';
import { X, Link2, Facebook, Twitter, Copy, Check, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { engagementService, ContentType } from '../../services/engagementService';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  contentType: ContentType;
  contentId: string;
  title: string;
  url?: string;
}

export function ShareModal({ isOpen, onClose, contentType, contentId, title, url }: ShareModalProps) {
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();
  const [copied, setCopied] = useState(false);

  const shareUrl = url || `${window.location.origin}/${contentType}/${contentId}`;
  const shareText = `Check out ${title} on Sungat`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      showSuccess('Link copied!');
      
      if (user) {
        await engagementService.trackShare(user.id, contentType, contentId, 'copy');
      }

      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      showError('Failed to copy link');
    }
  };

  const handleSocialShare = async (platform: string) => {
    let shareLink = '';

    switch (platform) {
      case 'facebook':
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case 'twitter':
        shareLink = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
        break;
      default:
        return;
    }

    window.open(shareLink, '_blank', 'width=600,height=400');

    if (user) {
      await engagementService.trackShare(user.id, contentType, contentId, platform);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: shareText,
          url: shareUrl,
        });

        if (user) {
          await engagementService.trackShare(user.id, contentType, contentId, 'native');
        }
      } catch (error) {
        // User cancelled or error
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-zinc-950/95 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-8 max-w-md w-full mx-4 z-[101] shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-black text-white uppercase tracking-tight">Share</h3>
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Native Share */}
              {navigator.share && (
                <button
                  onClick={handleNativeShare}
                  className="w-full px-6 py-4 bg-brand-gold text-black rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-brand-gold/90 transition-all flex items-center justify-center gap-3"
                >
                  <Share2 className="w-5 h-5" />
                  <span>Share</span>
                </button>
              )}

              {/* Social Platforms */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleSocialShare('facebook')}
                  className="px-6 py-4 bg-blue-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-700 transition-all flex items-center justify-center gap-3"
                >
                  <Facebook className="w-5 h-5" />
                  <span>Facebook</span>
                </button>
                <button
                  onClick={() => handleSocialShare('twitter')}
                  className="px-6 py-4 bg-sky-500 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-sky-600 transition-all flex items-center justify-center gap-3"
                >
                  <Twitter className="w-5 h-5" />
                  <span>Twitter</span>
                </button>
              </div>

              {/* Copy Link */}
              <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
                <input
                  type="text"
                  value={shareUrl}
                  readOnly
                  className="flex-1 bg-transparent text-white text-sm font-medium truncate"
                />
                <button
                  onClick={handleCopy}
                  className="p-2 rounded-xl bg-white/5 hover:bg-brand-gold hover:text-black transition-all"
                >
                  {copied ? (
                    <Check className="w-5 h-5 text-brand-gold" />
                  ) : (
                    <Copy className="w-5 h-5 text-white" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

