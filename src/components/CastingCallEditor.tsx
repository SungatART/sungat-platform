import { useState } from 'react';
import { Plus, Trash2, Save, X } from 'lucide-react';
import { CastingCall } from './CastingCallBoard';

interface CastingCallEditorProps {
    onSave: (castingCall: Partial<CastingCall>) => void;
    onCancel: () => void;
    initialData?: Partial<CastingCall>;
}

export function CastingCallEditor({ onSave, onCancel, initialData }: CastingCallEditorProps) {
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
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl my-8 flex flex-col max-h-[90vh]">
                <div className="p-6 border-b border-gray-200 bg-black text-white rounded-t-2xl flex justify-between items-center">
                    <h2 className="text-2xl font-black">Create Casting Call</h2>
                    <button onClick={onCancel} className="p-2 hover:bg-white/10 rounded-lg transition-colors" aria-label="Close Editor">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-8 space-y-8 overflow-y-auto flex-1">
                    {/* Basic Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="project-title" className="text-sm font-bold text-gray-900">Project Title</label>
                            <input
                                id="project-title"
                                type="text"
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors"
                                placeholder="e.g. Dastaan-e-Ishq"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="prod-company" className="text-sm font-bold text-gray-900">Production Company</label>
                            <input
                                id="prod-company"
                                type="text"
                                value={formData.productionCompany}
                                onChange={e => setFormData({ ...formData, productionCompany: e.target.value })}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors"
                                placeholder="Your Production House"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="project-type" className="text-sm font-bold text-gray-900">Project Type</label>
                            <select
                                id="project-type"
                                value={formData.projectType}
                                onChange={e => setFormData({ ...formData, projectType: e.target.value as CastingCall['projectType'] })}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors"
                                aria-label="Project Type"
                            >
                                <option value="film">Film</option>
                                <option value="tv">TV Series</option>
                                <option value="commercial">Commercial</option>
                                <option value="web-series">Web Series</option>
                                <option value="theater">Theater</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="location" className="text-sm font-bold text-gray-900">Location</label>
                            <input
                                id="location"
                                type="text"
                                value={formData.location}
                                onChange={e => setFormData({ ...formData, location: e.target.value })}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors"
                                placeholder="e.g. Karachi, Lahore"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="budget" className="text-sm font-bold text-gray-900">Budget Range</label>
                            <input
                                id="budget"
                                type="text"
                                value={formData.budget}
                                onChange={e => setFormData({ ...formData, budget: e.target.value })}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors"
                                placeholder="e.g. 50k - 100k PKR"
                                title="Enter the budget range for this project"
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="deadline" className="text-sm font-bold text-gray-900">Application Deadline</label>
                            <input
                                id="deadline"
                                type="date"
                                value={formData.applicationDeadline ? new Date(formData.applicationDeadline).toISOString().split('T')[0] : ''}
                                onChange={e => setFormData({ ...formData, applicationDeadline: new Date(e.target.value) })}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors"
                                title="Select the application deadline"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="shoot-start" className="text-sm font-bold text-gray-900">Shooting Start Date</label>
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
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors"
                                title="Select the shooting start date"
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="shoot-end" className="text-sm font-bold text-gray-900">Shooting End Date</label>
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
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors"
                                title="Select the shooting end date"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="description" className="text-sm font-bold text-gray-900">Description</label>
                        <textarea
                            id="description"
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors h-32"
                            placeholder="Describe the project and what you're looking for..."
                            required
                        />
                    </div>

                    {/* Roles Section */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xl font-black text-gray-900 font-montserrat">Available Roles</h3>
                            <span className="text-sm font-bold text-gray-500">{formData.roles?.length || 0} roles added</span>
                        </div>

                        <div className="bg-gray-50 p-6 rounded-2xl border-2 border-dashed border-gray-300 space-y-4 mb-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label htmlFor="new-role-name" className="text-xs font-bold text-gray-500 uppercase tracking-wider">Role Name *</label>
                                    <input
                                        id="new-role-name"
                                        type="text"
                                        value={newRole.name}
                                        onChange={e => setNewRole({ ...newRole, name: e.target.value })}
                                        placeholder="e.g. Lead Actor, Background Artist"
                                        className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg text-sm focus:border-black outline-none transition-all"
                                        title="Enter the name of the role"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label htmlFor="new-role-compensation" className="text-xs font-bold text-gray-500 uppercase tracking-wider">Compensation</label>
                                    <input
                                        id="new-role-compensation"
                                        type="text"
                                        value={newRole.compensation}
                                        onChange={e => setNewRole({ ...newRole, compensation: e.target.value })}
                                        placeholder="e.g. 10k/day, Paid, Non-Paid"
                                        className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg text-sm focus:border-black outline-none transition-all"
                                        title="Enter the compensation for this role"
                                    />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label htmlFor="new-role-description" className="text-xs font-bold text-gray-500 uppercase tracking-wider">Role description *</label>
                                <textarea
                                    id="new-role-description"
                                    value={newRole.description}
                                    onChange={e => setNewRole({ ...newRole, description: e.target.value })}
                                    placeholder="Describe the character, age range, look, etc."
                                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg text-sm h-24 focus:border-black outline-none transition-all resize-none"
                                    title="Enter the description for this role"
                                />
                            </div>
                            <button
                                onClick={handleAddRole}
                                disabled={!newRole.name || !newRole.description}
                                className="w-full py-3 bg-black text-white font-bold rounded-xl hover:bg-gray-800 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                <Plus className="w-4 h-4" />
                                Add Role to Project
                            </button>
                        </div>

                        <div className="space-y-3">
                            {formData.roles?.map((role, idx) => (
                                <div key={idx} className="flex items-start justify-between p-5 bg-white border-2 border-gray-100 rounded-2xl group hover:border-black transition-all">
                                    <div className="flex-1">
                                        <p className="font-extrabold text-gray-900 group-hover:text-black">{role.name}</p>
                                        <p className="text-sm text-gray-600 line-clamp-2">{role.description}</p>
                                        {role.compensation && (
                                            <p className="text-xs text-green-600 font-black mt-2 bg-green-50 px-2 py-1 rounded w-fit">{role.compensation}</p>
                                        )}
                                    </div>
                                    <button
                                        onClick={() => handleRemoveRole(idx)}
                                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all ml-4"
                                        aria-label={`Remove role ${role.name}`}
                                        title={`Remove role ${role.name}`}
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Requirements & Perks */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Requirements Section */}
                        <div className="space-y-4">
                            <h3 className="text-xl font-black text-gray-900 font-montserrat">General Requirements</h3>
                            <div className="flex gap-2">
                                <div className="flex-1 space-y-1">
                                    <input
                                        id="new-requirement"
                                        type="text"
                                        value={newRequirement}
                                        onChange={e => setNewRequirement(e.target.value)}
                                        onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddRequirement())}
                                        className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:border-black outline-none transition-all text-sm"
                                        placeholder="e.g. Must have valid CNIC"
                                        aria-label="New general requirement"
                                        title="Enter a general requirement for the project"
                                    />
                                </div>
                                <button
                                    onClick={handleAddRequirement}
                                    className="p-2 bg-black text-white rounded-xl hover:bg-gray-800 transition-all flex-shrink-0"
                                    aria-label="Add Requirement"
                                    title="Add Requirement"
                                >
                                    <Plus className="w-6 h-6" />
                                </button>
                            </div>
                            <ul className="space-y-2">
                                {formData.requirements?.map((req, idx) => (
                                    <li key={idx} className="flex items-center justify-between p-3 bg-gray-50 border-2 border-transparent rounded-xl hover:border-gray-200 transition-all">
                                        <span className="text-sm font-medium text-gray-700">{req}</span>
                                        <button
                                            onClick={() => handleRemoveRequirement(idx)}
                                            className="text-gray-400 hover:text-red-500 transition-colors p-1"
                                            aria-label={`Remove requirement ${req}`}
                                            title={`Remove requirement ${req}`}
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                            {(!formData.requirements || formData.requirements.length === 0) && (
                                <p className="text-sm text-gray-400 italic">No general requirements added</p>
                            )}
                        </div>

                        {/* Perks Section */}
                        <div className="space-y-4">
                            <h3 className="text-xl font-black text-gray-900 font-montserrat">Perks & Benefits</h3>
                            <div className="flex gap-2">
                                <div className="flex-1 space-y-1">
                                    <input
                                        id="new-perk"
                                        type="text"
                                        value={newPerk}
                                        onChange={e => setNewPerk(e.target.value)}
                                        onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddPerk())}
                                        className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:border-black outline-none transition-all text-sm"
                                        placeholder="e.g. Travel allowance, Food provided"
                                        aria-label="New perk"
                                        title="Enter a perk or benefit"
                                    />
                                </div>
                                <button
                                    onClick={handleAddPerk}
                                    className="p-2 bg-black text-white rounded-xl hover:bg-gray-800 transition-all flex-shrink-0"
                                    aria-label="Add Perk"
                                    title="Add Perk"
                                >
                                    <Plus className="w-6 h-6" />
                                </button>
                            </div>
                            <ul className="space-y-2">
                                {formData.perks?.map((perk, idx) => (
                                    <li key={idx} className="flex items-center justify-between p-3 bg-green-50/50 border-2 border-transparent rounded-xl hover:border-green-100 transition-all">
                                        <span className="text-sm font-medium text-green-800">{perk}</span>
                                        <button
                                            onClick={() => handleRemovePerk(idx)}
                                            className="text-green-400 hover:text-red-500 transition-colors p-1"
                                            aria-label={`Remove perk ${perk}`}
                                            title={`Remove perk ${perk}`}
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                            {(!formData.perks || formData.perks.length === 0) && (
                                <p className="text-sm text-gray-400 italic">No perks added yet</p>
                            )}
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-gray-200 bg-gray-50 rounded-b-2xl flex flex-col sm:flex-row justify-end gap-3 sm:gap-4">
                    <button
                        onClick={onCancel}
                        className="w-full sm:w-auto px-6 py-3 bg-white border border-gray-300 font-bold rounded-xl hover:bg-gray-50 transition-colors order-2 sm:order-1"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => {
                            if (!formData.title || !formData.productionCompany || !formData.location || !formData.description) {
                                alert('Please fill in all required fields');
                                return;
                            }
                            onSave(formData);
                        }}
                        className="w-full sm:w-auto px-6 py-3 bg-black text-white font-bold rounded-xl hover:bg-gray-900 transition-colors flex items-center justify-center gap-2 order-1 sm:order-2"
                    >
                        <Save className="w-5 h-5" />
                        Save Casting Call
                    </button>
                </div>
            </div>
        </div>
    );
}
