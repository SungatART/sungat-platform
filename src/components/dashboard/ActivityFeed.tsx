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
        <div className="card-glass p-8 rounded-3xl border-white/5 group">
            <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-display font-black text-white italic uppercase tracking-tighter">
                    {userType === 'producer' ? 'Recent Scouts' : 'Active Frequency'}
                </h3>
                <button
                    onClick={() => setActiveTab('applications')}
                    className="text-[10px] font-black text-gray-500 hover:text-tv-green transition-colors uppercase tracking-[0.2em]"
                >
                    Broaden Scan
                </button>
            </div>
            <div className="space-y-4">
                {filteredApps.length > 0 ? filteredApps.slice(0, 3).map(app => (
                    <div
                        key={app.id}
                        className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-tv-green/30 hover:bg-white/10 cursor-pointer transition-all flex items-center justify-between group/item"
                        onClick={() => setSelectedApplication(app)}
                    >
                        <div className="min-w-0">
                            <p className="font-display font-black text-white group-hover/item:text-tv-green transition-colors uppercase italic tracking-tight truncate">{app.projectTitle}</p>
                            <div className="flex items-center gap-3 mt-1.5">
                                <span className={`text-[8px] px-2 py-0.5 rounded font-black uppercase tracking-widest border transition-colors ${app.status === 'shortlisted' ? 'bg-tv-green/20 text-tv-green border-tv-green/40' :
                                    app.status === 'reviewing' ? 'bg-white/10 text-white border-white/20' :
                                        'bg-white/5 text-gray-500 border-white/5'
                                    }`}>
                                    {app.status}
                                </span>
                                <span className="text-[8px] text-gray-600 font-black uppercase tracking-[0.1em]">
                                    {new Date(app.appliedDate).toLocaleDateString()}
                                </span>
                            </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-800 group-hover/item:text-white group-hover/item:translate-x-1 transition-all" />
                    </div>
                )) : (
                    <div className="text-center py-12 bg-white/5 rounded-2xl border border-dashed border-white/10 opacity-50 grayscale hover:grayscale-0 transition-all">
                        <Search className="w-8 h-8 text-gray-700 mx-auto mb-3" />
                        <p className="text-[10px] uppercase tracking-widest font-black text-gray-600">No signals detected</p>
                    </div>
                )}
            </div>
        </div>
    );
});
