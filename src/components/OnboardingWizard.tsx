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
    X
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { logger } from '../lib/logger';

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
    const { user } = useAuth();
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());
    const [showTutorial, setShowTutorial] = useState(true);

    const steps = userRole === 'talent' ? talentSteps : producerSteps;
    const currentStep = steps[currentStepIndex];
    const progress = ((currentStepIndex + 1) / steps.length) * 100;

    useEffect(() => {
        logger.info('Onboarding started', { userRole, userId: user?.id }, 'Onboarding');
    }, [user?.id, userRole]);

    const handleNext = () => {
        if (currentStepIndex < steps.length - 1) {
            setCompletedSteps(prev => new Set([...prev, currentStep.id]));
            setCurrentStepIndex(prev => prev + 1);
            logger.debug('Onboarding step completed', { step: currentStep.id }, 'Onboarding');
        } else {
            handleComplete();
        }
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

    return (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4">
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
                                {renderStepContent(currentStep.id, userRole)}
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
                            disabled={currentStepIndex === 0}
                            className="px-6 py-3 text-gray-400 hover:text-white transition-colors font-medium disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back
                        </button>

                        <div className="flex items-center gap-3">
                            {currentStep.optional && (
                                <button
                                    onClick={handleSkipStep}
                                    className="px-6 py-3 text-gray-400 hover:text-white transition-colors font-medium"
                                >
                                    Skip
                                </button>
                            )}
                            <button
                                onClick={handleNext}
                                className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-green-500/20 transition-all flex items-center gap-2"
                            >
                                {currentStepIndex === steps.length - 1 ? 'Complete' : 'Continue'}
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

/**
 * Render step-specific content
 */
function renderStepContent(stepId: string, userRole: 'talent' | 'producer') {
    switch (stepId) {
        case 'welcome':
            return (
                <div className="space-y-4 text-center">
                    <p className="text-gray-300">
                        {userRole === 'talent'
                            ? "Welcome to Pakistan's premier talent platform! We're here to help you showcase your skills and connect with amazing opportunities."
                            : "Welcome to Pakistan's premier talent platform! Find the perfect talent for your next project."}
                    </p>
                    <div className="grid grid-cols-3 gap-4 mt-6">
                        <div className="p-4 bg-white/5 rounded-xl">
                            <div className="text-2xl font-bold text-green-400 mb-1">10K+</div>
                            <div className="text-xs text-gray-400">Active Talents</div>
                        </div>
                        <div className="p-4 bg-white/5 rounded-xl">
                            <div className="text-2xl font-bold text-green-400 mb-1">500+</div>
                            <div className="text-xs text-gray-400">Productions</div>
                        </div>
                        <div className="p-4 bg-white/5 rounded-xl">
                            <div className="text-2xl font-bold text-green-400 mb-1">95%</div>
                            <div className="text-xs text-gray-400">Success Rate</div>
                        </div>
                    </div>
                </div>
            );

        case 'profile-basics':
        case 'company-info':
            return (
                <div className="space-y-4">
                    <p className="text-gray-300 text-center">
                        A complete profile gets 5x more visibility. Let's make yours stand out!
                    </p>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                            <CheckCircle className="w-5 h-5 text-green-400" />
                            <span className="text-sm text-gray-300">Add profile photo</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                            <CheckCircle className="w-5 h-5 text-green-400" />
                            <span className="text-sm text-gray-300">Write a compelling bio</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                            <CheckCircle className="w-5 h-5 text-green-400" />
                            <span className="text-sm text-gray-300">Add your skills</span>
                        </div>
                    </div>
                </div>
            );

        case 'ai-assistant':
            return (
                <div className="space-y-4 text-center">
                    <p className="text-gray-300">
                        Our AI can help you create a professional profile in minutes by analyzing your resume or bio.
                    </p>
                    <div className="p-4 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-xl border border-purple-500/20">
                        <Sparkles className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                        <p className="text-sm text-purple-300">
                            AI-powered profile building saves you time and improves your visibility by 3x!
                        </p>
                    </div>
                </div>
            );

        case 'portfolio':
        case 'first-project':
            return (
                <div className="space-y-4 text-center">
                    <p className="text-gray-300">
                        {userRole === 'talent'
                            ? 'Showcase your best work! Profiles with portfolios get 10x more views.'
                            : 'Post your first opportunity and start receiving applications from talented professionals.'}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="aspect-video bg-white/5 rounded-lg flex items-center justify-center">
                            <ImageIcon className="w-8 h-8 text-gray-600" />
                        </div>
                        <div className="aspect-video bg-white/5 rounded-lg flex items-center justify-center">
                            <ImageIcon className="w-8 h-8 text-gray-600" />
                        </div>
                    </div>
                </div>
            );

        case 'preferences':
            return (
                <div className="space-y-4 text-center">
                    <p className="text-gray-300">
                        Customize your experience to get the most relevant opportunities.
                    </p>
                    <div className="space-y-2 text-left">
                        <label className="flex items-center gap-3 p-3 bg-white/5 rounded-lg cursor-pointer hover:bg-white/10 transition-colors">
                            <input type="checkbox" className="w-4 h-4 rounded border-gray-600" defaultChecked />
                            <span className="text-sm text-gray-300">Email notifications for new opportunities</span>
                        </label>
                        <label className="flex items-center gap-3 p-3 bg-white/5 rounded-lg cursor-pointer hover:bg-white/10 transition-colors">
                            <input type="checkbox" className="w-4 h-4 rounded border-gray-600" defaultChecked />
                            <span className="text-sm text-gray-300">Weekly digest of matches</span>
                        </label>
                        <label className="flex items-center gap-3 p-3 bg-white/5 rounded-lg cursor-pointer hover:bg-white/10 transition-colors">
                            <input type="checkbox" className="w-4 h-4 rounded border-gray-600" />
                            <span className="text-sm text-gray-300">SMS alerts for urgent opportunities</span>
                        </label>
                    </div>
                </div>
            );

        default:
            return <div className="text-gray-400 text-center">Content for {stepId}</div>;
    }
}
