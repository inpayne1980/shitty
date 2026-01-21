
import React from 'react';
import { ContentAsset } from '../types';

interface MonetizationModuleProps {
  assets: ContentAsset[];
}

const MonetizationModule: React.FC<MonetizationModuleProps> = ({ assets }) => {
  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight mb-2">Revenue Engine</h1>
          <p className="text-zinc-500">Manage affiliate links, payout rules, and attribution tracking for each content asset.</p>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/20 px-6 py-4 rounded-2xl text-right">
          <div className="text-[10px] font-bold uppercase text-emerald-500 tracking-widest mb-1">Estimated Attribution</div>
          <div className="text-2xl font-black text-emerald-400">$0.00</div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {assets.map(asset => (
          <div key={asset.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center border border-zinc-700">
                <svg className="w-6 h-6 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <div>
                <h4 className="font-bold">{asset.name}</h4>
                <div className="flex items-center space-x-3 mt-1">
                  <span className="text-[10px] text-zinc-500 font-mono uppercase">ID: {asset.id}</span>
                  <span className="w-1 h-1 bg-zinc-700 rounded-full"></span>
                  <span className="text-[10px] text-zinc-500 font-bold uppercase">{asset.monetization.source || 'No Source'}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-12 text-right">
              <div>
                <div className="text-[10px] text-zinc-500 font-bold uppercase mb-1">Clips Linked</div>
                <div className="text-sm font-bold text-zinc-300">{asset.clips.length}</div>
              </div>
              <div>
                <div className="text-[10px] text-zinc-500 font-bold uppercase mb-1">Attribution State</div>
                <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-500/20">
                  ACTIVE
                </span>
              </div>
              <button className="text-zinc-500 hover:text-white">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
              </button>
            </div>
          </div>
        ))}
        {assets.length === 0 && (
          <div className="py-20 text-center text-zinc-600 border border-dashed border-zinc-800 rounded-3xl">
            Asset inventory must be populated to configure monetization.
          </div>
        )}
      </div>
    </div>
  );
};

export default MonetizationModule;
