import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { X, Loader2, Image as ImageIcon, Plus } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

interface PortfolioMediaCenterProps {
    images: string[];
    onImagesChange: (newImages: string[]) => void;
}

export function PortfolioMediaCenter({ images, onImagesChange }: PortfolioMediaCenterProps) {
    const { user } = useAuth();
    const [activeUploads, setActiveUploads] = useState<number>(0);
    const [error, setError] = useState<string | null>(null);

    const onDrop = useCallback(async (acceptedFiles: File[]) => {
        if (!user) return;

        setError(null);
        setActiveUploads(prev => prev + acceptedFiles.length);

        try {
            const uploadPromises = acceptedFiles.map(async (file) => {
                const fileExt = file.name.split('.').pop();
                const fileName = `${user.id}/${Date.now()}_${Math.random()}.${fileExt}`;

                const { error: uploadError } = await supabase.storage
                    .from('portfolio')
                    .upload(fileName, file);

                if (uploadError) throw uploadError;

                const { data: { publicUrl } } = supabase.storage
                    .from('portfolio')
                    .getPublicUrl(fileName);

                return publicUrl;
            });

            const newUrls = await Promise.all(uploadPromises);
            onImagesChange([...images, ...newUrls]);
        } catch (err: unknown) {
            const error = err as Error;
            console.error('Upload failed:', error);
            setError(error.message || 'Failed to upload images. Please try again.');
        } finally {
            setActiveUploads(0);
        }
    }, [user, images, onImagesChange]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.png', '.jpg', '.jpeg', '.webp']
        },
        maxSize: 10485760, // 10MB
        disabled: activeUploads > 0
    });

    const removeImage = (indexToRemove: number) => {
        onImagesChange(images.filter((_, index) => index !== indexToRemove));
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-black text-black flex items-center gap-2">
                    <ImageIcon className="w-5 h-5" />
                    Portfolio Media
                </h3>
                <span className="text-sm font-medium text-gray-500">
                    {images.length} items
                </span>
            </div>

            {error && (
                <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium flex items-center gap-2">
                    <X className="w-4 h-4" />
                    {error}
                </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {/* Dropzone Tile */}
                <div
                    {...getRootProps()}
                    className={`aspect-square rounded-2xl border-3 border-dashed flex flex-col items-center justify-center p-4 cursor-pointer transition-all duration-200 group
            ${isDragActive
                            ? 'border-purple-500 bg-purple-50 scale-105 shadow-glow-purple'
                            : 'border-gray-200 hover:border-black hover:bg-gray-50'
                        }
            ${activeUploads > 0 ? 'opacity-50 cursor-not-allowed' : ''}
          `}
                >
                    <input {...getInputProps()} />
                    <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                        {activeUploads > 0 ? (
                            <Loader2 className="w-6 h-6 text-purple-600 animate-spin" />
                        ) : (
                            <Plus className="w-6 h-6 text-black" />
                        )}
                    </div>
                    <p className="text-sm font-bold text-black text-center">
                        {isDragActive ? 'Drop here!' : activeUploads > 0 ? 'Uploading...' : 'Add Media'}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">10MB Max</p>
                </div>

                {/* Image Grid */}
                <AnimatePresence mode="popLayout">
                    {images.map((url, index) => (
                        <motion.div
                            layout
                            key={url}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="relative aspect-square rounded-2xl overflow-hidden group border border-gray-200 shadow-sm hover:shadow-lg transition-all"
                        >
                            <img
                                src={url}
                                alt={`Portfolio ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                <button
                                    onClick={(e) => { e.stopPropagation(); removeImage(index); }}
                                    className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 hover:scale-110 transition-all shadow-lg"
                                    title="Remove"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Index Badge */}
                            <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-md text-white text-[10px] font-bold">
                                #{index + 1}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}
