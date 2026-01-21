
import React, { useState, useEffect, useMemo } from 'react';
import { 
  ModuleType, 
  ContentAsset, 
  AssetStatus, 
  DistributionMode, 
  AuditLog, 
  ClipStatus, 
  Clip 
} from './types';
import Sidebar from './components/Sidebar';
import AssetsModule from './components/AssetsModule';
import AssetDetailModule from './components/AssetDetailModule';
import PlatformsModule from './components/PlatformsModule';
import IntelligenceModule from './components/IntelligenceModule';
import MonetizationModule from './components/MonetizationModule';
import SettingsModule from './components/SettingsModule';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleType>('ASSETS');
  const [assets, setAssets] = useState<ContentAsset[]>([]);
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);
  const [logs, setLogs] = useState<AuditLog[]>([]);

  const addLog = (action: string, details: string, assetId?: string) => {
    const newLog: AuditLog = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      actor: "SYSTEM_AUTOMATION",
      action,
      details,
      assetId
    };
    setLogs(prev => [newLog, ...prev]);
  };

  const activeAsset = useMemo(() => 
    assets.find(a => a.id === selectedAssetId), 
    [assets, selectedAssetId]
  );

  const handleAddAsset = (url: string, type: 'YOUTUBE' | 'PODCAST' | 'WEBINAR') => {
    const newAsset: ContentAsset = {
      id: `ast_${Date.now()}`,
      name: url.split('/').pop() || "Untitled Asset",
      sourceUrl: url,
      type,
      status: AssetStatus.PENDING,
      duration: 0,
      clips: [],
      mode: DistributionMode.SUGGEST,
      createdAt: Date.now(),
      monetization: {
        source: "Unset",
        payoutModel: "FIXED",
        rate: 0,
        attributionId: ""
      }
    };
    setAssets(prev => [...prev, newAsset]);
    addLog("ASSET_CREATED", `New ${type} asset initiated from source: ${url}`, newAsset.id);
    setSelectedAssetId(newAsset.id);
    setActiveModule('ASSETS');
  };

  const updateAsset = (id: string, updates: Partial<ContentAsset>) => {
    setAssets(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
  };

  return (
    <div className="flex h-screen bg-[#09090b] text-[#fafafa] font-['Inter']">
      <Sidebar 
        activeModule={activeModule} 
        onModuleSelect={(m) => {
          setActiveModule(m);
          setSelectedAssetId(null);
        }} 
      />
      
      <main className="flex-1 overflow-hidden flex flex-col">
        <header className="h-14 border-b border-zinc-800/50 flex items-center justify-between px-6 bg-zinc-950/20 backdrop-blur-md">
          <div className="flex items-center space-x-2">
            <span className="text-zinc-500 text-sm font-medium">Workspace</span>
            <span className="text-zinc-700">/</span>
            <span className="text-zinc-100 text-sm font-bold tracking-tight">
              {activeModule === 'ASSETS' && selectedAssetId ? 'Asset Intelligence' : activeModule}
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">System Online</span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto">
          {activeModule === 'ASSETS' && !selectedAssetId && (
            <AssetsModule assets={assets} onSelect={setSelectedAssetId} onAdd={handleAddAsset} />
          )}
          {activeModule === 'ASSETS' && selectedAssetId && activeAsset && (
            <AssetDetailModule 
              asset={activeAsset} 
              onUpdate={(updates) => updateAsset(activeAsset.id, updates)}
              onBack={() => setSelectedAssetId(null)}
              addLog={addLog}
            />
          )}
          {activeModule === 'PLATFORMS' && <PlatformsModule />}
          {activeModule === 'INTELLIGENCE' && <IntelligenceModule logs={logs} />}
          {activeModule === 'MONETIZATION' && <MonetizationModule assets={assets} />}
          {activeModule === 'SETTINGS' && <SettingsModule />}
        </div>
      </main>
    </div>
  );
};

export default App;
