import { useState, useMemo, useCallback, memo } from 'react';
import { Share2, Eye, MapPin } from 'lucide-react';
import { GridLayout, MasonryLayout, CarouselLayout, MagazineLayout, LayoutSelector } from './PortfolioLayouts';
import { ImageGallery } from './ImageGallery';
import { logger } from '../lib/logger';
import { useToast } from '../contexts/ToastContext';
import { motion } from 'framer-motion';

export interface PortfolioImage {
    id?: string;
    url: string;
    caption?: string;
    tags?: string[];
    order?: number;
    featured?: boolean;
}

export interface PortfolioTheme {
    style: 'light' | 'dark' | 'custom';
    accentColor?: string;
    backgroundColor?: string;
}

interface PortfolioShowcaseProps {
    images: PortfolioImage[];
    layout?: 'grid' | 'masonry' | 'carousel' | 'magazine';
    theme?: PortfolioTheme;
    coverImage?: string;
    talentName?: string;
    talentCategory?: string;
    showLayoutSelector?: boolean;
    onLayoutChange?: (layout: 'grid' | 'masonry' | 'carousel' | 'magazine') => void;
    enableAnalytics?: boolean;
}

export const PortfolioShowcase = memo(function PortfolioShowcase({
    images,
    layout = 'grid',
    theme = { style: 'dark' }, // Default to dark for premium look
    coverImage,
    talentName,
    talentCategory,
    showLayoutSelector = false,
    onLayoutChange,
    enableAnalytics = true,
}: PortfolioShowcaseProps) {
    const [currentLayout, setCurrentLayout] = useState(layout);
    const [showGallery, setShowGallery] = useState(false);
    const [galleryStartIndex, setGalleryStartIndex] = useState(0);
    const [viewCount, setViewCount] = useState(0);
    const { showSuccess } = useToast();

    // Memoize sorted images to prevent re-sorting on every render
    const sortedImages = useMemo(() =>
        [...images].sort((a, b) => {
            if (a.order !== undefined && b.order !== undefined) {
                return a.order - b.order;
            }
            return 0;
        }),
        [images]
    );

    // Memoize image click handler
    const handleImageClick = useCallback((index: number) => {
        setGalleryStartIndex(index);
        setShowGallery(true);

        // Track analytics
        if (enableAnalytics) {
            setViewCount(prev => prev + 1);
            logger.action('Portfolio image viewed', { index, image: sortedImages[index] }, 'PortfolioShowcase');
        }
    }, [enableAnalytics, sortedImages]);

    // Memoize layout change handler
    const handleLayoutChange = useCallback((newLayout: 'grid' | 'masonry' | 'carousel' | 'magazine') => {
        setCurrentLayout(newLayout);
        onLayoutChange?.(newLayout);
    }, [onLayoutChange]);

    // Memoize share handler
    const handleShare = useCallback(async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: `${talentName}'s Portfolio`,
                    text: `Check out ${talentName}'s ${talentCategory} portfolio`,
                    url: window.location.href,
                });
            } catch (err) {
                logger.debug('Share cancelled or failed', err, 'PortfolioShowcase');
            }
        } else {
            // Fallback: copy link to clipboard
            navigator.clipboard.writeText(window.location.href);
            showSuccess('Portfolio link synchronized to clipboard');
        }
    }, [talentName, talentCategory, showSuccess]);

    if (images.length === 0) {
        return (
            <div className="text-center py-32 px-6 bg-zinc-950/40 backdrop-blur-3xl rounded-[3rem] border border-white/5 flex flex-col items-center">
                <div className="w-24 h-24 bg-brand-gold/5 rounded-[2.5rem] flex items-center justify-center mb-10 border border-brand-gold/10 overflow-hidden">
                    <Eye className="w-12 h-12 text-brand-gold/20" />
                </div>
                <h3 className="text-4xl font-black text-white mb-4 uppercase tracking-tighter italic">Portfolio Vacant</h3>
                <p className="text-gray-500 font-medium uppercase text-[10px] tracking-[0.3em]">This talent has not yet deployed their creative archive.</p>
            </div>
        );
    }

    return (
        <div className="bg-transparent font-body text-white transition-colors duration-500">
            {/* Cover Image Section */}
            {coverImage && (
                <div className="relative h-[400px] md:h-[600px] overflow-hidden mb-16 rounded-[3rem] border border-white/5 shadow-2xl">
                    <motion.img
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.5 }}
                        src={coverImage}
                        alt="Portfolio cover"
                        className="w-full h-full object-cover grayscale brightness-75 transition-all duration-1000 group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent">
                        <div className="absolute bottom-0 left-0 right-0 p-12 md:p-20">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-px bg-brand-gold/50" />
                                <span className="text-[10px] font-black text-brand-gold uppercase tracking-[0.5em] italic">Visual Identity Slate</span>
                            </div>
                            {talentName && (
                                <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black text-white mb-6 tracking-tighter leading-none uppercase italic">
                                    {talentName}
                                </h1>
                            )}
                            {talentCategory && (
                                <div className="flex items-center gap-4">
                                    <span className="bg-brand-gold text-black px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] italic shadow-2xl">
                                        {talentCategory}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Portfolio Header */}
            <div className="max-w-7xl mx-auto py-12 px-2 sm:px-4 lg:px-6">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-20">
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-8 h-px bg-brand-gold/50" />
                            <span className="text-[10px] font-black text-brand-gold uppercase tracking-[0.4em] italic">Creative Terminal</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase leading-none italic">
                            The <span className="text-brand-gold not-italic">Portfolio</span>
                        </h2>
                        <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.4em] mt-6 italic">
                            Archive verified • {images.length} creative units indexed
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-4">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleShare}
                            className="flex items-center gap-3 px-8 py-5 bg-zinc-950/40 backdrop-blur-xl border border-white/5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] italic text-gray-400 hover:text-white hover:border-brand-gold/30 transition-all shadow-2xl"
                        >
                            <Share2 className="w-4 h-4 text-brand-gold" />
                            Synchronize Share
                        </motion.button>
                        {enableAnalytics && viewCount > 0 && (
                            <div className="flex items-center gap-3 px-8 py-5 bg-brand-gold/5 border border-brand-gold/20 rounded-2xl text-[10px] font-black text-brand-gold uppercase tracking-[0.2em] italic shadow-2xl">
                                <Eye className="w-4 h-4" />
                                {viewCount} Global Impressions
                            </div>
                        )}
                    </div>
                </div>

                {/* Layout Selector */}
                {showLayoutSelector && (
                    <div className="mb-12">
                        <LayoutSelector
                            currentLayout={currentLayout}
                            onLayoutChange={handleLayoutChange}
                        />
                    </div>
                )}

                {/* Portfolio Content */}
                <div className="animate-fade-in mb-24">
                    {currentLayout === 'grid' && (
                        <GridLayout images={sortedImages} onImageClick={handleImageClick} />
                    )}
                    {currentLayout === 'masonry' && (
                        <MasonryLayout images={sortedImages} onImageClick={handleImageClick} />
                    )}
                    {currentLayout === 'carousel' && (
                        <CarouselLayout images={sortedImages} onImageClick={handleImageClick} />
                    )}
                    {currentLayout === 'magazine' && (
                        <MagazineLayout images={sortedImages} onImageClick={handleImageClick} />
                    )}
                </div>

                {/* Featured Tags */}
                {images.some(img => img.tags && img.tags.length > 0) && (
                    <div className="pt-20 border-t border-white/5">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-10 h-[2px] bg-brand-gold" />
                            <h3 className="text-[10px] font-black text-white uppercase tracking-[0.5em] italic">Directive Taxonomy</h3>
                        </div>
                        <div className="flex flex-wrap gap-4">
                            {Array.from(new Set(images.flatMap(img => img.tags || []))).map((tag, i) => (
                                <motion.span
                                    key={i}
                                    whileHover={{ scale: 1.05, borderColor: 'rgba(212, 175, 55, 0.4)' }}
                                    className="px-8 py-4 bg-zinc-950/40 border border-white/5 rounded-2xl text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] hover:text-white transition-all cursor-pointer italic"
                                >
                                    {tag}
                                </motion.span>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Image Gallery Modal */}
            {showGallery && (
                <ImageGallery
                    images={sortedImages.map(img => img.url)}
                    initialIndex={galleryStartIndex}
                    onClose={() => setShowGallery(false)}
                    title={talentName ? `${talentName}'s Archive` : 'Portfolio Archive'}
                />
            )}
        </div>
    );
});

// Portfolio Preview Card Component (for talent listings)
export function PortfolioPreviewCard({
    images,
    talentName,
    talentCategory,
    onClick,
}: {
    images: PortfolioImage[];
    talentName: string;
    talentCategory: string;
    layout?: 'grid' | 'masonry' | 'carousel' | 'magazine';
    onClick?: () => void;
}) {
    const previewImages = images.slice(0, 4);
    const coverImage = images.find(img => img.featured)?.url || images[0]?.url;

    return (
        <motion.div
            whileHover={{ y: -10 }}
            onClick={onClick}
            className="group relative overflow-hidden rounded-[2.5rem] border border-white/5 bg-zinc-950/40 backdrop-blur-3xl transition-all duration-700 cursor-pointer shadow-3xl hover:border-brand-gold/40"
        >
            {/* Cover/Featured Image */}
            <div className="relative aspect-[16/10] overflow-hidden">
                {coverImage ? (
                    <img
                        src={coverImage}
                        alt={`${talentName}'s portfolio`}
                        loading="lazy"
                        className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100"
                    />
                ) : (
                    <div className="w-full h-full bg-zinc-900/50 flex items-center justify-center">
                        <Eye className="w-16 h-16 text-white/5" />
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-end p-8">
                    <p className="text-white font-black text-[10px] uppercase tracking-[0.4em] italic drop-shadow-2xl">Access Full Archive</p>
                </div>
                {images.length > 0 && (
                    <div className="absolute top-6 right-6 bg-brand-gold text-black px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest italic shadow-2xl">
                        {images.length} {images.length === 1 ? 'Unit' : 'Units'}
                    </div>
                )}
            </div>

            {/* Info */}
            <div className="p-10">
                <div className="flex items-center gap-3 mb-4">
                    <span className="text-[8px] font-black text-black bg-brand-gold px-2.5 py-1 rounded-lg uppercase tracking-[0.2em] italic">
                        {talentCategory}
                    </span>
                </div>
                <h3 className="font-black text-3xl text-white mb-8 tracking-tighter group-hover:text-brand-gold transition-colors duration-500 uppercase italic truncate leading-none">
                    {talentName}
                </h3>

                {/* Preview Grid */}
                {previewImages.length > 1 && (
                    <div className="grid grid-cols-4 gap-2 pt-8 border-t border-white/5">
                        {previewImages.map((img, i) => (
                            <div key={i} className="aspect-square rounded-xl overflow-hidden border border-white/5">
                                <img
                                    src={img.url}
                                    alt=""
                                    loading="lazy"
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-grayscale duration-700"
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </motion.div>
    );
}
