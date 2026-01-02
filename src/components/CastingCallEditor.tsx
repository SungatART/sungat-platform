import { useState } from 'react';
import { Plus, Trash2, Save, X, Target, Users, MapPin, DollarSign, Calendar, Briefcase, Info } from 'lucide-react';
import { CastingCall } from './CastingCallBoard';
import { useToast } from '../contexts/ToastContext';
import { Spotlight } from './Spotlight';
import { motion, AnimatePresence } from 'framer-motion';

interface CastingCallEditorProps {
    onSave: (castingCall: Partial<CastingCall>) => void;
    onCancel: () => void;
    initialData?: Partial<CastingCall>;
}

export function CastingCallEditor({ onSave, onCancel, initialData }: CastingCallEditorProps) {
    const { showError, showSuccess } = useToast();
    const [formData, setFormData] = useState<Partial<CastingCall>>({
        title: '',
        productionCompany: '',
        projectType: 'film',
        location: '',
        description: '',
        roles: [],
        requirements: [],
        ...initialData
    });

    const [newRole, setNewRole] = useState({ name: '', description: '', compensation: '', requirements: [] as string[] });
    const [newRequirement, setNewRequirement] = useState('');
    const [newPerk, setNewPerk] = useState('');

    const handleAddRole = () => {
        if (!newRole.name || !newRole.description) return;
        setFormData(prev => ({
            ...prev,
            roles: [...(prev.roles || []), { ...newRole, requirements: [] }]
        }));
        setNewRole({ name: '', description: '', compensation: '', requirements: [] });
        showSuccess('New role profile defined');
    };

    const handleRemoveRole = (index: number) => {
        setFormData(prev => ({
            ...prev,
            roles: prev.roles?.filter((_, i) => i !== index)
        }));
    };

    const handleAddRequirement = () => {
        if (!newRequirement.trim()) return;
        setFormData(prev => ({
            ...prev,
            requirements: [...(prev.requirements || []), newRequirement]
        }));
        setNewRequirement('');
    };

    const handleRemoveRequirement = (index: number) => {
        setFormData(prev => ({
            ...prev,
            requirements: prev.requirements?.filter((_, i) => i !== index)
        }));
    };

    const handleAddPerk = () => {
        if (!newPerk.trim()) return;
        setFormData(prev => ({
            ...prev,
            perks: [...(prev.perks || []), newPerk]
        }));
        setNewPerk('');
    };

    const handleRemovePerk = (index: number) => {
        setFormData(prev => ({
            ...prev,
            perks: prev.perks?.filter((_, i) => i !== index)
        }));
    };

    return (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-[130] flex items-start justify-center overflow-y-auto font-body">
            <div className="w-full min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-12">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="bg-zinc-900 border border-white/5 rounded-[2.5rem] w-full max-w-6xl shadow-3xl relative overflow-hidden my-12"
                >
                    <Spotlight className="-top-40 left-0" fill="gray" />

                    {/* Header - Sticky */}
                    <div className="sticky top-0 bg-zinc-900/80 backdrop-blur-md z-20 p-8 sm:p-12 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-8">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-px bg-brand-gold/50" />
                                <span className="text-[10px] font-black text-brand-gold uppercase tracking-[0.4em] italic leading-none">Intelligence Distribution</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase italic leading-none">
                                Deploy <span className="text-brand-gold not-italic">Casting Call</span>
                            </h2>
                            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.4em] mt-6 italic">Broadcast operational opportunity to the network</p>
                        </div>
                        <button
                            onClick={onCancel}
                            className="p-4 bg-white/5 text-gray-400 hover:bg-brand-gold hover:text-black transition-all rounded-full border border-white/10 shadow-3xl group"
                            aria-label="Abort broadcast"
                        >
                            <X className="w-8 h-8 group-hover:rotate-90 transition-transform duration-500" />
                        </button>
                    </div>

                    <div className="p-8 sm:p-12 md:p-16 space-y-16 lg:space-y-24">
                        {/* Section 1: Strategic Parameters */}
                        <section>
                            <h3 className="text-lg font-black text-white mb-10 flex items-center gap-4">
                                <Target className="w-6 h-6 text-brand-gold" />
                                <span className="uppercase tracking-[0.3em] text-sm italic">Strategic Parameters</span>
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                <div className="space-y-3">
                                    <label htmlFor="project-title" className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1 italic">Project Codename *</label>
                                    <input
                                        id="project-title"
                                        type="text"
                                        value={formData.title}
                                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white font-black italic focus:border-brand-gold/50 outline-none transition-all placeholder:text-gray-800"
                                        placeholder="DIRECTIVE NAME"
                                        required
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label htmlFor="prod-company" className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1 italic">Authorized Entity *</label>
                                    <input
                                        id="prod-company"
                                        type="text"
                                        value={formData.productionCompany}
                                        onChange={e => setFormData({ ...formData, productionCompany: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white font-black italic focus:border-brand-gold/50 outline-none transition-all placeholder:text-gray-800"
                                        placeholder="PRODUCTION HUB"
                                        required
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label htmlFor="project-type" className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1 italic">Mission Type *</label>
                                    <select
                                        id="project-type"
                                        value={formData.projectType}
                                        onChange={e => setFormData({ ...formData, projectType: e.target.value as CastingCall['projectType'] })}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white font-black italic focus:border-brand-gold/50 outline-none transition-all appearance-none cursor-pointer"
                                    >
                                        <option value="film" className="bg-zinc-900">Cinematic Film</option>
                                        <option value="tv" className="bg-zinc-900">Broadcast Series</option>
                                        <option value="commercial" className="bg-zinc-900">Commercial Intel</option>
                                        <option value="web-series" className="bg-zinc-900">Network Series</option>
                                        <option value="theater" className="bg-zinc-900">Live Theater</option>
                                    </select>
                                </div>
                                <div className="space-y-3">
                                    <label htmlFor="location" className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1 italic">Operational Zone *</label>
                                    <div className="relative group">
                                        <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-700 group-focus-within:text-brand-gold transition-colors" />
                                        <input
                                            id="location"
                                            type="text"
                                            value={formData.location}
                                            onChange={e => setFormData({ ...formData, location: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 pl-14 text-white font-black italic focus:border-brand-gold/50 outline-none transition-all placeholder:text-gray-800"
                                            placeholder="GEOSPATIAL LOCATION"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label htmlFor="budget" className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1 italic">Resource Allocation</label>
                                    <div className="relative group">
                                        <DollarSign className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-700 group-focus-within:text-brand-gold transition-colors" />
                                        <input
                                            id="budget"
                                            type="text"
                                            value={formData.budget}
                                            onChange={e => setFormData({ ...formData, budget: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 pl-14 text-white font-black italic focus:border-brand-gold/50 outline-none transition-all placeholder:text-gray-800"
                                            placeholder="ESTIMATED BUDGET"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label htmlFor="deadline" className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1 italic">Intake Termination</label>
                                    <div className="relative group">
                                        <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-700 group-focus-within:text-brand-gold transition-colors" />
                                        <input
                                            id="deadline"
                                            type="date"
                                            value={formData.applicationDeadline ? new Date(formData.applicationDeadline).toISOString().split('T')[0] : ''}
                                            onChange={e => setFormData({ ...formData, applicationDeadline: new Date(e.target.value) })}
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 pl-14 text-white font-black italic focus:border-brand-gold/50 outline-none transition-all"
                                        />
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h3 className="text-lg font-black text-white mb-10 flex items-center gap-4">
                                <Briefcase className="w-6 h-6 text-brand-gold" />
                                <span className="uppercase tracking-[0.3em] text-sm italic">Mission Intelligence</span>
                            </h3>
                            <div className="space-y-8">
                                <div className="space-y-3">
                                    <label htmlFor="description" className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1 italic">Directive Briefing *</label>
                                    <textarea
                                        id="description"
                                        value={formData.description}
                                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-[2rem] p-8 text-white font-medium focus:border-brand-gold/50 outline-none transition-all min-h-[160px] leading-relaxed"
                                        placeholder="Describe the narrative scope, tone, and operational requirements..."
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-black/40 p-10 rounded-[3rem] border border-white/5">
                                    <div className="space-y-3">
                                        <label htmlFor="shoot-start" className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1 italic">Deployment Start</label>
                                        <input
                                            id="shoot-start"
                                            type="date"
                                            value={formData.shootingDates?.start ? new Date(formData.shootingDates.start).toISOString().split('T')[0] : ''}
                                            onChange={e => setFormData({
                                                ...formData,
                                                shootingDates: {
                                                    start: new Date(e.target.value),
                                                    end: formData.shootingDates?.end || new Date(e.target.value)
                                                }
                                            })}
                                            className="w-full bg-zinc-900 border border-white/10 rounded-2xl p-5 text-white font-black italic focus:border-brand-gold/50 outline-none transition-all"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label htmlFor="shoot-end" className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1 italic">Deployment Termination</label>
                                        <input
                                            id="shoot-end"
                                            type="date"
                                            value={formData.shootingDates?.end ? new Date(formData.shootingDates.end).toISOString().split('T')[0] : ''}
                                            onChange={e => setFormData({
                                                ...formData,
                                                shootingDates: {
                                                    start: formData.shootingDates?.start || new Date(e.target.value),
                                                    end: new Date(e.target.value)
                                                }
                                            })}
                                            className="w-full bg-zinc-900 border border-white/10 rounded-2xl p-5 text-white font-black italic focus:border-brand-gold/50 outline-none transition-all"
                                        />
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Section 2: Personal Assets (Roles) */}
                        <section>
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-12">
                                <h3 className="text-lg font-black text-white flex items-center gap-4">
                                    <Users className="w-6 h-6 text-brand-gold" />
                                    <span className="uppercase tracking-[0.3em] text-sm italic">Persona Requirements</span>
                                </h3>
                                <span className="bg-brand-gold/10 text-brand-gold px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest italic border border-brand-gold/20">
                                    {formData.roles?.length || 0} Assets Defined
                                </span>
                            </div>

                            <div className="bg-white/5 backdrop-blur-3xl p-10 lg:p-12 rounded-[3.5rem] border border-white/5 space-y-8 mb-12 shadow-3xl">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label htmlFor="new-role-name" className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1 italic">Designation *</label>
                                        <input
                                            id="new-role-name"
                                            type="text"
                                            value={newRole.name}
                                            onChange={e => setNewRole({ ...newRole, name: e.target.value })}
                                            placeholder="e.g. ALPHA LEAD"
                                            className="w-full bg-zinc-900 border border-white/10 rounded-2xl p-5 text-white font-black italic focus:border-brand-gold/50 outline-none transition-all placeholder:text-gray-800"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label htmlFor="new-role-compensation" className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1 italic">Allocation Terms</label>
                                        <input
                                            id="new-role-compensation"
                                            type="text"
                                            value={newRole.compensation}
                                            onChange={e => setNewRole({ ...newRole, compensation: e.target.value })}
                                            placeholder="e.g. 50K PER UNIT"
                                            className="w-full bg-zinc-900 border border-white/10 rounded-2xl p-5 text-white font-black italic focus:border-brand-gold/50 outline-none transition-all placeholder:text-gray-800"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label htmlFor="new-role-description" className="text-[10px] font-black text-gray-600 uppercase tracking-widest ml-1 italic">Asset Specification *</label>
                                    <textarea
                                        id="new-role-description"
                                        value={newRole.description}
                                        onChange={e => setNewRole({ ...newRole, description: e.target.value })}
                                        placeholder="Describe the aesthetic, physical, and technical parameters required..."
                                        className="w-full bg-zinc-900 border border-white/10 rounded-[2rem] p-8 text-white font-medium focus:border-brand-gold/50 outline-none transition-all h-32 resize-none"
                                    />
                                </div>
                                <button
                                    onClick={handleAddRole}
                                    disabled={!newRole.name || !newRole.description}
                                    className="w-full py-6 bg-white text-black font-black uppercase tracking-[0.3em] text-[10px] rounded-2xl hover:bg-brand-gold transition-all disabled:opacity-20 flex items-center justify-center gap-3 italic shadow-2xl"
                                >
                                    <Plus className="w-5 h-5" />
                                    Define Asset Capability
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <AnimatePresence>
                                    {formData.roles?.map((role, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20 }}
                                            className="group flex flex-col justify-between p-10 bg-zinc-950/40 border border-white/10 rounded-[2.5rem] hover:border-brand-gold/40 transition-all duration-500 shadow-2xl"
                                        >
                                            <div>
                                                <div className="flex items-center justify-between mb-6">
                                                    <h4 className="font-black text-2xl text-white tracking-tighter uppercase italic group-hover:text-brand-gold transition-colors">{role.name}</h4>
                                                    {role.compensation && (
                                                        <span className="text-[8px] font-black text-black bg-brand-gold px-3 py-1 rounded-lg uppercase tracking-widest italic">{role.compensation}</span>
                                                    )}
                                                </div>
                                                <p className="text-sm text-gray-500 line-clamp-3 font-medium leading-relaxed italic">{role.description}</p>
                                            </div>
                                            <div className="flex justify-end mt-8">
                                                <button
                                                    onClick={() => handleRemoveRole(idx)}
                                                    className="p-3 text-gray-700 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                                                    aria-label={`Discard designation ${role.name}`}
                                                >
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </section>

                        {/* Section 3: Protocols & Incentives */}
                        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            {/* Requirements Section */}
                            <div className="space-y-10">
                                <h3 className="text-lg font-black text-white flex items-center gap-4">
                                    <Info className="w-6 h-6 text-brand-gold" />
                                    <span className="uppercase tracking-[0.3em] text-sm italic">General Protocols</span>
                                </h3>
                                <div className="bg-zinc-950/60 p-10 rounded-[3rem] border border-white/5 space-y-8">
                                    <div className="flex gap-4">
                                        <input
                                            type="text"
                                            value={newRequirement}
                                            onChange={e => setNewRequirement(e.target.value)}
                                            onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddRequirement())}
                                            className="flex-1 bg-zinc-900 border border-white/10 rounded-2xl p-5 text-white font-black italic focus:border-brand-gold/50 outline-none transition-all placeholder:text-gray-800"
                                            placeholder="Mission Requirement"
                                        />
                                        <button
                                            onClick={handleAddRequirement}
                                            className="w-16 h-16 bg-white/5 text-brand-gold rounded-2xl hover:bg-white hover:text-black transition-all border border-brand-gold/20 flex items-center justify-center shrink-0 shadow-2xl"
                                            aria-label="Add Instruction"
                                        >
                                            <Plus className="w-8 h-8" />
                                        </button>
                                    </div>
                                    <div className="space-y-4">
                                        {formData.requirements?.map((req, idx) => (
                                            <div key={idx} className="flex items-center justify-between p-5 bg-white/5 border border-white/5 rounded-2xl group hover:border-white/20 transition-all font-black text-[10px] uppercase tracking-widest italic text-gray-400">
                                                <span className="flex-1 truncate inline-flex items-center gap-3">
                                                    <div className="w-2 h-2 bg-brand-gold rounded-full" />
                                                    {req}
                                                </span>
                                                <button
                                                    onClick={() => handleRemoveRequirement(idx)}
                                                    className="text-gray-700 hover:text-red-500 transition-colors p-2"
                                                    aria-label="Discard Protocol"
                                                >
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Perks Section */}
                            <div className="space-y-10">
                                <h3 className="text-lg font-black text-white flex items-center gap-4">
                                    <Target className="w-6 h-6 text-brand-gold" />
                                    <span className="uppercase tracking-[0.3em] text-sm italic">Strategic Incentives</span>
                                </h3>
                                <div className="bg-zinc-950/60 p-10 rounded-[3rem] border border-white/5 space-y-8">
                                    <div className="flex gap-4">
                                        <input
                                            type="text"
                                            value={newPerk}
                                            onChange={e => setNewPerk(e.target.value)}
                                            onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddPerk())}
                                            className="flex-1 bg-zinc-900 border border-white/10 rounded-2xl p-5 text-white font-black italic focus:border-brand-gold/50 outline-none transition-all placeholder:text-gray-800"
                                            placeholder="Network Incentive"
                                        />
                                        <button
                                            onClick={handleAddPerk}
                                            className="w-16 h-16 bg-white/5 text-brand-gold rounded-2xl hover:bg-white hover:text-black transition-all border border-brand-gold/20 flex items-center justify-center shrink-0 shadow-2xl"
                                            aria-label="Add Incentive"
                                        >
                                            <Plus className="w-8 h-8" />
                                        </button>
                                    </div>
                                    <div className="space-y-4">
                                        {formData.perks?.map((perk, idx) => (
                                            <div key={idx} className="flex items-center justify-between p-5 bg-brand-gold/5 border border-brand-gold/10 rounded-2xl group hover:border-brand-gold/30 transition-all font-black text-[10px] uppercase tracking-widest italic text-brand-gold">
                                                <span className="flex-1 truncate inline-flex items-center gap-3">
                                                    <div className="w-2 h-2 bg-brand-gold shadow-[0_0_10px_rgba(212,175,55,1)] rounded-full" />
                                                    {perk}
                                                </span>
                                                <button
                                                    onClick={() => handleRemovePerk(idx)}
                                                    className="text-brand-gold/50 hover:text-red-500 transition-colors p-2"
                                                    aria-label="Discard Incentive"
                                                >
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Actions - Sticky */}
                    <div className="sticky bottom-0 bg-zinc-900/80 backdrop-blur-md p-8 sm:p-12 border-t border-white/5 flex flex-col sm:flex-row justify-end gap-6">
                        <button
                            onClick={onCancel}
                            className="w-full sm:w-auto px-10 py-5 bg-white/5 border border-white/10 font-black text-gray-500 rounded-2xl hover:text-white transition-all text-[10px] uppercase tracking-[0.3em] order-2 sm:order-1 italic"
                        >
                            Abort Transmission
                        </button>
                        <button
                            onClick={() => {
                                if (!formData.title || !formData.productionCompany || !formData.location || !formData.description) {
                                    showError('Missing strategic parameters. Complete all required fields.');
                                    return;
                                }
                                showSuccess('Operational broadcast established');
                                onSave(formData);
                            }}
                            className="w-full sm:w-auto px-12 py-5 bg-white text-black font-black rounded-2xl hover:bg-brand-gold transition-all flex items-center justify-center gap-4 order-1 sm:order-2 text-[10px] uppercase tracking-[0.3em] shadow-2xl italic group"
                        >
                            <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            Initialize Broadcast
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
