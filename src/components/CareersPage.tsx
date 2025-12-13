import { Briefcase, ArrowRight, Zap, Heart, Shield } from 'lucide-react';

export function CareersPage() {
    return (
        <div className="pt-20 min-h-screen bg-white">
            {/* Hero Section */}
            <div className="bg-blue-600 text-white py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 font-montserrat">
                        Join the Sungat Team
                    </h1>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
                        We are looking for passionate individuals to help us revolutionize the creative industry in Pakistan.
                    </p>
                    <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-colors inline-flex items-center gap-2">
                        View Open Positions <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Values Section */}
            <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-center mb-16">Why Work With Us?</h2>
                <div className="grid md:grid-cols-3 gap-10">
                    <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                            <Zap className="w-6 h-6 text-yellow-600" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Fast-Paced Innovation</h3>
                        <p className="text-gray-600">
                            Work on cutting-edge technology and solve real-world problems in a dynamic environment.
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                            <Heart className="w-6 h-6 text-red-600" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Impactful Work</h3>
                        <p className="text-gray-600">
                            Directly contribute to the growth and success of artists and creatives across the country.
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                            <Shield className="w-6 h-6 text-green-600" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Inclusive Culture</h3>
                        <p className="text-gray-600">
                            We value diversity, collaboration, and open communication. Your voice matters here.
                        </p>
                    </div>
                </div>
            </div>

            {/* Openings Section */}
            <div className="bg-gray-50 py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold mb-10 text-center">Open Positions</h2>

                    <div className="space-y-4">
                        {/* Job Card 1 */}
                        <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row justify-between items-center gap-4">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">Senior Full Stack Developer</h3>
                                <p className="text-gray-500">Engineering • Remote / Karachi • Full-time</p>
                            </div>
                            <button className="px-6 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                                Apply Now
                            </button>
                        </div>

                        {/* Job Card 2 */}
                        <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row justify-between items-center gap-4">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">Product Designer (UI/UX)</h3>
                                <p className="text-gray-500">Design • Karachi • Full-time</p>
                            </div>
                            <button className="px-6 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                                Apply Now
                            </button>
                        </div>

                        {/* Job Card 3 */}
                        <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row justify-between items-center gap-4">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">Community Manager</h3>
                                <p className="text-gray-500">Marketing • Remote • Part-time</p>
                            </div>
                            <button className="px-6 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                                Apply Now
                            </button>
                        </div>
                    </div>

                    <div className="text-center mt-10">
                        <p className="text-gray-600">
                            Don't see a role that fits? Email your resume to <span className="text-blue-600 font-medium">careers@sungat.art</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
