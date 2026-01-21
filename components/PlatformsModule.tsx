
import React from 'react';

const PlatformsModule: React.FC = () => {
  const platforms = [
    { name: 'TikTok', icon: 'TT', status: 'Connected', handle: '@creator_ugc', color: 'bg-zinc-100 text-black' },
    { name: 'Instagram', icon: 'IG', status: 'Action Required', handle: '@affiliate_pro', color: 'bg-gradient-to-tr from-yellow-400 to-purple-600 text-white' },
    { name: 'YouTube', icon: 'YT', status: 'Connected', handle: 'Shorts Hub', color: 'bg-red-600 text-white' }
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold tracking-tight mb-2">Distribution Hub</h1>
        <p className="text-zinc-500">Connect and manage your publishing endpoints. EasySlice distribution requires active platform tokens.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {platforms.map(p => (
          <div key={p.name} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col items-center text-center">
            <div className={`w-16 h-16 ${p.color} rounded-2xl flex items-center justify-center text-2xl font-black mb-4 shadow-xl`}>
              {p.icon}
            </div>
            <h3 className="text-xl font-bold mb-1">{p.name}</h3>
            <p className="text-xs text-zinc-500 mb-6">{p.handle}</p>
            
            <div className="w-full pt-6 border-t border-zinc-800 flex flex-col space-y-3">
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider">
                <span className="text-zinc-500">Status</span>
                <span className={p.status === 'Connected' ? 'text-emerald-500' : 'text-amber-500'}>{p.status}</span>
              </div>
              <button className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-xs font-bold transition-colors">
                Configuration
              </button>
            </div>
          </div>
        ))}
        <button className="border-2 border-dashed border-zinc-800 rounded-2xl p-6 flex flex-col items-center justify-center text-zinc-600 hover:border-zinc-700 hover:text-zinc-500 transition-all">
          <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center mb-4">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          </div>
          <span className="text-sm font-bold">Add Platform</span>
        </button>
      </div>
    </div>
  );
};

export default PlatformsModule;
