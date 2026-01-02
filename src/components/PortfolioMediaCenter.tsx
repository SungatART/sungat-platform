import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { Image as ImageIcon, X, Upload, Trash2, Eye, Loader2 } from 'lucide-react';

interface PortfolioMediaCenterProps {
    images: string[];
    onImagesChange: (urls: string[]) => void;
    maxImages?: number;
}

export function PortfolioMediaCenter({ images, onImagesChange, maxImages = 6 }: PortfolioMediaCenterProps) {
    const [previewImage, setPreviewImage] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState(false);

    const onDrop = useCallback(async (acceptedFiles: File[]) => {
        setIsUploading(true);
        try {
            // Mock upload - in a real app, this would upload to Supabase Storage
            // and return the URL. For now, we'll create a local preview URL.
            const newUrls = await Promise.all(
                acceptedFiles.map(file => {
                    return new Promise<string>((resolve) => {
                        const reader = new FileReader();
                        reader.onloadend = () => resolve(reader.result as string);
                        reader.readAsDataURL(file);
                    });
                })
            );
            onImagesChange([...images, ...newUrls].slice(0, maxImages));
        } catch (error) {
            console.error('Upload failed', error);
        } finally {
            setIsUploading(false);
        }
    }, [images, onImagesChange, maxImages]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.jpeg', '.jpg', '.png', '.webp']
        },
        maxFiles: maxImages - images.length,
        disabled: images.length >= maxImages || isUploading
    });

    const removeImage = (url: string) => {
        onImagesChange(images.filter(img => img !== url));
    };

    return (
        <div className="space-y-8">
            {/* Upload Area */}
            {images.length < maxImages && (
                <div
                    {...getRootProps()}
                    className={`
                        relative h-48 border-2 border-dashed rounded-2xl transition-all cursor-pointer overflow-hidden
                        ${isDragActive
                            ? 'border-brand-gold bg-brand-gold/5'
                            : 'border-gray-300 hover:border-brand-gold hover:bg-gray-50'}
                    `}
                >
                    <input {...getInputProps()} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
                        <div className={`
                            w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-sm
                            ${isDragActive ? 'bg-brand-gold text-white' : 'bg-white text-gray-400 border border-gray-100'}
                        `}>
                            {isUploading ? (
                                <Loader2 className="w-6 h-6 animate-spin" />
                            ) : (
                                <Upload className="w-6 h-6" />
                            )}
                        </div>
                        <div className="text-center">
                            <p className="text-lg font-semibold text-gray-900">
                                {isDragActive ? 'Drop to Upload' : isUploading ? 'Uploading...' : 'Click or Drag to Upload'}
                            </p>
                            <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-medium">
                                JPEG, PNG, WEBP • Max {maxImages} Files
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Image Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <AnimatePresence>
                    {images.map((url, index) => (
                        <motion.div
                            key={url}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="group relative aspect-square bg-gray-100 rounded-xl overflow-hidden shadow-sm border border-gray-200"
                        >
                            <img
                                src={url}
                                alt={`Portfolio ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px]">
                                <button
                                    onClick={() => setPreviewImage(url)}
                                    className="p-2 bg-white/90 text-gray-900 rounded-full hover:bg-white hover:scale-110 transition-all shadow-lg"
                                    title="View Image"
                                >
                                    <Eye className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => removeImage(url)}
                                    className="p-2 bg-red-500/90 text-white rounded-full hover:bg-red-600 hover:scale-110 transition-all shadow-lg"
                                    title="Delete Image"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Status Badge */}
                            <div className="absolute top-2 left-2">
                                <span className="px-2 py-1 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold rounded-lg border border-white/20">
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Empty Slots */}
                {Array.from({ length: Math.max(0, maxImages - images.length) }).map((_, i) => (
                    <div
                        key={`empty-${i}`}
                        className="aspect-square border border-gray-100 bg-gray-50 rounded-xl flex items-center justify-center relative"
                    >
                        <div className="text-gray-300">
                            <ImageIcon className="w-8 h-8 opacity-50" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Fullscreen Preview */}
            <AnimatePresence>
                {previewImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/90 z-[200] flex items-center justify-center p-4 backdrop-blur-sm"
                        onClick={() => setPreviewImage(null)}
                    >
                        <button
                            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors bg-white/10 p-2 rounded-full hover:bg-white/20"
                            onClick={() => setPreviewImage(null)}
                            aria-label="Close Preview"
                        >
                            <X className="w-8 h-8" />
                        </button>
                        <motion.img
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            src={previewImage}
                            alt="Preview"
                            className="max-w-full max-h-[90vh] rounded-xl shadow-2xl object-contain"
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
