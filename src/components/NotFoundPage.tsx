import { Home, Search, ArrowLeft } from 'lucide-react';

interface NotFoundPageProps {
    onGoHome?: () => void;
    onGoBack?: () => void;
    onSearch?: () => void;
}

export function NotFoundPage({ onGoHome, onGoBack, onSearch }: NotFoundPageProps) {
    const handleGoHome = () => {
        if (onGoHome) {
            onGoHome();
        } else {
            window.location.href = '/';
        }
    };

    const handleGoBack = () => {
        if (onGoBack) {
            onGoBack();
        } else {
            window.history.back();
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center p-4">
            <div className="max-w-2xl w-full text-center">
                {/* Large 404 */}
                <div className="mb-8">
                    <h1 className="text-[150px] sm:text-[200px] font-bold text-gray-200 leading-none select-none">
                        404
                    </h1>
                    <div className="-mt-16 sm:-mt-24">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                            Page Not Found
                        </h2>
                        <p className="text-lg text-gray-600 max-w-md mx-auto">
                            Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
                        </p>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                    <button
                        onClick={handleGoHome}
                        className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition-all duration-200 min-w-[200px] justify-center"
                    >
                        <Home className="w-5 h-5" />
                        Go to Homepage
                    </button>

                    <button
                        onClick={handleGoBack}
                        className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-all duration-200 min-w-[200px] justify-center"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Go Back
                    </button>
                </div>

                {/* Search Suggestion */}
                {onSearch && (
                    <div className="bg-white border-2 border-gray-200 rounded-2xl p-6">
                        <p className="text-gray-700 mb-4">
                            Looking for something specific? Try searching:
                        </p>
                        <button
                            onClick={onSearch}
                            className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 rounded-lg font-medium hover:border-black transition-all duration-200 mx-auto"
                        >
                            <Search className="w-5 h-5" />
                            Search Sungat
                        </button>
                    </div>
                )}

                {/* Helpful Links */}
                <div className="mt-12 pt-8 border-t border-gray-200">
                    <p className="text-sm text-gray-600 mb-4">Popular pages:</p>
                    <div className="flex flex-wrap gap-3 justify-center">
                        <a
                            href="/"
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200 transition-colors"
                        >
                            Home
                        </a>
                        <a
                            href="/talent"
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200 transition-colors"
                        >
                            Browse Talent
                        </a>
                        <a
                            href="/opportunities"
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200 transition-colors"
                        >
                            Opportunities
                        </a>
                        <a
                            href="/how-it-works"
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200 transition-colors"
                        >
                            How It Works
                        </a>
                        <a
                            href="/contact"
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200 transition-colors"
                        >
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
