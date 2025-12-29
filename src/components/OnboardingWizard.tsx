/**
 * Onboarding Wizard Component
 * Interactive multi-step onboarding experience for new users
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Sparkles,
    User,
    Briefcase,
    Image as ImageIcon,
    CheckCircle,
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
import { ProfileBuilderWizard } from './ProfileBuilderWizard';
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
        description: 'Your journey to success starts here',
        icon: Sparkles,
        optional: false,
        estimatedTime: 1,
    },
    {
        id: 'profile-basics',
        title: 'Create Your Profile',
        description: 'Tell us about yourself',
        icon: User,
        optional: false,
        estimatedTime: 3,
    },
    {
        id: 'ai-assistant',
        title: 'AI Profile Builder',
        description: 'Let AI help build your profile',
        icon: Sparkles,
        optional: true,
        estimatedTime: 2,
    },
    {
        id: 'portfolio',
        title: 'Add Your Work',
        description: 'Showcase your best projects',
        icon: ImageIcon,
        optional: false,
        estimatedTime: 5,
    },
    {
        id: 'preferences',
        title: 'Set Your Preferences',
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
        description: 'Find the perfect talent for your projects',
        icon: Sparkles,
        optional: false,
        estimatedTime: 1,
    },
    {
        id: 'company-info',
        title: 'Company Information',
        description: 'Tell us about your production house',
        icon: Briefcase,
        optional: false,
        estimatedTime: 3,
    },
    {
        id: 'first-project',
        title: 'Post Your First Opportunity',
        description: 'Start finding talent',
        icon: ImageIcon,
        optional: true,
        estimatedTime: 5,
    },
];

export function OnboardingWizard({ onComplete, onSkip, userRole }: OnboardingWizardProps) {
    const { user, profile } = useAuth();
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());
    const [showTutorial, setShowTutorial] = useState(true);
    const [showAIWizard, setShowAIWizard] = useState(false);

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
        // Save data if we're on a step that provides it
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
            setCompletedSteps(prev => new Set([...prev, currentStep.id]));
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
            // Update profile basics first
            await profileService.updateProfile(user.id, {
                full_name: fullName,
                bio: bio
            });
            // Ideally we would save specific company fields to a production_houses table
            // referencing user.id. For now, we'll store basic info in the profile.
            // In a real implementation, call a service to create/update production_house record.
        } catch (error) {
            logger.error('Failed to save company info', error, 'Onboarding');
        } finally {
            setIsSaving(false);
        }
    };

    const handleAIComplete = (data: { bio?: string }) => {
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
            completedSteps: completedSteps.size,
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

    const renderStepContent = (stepId: string) => {
        switch (stepId) {
            case 'welcome':
                return (
                    <div className="space-y-6 text-center py-4">
                        <div className="flex justify-center">
                            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-green-500/20 to-emerald-600/20 flex items-center justify-center border border-green-500/30">
                                <Sparkles className="w-12 h-12 text-green-400" />
                            </div>
                        </div>
                        <p className="text-gray-300 text-lg leading-relaxed">
                            {userRole === 'talent'
                                ? "Welcome to Pakistan's premier talent platform! We're here to help you showcase your skills and connect with Pakistan's best production houses."
                                : "Welcome to Pakistan's premier talent platform! Reach thousands of verified actors, models, and creative professionals for your projects."}
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group hover:border-green-500/30 transition-all">
                                <div className="text-2xl font-black text-white mb-1">10K+</div>
                                <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Active Talent</div>
                            </div>
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group hover:border-green-500/30 transition-all">
                                <div className="text-2xl font-black text-white mb-1">500+</div>
                                <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Productions</div>
                            </div>
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group hover:border-green-500/30 transition-all col-span-2 sm:col-span-1">
                                <div className="text-2xl font-black text-white mb-1">95%</div>
                                <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Match Rate</div>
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
                                <label className="text-xs font-black text-gray-500 uppercase tracking-[0.2em]">
                                    {currentStep.id === 'company-info' ? 'Company Name' : 'Full Name'}
                                </label>
                                <input
                                    type="text"
                                    value={currentStep.id === 'company-info' ? companyName : fullName}
                                    onChange={(e) => currentStep.id === 'company-info' ? setCompanyName(e.target.value) : setFullName(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all"
                                    placeholder={currentStep.id === 'company-info' ? "Enter production house name" : "Enter your professional name"}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-black text-gray-500 uppercase tracking-[0.2em]">
                                    {currentStep.id === 'company-info' ? 'Company Description' : 'Professional Bio'}
                                </label>
                                <textarea
                                    value={bio}
                                    onChange={(e) => setBio(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white h-32 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all resize-none"
                                    placeholder={currentStep.id === 'company-info' ? "Describe your company and services..." : "Tell us about your experience and passion..."}
                                />
                            </div>
                            <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
                                <ShieldCheck className="w-5 h-5 text-green-400" />
                                <span className="text-xs text-gray-400 font-medium italic">Verified profiles receive priority listing in search results.</span>
                            </div>
                        </div>
                    </div>
                );

            case 'ai-assistant':
                return (
                    <div className="space-y-6 text-center py-8">
                        <div className="inline-flex w-20 h-20 rounded-full bg-purple-500/10 items-center justify-center p-4 border border-purple-500/20 animate-pulse">
                            <Wand2 className="w-10 h-10 text-purple-400" />
                        </div>
                        <div className="space-y-2">
                            <h4 className="text-xl font-bold text-white uppercase italic tracking-tighter">Instant Identity Build</h4>
                            <p className="text-gray-400 max-w-sm mx-auto text-sm leading-relaxed">
                                Our neural engine can synthesize a professional profile from your existing resume or LinkedIn bio in seconds.
                            </p>
                        </div>
                        <button
                            onClick={() => setShowAIWizard(true)}
                            className="bg-purple-600 hover:bg-purple-500 text-white font-black uppercase tracking-widest text-xs px-8 py-4 rounded-xl shadow-glow-purple transition-all hover:scale-105"
                        >
                            Launch Neural Assistant
                        </button>
                        <p className="text-[10px] text-gray-600 font-black uppercase tracking-[0.2em]">Powered by GPT-4 Optimization</p>
                    </div>
                );

            case 'portfolio':
                return (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="text-lg font-black text-white italic uppercase tracking-tighter">Media Vault</h4>
                                <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Upload your best captures</p>
                            </div>
                            <div className="px-3 py-1 bg-green-500/10 text-green-400 rounded-lg text-[10px] font-black uppercase tracking-widest border border-green-500/20">
                                10MB Limit
                            </div>
                        </div>
                        <div className="bg-black/30 p-2 rounded-2xl border border-white/10">
                            <PortfolioMediaCenter
                                images={portfolioImages}
                                onImagesChange={setPortfolioImages}
                            />
                        </div>
                    </div>
                );

            case 'first-project':
                return (
                    <div className="space-y-6 text-center py-8">
                        <div className="inline-flex w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 items-center justify-center border border-blue-500/30">
                            <Briefcase className="w-10 h-10 text-blue-400" />
                        </div>
                        <div className="space-y-2">
                            <h4 className="text-xl font-bold text-white uppercase italic tracking-tighter">Ready to Cast?</h4>
                            <p className="text-gray-400 max-w-sm mx-auto text-sm leading-relaxed">
                                You can post your first casting call right after onboarding.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mt-6">
                            <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-left hover:border-green-500/30 transition-all cursor-pointer">
                                <User className="w-6 h-6 text-green-400 mb-2" />
                                <div className="text-sm font-bold text-white">Find Talent</div>
                                <div className="text-xs text-gray-500">Actors, Models, Crew</div>
                            </div>
                            <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-left hover:border-purple-500/30 transition-all cursor-pointer">
                                <ImageIcon className="w-6 h-6 text-purple-400 mb-2" />
                                <div className="text-sm font-bold text-white">Scout Locations</div>
                                <div className="text-xs text-gray-500">Studios, Sets, Outdoor</div>
                            </div>
                        </div>
                    </div>
                );

            case 'preferences':
                return (
                    <div className="space-y-6 py-4">
                        <div className="grid grid-cols-1 gap-4">
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-between group hover:border-green-500/30 transition-all cursor-pointer">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20">
                                        <ShieldCheck className="w-5 h-5 text-orange-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-white uppercase italic tracking-tight">Identity Verification</p>
                                        <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Connect CNIC/Passport</p>
                                    </div>
                                </div>
                                <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-green-500 transition-colors" />
                            </div>
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-between group hover:border-green-500/30 transition-all cursor-pointer">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                                        <Settings className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-white uppercase italic tracking-tight">OPS Alerts</p>
                                        <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">WhatsApp & Push Intel</p>
                                    </div>
                                </div>
                                <input type="checkbox" defaultChecked className="w-5 h-5 rounded-lg border-white/20 bg-transparent text-green-500 focus:ring-green-500" title="Enable alerts" />
                            </div>
                        </div>
                    </div>
                );

            default:
                return <div className="text-gray-400 text-center py-12">System operational. Proceed to next frequency.</div>;
        }
    };

    return (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-[100] flex items-center justify-center p-4">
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
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-4xl bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
            >
                {/* Header */}
                <div className="relative p-6 border-b border-white/10">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/20">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white">Getting Started</h2>
                                <p className="text-sm text-gray-400">
                                    Step {currentStepIndex + 1} of {steps.length}
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={handleSkipAll}
                            className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                            aria-label="Skip onboarding"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Progress Bar */}
                    <div className="relative h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.3 }}
                            className="absolute inset-y-0 left-0 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full"
                        />
                    </div>

                    {/* Step Indicators */}
                    <div className="flex justify-between mt-4">
                        {steps.map((step, index) => (
                            <div
                                key={step.id}
                                className="flex flex-col items-center gap-1 flex-1"
                            >
                                <div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${index < currentStepIndex
                                        ? 'bg-green-500 text-white'
                                        : index === currentStepIndex
                                            ? 'bg-white text-black'
                                            : 'bg-white/10 text-gray-500'
                                        }`}
                                >
                                    {index < currentStepIndex ? (
                                        <CheckCircle className="w-4 h-4" />
                                    ) : (
                                        index + 1
                                    )}
                                </div>
                                <span className="text-xs text-gray-500 text-center hidden sm:block">
                                    {step.title.split(' ')[0]}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Content */}
                <div className="p-8 min-h-[400px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-6"
                        >
                            {/* Step Icon & Title */}
                            <div className="text-center space-y-4">
                                <div className="inline-flex w-20 h-20 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-600/20 items-center justify-center border border-green-500/30">
                                    <currentStep.icon className="w-10 h-10 text-green-400" />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-bold text-white mb-2">
                                        {currentStep.title}
                                    </h3>
                                    <p className="text-gray-400 text-lg">
                                        {currentStep.description}
                                    </p>
                                    <div className="flex items-center justify-center gap-2 mt-2">
                                        <span className="text-sm text-gray-500">
                                            ~{currentStep.estimatedTime} min
                                        </span>
                                        {currentStep.optional && (
                                            <span className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full border border-blue-500/30">
                                                Optional
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Step Content */}
                            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                                {renderStepContent(currentStep.id)}
                            </div>

                            {/* Tutorial Tooltip */}
                            {showTutorial && currentStepIndex === 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30 rounded-xl p-4"
                                >
                                    <div className="flex items-start gap-3">
                                        <Sparkles className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                                        <div className="flex-1">
                                            <p className="text-sm text-white mb-2">
                                                <strong>Pro Tip:</strong> Complete all steps to unlock your full potential on Sungat!
                                            </p>
                                            <button
                                                onClick={() => setShowTutorial(false)}
                                                className="text-xs text-purple-300 hover:text-purple-200 underline"
                                            >
                                                Got it, don't show again
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-white/10 bg-white/5">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={handleBack}
                            disabled={currentStepIndex === 0 || isSaving}
                            className="px-6 py-3 text-gray-400 hover:text-white transition-colors font-medium disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back
                        </button>

                        <div className="flex items-center gap-3">
                            {currentStep.optional && (
                                <button
                                    onClick={handleSkipStep}
                                    disabled={isSaving}
                                    className="px-6 py-3 text-gray-400 hover:text-white transition-colors font-medium disabled:opacity-50"
                                >
                                    Skip
                                </button>
                            )}
                            <button
                                onClick={handleNext}
                                disabled={isSaving}
                                className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-green-500/20 transition-all flex items-center gap-2 disabled:opacity-50"
                            >
                                {isSaving ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        {currentStepIndex === steps.length - 1 ? 'Complete' : 'Continue'}
                                        <ArrowRight className="w-4 h-4" />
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

