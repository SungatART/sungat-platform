import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, FileText, Check, Wand2, ArrowRight } from 'lucide-react';
import { profileAI, SkillSuggestion } from '../lib/ai';

interface AnalyzedData {
    email?: string;
    phone?: string;
    experience_years?: number;
    skills: string[];
    bio?: string;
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
            console.error('Analysis failed', error);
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
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-[60] flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full max-w-2xl bg-gray-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative"
            >
                {/* Background Gradients */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 blur-[100px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 blur-[100px] pointer-events-none" />

                <div className="relative p-8 md:p-12">
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-white">AI Profile Assistant</h2>
                            <p className="text-gray-400 text-sm">Magic Build</p>
                        </div>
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
                                    <label className="text-white font-semibold">Paste your Bio or Resume</label>
                                    <p className="text-sm text-gray-400">
                                        Paste your LinkedIn bio, resume summary, or a description of your experience.
                                        We'll extract your skills, contact info, and write a professional bio for you.
                                    </p>
                                </div>

                                <textarea
                                    value={resumeText}
                                    onChange={(e) => setResumeText(e.target.value)}
                                    className="w-full h-48 bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none transition-all"
                                    placeholder="Example: I am a specialized method actor with 5 years of experience in theater and TV. I speak fluent English and Urdu. Contact me at actor@email.com..."
                                />

                                {!selectedCategory && (
                                    <div className="space-y-2">
                                        <label className="text-white font-semibold">What is your primary role?</label>
                                        <select
                                            value={selectedCategory}
                                            onChange={(e) => setSelectedCategory(e.target.value)}
                                            className="w-full bg-black/50 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                                        >
                                            <option value="">Select a Role...</option>
                                            <option value="Actor">Actor</option>
                                            <option value="Model">Model</option>
                                            <option value="Musician">Musician</option>
                                            <option value="Dancer">Dancer</option>
                                            <option value="Voice Artist">Voice Artist</option>
                                            <option value="Director">Director</option>
                                            <option value="Editor">Editor</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                )}

                                <div className="flex justify-end gap-3 pt-4">
                                    <button
                                        onClick={onClose}
                                        className="px-6 py-3 text-gray-400 hover:text-white transition-colors font-medium"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleAnalyze}
                                        disabled={!resumeText.trim() || !selectedCategory}
                                        className="px-8 py-3 bg-white text-black rounded-xl font-bold hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                    >
                                        <Wand2 className="w-5 h-5" />
                                        Analyze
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
                                className="flex flex-col items-center justify-center py-12 space-y-6 text-center"
                            >
                                <div className="relative">
                                    <div className="w-20 h-20 rounded-full border-4 border-white/10 border-t-purple-500 animate-spin" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Sparkles className="w-8 h-8 text-purple-500 animate-pulse" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Analyzing your profile...</h3>
                                    <p className="text-gray-400 max-w-xs mx-auto">
                                        Extracting skills, contact details, and optimizing your bio structure.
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
                                className="space-y-6"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Extracted Stats */}
                                    <div className="space-y-4">
                                        <h3 className="text-white font-bold flex items-center gap-2">
                                            <FileText className="w-4 h-4 text-blue-400" />
                                            Extracted Data
                                        </h3>
                                        <div className="bg-black/30 rounded-xl p-4 space-y-3 border border-white/5">
                                            {analyzedData.email && (
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-gray-500">Email</span>
                                                    <span className="text-white font-mono">{analyzedData.email}</span>
                                                </div>
                                            )}
                                            {analyzedData.phone && (
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-gray-500">Phone</span>
                                                    <span className="text-white font-mono">{analyzedData.phone}</span>
                                                </div>
                                            )}
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-500">Experience</span>
                                                <span className="text-white">{analyzedData.experience_years} Years</span>
                                            </div>
                                        </div>

                                        {/* Extracted Skills */}
                                        <div>
                                            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Found Skills</label>
                                            <div className="flex flex-wrap gap-2">
                                                {analyzedData.skills.map((skill: string) => (
                                                    <span key={skill} className="px-3 py-1 bg-green-500/20 text-green-300 rounded-lg text-sm border border-green-500/30 flex items-center gap-1">
                                                        <Check className="w-3 h-3" /> {skill}
                                                    </span>
                                                ))}
                                                {analyzedData.skills.length === 0 && <span className="text-gray-600 text-sm italic">No skills found in text</span>}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Suggestions */}
                                    <div className="space-y-4">
                                        <h3 className="text-white font-bold flex items-center gap-2">
                                            <Sparkles className="w-4 h-4 text-purple-400" />
                                            AI Suggestions
                                        </h3>

                                        <div>
                                            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Optimized Bio</label>
                                            <p className="text-gray-300 text-sm bg-black/30 p-3 rounded-xl border border-white/5">
                                                {analyzedData.bio || "Could not generate bio from text."}
                                            </p>
                                        </div>

                                        <div>
                                            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Recommended Skills</label>
                                            <div className="flex flex-wrap gap-2">
                                                {suggestedSkills.slice(0, 5).map((suggestion) => (
                                                    <div key={suggestion.skill} className="group relative">
                                                        <button
                                                            className={`px-3 py-1 rounded-lg text-sm border border-dashed transition-all flex items-center gap-1
                                                                ${suggestion.marketDemand === 'high' ? 'bg-purple-500/20 text-purple-300 border-purple-500/30' : 'bg-gray-800 text-gray-400 border-gray-700'}`}
                                                        >
                                                            <span>+ {suggestion.skill}</span>
                                                            {suggestion.marketDemand === 'high' && (
                                                                <span className="text-[9px] bg-purple-500 text-black px-1 rounded font-bold ml-1">HOT</span>
                                                            )}
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end gap-3 pt-6 border-t border-white/10">
                                    <button
                                        onClick={() => setStep('upload')}
                                        className="px-6 py-3 text-gray-400 hover:text-white transition-colors font-medium"
                                    >
                                        Back
                                    </button>
                                    <button
                                        onClick={handleApply}
                                        className="px-8 py-3 bg-white text-black rounded-xl font-bold hover:bg-gray-200 transition-all flex items-center gap-2"
                                    >
                                        Apply to Profile
                                        <ArrowRight className="w-5 h-5" />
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
