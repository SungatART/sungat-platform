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
                            <label className="text-sm font-bold text-gray-900">Project Title</label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors"
                                placeholder="e.g. Dastaan-e-Ishq"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-900">Production Company</label>
                            <input
                                type="text"
                                value={formData.productionCompany}
                                onChange={e => setFormData({ ...formData, productionCompany: e.target.value })}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors"
                                placeholder="Your Production House"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-900">Project Type</label>
                            <select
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
                            <label className="text-sm font-bold text-gray-900">Location</label>
                            <input
                                type="text"
                                value={formData.location}
                                onChange={e => setFormData({ ...formData, location: e.target.value })}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors"
                                placeholder="e.g. Karachi, Lahore"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-900">Description</label>
                        <textarea
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors h-32"
                            placeholder="Describe the project and what you're looking for..."
                        />
                    </div>

                    {/* Roles Section */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xl font-black text-gray-900">Roles</h3>
                            <span className="text-sm text-gray-500">{formData.roles?.length || 0} roles added</span>
                        </div>

                        <div className="bg-gray-50 p-6 rounded-xl border-2 border-dashed border-gray-300 space-y-4 mb-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    value={newRole.name}
                                    onChange={e => setNewRole({ ...newRole, name: e.target.value })}
                                    placeholder="Role Name (e.g. Lead Actor)"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm"
                                />
                                <input
                                    type="text"
                                    value={newRole.compensation}
                                    onChange={e => setNewRole({ ...newRole, compensation: e.target.value })}
                                    placeholder="Compensation (optional)"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm"
                                />
                            </div>
                            <textarea
                                value={newRole.description}
                                onChange={e => setNewRole({ ...newRole, description: e.target.value })}
                                placeholder="Role Description"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm h-20"
                            />
                            <button
                                onClick={handleAddRole}
                                disabled={!newRole.name || !newRole.description}
                                className="w-full py-2 bg-black text-white font-bold rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
                            >
                                <Plus className="w-4 h-4 inline mr-2" />
                                Add Role
                            </button>
                        </div>

                        <div className="space-y-3">
                            {formData.roles?.map((role, idx) => (
                                <div key={idx} className="flex items-start justify-between p-4 bg-white border border-gray-200 rounded-xl">
                                    <div>
                                        <p className="font-bold text-gray-900">{role.name}</p>
                                        <p className="text-sm text-gray-600">{role.description}</p>
                                        {role.compensation && (
                                            <p className="text-xs text-green-600 font-bold mt-1">{role.compensation}</p>
                                        )}
                                    </div>
                                    <button
                                        onClick={() => handleRemoveRole(idx)}
                                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                        aria-label={`Remove role ${role.name}`}
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Requirements Section */}
                    <div>
                        <h3 className="text-xl font-black text-gray-900 mb-4">General Requirements</h3>
                        <div className="flex gap-2 mb-4">
                            <input
                                type="text"
                                value={newRequirement}
                                onChange={e => setNewRequirement(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleAddRequirement()}
                                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                                placeholder="Add a requirement (e.g. Must have valid passport)"
                            />
                            <button
                                onClick={handleAddRequirement}
                                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors"
                                aria-label="Add Requirement"
                            >
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>
                        <ul className="space-y-2">
                            {formData.requirements?.map((req, idx) => (
                                <li key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <span className="text-sm text-gray-700">{req}</span>
                                    <button
                                        onClick={() => handleRemoveRequirement(idx)}
                                        className="text-gray-400 hover:text-red-500 transition-colors"
                                        aria-label={`Remove requirement ${req}`}
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="p-6 border-t border-gray-200 bg-gray-50 rounded-b-2xl flex justify-end gap-4">
                    <button
                        onClick={onCancel}
                        className="px-6 py-3 bg-white border border-gray-300 font-bold rounded-xl hover:bg-gray-50 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => onSave(formData)}
                        className="px-6 py-3 bg-black text-white font-bold rounded-xl hover:bg-gray-900 transition-colors flex items-center gap-2"
                    >
                        <Save className="w-5 h-5" />
                        Save Casting Call
                    </button>
                </div>
            </div>
        </div>
    );
}
