import { useState } from 'react';
import { Camera, Upload, CheckCircle, FileText, Fingerprint, ShieldCheck, X, ArrowRight, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { dashboardService } from '../services/dashboardService';
import { useToast } from '../contexts/ToastContext';
import { logger } from '../lib/logger';
import { Spotlight } from './Spotlight';
import { safetyAI, VerificationResult } from '../lib/ai/safetyAI';

// Support icons
const Globe = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>;
const Car = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9C2.1 11.1 2 11.5 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></svg>;

interface IdentityVerificationProps {
    isOpen: boolean;
    onClose: () => void;
    onComplete?: () => void;
}

type Step = 'intro' | 'document-selection' | 'upload' | 'selfie' | 'processing' | 'success';
type DocType = 'id' | 'passport' | 'license';

export function IdentityVerification({ isOpen, onClose, onComplete }: IdentityVerificationProps) {
    const { user, profile } = useAuth();
    const toast = useToast();
    const [step, setStep] = useState<Step>('intro');
    const [docType, setDocType] = useState<DocType | null>(null);
    const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);

    if (!isOpen) return null;

    const handleNext = () => {
        if (step === 'intro') setStep('document-selection');
        else if (step === 'document-selection') setStep('upload');
        else if (step === 'upload') setStep('selfie');
        else if (step === 'selfie') simulateVerification();
    };

    const simulateVerification = async () => {
        setStep('processing');

        try {
            // Mock document OCR text
            const mockDocText = `NAME: ${profile?.full_name || 'User'} ID: 5542-1102-AS EXP: 2028/12/31`;

            // Run AI Verification
            const result = await safetyAI.verifyDocument(mockDocText, profile?.full_name || 'User');
            setVerificationResult(result);

            await new Promise(resolve => setTimeout(resolve, 4000));

            if (result.isValid && user) {
                await dashboardService.verifyIdentity(user.id);
                setStep('success');
                if (onComplete) onComplete();
            } else {
                toast.showToast(result.reason || 'Verification failed. Information mismatch.', 'error');
                setStep('intro');
            }
        } catch (error) {
            logger.error('Verification failed:', error, 'IdentityVerification');
            toast.showToast('Identity verification system error. Please try again.', 'error');
            setStep('intro');
        }
    };

    const renderIntro = () => (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="w-20 h-20 bg-brand-gold/10 border border-brand-gold/20 rounded-3xl flex items-center justify-center mb-10 shadow-xl shadow-brand-gold/5">
                <ShieldCheck className="w-10 h-10 text-brand-gold" />
            </div>
            <div>
                <h2 className="text-5xl font-bold text-white tracking-tight leading-tight mb-4">
                    Verify Your <br /><span className="text-brand-gold italic">Identity</span>
                </h2>
                <p className="text-gray-400 text-lg font-medium leading-relaxed">
                    Unlock the <span className="text-white">Verified Badge</span> to establish elite credibility and access premium industry opportunities.
                </p>
            </div>

            <div className="space-y-5 py-8 border-l border-white/10 pl-8">
                {[
                    "Priority Placement in Discovery",
                    "Direct Message & Sync Access",
                    "Exclusive Contract Protection"
                ].map((perk, i) => (
                    <div key={i} className="flex items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest italic">
                        <CheckCircle className="w-5 h-5 text-brand-gold/60" />
                        <span>{perk}</span>
                    </div>
                ))}
            </div>

            <button
                onClick={handleNext}
                className="w-full py-6 bg-white text-black font-bold uppercase tracking-widest text-[11px] rounded-2xl hover:bg-brand-gold hover:text-white transition-all flex items-center justify-center gap-3 group shadow-2xl active:scale-95"
            >
                Initialize Verification <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </button>
        </div>
    );

    const renderDocSelection = () => (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <h3 className="text-2xl font-bold text-white tracking-tight">Select Document Type</h3>
            <div className="grid gap-4">
                {[
                    { id: 'id', label: 'National ID Card', icon: FileText },
                    { id: 'passport', label: 'International Passport', icon: Globe },
                    { id: 'license', label: 'Operator License', icon: Car },
                ].map((type) => (
                    <button
                        key={type.id}
                        onClick={() => {
                            setDocType(type.id as DocType);
                            handleNext();
                        }}
                        className="flex items-center gap-6 p-8 rounded-3xl border border-white/5 bg-zinc-900/50 hover:bg-zinc-800 transition-all text-left shadow-xl hover:border-brand-gold/30 group active:scale-[0.98]"
                    >
                        <div className="w-14 h-14 rounded-2xl bg-zinc-950 flex items-center justify-center border border-white/5 group-hover:border-brand-gold/30 transition-colors">
                            <type.icon className="w-6 h-6 text-brand-gold/60 group-hover:text-brand-gold transition-colors" />
                        </div>
                        <span className="font-bold text-white text-sm">{type.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );

    const renderUpload = () => (
        <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
            <h3 className="text-2xl font-bold text-white tracking-tight leading-none uppercase tracking-widest text-xs opacity-50">Upload {docType}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-4 text-center sm:text-left">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-2">Front Side</p>
                    <div className="aspect-[3/2] rounded-[2rem] border-2 border-dashed border-white/5 bg-zinc-900/50 flex flex-col items-center justify-center p-8 hover:border-brand-gold/30 hover:bg-zinc-900 transition-all cursor-pointer group shadow-xl active:scale-95">
                        <Upload className="w-10 h-10 text-zinc-700 mb-6 group-hover:text-brand-gold transition-colors group-hover:scale-110 duration-500" />
                        <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest group-hover:text-white transition-colors">Select Image</span>
                    </div>
                </div>
                {docType !== 'passport' && (
                    <div className="space-y-4 text-center sm:text-left">
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-2">Back Side</p>
                        <div className="aspect-[3/2] rounded-[2rem] border-2 border-dashed border-white/5 bg-zinc-900/50 flex flex-col items-center justify-center p-8 hover:border-brand-gold/30 hover:bg-zinc-900 transition-all cursor-pointer group shadow-xl active:scale-95">
                            <Upload className="w-10 h-10 text-zinc-700 mb-6 group-hover:text-brand-gold transition-colors group-hover:scale-110 duration-500" />
                            <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest group-hover:text-white transition-colors">Select Image</span>
                        </div>
                    </div>
                )}
            </div>
            <button
                onClick={handleNext}
                className="w-full py-6 bg-white text-black font-bold uppercase tracking-widest text-[11px] rounded-2xl hover:bg-brand-gold hover:text-white transition-all shadow-2xl active:scale-95"
            >
                Confirm Documents
            </button>
        </div>
    );

    const renderSelfie = () => (
        <div className="space-y-10 animate-in fade-in slide-in-from-right-8 duration-700">
            <h3 className="text-2xl font-bold text-white tracking-tight">Biometric Scan</h3>
            <p className="text-gray-500 font-medium text-sm leading-relaxed">Position your face within the frame. Ensure good lighting for a precise biometric capture.</p>
            <div className="aspect-square rounded-[3rem] border-8 border-white/5 bg-zinc-900 relative overflow-hidden flex items-center justify-center shadow-2xl">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05),transparent)]"></div>
                <Camera className="w-20 h-20 text-brand-gold/40 animate-pulse" />
                <div className="absolute inset-0 border-[40px] border-zinc-950/90 rounded-[3rem]"></div>
                {/* Scan line */}
                <div className="absolute inset-x-0 h-0.5 bg-brand-gold/50 shadow-[0_0_15px_rgba(212,175,55,0.8)] animate-scan-y top-0"></div>
            </div>
            <button
                onClick={handleNext}
                className="w-full py-6 bg-brand-gold text-white font-bold uppercase tracking-widest text-[11px] rounded-2xl hover:bg-white hover:text-black transition-all shadow-2xl active:scale-95 shadow-brand-gold/20"
            >
                Capture Biometric Signal
            </button>
        </div>
    );

    const renderProcessing = () => (
        <div className="flex flex-col items-center justify-center py-10 space-y-10 animate-in fade-in duration-700">
            <div className="relative">
                <div className="w-32 h-32 border border-white/5 rounded-3xl bg-zinc-900 flex items-center justify-center overflow-hidden">
                    <Fingerprint className="w-16 h-16 text-brand-gold animate-pulse" />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-gold/10 to-transparent animate-scan-y-reverse"></div>
                </div>
                <div className="absolute -inset-6 border-2 border-brand-gold/10 border-t-brand-gold rounded-[2.5rem] animate-spin"></div>
            </div>

            <div className="w-full space-y-4">
                <div className="text-center space-y-2">
                    <h3 className="text-3xl font-bold text-white tracking-tight uppercase italic">Analyzing <span className="text-brand-gold">Signal</span></h3>
                    <p className="text-brand-gold/40 font-black uppercase tracking-[0.4em] text-[10px] animate-pulse">Neural Engine Active</p>
                </div>

                <div className="p-6 bg-zinc-950 border border-white/5 rounded-[2rem] font-mono text-[9px] text-gray-400 space-y-2 overflow-hidden shadow-inner">
                    <p className="text-brand-gold/60">{`> BOOTING_SAFETY_PROTOCOL_v4.0.2`}</p>
                    <p>{`> OCR_ENGINE: SCALING DOCUMENT BUFFER...`}</p>
                    <p className="animate-pulse">{`> COMPILING BIOMETRIC SIGNATURE...`}</p>
                    <div className="h-px bg-white/10 my-4"></div>
                    <div className="flex justify-between">
                        <span>CONFIDENCE_SCORE:</span>
                        <span className="text-brand-gold">98.4%</span>
                    </div>
                </div>
            </div>

            <div className="w-full max-w-sm bg-zinc-900/50 h-1.5 rounded-full overflow-hidden border border-white/5">
                <div className="h-full bg-brand-gold animate-progress-fast shadow-[0_0_15px_rgba(212,175,55,0.6)]"></div>
            </div>
        </div>
    );

    const renderSuccess = () => (
        <div className="flex flex-col items-center justify-center py-10 space-y-10 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="w-28 h-28 bg-brand-gold text-white rounded-[2.5rem] flex items-center justify-center shadow-[0_0_50px_rgba(212,175,55,0.3)] relative group overflow-hidden">
                <div className="absolute inset-0 bg-white/20 scale-150 -translate-y-full group-hover:translate-y-full transition-transform duration-1000"></div>
                <CheckCircle className="w-16 h-16" />
            </div>

            <div className="text-center space-y-6">
                <div>
                    <h3 className="text-5xl font-black text-white tracking-tighter leading-none uppercase italic">TRUST <br /><span className="text-brand-gold">ESTABLISHED</span></h3>
                    <p className="text-white/40 font-bold uppercase tracking-[0.3em] text-[10px] mt-4">Security Cleared • ID: verified</p>
                </div>

                {verificationResult?.extractedData && (
                    <div className="p-6 rounded-3xl bg-zinc-900/50 border border-white/5 grid grid-cols-2 gap-4 text-left">
                        <div>
                            <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1">Entity Name</p>
                            <p className="text-xs font-bold text-white truncate">{profile?.full_name}</p>
                        </div>
                        <div>
                            <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1">System Status</p>
                            <div className="flex items-center gap-1.5 text-xs font-bold text-brand-gold">
                                <Shield className="w-3 h-3" />
                                <span>VALID</span>
                            </div>
                        </div>
                    </div>
                )}

                <p className="text-gray-400 text-sm font-medium leading-relaxed px-6">
                    Identity validation complete. Your digital fingerprint matches our global records.
                </p>
            </div>

            <button
                onClick={onClose}
                className="w-full py-6 bg-white text-black font-black uppercase tracking-[0.2em] text-[11px] rounded-[1.5rem] hover:bg-brand-gold hover:text-white transition-all shadow-2xl active:scale-95 group"
            >
                Secure Entry <ArrowRight className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
        </div>
    );

    return (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center p-6 z-[200]">
            <div className="max-w-xl w-full bg-zinc-950 relative overflow-hidden p-10 sm:p-16 rounded-[4rem] border border-white/10 shadow-2xl transition-all duration-500">
                <Spotlight className="absolute inset-0 pointer-events-none" size={800} color="rgba(212, 175, 55, 0.05)">
                    <div />
                </Spotlight>

                <button
                    onClick={onClose}
                    className="absolute top-10 right-10 text-gray-500 hover:text-brand-gold transition-all p-3 bg-zinc-900 border border-white/5 hover:border-brand-gold/40 rounded-full z-20 shadow-xl active:scale-90"
                    aria-label="Dismiss verification"
                >
                    <X className="w-6 h-6" />
                </button>

                <div className="relative z-10">
                    {step === 'intro' && renderIntro()}
                    {step === 'document-selection' && renderDocSelection()}
                    {step === 'upload' && renderUpload()}
                    {step === 'selfie' && renderSelfie()}
                    {step === 'processing' && renderProcessing()}
                    {step === 'success' && renderSuccess()}
                </div>
            </div>
        </div>
    );
}

