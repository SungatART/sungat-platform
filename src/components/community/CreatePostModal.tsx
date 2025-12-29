import { useState } from 'react';
import { X, Image as ImageIcon, MapPin, AlertCircle, Briefcase, Award, Sparkles } from 'lucide-react';
import { useCommunity } from '../../contexts/CommunityContext';

interface CreatePostModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function CreatePostModal({ isOpen, onClose }: CreatePostModalProps) {
    const { createPost } = useCommunity();
    const [content, setContent] = useState('');
    const [type, setType] = useState<'update' | 'urgent' | 'workshop' | 'showcase'>('update');
    const [location, setLocation] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const postTypes = [
        { value: 'update' as const, label: 'Update', icon: Sparkles, color: 'text-tv-green' },
        { value: 'urgent' as const, label: 'Urgent', icon: AlertCircle, color: 'text-red-400' },
        { value: 'workshop' as const, label: 'Workshop', icon: Briefcase, color: 'text-blue-400' },
        { value: 'showcase' as const, label: 'Showcase', icon: Award, color: 'text-purple-400' },
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!content.trim() || submitting) return;

        setSubmitting(true);
        try {
            await createPost(content, type, location || undefined, imageUrl || undefined);
            setContent('');
            setType('update');
            setLocation('');
            setImageUrl('');
            onClose();
        } finally {
            setSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
            <div className="bg-void border border-white/10 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto luxury-scroll">
                {/* Header */}
                <div className="sticky top-0 bg-black/40 backdrop-blur-xl border-b border-white/10 p-6 flex items-center justify-between">
                    <h2 className="text-2xl font-display font-black text-white uppercase tracking-tight">
                        Create Post
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                        aria-label="Close modal"
                    >
                        <X className="w-6 h-6 text-gray-400" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    {/* Post Type Selection */}
                    <div>
                        <label className="block text-sm font-black text-white mb-3 uppercase tracking-widest">
                            Post Type
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {postTypes.map(({ value, label, icon: Icon, color }) => (
                                <button
                                    key={value}
                                    type="button"
                                    onClick={() => setType(value)}
                                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${type === value
                                            ? 'bg-white/10 border-tv-green'
                                            : 'bg-white/5 border-white/10 hover:bg-white/10'
                                        }`}
                                >
                                    <Icon className={`w-6 h-6 ${type === value ? 'text-tv-green' : color}`} />
                                    <span className={`text-xs font-bold uppercase tracking-widest ${type === value ? 'text-white' : 'text-gray-400'
                                        }`}>
                                        {label}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Content */}
                    <div>
                        <label htmlFor="content" className="block text-sm font-black text-white mb-3 uppercase tracking-widest">
                            What's on your mind?
                        </label>
                        <textarea
                            id="content"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Share your thoughts, updates, or announcements..."
                            rows={6}
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-tv-green focus:bg-white/10 transition-all resize-none"
                            required
                        />
                        <p className="text-xs text-gray-500 mt-2">
                            {content.length} characters
                        </p>
                    </div>

                    {/* Location */}
                    <div>
                        <label htmlFor="location" className="block text-sm font-black text-white mb-3 uppercase tracking-widest">
                            Location (Optional)
                        </label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                            <input
                                id="location"
                                type="text"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                placeholder="e.g., Karachi, Lahore, Islamabad"
                                className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-tv-green focus:bg-white/10 transition-all"
                            />
                        </div>
                    </div>

                    {/* Image URL */}
                    <div>
                        <label htmlFor="imageUrl" className="block text-sm font-black text-white mb-3 uppercase tracking-widest">
                            Image URL (Optional)
                        </label>
                        <div className="relative">
                            <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                            <input
                                id="imageUrl"
                                type="url"
                                value={imageUrl}
                                onChange={(e) => setImageUrl(e.target.value)}
                                placeholder="https://example.com/image.jpg"
                                className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-tv-green focus:bg-white/10 transition-all"
                            />
                        </div>
                        {imageUrl && (
                            <div className="mt-3 rounded-xl overflow-hidden border border-white/10">
                                <img
                                    src={imageUrl}
                                    alt="Preview"
                                    className="w-full h-48 object-cover"
                                    onError={(e) => {
                                        e.currentTarget.src = 'https://via.placeholder.com/400x200?text=Invalid+Image+URL';
                                    }}
                                />
                            </div>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-6 py-3 bg-white/5 text-white border border-white/10 rounded-xl hover:bg-white/10 transition-all font-bold uppercase tracking-widest text-sm"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={!content.trim() || submitting}
                            className="flex-1 px-6 py-3 bg-tv-green text-black font-black rounded-xl hover:bg-white transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-glow-white active:scale-95 uppercase tracking-widest text-sm"
                        >
                            {submitting ? 'Posting...' : 'Post'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
