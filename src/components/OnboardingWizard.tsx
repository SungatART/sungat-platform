import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Sparkles,
    User,
    Briefcase,
    Image as ImageIcon,
    ArrowRight,
    ArrowLeft,
    X,
    ShieldCheck,
    Settings,
    Wand2,
    Loader2
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { logger } from '../lib/logger';
import { ProfileBuilderWizard, AnalyzedData } from './ProfileBuilderWizard';
import { PortfolioMediaCenter } from './PortfolioMediaCenter';
import { profileService } from '../services/profileService';

export interface OnboardingStep {
    id: string;
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    optional: boolean;
    estimatedTime: number; // in minutes
}

interface OnboardingWizardProps {
    onComplete: () => void;
    onSkip: () => void;
    userRole: 'talent' | 'producer';
}

const talentSteps: OnboardingStep[] = [
    {
        id: 'welcome',
        title: 'Welcome to Sungat',
        description: 'Your premier platform for professional growth',
        icon: Sparkles,
        optional: false,
        estimatedTime: 1,
    },
    {
        id: 'profile-basics',
        title: 'Basic Info',
        description: 'Set up your professional identity',
        icon: User,
        optional: false,
        estimatedTime: 3,
    },
    {
        id: 'ai-assistant',
        title: 'AI Assistant',
        description: 'Auto-generate your profile',
        icon: Wand2,
        optional: true,
        estimatedTime: 2,
    },
    {
        id: 'portfolio',
        title: 'Portfolio',
        description: 'Showcase your best work',
        icon: ImageIcon,
        optional: false,
        estimatedTime: 5,
    },
    {
        id: 'preferences',
        title: 'Preferences',
        description: 'Customize your experience',
        icon: Briefcase,
        optional: true,
        estimatedTime: 2,
    },
];

const producerSteps: OnboardingStep[] = [
    {
        id: 'welcome',
        title: 'Welcome to Sungat',
        description: 'Find the best talent for your projects',
        icon: Sparkles,
        optional: false,
        estimatedTime: 1,
    },
    {
        id: 'company-info',
        title: 'Company Info',
        description: 'Register your production house',
        icon: Briefcase,
        optional: false,
        estimatedTime: 3,
    },
    {
        id: 'first-project',
        title: 'Create Project',
        description: 'Post your first casting call',
        icon: ImageIcon,
        optional: true,
        estimatedTime: 5,
    },
];

