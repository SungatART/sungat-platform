
import { useState } from 'react';
import { X, Instagram, Facebook, Linkedin, Heart, MessageCircle, Share2, ThumbsUp, Globe } from 'lucide-react';
import { mockTalents, mockLocations, mockProductions } from '../data/mockData';

interface SocialHubModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SocialHubModal({ isOpen, onClose }: SocialHubModalProps) {
    const [activeTab, setActiveTab] = useState<'instagram' | 'facebook' | 'linkedin'>('instagram');

    // ... imports

    if (!isOpen) return null;

    // Use authentic mock images for the feed
    const feedImages = [
        ...mockLocations.map(l => l.images[0]),
        ...mockTalents.map(t => t.portfolio_images[0]),
        ...mockProductions.map(p => p.logo_url || p.images[0]),
        'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&q=80&w=800', // Khaplu
        'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&q=80&w=800', // Studio
        'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800'  // Musician
    ].filter(Boolean).slice(0, 12);

    const BrandLogo = () => (
        <div className="w-full h-full bg-black flex flex-col items-center justify-center text-white">
            <span className="font-black text-2xl md:text-4xl tracking-tighter leading-none">S</span>
        </div>
    );

    const BrandLogoSmall = () => (
        <div className="w-full h-full bg-black flex flex-col items-center justify-center text-white">
            <span className="font-black text-lg tracking-tighter leading-none">S</span>
        </div>
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4 bg-black/90 backdrop-blur-md animate-fade-in group text-sans">
            <div
                className="bg-white w-full h-full md:h-auto md:max-h-[90vh] md:max-w-5xl md:rounded-3xl overflow-hidden flex flex-col shadow-2xl transition-all font-montserrat"
            >

                {/* Header */}
                <div className="flex items-center justify-between p-4 md:p-6 border-b border-gray-100 bg-white z-10 sticky top-0">
                    <div className="flex items-center space-x-3">
                        <div className="flex flex-col leading-none select-none">
                            <span className="text-xl font-black tracking-tighter text-black">SUNGAT</span>
                            <span className="text-[8px] font-light tracking-[0.4em] text-gray-500 text-right mr-0.5">SOCIAL</span>
                        </div>
                        <div className="h-6 w-px bg-gray-200 mx-2 hidden sm:block"></div>
                        <span className="text-xs sm:text-sm font-medium text-gray-400 uppercase tracking-widest hidden sm:block">Community Hub</span>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-black hover:text-white rounded-full transition-all duration-300 transform hover:rotate-90"
                        aria-label="Close modal"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Tabs - Mobile Scrollable */}
                <div className="flex border-b border-gray-100 overflow-x-auto scrollbar-hide shrink-0">
                    <button
                        onClick={() => setActiveTab('instagram')}
                        className={`flex-1 min-w-[120px] py-4 flex items-center justify-center space-x-2 transition-all duration-300 uppercase tracking-widest text-xs font-bold ${activeTab === 'instagram'
                            ? 'border-b-2 border-black text-black bg-gray-50'
                            : 'text-gray-400 hover:text-black hover:bg-gray-50'
                            }`}
                    >
                        <Instagram className="w-4 h-4" />
                        <span>Instagram</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('facebook')}
                        className={`flex-1 min-w-[120px] py-4 flex items-center justify-center space-x-2 transition-all duration-300 uppercase tracking-widest text-xs font-bold ${activeTab === 'facebook'
                            ? 'border-b-2 border-black text-black bg-gray-50'
                            : 'text-gray-400 hover:text-black hover:bg-gray-50'
                            }`}
                    >
                        <Facebook className="w-4 h-4" />
                        <span>Facebook</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('linkedin')}
                        className={`flex-1 min-w-[120px] py-4 flex items-center justify-center space-x-2 transition-all duration-300 uppercase tracking-widest text-xs font-bold ${activeTab === 'linkedin'
                            ? 'border-b-2 border-black text-black bg-gray-50'
                            : 'text-gray-400 hover:text-black hover:bg-gray-50'
                            }`}
                    >
                        <Linkedin className="w-4 h-4" />
                        <span>LinkedIn</span>
                    </button>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto bg-gray-50 custom-scrollbar">

                    {/* Instagram Content */}
                    {activeTab === 'instagram' && (
                        <div className="space-y-1">
                            {/* Insta Header */}
                            <div className="bg-white p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-8 mb-1">
                                <div className="relative group cursor-pointer">
                                    <div className="w-20 h-20 md:w-32 md:h-32 rounded-full p-[3px] bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600">
                                        <div className="w-full h-full rounded-full bg-white p-[2px] overflow-hidden">
                                            <BrandLogo />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex-1 text-center md:text-left">
                                    <div className="flex flex-col md:flex-row items-center md:space-x-4 mb-4">
                                        <h2 className="text-2xl font-light text-black">sungat.art</h2>
                                        <div className="flex space-x-2 mt-2 md:mt-0">
                                            <a
                                                href="https://www.instagram.com/sungat.art"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-6 py-1.5 bg-black text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition-colors"
                                            >
                                                Follow
                                            </a>
                                            <button className="px-4 py-1.5 border border-gray-300 text-black text-sm font-semibold rounded-lg hover:bg-gray-50">
                                                Message
                                            </button>
                                        </div>
                                    </div>

                                    <div className="flex justify-center md:justify-start space-x-8 mb-4 text-sm">
                                        <span><span className="font-bold">1,250</span> posts</span>
                                        <span><span className="font-bold">45.2k</span> followers</span>
                                        <span><span className="font-bold">380</span> following</span>
                                    </div>

                                    <div className="text-sm leading-relaxed max-w-md mx-auto md:mx-0">
                                        <p className="font-bold">SUNGAT</p>
                                        <p>Connecting Pakistan's Professional Talent & Media Heritage.</p>
                                        <p>Actors • Models • Productions • Locations</p>
                                        <p className="text-blue-900 font-medium">www.sungat.art</p>
                                    </div>
                                </div>
                            </div>

                            {/* Insta Grid */}
                            <div className="grid grid-cols-3 gap-0.5 md:gap-1">
                                {feedImages.map((img, idx) => (
                                    <div key={idx} className="aspect-square relative group overflow-hidden bg-gray-200 cursor-pointer">
                                        <img
                                            src={img}
                                            alt="Post"
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-6 text-white backdrop-blur-[2px]">
                                            <div className="flex items-center">
                                                <Heart className="w-6 h-6 fill-white mr-2" />
                                                <span className="font-bold">{Math.floor(Math.random() * 500) + 150}</span>
                                            </div>
                                            <div className="flex items-center">
                                                <MessageCircle className="w-6 h-6 fill-white mr-2" />
                                                <span className="font-bold">{Math.floor(Math.random() * 50)}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Facebook Content */}
                    {activeTab === 'facebook' && (
                        <div className="max-w-2xl mx-auto py-8 px-4 space-y-6">
                            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
                                <div className="h-40 md:h-52 bg-gray-800 relative">
                                    <img
                                        src="https://images.unsplash.com/photo-1574267432553-4b4628081c31?auto=format&fit=crop&q=60&w=1200"
                                        className="w-full h-full object-cover opacity-60"
                                        alt="Cover"
                                    />
                                </div>
                                <div className="px-6 pb-6 relative">
                                    <div className="flex flex-col md:flex-row justify-between items-end -mt-12 md:-mt-10 mb-4">
                                        <div className="w-32 h-32 rounded-full border-4 border-white bg-white shadow-md overflow-hidden z-10 mx-auto md:mx-0">
                                            <BrandLogo />
                                        </div>
                                        <div className="mt-4 md:mt-0 w-full md:w-auto flex justify-center">
                                            <a
                                                href="https://www.facebook.com/sungat.art"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-6 py-2.5 bg-[#1877F2] text-white rounded-lg font-bold hover:bg-blue-700 transition-colors flex items-center space-x-2 shadow-sm"
                                            >
                                                <ThumbsUp className="w-4 h-4" />
                                                <span>Like Page</span>
                                            </a>
                                        </div>
                                    </div>
                                    <div className="text-center md:text-left">
                                        <h3 className="text-2xl font-bold text-gray-900">Sungat Art</h3>
                                        <p className="text-gray-500 mb-2">@sungat.art • Art & Entertainment</p>
                                        <div className="flex items-center justify-center md:justify-start text-sm text-gray-500 space-x-4">
                                            <span className="flex items-center"><Globe className="w-4 h-4 mr-1" /> www.sungat.art</span>
                                            <span>• 25K likes</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Mock Post */}
                            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                                <div className="flex items-center space-x-3 mb-4">
                                    <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden ring-1 ring-gray-100">
                                        <BrandLogoSmall />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm text-gray-900">Sungat Art</p>
                                        <p className="text-xs text-gray-500 flex items-center">
                                            2 hours ago • <Globe className="w-3 h-3 ml-1" />
                                        </p>
                                    </div>
                                </div>
                                <p className="text-gray-800 mb-4 text-sm leading-relaxed">
                                    Discover the hidden gems of Pakistan's north! 🏔️ Our latest location scouting report is now live. Check out these breathtaking production-ready spots in Skardu. #Sungat #FilmingInPakistan #Locations
                                </p>
                                <div className="rounded-lg overflow-hidden mb-4 border border-gray-100">
                                    <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800" className="w-full h-64 object-cover" alt="Post content" />
                                </div>
                                <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-gray-500 text-sm font-medium px-2">
                                    <button className="flex items-center space-x-2 hover:bg-gray-50 px-4 py-2 rounded-lg transition-colors"><ThumbsUp className="w-4 h-4" /> <span>Like</span></button>
                                    <button className="flex items-center space-x-2 hover:bg-gray-50 px-4 py-2 rounded-lg transition-colors"><MessageCircle className="w-4 h-4" /> <span>Comment</span></button>
                                    <button className="flex items-center space-x-2 hover:bg-gray-50 px-4 py-2 rounded-lg transition-colors"><Share2 className="w-4 h-4" /> <span>Share</span></button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* LinkedIn Content */}
                    {activeTab === 'linkedin' && (
                        <div className="max-w-2xl mx-auto py-8 px-4 space-y-4">
                            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div className="flex items-center space-x-4">
                                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                                        <BrandLogo />
                                    </div>
                                    <div className="text-center sm:text-left">
                                        <h3 className="font-bold text-lg text-gray-900">Sungat</h3>
                                        <p className="text-gray-500 text-xs uppercase tracking-wide">Entertainment • Karachi, PK</p>
                                        <p className="text-gray-500 text-xs mt-0.5">2,453 followers</p>
                                    </div>
                                </div>
                                <a
                                    href="https://www.linkedin.com/company/sungat/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-6 py-1.5 border border-[#0A66C2] text-[#0A66C2] rounded-full font-semibold hover:bg-blue-50 transition-colors text-sm"
                                >
                                    + Follow
                                </a>
                            </div>

                            {/* Mock Job Post */}
                            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                                <div className="flex items-center space-x-3 mb-3">
                                    <div className="w-12 h-12 rounded-sm overflow-hidden flex-shrink-0">
                                        <BrandLogoSmall />
                                    </div>
                                    <div>
                                        <div className="flex items-center space-x-1">
                                            <p className="font-semibold text-sm text-gray-900">Sungat</p>
                                            <span className="text-gray-400">• 1st</span>
                                        </div>
                                        <p className="text-xs text-gray-500">2,453 followers</p>
                                        <p className="text-xs text-gray-400 flex items-center">1d • <Globe className="w-3 h-3 ml-1" /></p>
                                    </div>
                                </div>
                                <p className="text-gray-800 mb-4 text-sm leading-relaxed">
                                    We are thrilled to announce our partnership with <span className="text-[#0A66C2] font-medium hover:underline cursor-pointer">The Crew Films</span>! 🎬 Bringing world-class production capabilities to your fingertips. This strategic alliance marks a new chapter for Pakistan's media industry.
                                    <br /><br />
                                    #Media #Production #Partnership #Pakistan #Sungat
                                </p>
                                <div className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 mb-4">
                                    <img src="https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&q=80&w=800" className="w-full h-48 object-cover" alt="Partnership announcement" />
                                    <div className="p-4 bg-gray-100">
                                        <h4 className="font-semibold text-gray-900 text-sm">Strategic Partnership Announcement</h4>
                                        <p className="text-xs text-gray-500 mt-1">sungat.art • 5 min read</p>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-gray-500 text-sm px-2">
                                    <button className="flex flex-col sm:flex-row items-center space-x-1 p-2 hover:bg-gray-100 rounded"><ThumbsUp className="w-5 h-5" /> <span className="text-xs sm:text-sm">Like</span></button>
                                    <button className="flex flex-col sm:flex-row items-center space-x-1 p-2 hover:bg-gray-100 rounded"><MessageCircle className="w-5 h-5" /> <span className="text-xs sm:text-sm">Comment</span></button>
                                    <button className="flex flex-col sm:flex-row items-center space-x-1 p-2 hover:bg-gray-100 rounded"><Share2 className="w-5 h-5" /> <span className="text-xs sm:text-sm">Repost</span></button>
                                    <button className="flex flex-col sm:flex-row items-center space-x-1 p-2 hover:bg-gray-100 rounded"><X className="w-5 h-5 rotate-45" /> <span className="text-xs sm:text-sm">Send</span></button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
