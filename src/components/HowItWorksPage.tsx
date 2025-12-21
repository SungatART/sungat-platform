import { UserPlus, Search, Calendar, Star, Camera, CheckCircle } from 'lucide-react';

export function HowItWorksPage() {
    const steps = {
        talent: [
            {
                icon: UserPlus,
                title: 'Create Your Profile',
                description: 'Sign up and build your portfolio. Add photos, videos, and credits to showcase your talent.'
            },
            {
                icon: Search,
                title: 'Find Opportunities',
                description: 'Browse casting calls and creative projects matched to your skills and interests.'
            },
            {
                icon: Calendar,
                title: 'Get Booked',
                description: 'Apply, schedule auditions, and manage your bookings all in one place.'
            }
        ],
        producers: [
            {
                icon: Search,
                title: 'Scout Talent',
                description: 'Use our AI-powered search to find the perfect cast and crew for your production.'
            },
            {
                icon: Calendar,
                title: 'Schedule & Manage',
                description: 'Organize auditions, manage availability, and streamline your production workflow.'
            },
            {
                icon: CheckCircle,
                title: 'Collaborate',
                description: 'Connect directly with talent, share scripts, and finalize contracts efficiently.'
            }
        ]
    };

    return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-16 font-montserrat">
            {/* Header */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
                <h1 className="text-4xl md:text-5xl font-black text-black mb-6">How Sungat Works</h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Whether you're looking for your big break or your next star, we make the process simple and seamless.
                </p>
            </div>

            {/* Talent Section */}
            <section className="mb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                        <div className="p-8 md:p-12">
                            <h2 className="text-3xl font-bold text-black mb-12 text-center">For Talent</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                                {steps.talent.map((step, index) => (
                                    <div key={index} className="flex flex-col items-center text-center">
                                        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                                            <step.icon className="w-8 h-8" />
                                        </div>
                                        <h3 className="text-xl font-bold text-black mb-4">{step.title}</h3>
                                        <p className="text-gray-600 leading-relaxed">{step.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Producer Section */}
            <section>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-black text-white rounded-3xl shadow-xl overflow-hidden">
                        <div className="p-8 md:p-12">
                            <h2 className="text-3xl font-bold text-white mb-12 text-center">For Producers</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                                {steps.producers.map((step, index) => (
                                    <div key={index} className="flex flex-col items-center text-center">
                                        <div className="w-16 h-16 bg-gray-800 text-white rounded-2xl flex items-center justify-center mb-6 border border-gray-700">
                                            <step.icon className="w-8 h-8" />
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
                                        <p className="text-gray-400 leading-relaxed">{step.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