export function OnboardingWizard({ onComplete, onSkip, userRole }: OnboardingWizardProps) {
    const { user, profile } = useAuth();
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [completedSteps, setCompletedSteps] = useState<string[]>([]);
    const [showAIWizard, setShowAIWizard] = useState(false);
    const [showBrowsingOption, setShowBrowsingOption] = useState(true);

    // Profile State
    const [fullName, setFullName] = useState(profile?.full_name || '');
    const [companyName, setCompanyName] = useState('');
    const [bio, setBio] = useState(profile?.bio || '');
    const [portfolioImages, setPortfolioImages] = useState<string[]>([]);
    const [isSaving, setIsSaving] = useState(false);

    const steps = userRole === 'talent' ? talentSteps : producerSteps;
    const currentStep = steps[currentStepIndex];
    const progress = ((currentStepIndex + 1) / steps.length) * 100;

    useEffect(() => {
        logger.info('Onboarding started', { userRole, userId: user?.id }, 'Onboarding');
    }, [user?.id, userRole]);

    const handleNext = async () => {
        if (currentStep.id === 'profile-basics') {
            await saveProfileBasics();
        }

        if (currentStep.id === 'portfolio') {
            await savePortfolio();
        }

        if (currentStep.id === 'company-info') {
            await saveCompanyInfo();
        }

        if (currentStepIndex < steps.length - 1) {
            if (!completedSteps.includes(currentStep.id)) {
                setCompletedSteps(prev => [...prev, currentStep.id]);
            }
            setCurrentStepIndex(prev => prev + 1);
            logger.debug('Onboarding step completed', { step: currentStep.id }, 'Onboarding');
        } else {
            handleComplete();
        }
    };

    const saveProfileBasics = async () => {
        if (!user) return;
        setIsSaving(true);
        try {
            await profileService.updateProfile(user.id, {
                full_name: fullName,
                bio: bio
            });
        } catch (error) {
            logger.error('Failed to save profile basics', error, 'Onboarding');
        } finally {
            setIsSaving(false);
        }
    };

    const savePortfolio = async () => {
        if (!user) return;
        setIsSaving(true);
        try {
            await profileService.updatePortfolio(user.id, portfolioImages);
        } catch (error) {
            logger.error('Failed to save portfolio', error, 'Onboarding');
        } finally {
            setIsSaving(false);
        }
    };

    const saveCompanyInfo = async () => {
        if (!user) return;
        setIsSaving(true);
        try {
            await profileService.updateProfile(user.id, {
                full_name: fullName,
                bio: bio
            });
        } catch (error) {
            logger.error('Failed to save company info', error, 'Onboarding');
        } finally {
            setIsSaving(false);
        }
    };

    const handleAIComplete = (data: AnalyzedData) => {
        if (data.bio) setBio(data.bio);
        setShowAIWizard(false);
        handleNext();
    };

    const handleBack = () => {
        if (currentStepIndex > 0) {
            setCurrentStepIndex(prev => prev - 1);
        }
    };

    const handleSkipStep = () => {
        if (currentStep.optional) {
            handleNext();
        }
    };

    const handleComplete = () => {
        logger.info('Onboarding completed', {
            completedSteps: completedSteps.length,
            totalSteps: steps.length
        }, 'Onboarding');
        onComplete();
    };

    const handleSkipAll = () => {
        logger.info('Onboarding skipped', {
            currentStep: currentStepIndex,
            totalSteps: steps.length
        }, 'Onboarding');
        onSkip();
    };

    const handleJustBrowsing = () => {
        logger.info('User chose to browse without full profile', {}, 'Onboarding');
        onSkip();
    };

    const renderStepContent = (stepId: string) => {
        switch (stepId) {
            case 'welcome':
                return (
                    <div className="text-center py-6 space-y-6">
                        <div className="flex justify-center">
                            <div className="w-20 h-20 bg-brand-gold/10 rounded-full flex items-center justify-center mb-4">
                                <Sparkles className="w-10 h-10 text-brand-gold" />
                            </div>
                        </div>
                        <p className="text-gray-600 text-lg leading-relaxed max-w-lg mx-auto">
                            {userRole === 'talent'
                                ? "Join Pakistan's premier talent platform. Showcase your skills and connect with top productions."
                                : "The creative pulse of Pakistan. Access thousands of verified professionals to scale your production."}
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-8">
                            <div className="p-4 bg-gray-50 rounded-2xl">
                                <div className="text-2xl font-bold text-gray-900 mb-1">10K+</div>
                                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">Active Talent</div>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-2xl">
                                <div className="text-2xl font-bold text-gray-900 mb-1">500+</div>
                                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">Productions</div>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-2xl col-span-2 sm:col-span-1">
                                <div className="text-2xl font-bold text-gray-900 mb-1">95%</div>
                                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">Match Rate</div>
                            </div>
                        </div>
                    </div>
                );

            case 'profile-basics':
            case 'company-info':
                return (
                    <div className="space-y-6 py-2">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700">
                                    {currentStep.id === 'company-info' ? 'Company Name' : 'Full Name'}
                                </label>
                                <input
                                    type="text"
                                    value={currentStep.id === 'company-info' ? companyName : fullName}
                                    onChange={(e) => currentStep.id === 'company-info' ? setCompanyName(e.target.value) : setFullName(e.target.value)}
                                    className="input-modern"
                                    placeholder={currentStep.id === 'company-info' ? "Enter production house name" : "Enter your professional name"}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700">
                                    {currentStep.id === 'company-info' ? 'Description' : 'Bio'}
                                </label>
                                <textarea
                                    value={bio}
                                    onChange={(e) => setBio(e.target.value)}
                                    className="input-modern h-32 resize-none"
                                    placeholder={currentStep.id === 'company-info' ? "Describe your company and services..." : "Tell us about your experience and passion..."}
                                />
                            </div>
                            <div className="flex items-center gap-3 p-4 bg-blue-50 text-blue-700 rounded-xl border border-blue-100">
                                <ShieldCheck className="w-5 h-5" />
                                <span className="text-sm font-medium">Verified profiles receive priority listing.</span>
                            </div>
                        </div>
                    </div>
                );

            case 'ai-assistant':
                return (
                    <div className="space-y-8 text-center py-8">
                        <div className="inline-flex w-20 h-20 bg-brand-gold/10 rounded-full items-center justify-center p-4">
                            <Wand2 className="w-10 h-10 text-brand-gold" />
                        </div>
                        <div className="space-y-2">
                            <h4 className="text-2xl font-bold text-gray-900">AI Profile Assistant</h4>
                            <p className="text-gray-500 max-w-sm mx-auto text-sm leading-relaxed">
                                Let our AI generate a professional profile from your existing resume in seconds.
                            </p>
                        </div>
                        <button
                            onClick={() => setShowAIWizard(true)}
                            className="btn-primary w-full max-w-xs mx-auto"
                        >
                            Start AI Assistant
                        </button>
                    </div>
                );

            case 'portfolio':
                return (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="text-xl font-bold text-gray-900">Portfolio</h4>
                                <p className="text-sm text-gray-500">Upload your best work (Max 10MB)</p>
                            </div>
                        </div>
                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                            <PortfolioMediaCenter
                                images={portfolioImages}
                                onImagesChange={setPortfolioImages}
                            />
                        </div>
                    </div>
                );

            case 'first-project':
                return (
                    <div className="space-y-8 text-center py-8">
                        <div className="inline-flex w-20 h-20 bg-brand-gold/10 rounded-full items-center justify-center">
                            <Briefcase className="w-10 h-10 text-brand-gold" />
                        </div>
                        <div className="space-y-2">
                            <h4 className="text-2xl font-bold text-gray-900">Start Recruiting</h4>
                            <p className="text-gray-500 max-w-sm mx-auto text-sm leading-relaxed">
                                Create your first casting call to reach our global talent network.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-6 mt-6">
                            <div className="p-6 bg-white border border-gray-200 rounded-xl text-left hover:border-brand-gold hover:shadow-lg transition-all cursor-pointer group">
                                <User className="w-8 h-8 text-gray-400 mb-3 group-hover:text-brand-gold transition-colors" />
                                <div className="text-lg font-bold text-gray-900">Find Talent</div>
                                <div className="text-sm text-gray-500">Actors / Models</div>
                            </div>
                            <div className="p-6 bg-white border border-gray-200 rounded-xl text-left hover:border-brand-gold hover:shadow-lg transition-all cursor-pointer group">
                                <ImageIcon className="w-8 h-8 text-gray-400 mb-3 group-hover:text-brand-gold transition-colors" />
                                <div className="text-lg font-bold text-gray-900">Scout Locations</div>
                                <div className="text-sm text-gray-500">Find Sets</div>
                            </div>
                        </div>
                    </div>
                );

            case 'preferences':
                return (
                    <div className="space-y-6 py-4">
                        <div className="grid grid-cols-1 gap-4">
                            <div className="p-4 bg-white border border-gray-200 rounded-xl flex items-center justify-between hover:border-brand-gold transition-colors cursor-pointer">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600">
                                        <ShieldCheck className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">Identity Verification</p>
                                        <p className="text-xs text-gray-500">Connect CNIC / Passport for verified status</p>
                                    </div>
                                </div>
                                <ArrowRight className="w-5 h-5 text-gray-400" />
                            </div>
                            <div className="p-4 bg-white border border-gray-200 rounded-xl flex items-center justify-between hover:border-brand-gold transition-colors cursor-pointer">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600">
                                        <Settings className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">Notifications</p>
                                        <p className="text-xs text-gray-500">WhatsApp & Email alerts</p>
                                    </div>
                                </div>
                                <input type="checkbox" defaultChecked className="w-5 h-5 text-brand-gold rounded focus:ring-brand-gold cursor-pointer" />
                            </div>
                        </div>
                    </div>
                );

            default:
                return <div className="text-center py-12 text-gray-500">Ready to start.</div>;
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <AnimatePresence>
                {showAIWizard && (
                    <ProfileBuilderWizard
                        onComplete={handleAIComplete}
                        onClose={() => setShowAIWizard(false)}
                        initialCategory={profile?.role === 'talent' ? 'Actor' : undefined}
                    />
                )}
            </AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl relative"
            >
                {/* Header */}
                <div className="relative p-8 border-b border-gray-100 bg-white">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-brand-gold rounded-xl flex items-center justify-center shadow-lg shadow-brand-gold/20">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900">Welcome Setup</h2>
                                <p className="text-sm font-medium text-gray-500">
                                    Step {currentStepIndex + 1} of {steps.length}
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={handleSkipAll}
                            className="p-2 text-gray-400 hover:text-gray-900 transition-colors rounded-full hover:bg-gray-100"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Progress Bar */}
                    <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.5 }}
                            className="absolute inset-y-0 left-0 bg-brand-gold rounded-full"
                        />
                    </div>
                </div>

                {/* Content */}
                <div className="p-8 min-h-[400px] bg-gray-50/50">
                    {showBrowsingOption && currentStepIndex === 0 && currentStep.id === 'welcome' ? (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-6"
                        >
                            <div className="text-center py-8">
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                    Get Started
                                </h3>
                                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                                    Create your profile to unlock all features, or start browsing right away
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                                    <button
                                        onClick={() => setShowBrowsingOption(false)}
                                        className="px-8 py-6 bg-brand-gold text-black rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-brand-gold/90 transition-all shadow-lg"
                                    >
                                        Create Profile
                                    </button>
                                    <button
                                        onClick={handleJustBrowsing}
                                        className="px-8 py-6 bg-white border-2 border-gray-200 text-gray-700 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-gray-50 transition-all"
                                    >
                                        Just Browsing
                                    </button>
                                </div>
                                <p className="text-xs text-gray-500 mt-6">
                                    You can complete your profile anytime from settings
                                </p>
                            </div>
                        </motion.div>
                    ) : (
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentStep.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-6"
                            >
                                {/* Step Title Section */}
                                <div className="flex items-start gap-6">
                                    <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center flex-shrink-0 border border-gray-100">
                                        <currentStep.icon className="w-8 h-8 text-gray-900" />
                                    </div>
                                    <div className="flex-1 pt-2">
                                        <h3 className="text-2xl font-bold text-gray-900 mb-1">
                                            {currentStep.title}
                                        </h3>
                                        <p className="text-gray-500 text-lg">
                                            {currentStep.description}
                                        </p>
                                        <div className="mt-4 flex items-center gap-3">
                                            <div className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full">
                                                {currentStep.estimatedTime} MIN
                                            </div>
                                            {currentStep.optional && (
                                                <div className="px-3 py-1 bg-brand-gold/10 text-brand-gold text-xs font-semibold rounded-full">
                                                    Optional
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Main Content Area */}
                                <div className="mt-8 ml-22">
                                    {renderStepContent(currentStep.id)}
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-gray-100 bg-white">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={handleBack}
                            disabled={currentStepIndex === 0 || isSaving}
                            className="px-6 py-3 text-gray-600 hover:bg-gray-50 rounded-xl font-semibold transition-all disabled:opacity-50 flex items-center gap-2"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back
                        </button>

                        <div className="flex items-center gap-4">
                            {currentStep.optional && (
                                <button
                                    onClick={handleSkipStep}
                                    disabled={isSaving}
                                    className="text-gray-500 hover:text-gray-900 font-medium text-sm px-4"
                                >
                                    Skip Step
                                </button>
                            )}
                            <button
                                onClick={handleNext}
                                disabled={isSaving}
                                className="btn-primary min-w-[140px]"
                            >
                                {isSaving ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        <span>Saving...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>{currentStepIndex === steps.length - 1 ? 'Finish' : 'Next Step'}</span>
                                        <ArrowRight className="w-5 h-5" />
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
