import React, { memo } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { Application } from '../ApplicationTracker';

interface ActivityFeedProps {
    userType: 'talent' | 'producer';
    filteredApps: Application[];
    setActiveTab: (tab: 'overview' | 'calendar' | 'applications' | 'messages' | 'opportunities' | 'roster' | 'community' | 'contracts') => void;
    setSelectedApplication: (app: Application) => void;
}

export const ActivityFeed: React.FC<ActivityFeedProps> = memo(function ActivityFeed({
    userType,
    filteredApps,
    setActiveTab,
    setSelectedApplication,
}) {
    return (
        <div className="card-glass p-6 rounded-2xl border border-gray-100 hover:border-brand-gold/20 shadow-sm transition-all h-full flex flex-col bg-white">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900 tracking-tight">
                    {userType === 'producer' ? 'Recent Scouts' : 'Active Applications'}
                </h3>
                <button
                    onClick={() => setActiveTab('applications')}
                    className="text-xs font-semibold text-brand-gold hover:text-yellow-600 transition-colors"
                >
                    View All
                </button>
            </div>
            <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                {filteredApps.length > 0 ? filteredApps.slice(0, 3).map(app => (
                    <div
                        key={app.id}
                        className="p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-brand-gold/30 hover:bg-white hover:shadow-md cursor-pointer transition-all flex items-center justify-between group"
                        onClick={() => setSelectedApplication(app)}
                    >
                        <div className="min-w-0">
                            <p className="font-semibold text-gray-900 truncate group-hover:text-brand-gold transition-colors">{app.projectTitle}</p>
                            <div className="flex items-center gap-3 mt-1.5">
                                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide border ${app.status === 'shortlisted' ? 'bg-green-100 text-green-700 border-green-200' :
                                    app.status === 'reviewing' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                        'bg-gray-100 text-gray-500 border-gray-200'
                                    }`}>
                                    {app.status}
                                </span>
                                <span className="text-[10px] text-gray-400 font-medium">
                                    {new Date(app.appliedDate).toLocaleDateString()}
                                </span>
                            </div>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-white border border-gray-100 flex items-center justify-center opacity-0 group-hover:opacity-100 shadow-sm transition-opacity">
                            <ArrowRight className="w-4 h-4 text-brand-gold" />
                        </div>
                    </div>
                )) : (
                    <div className="text-center py-12 flex flex-col items-center justify-center opacity-50">
                        <Search className="w-8 h-8 text-gray-300 mb-3" />
                        <p className="text-xs font-medium text-gray-400">No recent activity</p>
                    </div>
                )}
            </div>
        </div>
    );
});
