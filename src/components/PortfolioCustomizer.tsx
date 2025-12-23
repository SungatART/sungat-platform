import { useState } from 'react';
import { X, Save, Eye, Palette, Layout, Image as ImageIcon, Star, ArrowUp, ArrowDown, Trash2, Plus } from 'lucide-react';
import { PortfolioImage } from './PortfolioShowcase';
import { GridLayout, MasonryLayout, CarouselLayout, MagazineLayout } from './PortfolioLayouts';

interface PortfolioCustomizerProps {
    images: PortfolioImage[];
    currentLayout: 'grid' | 'masonry' | 'carousel' | 'magazine';
    currentTheme: {
        style: 'light' | 'dark' | 'custom';
        accentColor?: string;
    };
    coverImage?: string;
    onSave: (config: {
        images: PortfolioImage[];
        layout: 'grid' | 'masonry' | 'carousel' | 'magazine';
        theme: { style: 'light' | 'dark' | 'custom'; accentColor?: string };
        coverImage?: string;
    }) => void;
    onClose: () => void;
}

export function PortfolioCustomizer({
    images: initialImages,
    currentLayout: initialLayout,
    currentTheme: initialTheme,
    coverImage: initialCoverImage,
    onSave,
    onClose,
}: PortfolioCustomizerProps) {
    const [images, setImages] = useState<PortfolioImage[]>(initialImages);
    const [layout, setLayout] = useState(initialLayout);
    const [theme, setTheme] = useState(initialTheme);
    const [coverImage, setCoverImage] = useState(initialCoverImage);
    const [activeTab, setActiveTab] = useState<'layout' | 'images' | 'theme'>('layout');
    const [previewMode, setPreviewMode] = useState(false);

    const handleSave = () => {
        onSave({ images, layout, theme, coverImage });
        onClose();
    };

    const moveImage = (index: number, direction: 'up' | 'down') => {
        const newImages = [...images];
        const targetIndex = direction === 'up' ? index - 1 : index + 1;

        if (targetIndex < 0 || targetIndex >= newImages.length) return;

        [newImages[index], newImages[targetIndex]] = [newImages[targetIndex], newImages[index]];

        // Update order property
        newImages.forEach((img, i) => {
            img.order = i;
        });

        setImages(newImages);
    };

    const toggleFeatured = (index: number) => {
        const newImages = [...images];
        newImages[index].featured = !newImages[index].featured;
        setImages(newImages);
    };

    const updateCaption = (index: number, caption: string) => {
        const newImages = [...images];
        newImages[index].caption = caption;
        setImages(newImages);
    };

    const updateTags = (index: number, tags: string) => {
        const newImages = [...images];
        newImages[index].tags = tags.split(',').map(t => t.trim()).filter(Boolean);
        setImages(newImages);
    };

    const setCover = (index: number) => {
        setCoverImage(images[index].url);
    };

    if (previewMode) {
        return (
            <div className="fixed inset-0 bg-gray-50 z-50 overflow-y-auto">
                <div className="sticky top-0 bg-white border-b-2 border-gray-200 z-10 p-4">
                    <div className="max-w-7xl mx-auto flex items-center justify-between">
                        <h2 className="text-xl font-black">Portfolio Preview</h2>
                        <button
                            onClick={() => setPreviewMode(false)}
                            className="px-4 py-2 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
                        >
                            Back to Editor
                        </button>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto p-6">
                    {layout === 'grid' && <GridLayout images={images} />}
                    {layout === 'masonry' && <MasonryLayout images={images} />}
                    {layout === 'carousel' && <CarouselLayout images={images} />}
                    {layout === 'magazine' && <MagazineLayout images={images} />}
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl w-full max-w-6xl my-8 animate-scale-in border-2 border-black shadow-brutal">
                <div className="p-6 max-h-[90vh] overflow-y-auto">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6 pb-6 border-b-2 border-gray-200">
                        <div>
                            <h2 className="text-3xl font-black text-black">Customize Portfolio</h2>
                            <p className="text-gray-600 mt-1">Personalize your portfolio presentation</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            aria-label="Close"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                        <button
                            onClick={() => setActiveTab('layout')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm whitespace-nowrap transition-all border-2 ${activeTab === 'layout'
                                ? 'bg-black text-white border-black'
                                : 'bg-white text-gray-700 border-gray-200 hover:border-black'
                                }`}
                        >
                            <Layout className="w-4 h-4" />
                            Layout Style
                        </button>
                        <button
                            onClick={() => setActiveTab('images')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm whitespace-nowrap transition-all border-2 ${activeTab === 'images'
                                ? 'bg-black text-white border-black'
                                : 'bg-white text-gray-700 border-gray-200 hover:border-black'
                                }`}
                        >
                            <ImageIcon className="w-4 h-4" />
                            Manage Images
                        </button>
                        <button
                            onClick={() => setActiveTab('theme')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm whitespace-nowrap transition-all border-2 ${activeTab === 'theme'
                                ? 'bg-black text-white border-black'
                                : 'bg-white text-gray-700 border-gray-200 hover:border-black'
                                }`}
                        >
                            <Palette className="w-4 h-4" />
                            Theme & Colors
                        </button>
                    </div>

                    {/* Tab Content */}
                    <div className="space-y-6">
                        {/* Layout Tab */}
                        {activeTab === 'layout' && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-xl font-bold mb-4">Choose Layout Style</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {[
                                            { id: 'grid' as const, name: 'Grid', description: 'Classic grid layout with hover effects' },
                                            { id: 'masonry' as const, name: 'Masonry', description: 'Pinterest-style dynamic grid' },
                                            { id: 'carousel' as const, name: 'Carousel', description: 'Full-width slideshow presentation' },
                                            { id: 'magazine' as const, name: 'Magazine', description: 'Editorial-style with featured images' },
                                        ].map((layoutOption) => (
                                            <button
                                                key={layoutOption.id}
                                                onClick={() => setLayout(layoutOption.id)}
                                                className={`p-6 rounded-xl text-left transition-all border-2 ${layout === layoutOption.id
                                                    ? 'bg-black text-white border-black shadow-brutal'
                                                    : 'bg-white text-black border-gray-200 hover:border-black'
                                                    }`}
                                            >
                                                <h4 className="text-lg font-black mb-2">{layoutOption.name}</h4>
                                                <p className={`text-sm ${layout === layoutOption.id ? 'text-gray-300' : 'text-gray-600'}`}>
                                                    {layoutOption.description}
                                                </p>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Images Tab */}
                        {activeTab === 'images' && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-xl font-bold mb-4">Manage Images</h3>
                                    <p className="text-sm text-gray-600 mb-4">
                                        Reorder images, add captions, set featured images, and choose cover image
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    {images.map((image: PortfolioImage, index: number) => (
                                        <div
                                            key={index}
                                            className="bg-gray-50 rounded-xl p-4 border-2 border-gray-200 hover:border-gray-300 transition-colors"
                                        >
                                            <div className="flex flex-col sm:flex-row gap-4">
                                                {/* Image Preview */}
                                                <div className="flex-shrink-0 flex justify-center sm:justify-start">
                                                    <img
                                                        src={image.url}
                                                        alt={`Image ${index + 1}`}
                                                        className="w-24 h-24 object-cover rounded-lg border-2 border-gray-300"
                                                    />
                                                </div>

                                                {/* Image Details */}
                                                <div className="flex-1 space-y-3">
                                                    <div>
                                                        <label htmlFor={`caption-${index}`} className="block text-xs font-bold text-gray-700 mb-1">Caption</label>
                                                        <input
                                                            id={`caption-${index}`}
                                                            type="text"
                                                            value={image.caption || ''}
                                                            onChange={(e) => updateCaption(index, e.target.value)}
                                                            placeholder="Add a caption..."
                                                            className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-black focus:ring-2 focus:ring-black/20 transition-all text-sm"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label htmlFor={`tags-${index}`} className="block text-xs font-bold text-gray-700 mb-1">Tags (comma-separated)</label>
                                                        <input
                                                            id={`tags-${index}`}
                                                            type="text"
                                                            value={image.tags?.join(', ') || ''}
                                                            onChange={(e) => updateTags(index, e.target.value)}
                                                            placeholder="headshot, commercial, outdoor..."
                                                            className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-black focus:ring-2 focus:ring-black/20 transition-all text-sm"
                                                        />
                                                    </div>
                                                </div>

                                                {/* Actions */}
                                                <div className="grid grid-cols-5 sm:flex sm:flex-col gap-2">
                                                    <button
                                                        onClick={() => moveImage(index, 'up')}
                                                        disabled={index === 0}
                                                        className="p-2 bg-white border-2 border-gray-200 rounded-lg hover:border-black disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center justify-center"
                                                        aria-label="Move up"
                                                        title="Move up"
                                                    >
                                                        <ArrowUp className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => moveImage(index, 'down')}
                                                        disabled={index === images.length - 1}
                                                        className="p-2 bg-white border-2 border-gray-200 rounded-lg hover:border-black disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center justify-center"
                                                        aria-label="Move down"
                                                        title="Move down"
                                                    >
                                                        <ArrowDown className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => toggleFeatured(index)}
                                                        className={`p-2 border-2 rounded-lg transition-all flex items-center justify-center ${image.featured
                                                            ? 'bg-yellow-400 border-yellow-500 text-black'
                                                            : 'bg-white border-gray-200 hover:border-black'
                                                            }`}
                                                        aria-label="Toggle featured"
                                                        title={image.featured ? 'Remove from featured' : 'Set as featured'}
                                                    >
                                                        <Star className={`w-4 h-4 ${image.featured ? 'fill-black' : ''}`} />
                                                    </button>
                                                    <button
                                                        onClick={() => setCover(index)}
                                                        className={`p-2 border-2 rounded-lg transition-all flex items-center justify-center ${coverImage === image.url
                                                            ? 'bg-blue-500 border-blue-600 text-white'
                                                            : 'bg-white border-gray-200 hover:border-black'
                                                            }`}
                                                        aria-label="Set as cover"
                                                        title={coverImage === image.url ? 'Current cover' : 'Set as cover'}
                                                    >
                                                        <ImageIcon className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => {
                                                            if (window.confirm('Are you sure you want to delete this image?')) {
                                                                const newImages = images.filter((_: PortfolioImage, i: number) => i !== index);
                                                                setImages(newImages);
                                                            }
                                                        }}
                                                        className="p-2 bg-white border-2 border-gray-200 rounded-lg hover:border-red-500 hover:text-red-500 transition-all flex items-center justify-center"
                                                        aria-label="Delete image"
                                                        title="Delete image"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}

                                    <button
                                        onClick={() => {
                                            // Simulate adding a new image (placeholder)
                                            const newUrl = prompt('Enter image URL (for demo):');
                                            if (newUrl) {
                                                setImages([...images, {
                                                    id: Math.random().toString(36).substr(2, 9),
                                                    url: newUrl,
                                                    order: images.length,
                                                    featured: false,
                                                    tags: [],
                                                    caption: ''
                                                }]);
                                            }
                                        }}
                                        className="w-full py-8 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 font-bold hover:border-black hover:text-black transition-all flex flex-col items-center gap-2"
                                    >
                                        <Plus className="w-8 h-8" />
                                        <span>Add New Image</span>
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Theme Tab */}
                        {activeTab === 'theme' && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-xl font-bold mb-4">Theme & Colors</h3>
                                    <p className="text-sm text-gray-600 mb-6">
                                        Choose a theme style for your portfolio
                                    </p>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <button
                                            onClick={() => setTheme({ ...theme, style: 'light' })}
                                            className={`p-6 rounded-xl border-2 transition-all ${theme.style === 'light'
                                                ? 'bg-white border-black shadow-brutal'
                                                : 'bg-gray-50 border-gray-200 hover:border-black'
                                                }`}
                                        >
                                            <div className="w-full h-24 bg-white rounded-lg border-2 border-gray-200 mb-3"></div>
                                            <h4 className="font-bold">Light Theme</h4>
                                            <p className="text-xs text-gray-600 mt-1">Clean and professional</p>
                                        </button>

                                        <button
                                            onClick={() => setTheme({ ...theme, style: 'dark' })}
                                            className={`p-6 rounded-xl border-2 transition-all ${theme.style === 'dark'
                                                ? 'bg-gray-900 text-white border-black shadow-brutal'
                                                : 'bg-gray-50 border-gray-200 hover:border-black'
                                                }`}
                                        >
                                            <div className="w-full h-24 bg-gray-900 rounded-lg border-2 border-gray-700 mb-3"></div>
                                            <h4 className={`font-bold ${theme.style === 'dark' ? 'text-white' : ''}`}>Dark Theme</h4>
                                            <p className={`text-xs mt-1 ${theme.style === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                                                Bold and dramatic
                                            </p>
                                        </button>

                                        <button
                                            onClick={() => setTheme({ ...theme, style: 'custom' })}
                                            className={`p-6 rounded-xl border-2 transition-all ${theme.style === 'custom'
                                                ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white border-black shadow-brutal'
                                                : 'bg-gray-50 border-gray-200 hover:border-black'
                                                }`}
                                        >
                                            <div className="w-full h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg mb-3"></div>
                                            <h4 className={`font-bold ${theme.style === 'custom' ? 'text-white' : ''}`}>Custom Theme</h4>
                                            <p className={`text-xs mt-1 ${theme.style === 'custom' ? 'text-white/80' : 'text-gray-600'}`}>
                                                Your own colors
                                            </p>
                                        </button>
                                    </div>

                                    {theme.style === 'custom' && (
                                        <div className="mt-6 p-4 bg-gray-50 rounded-xl border-2 border-gray-200">
                                            <label className="block text-sm font-bold text-gray-700 mb-2">Accent Color</label>
                                            <input
                                                type="color"
                                                value={theme.accentColor || '#000000'}
                                                onChange={(e) => setTheme({ ...theme, accentColor: e.target.value })}
                                                className="w-full h-12 rounded-lg border-2 border-gray-300 cursor-pointer"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="sticky bottom-0 bg-white pt-6 mt-8 border-t-2 border-gray-200 flex gap-3">
                        <button
                            onClick={() => setPreviewMode(true)}
                            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-gray-200 rounded-xl font-bold hover:border-black transition-all"
                        >
                            <Eye className="w-5 h-5" />
                            Preview
                        </button>
                        <button
                            onClick={handleSave}
                            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-black text-white rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg"
                        >
                            <Save className="w-5 h-5" />
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
