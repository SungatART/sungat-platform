import { useState } from 'react';
import { Grid, LayoutGrid, Image as ImageIcon, Maximize2, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface PortfolioImage {
    url: string;
    caption?: string;
    tags?: string[];
    order?: number;
    featured?: boolean;
}

// Grid Layout Component
export function GridLayout({ images, onImageClick }: { images: PortfolioImage[]; onImageClick?: (index: number) => void }) {
    return (
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((image, index) => (
                <motion.div
                    key={index}
                    whileHover={{ y: -5 }}
                    className="group relative aspect-square overflow-hidden rounded-2xl border border-white/5 hover:border-brand-gold/40 transition-all duration-500 cursor-pointer shadow-2xl bg-zinc-900/50"
                    onClick={() => onImageClick?.(index)}
                >
                    <img
                        src={image.url}
                        alt={image.caption || `Portfolio image ${index + 1}`}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
                        loading="lazy"
                    />
                    {image.featured && (
                        <div className="absolute top-3 right-3 bg-brand-gold text-black px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest italic shadow-xl z-20">
                            Featured
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                            {image.caption && (
                                <p className="text-white font-bold text-sm tracking-tight line-clamp-2 uppercase italic mb-2 leading-tight">{image.caption}</p>
                            )}
                            {image.tags && image.tags.length > 0 && (
                                <div className="flex gap-2 flex-wrap">
                                    {image.tags.slice(0, 3).map((tag, i) => (
                                        <span key={i} className="text-[8px] font-black bg-white text-black px-2 py-0.5 rounded-md uppercase tracking-widest">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <Maximize2 className="w-5 h-5 text-white drop-shadow-2xl" />
                    </div>
                </motion.div>
            ))}
        </div>
    );
}

// Masonry Layout Component
export function MasonryLayout({ images, onImageClick }: { images: PortfolioImage[]; onImageClick?: (index: number) => void }) {
    return (
        <div className="columns-1 xs:columns-2 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {images.map((image, index) => (
                <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-white/5 hover:border-brand-gold/40 transition-all duration-500 cursor-pointer shadow-2xl bg-zinc-900/50"
                    onClick={() => onImageClick?.(index)}
                >
                    <img
                        src={image.url}
                        alt={image.caption || `Portfolio image ${index + 1}`}
                        className="w-full transition-transform duration-1000 group-hover:scale-105 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
                        loading="lazy"
                    />
                    {image.featured && (
                        <div className="absolute top-3 right-3 bg-brand-gold text-black px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest italic shadow-xl z-20">
                            Featured
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                            {image.caption && (
                                <p className="text-white font-bold text-sm tracking-tight line-clamp-2 uppercase italic mb-2 leading-tight">{image.caption}</p>
                            )}
                            {image.tags && image.tags.length > 0 && (
                                <div className="flex gap-2 flex-wrap">
                                    {image.tags.slice(0, 3).map((tag, i) => (
                                        <span key={i} className="text-[8px] font-black bg-white text-black px-2 py-0.5 rounded-md uppercase tracking-widest">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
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
        <div className="space-y-6">
            <div className="relative aspect-video md:aspect-[21/9] overflow-hidden rounded-[2.5rem] border border-white/5 bg-zinc-900 shadow-2xl">
                <motion.img
                    key={currentIndex}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    src={images[currentIndex].url}
                    alt={images[currentIndex].caption || `Portfolio image ${currentIndex + 1}`}
                    className="w-full h-full object-cover cursor-pointer grayscale hover:grayscale-0 transition-all duration-700"
                    onClick={() => onImageClick?.(currentIndex)}
                />

                {/* Navigation Arrows */}
                {images.length > 1 && (
                    <div className="absolute inset-0 flex items-center justify-between p-6 pointer-events-none">
                        <button
                            onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
                            className="pointer-events-auto w-14 h-14 bg-black/50 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-brand-gold hover:text-black transition-all group shadow-2xl"
                            aria-label="Previous image"
                        >
                            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); goToNext(); }}
                            className="pointer-events-auto w-14 h-14 bg-black/50 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-brand-gold hover:text-black transition-all group shadow-2xl"
                            aria-label="Next image"
                        >
                            <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                )}

                {/* Caption Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/40 to-transparent p-12">
                    <div className="max-w-3xl">
                        {images[currentIndex].caption && (
                            <h3 className="text-white font-black text-3xl tracking-tighter uppercase italic mb-4 leading-none">
                                {images[currentIndex].caption}
                            </h3>
                        )}
                        {images[currentIndex].tags && images[currentIndex].tags!.length > 0 && (
                            <div className="flex gap-3 flex-wrap">
                                {images[currentIndex].tags!.map((tag, i) => (
                                    <span key={i} className="text-[10px] font-black bg-brand-gold text-black px-3 py-1 rounded-lg uppercase tracking-widest italic">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Counter */}
                <div className="absolute top-8 right-8 bg-black/60 backdrop-blur-xl border border-white/10 text-white px-6 py-2 rounded-2xl text-xs font-black tracking-widest uppercase italic">
                    {currentIndex + 1} <span className="text-gray-500 mx-1">/</span> {images.length}
                </div>
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide px-2">
                    {images.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            aria-label={`View image ${index + 1}`}
                            className={`flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all duration-500 ${index === currentIndex
                                ? 'border-brand-gold shadow-xl scale-105'
                                : 'border-white/5 opacity-40 hover:opacity-100 hover:border-white/20'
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
        <div className="space-y-8">
            {/* Featured Image - Large */}
            <motion.div
                whileHover={{ y: -5 }}
                className="relative aspect-[16/9] overflow-hidden rounded-[3rem] border border-white/5 bg-zinc-900 shadow-2xl cursor-pointer group"
                onClick={() => onImageClick?.(images.indexOf(featuredImage))}
            >
                <img
                    src={featuredImage.url}
                    alt={featuredImage.caption || 'Featured portfolio image'}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent">
                    <div className="absolute bottom-0 left-0 right-0 p-12">
                        {featuredImage.caption && (
                            <h3 className="text-white font-black text-4xl sm:text-5xl md:text-6xl tracking-tighter uppercase italic mb-6 leading-none max-w-4xl">{featuredImage.caption}</h3>
                        )}
                        {featuredImage.tags && featuredImage.tags.length > 0 && (
                            <div className="flex gap-3 flex-wrap">
                                {featuredImage.tags.map((tag, i) => (
                                    <span key={i} className="text-xs bg-brand-gold text-black px-4 py-1.5 rounded-xl font-black uppercase tracking-widest italic">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                <div className="absolute top-10 right-10 bg-brand-gold text-black px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest italic shadow-2xl">
                    Prime Feature
                </div>
            </motion.div>

            {/* Grid of Other Images */}
            {otherImages.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {otherImages.map((image, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -5 }}
                            className="group relative aspect-square overflow-hidden rounded-[2rem] border border-white/5 hover:border-brand-gold/40 transition-all duration-500 cursor-pointer shadow-xl bg-zinc-900/50"
                            onClick={() => onImageClick?.(images.indexOf(image))}
                        >
                            <img
                                src={image.url}
                                alt={image.caption || `Portfolio image ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
                                loading="lazy"
                            />
                            {image.caption && (
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="absolute bottom-0 left-0 right-0 p-8">
                                        <p className="text-white font-bold text-lg tracking-tight uppercase italic line-clamp-2 leading-tight">{image.caption}</p>
                                    </div>
                                </div>
                            )}
                        </motion.div>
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
        { id: 'grid' as const, label: 'Standard Grid', icon: Grid },
        { id: 'masonry' as const, label: 'Creative Slate', icon: LayoutGrid },
        { id: 'carousel' as const, label: 'Dynamic Reel', icon: ImageIcon },
        { id: 'magazine' as const, label: 'Editorial spread', icon: Maximize2 },
    ];

    return (
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide px-1">
            {layouts.map((layout) => {
                const Icon = layout.icon;
                const isActive = currentLayout === layout.id;
                return (
                    <button
                        key={layout.id}
                        onClick={() => onLayoutChange(layout.id)}
                        className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] whitespace-nowrap transition-all duration-500 border italic ${isActive
                            ? 'bg-brand-gold text-black border-brand-gold shadow-2xl shadow-brand-gold/20'
                            : 'bg-zinc-950/40 text-gray-500 border-white/5 hover:border-brand-gold/30 hover:text-white'
                            }`}
                    >
                        <Icon className={`w-4 h-4 ${isActive ? 'text-black' : 'text-brand-gold'}`} />
                        <span>{layout.label}</span>
                    </button>
                );
            })}
        </div>
    );
}
