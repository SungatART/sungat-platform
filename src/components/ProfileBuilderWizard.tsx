import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, FileText, Wand2, ArrowRight, X } from 'lucide-react';
import { profileAI, SkillSuggestion } from '../lib/ai';
import { logger } from '../lib/logger';

export interface AnalyzedData {
    email?: string;
    phone?: string;
    experience_years?: number;
    skills: string[];
    bio?: string;
    languages?: string[];
}

interface ProfileBuilderWizardProps {
    onComplete: (data: AnalyzedData) => void;
    onClose: () => void;
    initialCategory?: string;
}

export function ProfileBuilderWizard({ onComplete, onClose, initialCategory }: ProfileBuilderWizardProps) {
    const [step, setStep] = useState<'upload' | 'analyzing' | 'review'>('upload');
    const [resumeText, setResumeText] = useState('');
    const [analyzedData, setAnalyzedData] = useState<AnalyzedData | null>(null);
    const [suggestedSkills, setSuggestedSkills] = useState<SkillSuggestion[]>([]);
    const [selectedCategory, setSelectedCategory] = useState(initialCategory || '');

    const handleAnalyze = async () => {
        if (!resumeText.trim()) return;

        setStep('analyzing');

        try {
            // 1. Parse text
            const parsed = await profileAI.parseResume(resumeText);
            setAnalyzedData(parsed);

            // 2. Get suggested skills
            if (selectedCategory) {
                const skills = await profileAI.suggestSkills(selectedCategory);
                setSuggestedSkills(skills);
            }

            setStep('review');
        } catch (error) {
            logger.error('Analysis failed', error, 'ProfileBuilderWizard');
            // Fallback
            setStep('upload');
        }
    };

    const handleApply = () => {
        if (!analyzedData) return;

        // Merge parsed data with selected suggested skills
        // For now, we just pass the parsed data + top 3 skills
        onComplete({
            ...analyzedData,
            skills: [...new Set([...analyzedData.skills, ...suggestedSkills.slice(0, 3).map(s => s.skill)])]
        });
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl relative overflow-hidden"
            >
                <div className="relative p-8">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-brand-gold to-yellow-500 rounded-xl flex items-center justify-center shadow-lg">
                                <Wand2 className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900">AI Profile Assistant</h2>
                                <p className="text-sm font-medium text-brand-gold">Powered by Sungat AI</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-900 transition-colors p-2 rounded-full hover:bg-gray-100"
                            aria-label="Close"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <AnimatePresence mode="wait">
                        {step === 'upload' && (
                            <motion.div
                                key="upload"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="space-y-2">
                                    <label className="text-lg font-semibold text-gray-900">Upload Information</label>
                                    <p className="text-sm text-gray-500">
                                        Paste your LinkedIn bio or resume summary. Our AI will extract your skills and experience.
                                    </p>
                                </div>

                                <textarea
                                    value={resumeText}
                                    onChange={(e) => setResumeText(e.target.value)}
                                    className="input-modern h-48 resize-none"
                                    placeholder="Paste your professional summary, skills, and experience here..."
                                />

                                {!selectedCategory && (
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Primary Role</label>
                                        <div className="relative">
                                            <select
                                                value={selectedCategory}
                                                onChange={(e) => setSelectedCategory(e.target.value)}
                                                className="input-modern appearance-none"
                                            >
                                                <option value="">Select your primary role...</option>
                                                <option value="Actor">Actor</option>
                                                <option value="Model">Model</option>
                                                <option value="Musician">Musician</option>
                                                <option value="Dancer">Dancer</option>
                                                <option value="Voice Artist">Voice Artist</option>
                                                <option value="Director">Director</option>
                                                <option value="Editor">Editor</option>
                                                <option value="Other">Other</option>
                                            </select>
                                            <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none">
                                                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="flex justify-end gap-4 pt-4">
                                    <button
                                        onClick={onClose}
                                        className="px-6 py-3 text-gray-600 font-medium hover:text-gray-900 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleAnalyze}
                                        disabled={!resumeText.trim() || !selectedCategory}
                                        className="btn-primary flex items-center gap-2"
                                    >
                                        <Sparkles className="w-4 h-4" />
                                        Analyze Profile
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {step === 'analyzing' && (
                            <motion.div
                                key="analyzing"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex flex-col items-center justify-center py-16 space-y-6 text-center"
                            >
                                <div className="relative">
                                    <div className="w-20 h-20 bg-brand-gold/10 rounded-full flex items-center justify-center">
                                        <div className="w-12 h-12 border-4 border-brand-gold border-t-transparent rounded-full animate-spin" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Analyzing Profile...</h3>
                                    <p className="text-gray-500 max-w-xs mx-auto text-sm">
                                        We're extracting your key skills and optimizing your bio for better visibility.
                                    </p>
                                </div>
                            </motion.div>
                        )}

                        {step === 'review' && analyzedData && (
                            <motion.div
                                key="review"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {/* Extracted Stats */}
                                    <div className="space-y-6">
                                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                            <FileText className="w-5 h-5 text-brand-gold" />
                                            Extracted Data
                                        </h3>
                                        <div className="bg-gray-50 rounded-xl p-5 space-y-4 border border-gray-100">
                                            {analyzedData.email && (
                                                <div className="flex justify-between items-center text-sm">
                                                    <span className="text-gray-500 font-medium">Email</span>
                                                    <span className="text-gray-900 font-semibold">{analyzedData.email}</span>
                                                </div>
                                            )}
                                            {analyzedData.phone && (
                                                <div className="flex justify-between items-center text-sm">
                                                    <span className="text-gray-500 font-medium">Phone</span>
                                                    <span className="text-gray-900 font-semibold">{analyzedData.phone}</span>
                                                </div>
                                            )}
                                            <div className="flex justify-between items-center text-sm">
                                                <span className="text-gray-500 font-medium">Experience</span>
                                                <span className="text-gray-900 font-semibold">{analyzedData.experience_years} Years</span>
                                            </div>
                                        </div>

                                        {/* Extracted Skills */}
                                        <div className="space-y-3">
                                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Found Skills</label>
                                            <div className="flex flex-wrap gap-2">
                                                {analyzedData.skills.map((skill: string) => (
                                                    <span key={skill} className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm text-gray-700 font-medium shadow-sm">
                                                        {skill}
                                                    </span>
                                                ))}
                                                {analyzedData.skills.length === 0 && <span className="text-gray-400 text-sm italic">No skills detected</span>}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Suggestions */}
                                    <div className="space-y-6">
                                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                            <Sparkles className="w-5 h-5 text-brand-gold" />
                                            AI Suggestions
                                        </h3>

                                        <div className="space-y-3">
                                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Optimized Bio</label>
                                            <p className="text-gray-700 text-sm bg-brand-gold/5 p-4 rounded-xl border border-brand-gold/10 leading-relaxed max-h-32 overflow-y-auto custom-scrollbar">
                                                {analyzedData.bio || "No synthesis possible."}
                                            </p>
                                        </div>

                                        <div className="space-y-3">
                                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Recommended Skills</label>
                                            <div className="flex flex-wrap gap-2">
                                                {suggestedSkills.slice(0, 5).map((suggestion) => (
                                                    <button
                                                        key={suggestion.skill}
                                                        className={`px-3 py-1 rounded-full text-xs font-medium transition-all border
                                                            ${suggestion.marketDemand === 'high'
                                                                ? 'bg-brand-gold/10 text-brand-gold border-brand-gold/20 hover:bg-brand-gold/20'
                                                                : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'}`}
                                                    >
                                                        + {suggestion.skill}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end gap-4 pt-6 border-t border-gray-100">
                                    <button
                                        onClick={() => setStep('upload')}
                                        className="px-6 py-3 text-gray-600 font-medium hover:text-gray-900 transition-colors"
                                    >
                                        Start Over
                                    </button>
                                    <button
                                        onClick={handleApply}
                                        className="btn-primary flex items-center gap-2"
                                    >
                                        Apply to Profile
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
}
