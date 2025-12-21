import { Star, Quote, ArrowRight } from 'lucide-react';

export function SuccessStoriesPage() {
    const stories = [
        {
            name: "Ali Raza",
            role: "Actor",
            image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400",
            quote: "Sungat changed my life. I went from auditioning in my living room to landing a lead role in a major web series within a month.",
            project: "Web Series 'Umeed'",
            year: "2024"
        },
        {
            name: "Sarah Khan",
            role: "Director of Photography",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
            quote: "Finding consistent work was always a struggle until I joined Sungat. Now, producers find me, and my schedule is booked months in advance.",
            project: "TV Commercial Campaign",
            year: "2024"
        },
        {
            name: "Nida Yasir",
            role: "Art Director",
            image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
            quote: "The collaboration tools on Sungat are a game-changer. Being able to share mood boards and get instant feedback made the pre-production process effortless.",
            project: "Feature Film 'Raat'",
            year: "2023"
        }
    ];

    return (
        <div className="min-h-screen bg-white pt-24 pb-16 font-montserrat">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block">Real Stories, Real Success</span>
                    <h1 className="text-4xl md:text-6xl font-black text-black mb-6">Made on Sungat</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Discover how artists and creators are using Sungat to turn their dreams into reality.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {stories.map((story, index) => (
                        <div key={index} className="group relative">
                            <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-6 relative">
                                <img
                                    src={story.image}
                                    alt={story.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80"></div>
                                <div className="absolute bottom-6 left-6 text-white">
                                    <div className="font-bold text-xl mb-1">{story.name}</div>
                                    <div className="text-gray-300 text-sm">{story.role}</div>
                                </div>
                            </div>

                            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 relative -mt-12 mx-4 shadow-lg z-10">
                                <Quote className="w-8 h-8 text-blue-500 mb-4 opacity-50" />
                                <p className="text-gray-700 italic mb-6 leading-relaxed">"{story.quote}"</p>
                                <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                                    <div>
                                        <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Featured Credit</div>
                                        <div className="font-bold text-black">{story.project}</div>
                                    </div>
                                    <div className="text-gray-400 font-medium">{story.year}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Integration Banner */}
                <div className="mt-24 bg-black text-white rounded-3xl p-12 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?auto=format&fit=crop&q=80')] opacity-20 bg-cover bg-center mix-blend-overlay"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-black mb-6">Write Your Own Success Story</h2>
                        <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-100 transition-colors inline-flex items-center gap-2">
                            Join Sungat Today <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
