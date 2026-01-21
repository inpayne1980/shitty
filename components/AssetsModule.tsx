
import React, { useState } from 'react';
import { ContentAsset, AssetStatus } from '../types';

interface AssetsModuleProps {
  assets: ContentAsset[];
  onSelect: (id: string) => void;
  onAdd: (url: string, type: 'YOUTUBE' | 'PODCAST' | 'WEBINAR') => void;
}

const AssetsModule: React.FC<AssetsModuleProps> = ({ assets, onSelect, onAdd }) => {
  const [url, setUrl] = useState('');
  const [type, setType] = useState<'YOUTUBE' | 'PODCAST' | 'WEBINAR'>('YOUTUBE');

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight mb-2">Content Assets</h1>
          <p className="text-zinc-500 max-w-xl">Centralize your long-form sources. Once an asset is ready, the Distribution Engine can automatically detect potential viral segments.</p>
        </div>
        
        <div className="flex flex-col space-y-2">
          <div className="flex space-x-2 bg-zinc-900 p-1 rounded-lg border border-zinc-800">
            <input 
              className="bg-transparent border-none focus:ring-0 text-sm px-3 w-64 text-zinc-300" 
              placeholder="Paste YouTube/Podcast URL..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <select 
              className="bg-zinc-800 border-none rounded text-xs px-2 focus:ring-0"
              value={type}
              onChange={(e) => setType(e.target.value as any)}
            >
              <option value="YOUTUBE">YouTube</option>
              <option value="PODCAST">Podcast</option>
              <option value="WEBINAR">Webinar</option>
            </select>
            <button 
              onClick={() => {
                if (url) {
                  onAdd(url, type);
                  setUrl('');
                }
              }}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-4 py-2 rounded transition-colors shadow-lg shadow-indigo-500/10"
            >
              Initialize Asset
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assets.map(asset => (
          <div 
            key={asset.id}
            onClick={() => onSelect(asset.id)}
            className="group bg-zinc-900 border border-zinc-800 rounded-2xl p-5 hover:border-indigo-500/50 transition-all cursor-pointer shadow-xl hover:shadow-indigo-500/5 flex flex-col h-full"
          >
            <div className="flex justify-between items-start mb-4">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                asset.status === AssetStatus.READY ? 'border-emerald-500/50 text-emerald-400 bg-emerald-500/5' :
                asset.status === AssetStatus.PROCESSING ? 'border-amber-500/50 text-amber-400 bg-amber-500/5' :
                'border-zinc-700 text-zinc-500 bg-zinc-800'
              }`}>
                {asset.status}
              </span>
              <span className="text-[10px] text-zinc-600 font-mono">{asset.id}</span>
            </div>

            <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-indigo-400 transition-colors">
              {asset.name}
            </h3>
            
            <div className="mt-auto pt-6 border-t border-zinc-800 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex flex-col">
                  <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-tighter">Clips</span>
                  <span className="text-sm font-bold">{asset.clips.length}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-tighter">Mode</span>
                  <span className="text-[10px] font-bold text-indigo-400">{asset.mode}</span>
                </div>
              </div>
              <svg className="w-5 h-5 text-zinc-700 group-hover:text-indigo-500 transform group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        ))}
        {assets.length === 0 && (
          <div className="col-span-full py-20 border-2 border-dashed border-zinc-800 rounded-3xl flex flex-col items-center justify-center text-zinc-600">
            <svg className="w-12 h-12 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <p className="font-medium">No assets tracked yet.</p>
            <p className="text-sm">Initiate your first long-form source above.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssetsModule;
