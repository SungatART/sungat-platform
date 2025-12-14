import { Quote, Award, TrendingUp } from 'lucide-react';

export function SuccessStoriesPage() {
    return (
        <div className="pt-20 min-h-screen bg-white font-montserrat">
            {/* Hero */}
            <div className="bg-gradient-to-br from-black to-gray-900 text-white py-24 px-4">
                <div className="max-w-7xl mx-auto text-center">
                    <span className="inline-block py-1 px-3 rounded-full bg-yellow-500/20 text-yellow-400 text-xs font-bold tracking-widest uppercase mb-6 animate-fade-in">
                        Real Stories
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tight animate-fade-in-up">
                        Made on Sungat.
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed animate-fade-in-up delay-100">
                        From first auditions to blockbuster roles. See how careers are being built and masterpieces created every day.
                    </p>
                </div>
            </div>

            {/* Featured Story */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="bg-black rounded-3xl overflow-hidden shadow-2xl relative">
                    <div className="absolute inset-0">
                        <img
                            src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=2000"
                            alt="Movie Premiere"
                            className="w-full h-full object-cover opacity-60 mix-blend-overlay"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                    </div>
                    <div className="relative z-10 p-8 md:p-16 flex flex-col md:flex-row items-end gap-8">
                        <div className="flex-1">
                            <div className="flex items-center gap-2 text-yellow-500 mb-4 font-bold">
                                <Award className="w-5 h-5" />
                                <span>Featured Success</span>
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
                                "Dastaan-e-Ishq": From Sungat Casting to Silver Screen
                            </h2>
                            <p className="text-lg text-gray-300 mb-8 max-w-xl">
                                How Indus Vision used Sungat's AI scouting to find 80% of their cast, including leading lady Zara Khan who was discovered through an open call.
                            </p>
                            <button className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors">
                                Read Full Story
                            </button>
                        </div>
                        <div className="w-full md:w-1/3 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <div className="text-3xl font-black text-white">45</div>
                                    <div className="text-xs text-gray-300 uppercase tracking-widest">Roles Filled</div>
                                </div>
                                <div>
                                    <div className="text-3xl font-black text-white">2w</div>
                                    <div className="text-xs text-gray-300 uppercase tracking-widest">Time to Cast</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Testimonials Grid */}
            <div className="bg-gray-50 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-black mb-12 text-center">Voices of our Community</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                name: "Ali Rez",
                                role: "Independent Filmmaker",
                                image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100",
                                quote: "I was struggling to find diverse faces for my short film. Sungat connected me with incredible talent from Multan and Faisalabad that I would never have found otherwise."
                            },
                            {
                                name: "Nida Yasir",
                                role: "Aspiring Actress",
                                image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100",
                                quote: "Living in a smaller city, I thought I had to move to Karachi to even get noticed. Sungat brought the auditions to me. I booked my first TVC last month!"
                            },
                            {
                                name: "Hamza Ali",
                                role: "Casting Director, MD Productions",
                                image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100",
                                quote: "The efficiency is unmatched. The ability to filter talent by specific skills and languages saved us weeks of pre-production time."
                            }
                        ].map((story, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300">
                                <Quote className="w-10 h-10 text-gray-200 mb-6" />
                                <p className="text-gray-700 italic mb-6 leading-relaxed">"{story.quote}"</p>
                                <div className="flex items-center gap-4">
                                    <img
                                        src={story.image}
                                        alt={story.name}
                                        className="w-12 h-12 rounded-full object-cover border-2 border-gray-100"
                                    />
                                    <div>
                                        <h4 className="font-bold text-black">{story.name}</h4>
                                        <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">{story.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Impact Stats */}
            <div className="py-20 bg-white">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-16">Making an Impact</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { label: "Matches Made", value: "10k+", icon: TrendingUp },
                            { label: "Talent Verified", value: "2,500", icon: Award },
                            { label: "Cities Reached", value: "14", icon: Quote }, // Placeholder icon
                            { label: "Projects Live", value: "150+", icon: TrendingUp }
                        ].map((stat, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <div className="text-4xl md:text-5xl font-black text-black mb-2">{stat.value}</div>
                                <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    );
}
