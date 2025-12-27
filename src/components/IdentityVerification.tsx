import { useState } from 'react';
import { Camera, Upload, CheckCircle, FileText, Fingerprint, ShieldCheck, X, ArrowRight } from 'lucide-react';
import { Spotlight } from './Spotlight';
import { BorderBeam } from './BorderBeam';
import { useAuth } from '../contexts/AuthContext';
import { dashboardService } from '../services/dashboardService';
import { useToast } from '../contexts/ToastContext';

interface IdentityVerificationProps {
    isOpen: boolean;
    onClose: () => void;
    onComplete?: () => void;
}

type Step = 'intro' | 'document-selection' | 'upload' | 'selfie' | 'processing' | 'success';
type DocType = 'id' | 'passport' | 'license';

export function IdentityVerification({ isOpen, onClose, onComplete }: IdentityVerificationProps) {
    const { user } = useAuth();
    const toast = useToast();
    const [step, setStep] = useState<Step>('intro');
    const [docType, setDocType] = useState<DocType | null>(null);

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
            // Simulate AI "Scanning" delay
            await new Promise(resolve => setTimeout(resolve, 3000));

            if (user) {
                await dashboardService.verifyIdentity(user.id);
            }

            setStep('success');
            if (onComplete) onComplete();
        } catch (error) {
            console.error('Verification failed:', error);
            toast.error('Identity verification failed. Please try again.');
            setStep('intro');
        }
    };

    const renderIntro = () => (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="w-16 h-16 bg-electric-blue/10 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-10 h-10 text-electric-blue" />
            </div>
            <h2 className="text-3xl font-black text-white uppercase tracking-tighter italic">Elevate Your Status</h2>
            <p className="text-gray-400 text-lg">
                Verify your identity to unlock the <span className="text-white font-bold">Verified Badge</span>, increasing your credibility by 3x and unlocking premium casting opportunities.
            </p>
            <div className="space-y-4 py-4">
                <div className="flex items-center gap-3 text-sm text-gray-300">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>Priority in AI Discovery Gird</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>Unlock Direct Direct Messaging</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>Shield Protection on Contracts</span>
                </div>
            </div>
            <button
                onClick={handleNext}
                className="w-full py-4 bg-white text-black font-black uppercase tracking-widest text-sm rounded-xl hover:bg-gray-200 transition-all flex items-center justify-center gap-2 group"
            >
                Start Verification <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
        </div>
    );

    const renderDocSelection = () => (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <h3 className="text-xl font-black text-white uppercase tracking-tight">Select Document Type</h3>
            <div className="grid gap-4">
                {[
                    { id: 'id', label: 'National ID Card', icon: FileText },
                    { id: 'passport', label: 'Passport', icon: Globe },
                    { id: 'license', label: 'Driver License', icon: Car },
                ].map((type) => (
                    <button
                        key={type.id}
                        onClick={() => {
                            setDocType(type.id as DocType);
                            handleNext();
                        }}
                        className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/30 transition-all text-left"
                    >
                        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                            <type.icon className="w-5 h-5 text-gray-400" />
                        </div>
                        <span className="font-bold text-white">{type.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );

    const renderUpload = () => (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <h3 className="text-xl font-black text-white uppercase tracking-tight">Upload {docType === 'passport' ? 'Passport' : 'ID Card'}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Front View</p>
                    <div className="aspect-[3/2] rounded-xl border-2 border-dashed border-white/10 bg-white/5 flex flex-col items-center justify-center p-4 hover:border-electric-blue/50 transition-colors cursor-pointer group">
                        <Upload className="w-8 h-8 text-gray-500 mb-2 group-hover:text-electric-blue transition-colors" />
                        <span className="text-[10px] font-bold text-gray-500 uppercase">Click to upload</span>
                    </div>
                </div>
                {docType !== 'passport' && (
                    <div className="space-y-2">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Back View</p>
                        <div className="aspect-[3/2] rounded-xl border-2 border-dashed border-white/10 bg-white/5 flex flex-col items-center justify-center p-4 hover:border-electric-blue/50 transition-colors cursor-pointer group">
                            <Upload className="w-8 h-8 text-gray-500 mb-2 group-hover:text-electric-blue transition-colors" />
                            <span className="text-[10px] font-bold text-gray-500 uppercase">Click to upload</span>
                        </div>
                    </div>
                )}
            </div>
            <button
                onClick={handleNext}
                className="w-full py-4 bg-white text-black font-black uppercase tracking-widest text-sm rounded-xl hover:bg-gray-200 transition-all mt-4"
            >
                Confirm & Continue
            </button>
        </div>
    );

    const renderSelfie = () => (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <h3 className="text-xl font-black text-white uppercase tracking-tight">Biometric Scan</h3>
            <p className="text-gray-400 text-sm">Position your face within the frame. Ensure good lighting and a neutral expression.</p>
            <div className="aspect-square rounded-full border-4 border-electric-blue/30 bg-white/5 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-t from-electric-blue/20 to-transparent"></div>
                <Camera className="w-12 h-12 text-electric-blue animate-pulse" />
                <div className="absolute inset-0 border-[20px] border-void/80 rounded-full"></div>
                {/* Simulated Scan Line */}
                <div className="absolute inset-x-0 h-[2px] bg-electric-blue shadow-[0_0_15px_rgba(59,130,246,1)] animate-scan-y top-0"></div>
            </div>
            <button
                onClick={handleNext}
                className="w-full py-4 bg-electric-blue text-white font-black uppercase tracking-widest text-sm rounded-xl hover:bg-blue-600 transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)]"
            >
                Capture Live Scan
            </button>
        </div>
    );

    const renderProcessing = () => (
        <div className="flex flex-col items-center justify-center py-12 space-y-8 animate-in fade-in duration-500">
            <div className="relative">
                <div className="w-24 h-24 border-4 border-white/10 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-electric-blue border-t-transparent rounded-full animate-spin"></div>
                <Fingerprint className="absolute inset-0 m-auto w-10 h-10 text-electric-blue animate-pulse" />
            </div>
            <div className="text-center">
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">AI Neural Link In Progress</h3>
                <p className="text-gray-400 text-sm animate-pulse">Cross-referencing biometric data with global records...</p>
            </div>
            <div className="w-full max-w-xs bg-white/5 h-1.5 rounded-full overflow-hidden">
                <div className="h-full bg-electric-blue animate-progress-fast"></div>
            </div>
        </div>
    );

    const renderSuccess = () => (
        <div className="flex flex-col items-center justify-center py-12 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(34,197,94,0.4)]">
                <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <div className="text-center">
                <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-2 italic">Identity Verified</h3>
                <p className="text-gray-400 text-lg">Welcome to the inner circle. Your profile now carries the <span className="text-electric-blue font-bold">Verified Shield</span>.</p>
            </div>
            <button
                onClick={onClose}
                className="w-full py-4 bg-white text-black font-black uppercase tracking-widest text-sm rounded-xl hover:bg-gray-200 transition-all mt-6"
            >
                Enter The Arena
            </button>
        </div>
    );

    return (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-xl z-[200] flex items-center justify-center p-4">
            <Spotlight className="absolute inset-0 pointer-events-none" size={800} color="rgba(59, 130, 246, 0.1)" interactive={false}>
                <div />
            </Spotlight>

            <div className="max-w-xl w-full card-glass relative overflow-hidden p-8 sm:p-12 shadow-2xl border border-white/10">
                <BorderBeam size={250} duration={8} delay={0} />

                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-lg z-20"
                    aria-label="Close Verification"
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

// Add these to lucide-react if missing (actually they are there, just ensuring imports)
const Globe = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>;
const Car = ({ className }: { className?: string }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9C2.1 11.1 2 11.5 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></svg>;
