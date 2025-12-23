import { useState } from 'react';
import { Grid, LayoutGrid, Image as ImageIcon, Maximize2 } from 'lucide-react';

interface PortfolioImage {
    url: string;
    caption?: string;
    tags?: string[];
    order?: number;
    featured?: boolean;
}

interface PortfolioLayoutProps {
    images: PortfolioImage[];
    onImageClick?: (index: number) => void;
    layout?: 'grid' | 'masonry' | 'carousel' | 'magazine';
}

// Grid Layout Component
export function GridLayout({ images, onImageClick }: { images: PortfolioImage[]; onImageClick?: (index: number) => void }) {
    return (
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {images.map((image, index) => (
                <div
                    key={index}
                    className="group relative aspect-square overflow-hidden rounded-xl border-2 border-gray-200 hover:border-black transition-all duration-300 cursor-pointer hover:shadow-brutal hover:-translate-y-1"
                    onClick={() => onImageClick?.(index)}
                >
                    <img
                        src={image.url}
                        alt={image.caption || `Portfolio image ${index + 1}`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                    />
                    {image.featured && (
                        <div className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 bg-yellow-400 text-black px-2 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-black uppercase">
                            Featured
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-4">
                            {image.caption && (
                                <p className="text-white font-semibold text-xs sm:text-sm line-clamp-2">{image.caption}</p>
                            )}
                            {image.tags && image.tags.length > 0 && (
                                <div className="flex gap-1 mt-1.5 sm:mt-2 flex-wrap">
                                    {image.tags.slice(0, 3).map((tag, i) => (
                                        <span key={i} className="text-[10px] sm:text-xs bg-white/20 text-white px-1.5 sm:px-2 py-0.5 rounded-full">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-5 h-5 text-white drop-shadow-lg" />
                    </div>
                </div>
            ))}
        </div>
    );
}

// Masonry Layout Component
export function MasonryLayout({ images, onImageClick }: { images: PortfolioImage[]; onImageClick?: (index: number) => void }) {
    return (
        <div className="columns-1 xs:columns-2 sm:columns-2 md:columns-3 lg:columns-4 gap-3 sm:gap-4 space-y-3 sm:space-y-4">
            {images.map((image, index) => (
                <div
                    key={index}
                    className="group relative break-inside-avoid mb-4 overflow-hidden rounded-xl border-2 border-gray-200 hover:border-black transition-all duration-300 cursor-pointer hover:shadow-brutal"
                    onClick={() => onImageClick?.(index)}
                >
                    <img
                        src={image.url}
                        alt={image.caption || `Portfolio image ${index + 1}`}
                        className="w-full transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                    />
                    {image.featured && (
                        <div className="absolute top-2 right-2 bg-yellow-400 text-black px-2 py-1 rounded-full text-xs font-black uppercase">
                            Featured
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                            {image.caption && (
                                <p className="text-white font-semibold text-sm">{image.caption}</p>
                            )}
                            {image.tags && image.tags.length > 0 && (
                                <div className="flex gap-1 mt-2 flex-wrap">
                                    {image.tags.slice(0, 3).map((tag, i) => (
                                        <span key={i} className="text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

// Carousel Layout Component
export function CarouselLayout({ images, onImageClick }: { images: PortfolioImage[]; onImageClick?: (index: number) => void }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    const goToNext = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    if (images.length === 0) return null;

    return (
        <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-video md:aspect-[21/9] overflow-hidden rounded-xl sm:rounded-2xl border-2 border-black shadow-brutal">
                <img
                    src={images[currentIndex].url}
                    alt={images[currentIndex].caption || `Portfolio image ${currentIndex + 1}`}
                    className="w-full h-full object-cover cursor-pointer"
                    onClick={() => onImageClick?.(currentIndex)}
                />

                {/* Navigation Arrows */}
                {images.length > 1 && (
                    <>
                        <button
                            onClick={goToPrevious}
                            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-black p-2 sm:p-3 rounded-full shadow-lg transition-all hover:scale-110 active:scale-95 touch-manipulation"
                            aria-label="Previous image"
                        >
                            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button
                            onClick={goToNext}
                            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-black p-2 sm:p-3 rounded-full shadow-lg transition-all hover:scale-110 active:scale-95 touch-manipulation"
                            aria-label="Next image"
                        >
                            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </>
                )}

                {/* Caption Overlay */}
                {images[currentIndex].caption && (
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-3 sm:p-6">
                        <p className="text-white font-bold text-sm sm:text-lg">{images[currentIndex].caption}</p>
                        {images[currentIndex].tags && images[currentIndex].tags!.length > 0 && (
                            <div className="flex gap-2 mt-2">
                                {images[currentIndex].tags!.map((tag, i) => (
                                    <span key={i} className="text-xs bg-white/20 text-white px-2 py-1 rounded-full">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Counter */}
                <div className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-black/80 text-white px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs sm:text-sm font-bold">
                    {currentIndex + 1} / {images.length}
                </div>
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
                <div className="flex gap-1.5 sm:gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {images.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            aria-label={`View image ${index + 1}`}
                            className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border-2 transition-all touch-manipulation ${index === currentIndex
                                ? 'border-black scale-110 shadow-lg'
                                : 'border-gray-200 hover:border-gray-400 opacity-60 hover:opacity-100'
                                }`}
                        >
                            <img
                                src={image.url}
                                alt={`Thumbnail ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

// Magazine Layout Component
export function MagazineLayout({ images, onImageClick }: { images: PortfolioImage[]; onImageClick?: (index: number) => void }) {
    if (images.length === 0) return null;

    const featuredImage = images.find(img => img.featured) || images[0];
    const otherImages = images.filter(img => img !== featuredImage);

    return (
        <div className="space-y-6">
            {/* Featured Image - Large */}
            <div
                className="relative aspect-[16/9] overflow-hidden rounded-xl sm:rounded-2xl border-2 border-black shadow-brutal cursor-pointer group active:scale-95 touch-manipulation"
                onClick={() => onImageClick?.(images.indexOf(featuredImage))}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onImageClick?.(images.indexOf(featuredImage))}
                aria-label={featuredImage.caption || 'View featured portfolio image'}
            >
                <img
                    src={featuredImage.url}
                    alt={featuredImage.caption || 'Featured portfolio image'}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent">
                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8">
                        {featuredImage.caption && (
                            <h3 className="text-white font-black text-xl sm:text-2xl md:text-3xl mb-2">{featuredImage.caption}</h3>
                        )}
                        {featuredImage.tags && featuredImage.tags.length > 0 && (
                            <div className="flex gap-2 flex-wrap">
                                {featuredImage.tags.map((tag, i) => (
                                    <span key={i} className="text-sm bg-white/20 text-white px-3 py-1 rounded-full font-semibold">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                <div className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-yellow-400 text-black px-2 sm:px-3 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-black uppercase">
                    Featured
                </div>
            </div>

            {/* Grid of Other Images */}
            {otherImages.length > 0 && (
                <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                    {otherImages.map((image, index) => (
                        <div
                            key={index}
                            className="group relative aspect-square overflow-hidden rounded-lg sm:rounded-xl border-2 border-gray-200 hover:border-black transition-all duration-300 cursor-pointer hover:shadow-lg hover:-translate-y-1 active:scale-95 touch-manipulation"
                            onClick={() => onImageClick?.(images.indexOf(image))}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => e.key === 'Enter' && onImageClick?.(images.indexOf(image))}
                            aria-label={image.caption || `View portfolio image ${index + 1}`}
                        >
                            <img
                                src={image.url}
                                alt={image.caption || `Portfolio image ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                loading="lazy"
                            />
                            {image.caption && (
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="absolute bottom-0 left-0 right-0 p-3">
                                        <p className="text-white font-semibold text-sm line-clamp-2">{image.caption}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

// Layout Selector Component
export function LayoutSelector({
    currentLayout,
    onLayoutChange,
}: {
    currentLayout: 'grid' | 'masonry' | 'carousel' | 'magazine';
    onLayoutChange: (layout: 'grid' | 'masonry' | 'carousel' | 'magazine') => void;
}) {
    const layouts = [
        { id: 'grid' as const, label: 'Grid', icon: Grid, description: 'Classic grid layout' },
        { id: 'masonry' as const, label: 'Masonry', icon: LayoutGrid, description: 'Pinterest-style' },
        { id: 'carousel' as const, label: 'Carousel', icon: ImageIcon, description: 'Slideshow view' },
        { id: 'magazine' as const, label: 'Magazine', icon: Maximize2, description: 'Editorial style' },
    ];

    return (
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {layouts.map((layout) => {
                const Icon = layout.icon;
                return (
                    <button
                        key={layout.id}
                        onClick={() => onLayoutChange(layout.id)}
                        className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm whitespace-nowrap transition-all border-2 touch-manipulation ${currentLayout === layout.id
                            ? 'bg-black text-white border-black shadow-lg'
                            : 'bg-white text-gray-700 border-gray-200 hover:border-black'
                            }`}
                    >
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        <div className="text-left hidden sm:block">
                            <div>{layout.label}</div>
                            <div className="text-xs opacity-70">{layout.description}</div>
                        </div>
                        <div className="sm:hidden">{layout.label}</div>
                    </button>
                );
            })}
        </div>
    );
}
