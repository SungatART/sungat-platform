import { useState, useMemo, useCallback, memo } from 'react';
import { Share2, Eye } from 'lucide-react';
import { GridLayout, MasonryLayout, CarouselLayout, MagazineLayout, LayoutSelector } from './PortfolioLayouts';
import { ImageGallery } from './ImageGallery';
import { logger } from '../lib/logger';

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
    theme = { style: 'light' },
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
            alert('Portfolio link copied to clipboard!');
        }
    }, [talentName, talentCategory]);

    if (images.length === 0) {
        return (
            <div className="text-center py-16 px-4">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                    <Eye className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No Portfolio Images Yet</h3>
                <p className="text-gray-600">This talent hasn't uploaded any portfolio images.</p>
            </div>
        );
    }

    const themeClasses = theme.style === 'dark'
        ? 'bg-gray-900 text-white'
        : 'bg-gray-50 text-gray-900';

    return (
        <div className={`${themeClasses} transition-colors duration-300`}>
            {/* Cover Image Section */}
            {coverImage && (
                <div className="relative h-64 md:h-96 overflow-hidden mb-8">
                    <img
                        src={coverImage}
                        alt="Portfolio cover"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                        <div className="absolute bottom-0 left-0 right-0 p-8">
                            {talentName && (
                                <h1 className="text-4xl md:text-5xl font-black text-white mb-2">
                                    {talentName}
                                </h1>
                            )}
                            {talentCategory && (
                                <p className="text-xl text-gray-200 font-semibold">
                                    {talentCategory}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Portfolio Header */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-black mb-1">Portfolio</h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            {images.length} {images.length === 1 ? 'image' : 'images'}
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                        <button
                            onClick={handleShare}
                            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-lg font-semibold text-sm hover:border-black dark:hover:border-white transition-all"
                        >
                            <Share2 className="w-4 h-4" />
                            Share
                        </button>
                        {enableAnalytics && viewCount > 0 && (
                            <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-lg text-sm font-semibold text-blue-700 dark:text-blue-300">
                                <Eye className="w-4 h-4" />
                                {viewCount} {viewCount === 1 ? 'view' : 'views'}
                            </div>
                        )}
                    </div>
                </div>

                {/* Layout Selector */}
                {showLayoutSelector && (
                    <div className="mb-6">
                        <LayoutSelector
                            currentLayout={currentLayout}
                            onLayoutChange={handleLayoutChange}
                        />
                    </div>
                )}

                {/* Portfolio Content */}
                <div className="animate-fade-in">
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
                    <div className="mt-8 pt-8 border-t-2 border-gray-200 dark:border-gray-700">
                        <h3 className="text-lg font-bold mb-4">Categories</h3>
                        <div className="flex flex-wrap gap-2">
                            {Array.from(new Set(images.flatMap(img => img.tags || []))).map((tag, i) => (
                                <span
                                    key={i}
                                    className="px-4 py-2 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-full text-sm font-semibold hover:border-black dark:hover:border-white transition-all cursor-pointer"
                                >
                                    {tag}
                                </span>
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
                    title={talentName ? `${talentName}'s Portfolio` : 'Portfolio'}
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
        <div
            onClick={onClick}
            className="group relative overflow-hidden rounded-xl border-2 border-gray-200 hover:border-black transition-all duration-300 cursor-pointer hover:shadow-brutal hover:-translate-y-1 bg-white"
        >
            {/* Cover/Featured Image */}
            <div className="relative aspect-video overflow-hidden">
                {coverImage ? (
                    <img
                        src={coverImage}
                        alt={`${talentName}'s portfolio`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                        <Eye className="w-12 h-12 text-gray-300" />
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-4 left-4 right-4">
                        <p className="text-white font-bold text-sm">View Full Portfolio</p>
                    </div>
                </div>
                {images.length > 0 && (
                    <div className="absolute top-2 right-2 bg-black/80 text-white px-2 py-1 rounded-full text-xs font-bold">
                        {images.length} {images.length === 1 ? 'image' : 'images'}
                    </div>
                )}
            </div>

            {/* Info */}
            <div className="p-4">
                <h3 className="font-black text-lg mb-1 truncate">{talentName}</h3>
                <p className="text-sm text-gray-600 mb-3">{talentCategory}</p>

                {/* Preview Grid */}
                {previewImages.length > 1 && (
                    <div className="grid grid-cols-4 gap-1">
                        {previewImages.map((img, i) => (
                            <div key={i} className="aspect-square rounded overflow-hidden">
                                <img
                                    src={img.url}
                                    alt=""
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
