import { UserPlus, Search, Calendar, Camera, Briefcase, Star, MessageCircle, CheckCircle } from 'lucide-react';

export function HowItWorksPage() {
    return (
        <div className="pt-20 min-h-screen bg-white font-montserrat">
            {/* Hero Section */}
            <div className="relative bg-black text-white py-24 overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1598899134739-9609c1379c55?auto=format&fit=crop&q=80&w=1920"
                        alt="Production set"
                        className="w-full h-full object-cover opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black"></div>
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
                    <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
                        Your Journey Starts Here
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light">
                        Whether you're looking for your big break or scouting the perfect team, Sungat makes the process seamless, professional, and transparent.
                    </p>
                </div>
            </div>

            {/* User Journeys */}
            <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* For Talent */}
                <div className="mb-24">
                    <div className="flex flex-col md:flex-row items-center gap-4 mb-12">
                        <div className="bg-yellow-100 p-4 rounded-full">
                            <Star className="w-8 h-8 text-yellow-600" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900">For Talent</h2>
                            <p className="text-gray-600">Actors, Models, Voice Artists, Crew</p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-4 gap-8 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-12 left-0 right-0 h-1 bg-gray-100 -z-10 bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

                        {[
                            {
                                icon: UserPlus,
                                title: "Create Your Profile",
                                desc: "Build a professional portfolio with photos, showreels, stats, and biography. Get verified for free."
                            },
                            {
                                icon: Search,
                                title: "Find Opportunities",
                                desc: "Browse casting calls and jobs matching your skills. Use smart filters to find the perfect role."
                            },
                            {
                                icon: Calendar,
                                title: "Get Auditioned",
                                desc: "receive audition invites directly. Manage your schedule and get reminders for casting calls."
                            },
                            {
                                icon: Camera,
                                title: "You're Booked!",
                                desc: "Collaborate with producers, sign contracts, and manage your payments all in one place."
                            }
                        ].map((step, i) => (
                            <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 relative group">
                                <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center mb-6 text-xl font-bold shadow-lg group-hover:scale-110 transition-transform">
                                    {i + 1}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* For Producers */}
                <div>
                    <div className="flex flex-col md:flex-row items-center gap-4 mb-12">
                        <div className="bg-blue-100 p-4 rounded-full">
                            <Briefcase className="w-8 h-8 text-blue-600" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900">For Producers</h2>
                            <p className="text-gray-600">Production Houses, Casting Directors, Agencies</p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            {
                                icon: UserPlus,
                                title: "Post a Project",
                                desc: "Create detailed casting calls for roles, crew requirements, or location needs."
                            },
                            {
                                icon: Search,
                                title: "AI Scouting",
                                desc: "Let our AI match your requirements with the best talent in our verified database."
                            },
                            {
                                icon: MessageCircle,
                                title: "Shortlist & Contact",
                                desc: "Review applications, watch auditions, and message talent directly through the platform."
                            },
                            {
                                icon: CheckCircle,
                                title: "Manage Production",
                                desc: "Schedule auditions, manage call sheets, and handle bookings seamlessly." // Corrected typo
                            }
                        ].map((step, i) => (
                            <div key={i} className="bg-gray-50 p-6 rounded-2xl border border-gray-200 hover:border-black transition-colors relative">
                                <div className="absolute top-6 right-6 text-gray-200 font-black text-6xl opacity-50 z-0">
                                    {i + 1}
                                </div>
                                <div className="relative z-10">
                                    <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mb-6">
                                        <step.icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* CTA */}
            <div className="bg-black text-white py-20 px-4">
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h2 className="text-4xl font-bold">Ready to make magic happen?</h2>
                    <p className="text-xl text-gray-400">Join the fastest growing community of Pakistani creatives today.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors">
                            Join as Talent
                        </button>
                        <button className="px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-colors">
                            I'm a Producer
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
