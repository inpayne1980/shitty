
import React, { useState, useEffect } from 'react';
import { ContentAsset, AssetStatus, ClipStatus, Clip, DistributionMode, PlatformType } from '../types';
import { detectSignals } from '../services/gemini';

interface AssetDetailModuleProps {
  asset: ContentAsset;
  onUpdate: (updates: Partial<ContentAsset>) => void;
  onBack: () => void;
  addLog: (action: string, details: string, assetId?: string) => void;
}

const AssetDetailModule: React.FC<AssetDetailModuleProps> = ({ asset, onUpdate, onBack, addLog }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const triggerDetection = async () => {
    setIsAnalyzing(true);
    onUpdate({ status: AssetStatus.PROCESSING });
    addLog("DETECTION_START", "Initiating frame-level signal analysis", asset.id);

    try {
      // Mock duration and frames for simulation
      const mockFrames = Array(10).fill('').map((_, i) => `data:image/jpeg;base64,${i}`); 
      const suggestions = await detectSignals(mockFrames, asset.name, 1200, asset.id);
      
      onUpdate({ 
        status: AssetStatus.READY, 
        clips: suggestions as Clip[] 
      });
      addLog("DETECTION_COMPLETE", `Found ${suggestions.length} high-potential signals`, asset.id);
    } catch (err) {
      onUpdate({ status: AssetStatus.FAILED });
      addLog("DETECTION_ERROR", "AI processing pipeline failed", asset.id);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const updateClipStatus = (clipId: string, status: ClipStatus) => {
    const updatedClips = asset.clips.map(c => c.id === clipId ? { ...c, status } : c);
    onUpdate({ clips: updatedClips });
    addLog("CLIP_STATUS_CHANGE", `Clip ${clipId} moved to ${status}`, asset.id);
  };

  const toggleClipPlatform = (clipId: string, platform: PlatformType) => {
    const updatedClips = asset.clips.map(c => {
      if (c.id === clipId) {
        const platforms = c.targetPlatforms.includes(platform)
          ? c.targetPlatforms.filter(p => p !== platform)
          : [...c.targetPlatforms, platform];
        return { ...c, targetPlatforms: platforms };
      }
      return c;
    });
    onUpdate({ clips: updatedClips });
    addLog("CLIP_PLATFORM_OVERRIDE", `Modified distribution targets for clip ${clipId}`, asset.id);
  };

  const availablePlatforms: PlatformType[] = ['TIKTOK', 'REELS', 'SHORTS'];

  return (
    <div className="flex h-full overflow-hidden">
      <div className="flex-1 flex flex-col p-8 overflow-y-auto space-y-8">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="text-zinc-500 hover:text-white flex items-center space-x-2 text-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            <span>Back to Inventory</span>
          </button>
          
          <div className="flex items-center space-x-3">
            <select 
              className="bg-zinc-900 border border-zinc-800 rounded px-3 py-1.5 text-xs font-bold"
              value={asset.mode}
              onChange={(e) => onUpdate({ mode: e.target.value as DistributionMode })}
            >
              <option value={DistributionMode.OFF}>Automation: OFF</option>
              <option value={DistributionMode.SUGGEST}>Automation: SUGGEST</option>
              <option value={DistributionMode.REVIEW_PUBLISH}>Automation: REVIEW</option>
              <option value={DistributionMode.AUTONOMOUS}>Automation: AUTONOMOUS</option>
            </select>
            <button 
              onClick={triggerDetection}
              disabled={isAnalyzing || asset.status === AssetStatus.PROCESSING}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold px-4 py-2 rounded shadow-lg shadow-indigo-500/20"
            >
              {isAnalyzing ? 'Analyzing Signals...' : 'Re-Detect Signals'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h1 className="text-2xl font-extrabold tracking-tight">{asset.name}</h1>
            <div className="bg-zinc-950 aspect-video rounded-3xl border border-zinc-800 flex items-center justify-center text-zinc-700 font-mono text-sm">
              [ VIDEO SOURCE PREVIEW : {asset.type} ]
            </div>
            
            <div className="p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800">
              <h3 className="text-sm font-bold mb-4 uppercase tracking-widest text-zinc-500">Asset Parameters</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] text-zinc-600 font-bold uppercase mb-1">Source URL</label>
                  <div className="text-xs truncate text-zinc-400 font-mono">{asset.sourceUrl}</div>
                </div>
                <div>
                  <label className="block text-[10px] text-zinc-600 font-bold uppercase mb-1">Monetization</label>
                  <div className="text-xs text-emerald-500 font-bold">Enabled (Whop Attribution)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col space-y-4 h-full">
            <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500">Distribution Engine: Detected Clips</h3>
            <div className="flex-1 space-y-3">
              {asset.clips.map(clip => {
                const duration = Math.floor(clip.endTime - clip.startTime);
                return (
                  <div 
                    key={clip.id}
                    className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 hover:border-zinc-600 transition-all group"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center space-x-1">
                        {availablePlatforms.map(p => (
                          <button
                            key={p}
                            onClick={() => toggleClipPlatform(clip.id, p)}
                            className={`text-[9px] font-bold px-2 py-0.5 rounded border transition-all ${
                              clip.targetPlatforms.includes(p)
                              ? 'bg-indigo-500/20 border-indigo-500 text-indigo-400'
                              : 'bg-zinc-800/50 border-zinc-800 text-zinc-500 hover:text-zinc-400'
                            }`}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-bold text-zinc-400 bg-zinc-800 px-1.5 py-0.5 rounded border border-zinc-700">
                          {duration}s
                        </span>
                        <span className="text-[10px] font-bold text-zinc-500">
                          {Math.floor(clip.startTime)}s - {Math.floor(clip.endTime)}s
                        </span>
                      </div>
                    </div>
                    <h4 className="font-bold text-sm mb-1">{clip.title}</h4>
                    <p className="text-[11px] text-zinc-500 leading-relaxed mb-4">
                      <span className="text-indigo-400 font-bold">Logic:</span> {clip.logic}
                    </p>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-zinc-800/50">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-bold uppercase text-zinc-600">Confidence</span>
                        <div className="w-16 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500" style={{ width: `${clip.confidence}%` }}></div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        {clip.status === ClipStatus.SUGGESTED ? (
                          <>
                            <button 
                              onClick={() => updateClipStatus(clip.id, ClipStatus.APPROVED)}
                              disabled={clip.targetPlatforms.length === 0}
                              className="bg-zinc-800 hover:bg-emerald-600 disabled:opacity-30 disabled:hover:bg-zinc-800 text-white text-[10px] font-bold px-3 py-1 rounded transition-colors"
                            >
                              Approve
                            </button>
                            <button 
                              onClick={() => updateClipStatus(clip.id, ClipStatus.ARCHIVED)}
                              className="bg-zinc-800 hover:bg-red-900 text-white text-[10px] font-bold px-3 py-1 rounded transition-colors"
                            >
                              Ignore
                            </button>
                          </>
                        ) : (
                          <span className="text-[10px] font-bold uppercase text-emerald-500">{clip.status}</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
              {asset.clips.length === 0 && !isAnalyzing && (
                <div className="h-64 border border-dashed border-zinc-800 rounded-2xl flex flex-col items-center justify-center text-zinc-600">
                  <p className="text-sm">No signals detected yet.</p>
                  <button onClick={triggerDetection} className="mt-2 text-indigo-400 text-xs font-bold hover:underline">
                    Run Slicing Engine
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetDetailModule;
