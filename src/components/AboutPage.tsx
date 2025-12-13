import { ArrowRight, Star, Users, Globe } from 'lucide-react';

export function AboutPage() {
    return (
        <div className="pt-20 min-h-screen bg-white">
            {/* Hero Section */}
            <div className="relative bg-black text-white py-24">
                <div className="absolute inset-0 overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80"
                        alt="Film set background"
                        className="w-full h-full object-cover opacity-30"
                    />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 font-montserrat">
                        Reimagining Pakistan's Creative Industry
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        Sungat is the bridge between raw talent and visionary production. We are building the digital infrastructure for the future of Pakistani entertainment.
                    </p>
                </div>
            </div>

            {/* Mission Section */}
            <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        To democratize access to opportunities in the creative arts, fostering a transparent, professional, and thriving ecosystem for talent and productions alike.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-12">
                    <div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
                        <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Star className="w-8 h-8 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Empowering Talent</h3>
                        <p className="text-gray-600">
                            Providing a platform for actors, models, and artists to showcase their work and get discovered based on merit.
                        </p>
                    </div>
                    <div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
                        <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Users className="w-8 h-8 text-purple-600" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Connecting Productions</h3>
                        <p className="text-gray-600">
                            Streamlining the casting and scouting process for production houses, saving time and discovering fresh faces.
                        </p>
                    </div>
                    <div className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
                        <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Globe className="w-8 h-8 text-green-600" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Elevating Standards</h3>
                        <p className="text-gray-600">
                            Setting new benchmarks for professionalism, trust, and quality in the Pakistani media industry.
                        </p>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-gray-900 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-4xl font-bold text-yellow-500 mb-2">500+</div>
                            <div className="text-gray-400">Talent Profiles</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-blue-500 mb-2">50+</div>
                            <div className="text-gray-400">Production Houses</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-green-500 mb-2">100+</div>
                            <div className="text-gray-400">Locations</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-red-500 mb-2">200+</div>
                            <div className="text-gray-400">Successful Castings</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
