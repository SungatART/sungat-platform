import { useState } from 'react';
import { FileText, User, Calendar as CalendarIcon, CheckCircle, X, Shield, Lock, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { dashboardService } from '../../services/dashboardService';
import { useToast } from '../../contexts/ToastContext';
import { Spotlight } from '../Spotlight';

interface Contract {
    id: string;
    title: string;
    status: 'draft' | 'sent' | 'signed' | 'cancelled';
    content: string;
    producer_id: string;
    talent_id: string;
    producer_name?: string;
    talent_name?: string;
    created_at: string;
    updated_at: string;
    amount?: number | null;
    currency?: string;
    producer_signed_at?: string | null;
    talent_signed_at?: string | null;
}

interface ContractVaultProps {
    contracts: Contract[];
    userType: 'producer' | 'talent';
    onRefresh?: () => void;
}

export function ContractVault({ contracts, userType, onRefresh }: ContractVaultProps) {
    // const [vaultView, setVaultView] = useState(true); // Permanent dark vault view (Unused)
    const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
    const { showSuccess, showError } = useToast();

    const handleSign = async () => {
        if (!selectedContract) return;
        try {
            await dashboardService.signContract(selectedContract.id, userType);
            showSuccess('Agreement executed successfully');
            onRefresh?.();
            setSelectedContract(null);
        } catch (error) {
            console.error('Signature process failed', error);
            showError('Signature transmission failed. Please retry.');
        }
    };

    return (
        <div className="space-y-16 animate-page-enter font-body text-white pb-24">
            <Spotlight className="-top-40 left-0" fill="gray" />

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
                <div className="max-w-3xl">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-px bg-brand-gold/50" />
                        <span className="text-[10px] font-black text-brand-gold uppercase tracking-[0.5em] italic">Secure Ledger Interface</span>
                    </div>
                    <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-none">
                        Contract <span className="text-brand-gold not-italic">Vault</span>
                    </h2>
                    <p className="text-gray-500 text-sm md:text-base font-medium mt-8 leading-relaxed uppercase tracking-tight max-w-2xl">
                        A high-security repository for your professional agreements.
                        Digital execution with <span className="text-white italic">cryptographic verification.</span>
                    </p>
                </div>
                <div className="flex flex-wrap items-center gap-6">
                    <div className="px-10 py-5 bg-zinc-950/60 backdrop-blur-3xl border border-white/5 rounded-2xl flex items-center gap-4 shadow-3xl">
                        <Lock className="w-5 h-5 text-brand-gold" />
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-gray-700 uppercase tracking-widest leading-none mb-1">Status</span>
                            <span className="text-sm font-black text-white uppercase italic tracking-tighter">Vault Sealed</span>
                        </div>
                    </div>
                    <div className="px-10 py-5 bg-brand-gold/5 border border-brand-gold/20 rounded-2xl flex items-center gap-4 shadow-3xl">
                        <FileText className="w-5 h-5 text-brand-gold" />
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-gray-700 uppercase tracking-widest leading-none mb-1">Archive</span>
                            <span className="text-sm font-black text-brand-gold uppercase italic tracking-tighter">{contracts.length} Records</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {contracts.length > 0 ? (
                    contracts.map((contract, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            key={contract.id}
                            whileHover={{ y: -10 }}
                            className="bg-zinc-950/40 backdrop-blur-3xl rounded-[3rem] border border-white/5 hover:border-brand-gold/40 transition-all duration-700 p-12 group cursor-pointer shadow-3xl relative overflow-hidden"
                            onClick={() => setSelectedContract(contract)}
                        >
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent"></div>

                            <div className="flex items-center justify-between mb-12">
                                <div className="w-16 h-16 rounded-[2rem] bg-zinc-900 border border-white/10 flex items-center justify-center group-hover:bg-brand-gold group-hover:border-brand-gold transition-all duration-500 shadow-2xl">
                                    <FileText className="w-8 h-8 text-brand-gold group-hover:text-black transition-colors" />
                                </div>
                                <span className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest italic border shadow-lg ${contract.status === 'signed' ? 'bg-green-500/10 border-green-500/20 text-green-500 shadow-green-500/10' :
                                    contract.status === 'sent' ? 'bg-orange-500/10 border-orange-500/20 text-orange-500 shadow-orange-500/10' :
                                        'bg-white/5 border-white/10 text-gray-500'
                                    }`}>
                                    {contract.status}
                                </span>
                            </div>

                            <h3 className="text-3xl font-black text-white mb-8 tracking-tighter uppercase italic truncate leading-tight group-hover:text-brand-gold transition-colors duration-500">
                                {contract.title}
                            </h3>

                            <div className="space-y-6 mb-12">
                                <div className="flex items-center gap-4 py-4 border-b border-white/5">
                                    <User className="w-4 h-4 text-brand-gold" />
                                    <div className="flex flex-col">
                                        <span className="text-[9px] font-black text-gray-700 uppercase tracking-[0.2em] leading-none mb-1 italic">Counterparty</span>
                                        <span className="text-sm font-black text-gray-400 uppercase italic tracking-tighter">{userType === 'producer' ? contract.talent_name : contract.producer_name}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 py-4 border-b border-white/5">
                                    <CalendarIcon className="w-4 h-4 text-brand-gold" />
                                    <div className="flex flex-col">
                                        <span className="text-[9px] font-black text-gray-700 uppercase tracking-[0.2em] leading-none mb-1 italic">Last Update</span>
                                        <span className="text-sm font-black text-gray-400 uppercase italic tracking-tighter">{new Date(contract.updated_at).toLocaleDateString()}</span>
                                    </div>
                                </div>
                                {contract.amount && (
                                    <div className="pt-8">
                                        <p className="text-[9px] font-black text-gray-700 uppercase tracking-[0.3em] mb-2 italic">Acquisition Value</p>
                                        <p className="text-3xl font-black text-brand-gold italic tracking-tighter leading-none">
                                            {new Intl.NumberFormat('en-PK', { style: 'currency', currency: contract.currency || 'PKR', maximumFractionDigits: 0 }).format(contract.amount)}
                                        </p>
                                    </div>
                                )}
                            </div>

                            <button className="w-full py-5 bg-white text-black text-[10px] font-black uppercase tracking-[0.3em] rounded-2xl hover:bg-brand-gold transition-all shadow-3xl flex items-center justify-center gap-3 italic">
                                Access Protocol
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </motion.div>
                    ))
                ) : (
                    <div className="col-span-full py-40 bg-zinc-950/40 backdrop-blur-3xl rounded-[4rem] border border-white/5 shadow-3xl flex flex-col items-center justify-center text-center px-12 relative overflow-hidden group">
                        <div className="w-32 h-32 bg-brand-gold/5 rounded-[3rem] flex items-center justify-center mb-10 border border-brand-gold/10 relative z-10 shadow-2xl">
                            <Shield className="w-14 h-14 text-brand-gold/20" />
                        </div>
                        <h3 className="text-4xl font-black text-white mb-6 tracking-tighter uppercase italic relative z-10">Archive Vacant</h3>
                        <p className="text-gray-500 font-medium max-w-sm mb-12 relative z-10 leading-relaxed uppercase tracking-tight text-[11px]">No professional agreements have been initialized within your secure perimeter.</p>
                        <button className="bg-white text-black px-12 py-5 rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] hover:bg-brand-gold transition-all shadow-xl relative z-10 hover:scale-105 italic">
                            Initialize Protocol
                        </button>
                    </div>
                )}
            </div>

            {/* Detail Modal */}
            <AnimatePresence>
                {selectedContract && (
                    <div
                        className="fixed inset-0 bg-black/95 backdrop-blur-2xl z-[120] flex items-end sm:items-center justify-center p-0 lg:p-12 transition-all"
                        onClick={() => setSelectedContract(null)}
                    >
                        <motion.div
                            initial={{ y: '100%', opacity: 0, scale: 0.95 }}
                            animate={{ y: 0, opacity: 1, scale: 1 }}
                            exit={{ y: '100%', opacity: 0, scale: 0.95 }}
                            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                            className="bg-zinc-950/80 backdrop-blur-3xl rounded-t-[4rem] sm:rounded-[4rem] max-w-6xl w-full shadow-[0_100px_200px_-50px_rgba(0,0,0,1)] max-h-[95vh] sm:max-h-[90vh] overflow-hidden flex flex-col border border-white/10 relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="p-10 md:p-16 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-10 bg-black/40 backdrop-blur-3xl relative z-20">
                                <div className="max-w-xl">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-8 h-px bg-brand-gold/50" />
                                        <span className="text-[10px] font-black text-brand-gold uppercase tracking-[0.4em] italic leading-none">Agreement Unit #{selectedContract.id.slice(0, 8)}</span>
                                    </div>
                                    <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase italic leading-none">{selectedContract.title}</h2>
                                    <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.4em] mt-6 italic">Verified secure node documentation</p>
                                </div>
                                <button
                                    onClick={() => setSelectedContract(null)}
                                    className="absolute md:relative top-10 right-10 p-5 bg-white/5 text-gray-400 hover:bg-brand-gold hover:text-black transition-all rounded-full border border-white/10 shadow-3xl"
                                    aria-label="Close protocol"
                                >
                                    <X className="w-8 h-8" />
                                </button>
                            </div>

                            <div className="p-10 md:p-20 space-y-16 overflow-y-auto flex-1 luxury-scroll bg-transparent">
                                <div className="bg-zinc-900/40 p-12 md:p-20 rounded-[3rem] border border-white/5 font-serif text-xl md:text-2xl leading-relaxed text-gray-300 shadow-2xl relative overflow-hidden group">
                                    <div className="absolute top-0 left-0 w-2 h-full bg-brand-gold shadow-[0_0_30px_rgba(212,175,55,0.3)]"></div>
                                    {selectedContract.content.split('\n').map((para, i) => (
                                        <p key={i} className="mb-8 last:mb-0 first-letter:text-6xl first-letter:font-black first-letter:text-brand-gold first-letter:mr-4 first-letter:float-left first-letter:leading-none">
                                            {para}
                                        </p>
                                    ))}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    <div className={`p-10 rounded-[3rem] border transition-all duration-700 flex flex-col justify-between h-[300px] ${selectedContract.producer_signed_at ? 'bg-green-500/5 border-green-500/20' : 'bg-white/5 border-white/10'}`}>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em] mb-6 italic">Producer Clearance</p>
                                            <div className="flex items-center gap-6">
                                                <div className={`w-20 h-20 rounded-[2.5rem] flex items-center justify-center transition-all ${selectedContract.producer_signed_at ? 'bg-green-500 text-white shadow-[0_0_50px_rgba(34,197,94,0.3)]' : 'bg-zinc-900 text-gray-700'}`}>
                                                    <CheckCircle className="w-10 h-10" />
                                                </div>
                                                <div className="flex flex-col">
                                                    {selectedContract.producer_signed_at ? (
                                                        <>
                                                            <span className="text-3xl font-black text-white italic tracking-tighter uppercase leading-none mb-1">{selectedContract.producer_name}</span>
                                                            <span className="text-[10px] font-black text-green-500 uppercase mt-4 tracking-widest italic leading-none bg-green-500/10 px-3 py-1.5 rounded-lg border border-green-500/20 w-fit">Validated • {new Date(selectedContract.producer_signed_at).toLocaleDateString()}</span>
                                                        </>
                                                    ) : (
                                                        <span className="text-xl font-black text-gray-700 italic uppercase tracking-tighter animate-pulse">Pending Auth</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className={`p-10 rounded-[3rem] border transition-all duration-700 flex flex-col justify-between h-[300px] ${selectedContract.talent_signed_at ? 'bg-green-500/5 border-green-500/20' : 'bg-white/5 border-white/10'}`}>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em] mb-6 italic">Talent Authorization</p>
                                            <div className="flex items-center gap-6">
                                                <div className={`w-20 h-20 rounded-[2.5rem] flex items-center justify-center transition-all ${selectedContract.talent_signed_at ? 'bg-green-500 text-white shadow-[0_0_50px_rgba(34,197,94,0.3)]' : 'bg-zinc-900 text-gray-700'}`}>
                                                    <CheckCircle className="w-10 h-10" />
                                                </div>
                                                <div className="flex flex-col">
                                                    {selectedContract.talent_signed_at ? (
                                                        <>
                                                            <span className="text-3xl font-black text-white italic tracking-tighter uppercase leading-none mb-1">{selectedContract.talent_name}</span>
                                                            <span className="text-[10px] font-black text-green-500 uppercase mt-4 tracking-widest italic leading-none bg-green-500/10 px-3 py-1.5 rounded-lg border border-green-500/20 w-fit">Validated • {new Date(selectedContract.talent_signed_at).toLocaleDateString()}</span>
                                                        </>
                                                    ) : (
                                                        <span className="text-xl font-black text-gray-700 italic uppercase tracking-tighter animate-pulse">Pending Auth</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-10 md:p-16 bg-black/60 backdrop-blur-3xl border-t border-white/5 flex flex-col md:flex-row gap-6 relative z-20">
                                <button
                                    onClick={() => setSelectedContract(null)}
                                    className="flex-1 py-5 bg-zinc-950 border border-white/10 text-gray-500 font-black uppercase tracking-[0.3em] text-[10px] rounded-2xl hover:text-white transition-all shadow-3xl italic"
                                >
                                    Dismiss protocol
                                </button>
                                {((userType === 'producer' && !selectedContract.producer_signed_at) ||
                                    (userType === 'talent' && !selectedContract.talent_signed_at)) && (
                                        <button
                                            onClick={handleSign}
                                            className="flex-[2] py-5 bg-white text-black font-black uppercase tracking-[0.3em] text-[10px] rounded-2xl border-none hover:bg-brand-gold transition-all shadow-xl active:scale-95 flex items-center justify-center gap-4 group italic"
                                        >
                                            <CheckCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
                                            Certify Digital Signature
                                        </button>
                                    )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
