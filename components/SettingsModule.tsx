
import React from 'react';

const SettingsModule: React.FC = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold tracking-tight mb-2">Global Rules</h1>
        <p className="text-zinc-500">Define the heuristics and safety boundaries for the Distribution Engine. These rules govern autonomous behavior across all assets.</p>
      </div>

      <div className="space-y-6">
        <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-6">Slicing Logic</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-bold">Minimum Clip Duration</div>
                <div className="text-xs text-zinc-500">Signals shorter than this will be ignored.</div>
              </div>
              <div className="text-sm font-mono bg-zinc-800 px-3 py-1 rounded">15s</div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-bold">Max Viral Hook Sensitivity</div>
                <div className="text-xs text-zinc-500">Balance between quantity and viral precision.</div>
              </div>
              <div className="text-sm font-mono bg-zinc-800 px-3 py-1 rounded">Balanced (75%)</div>
            </div>
          </div>
        </section>

        <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-6">Safety & Compliance</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-bold">Human-in-the-Loop</div>
                <div className="text-xs text-zinc-500">Every clip must be approved before platform queuing.</div>
              </div>
              <div className="h-5 w-10 bg-indigo-600 rounded-full relative">
                <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-bold">Auto-Attribution</div>
                <div className="text-xs text-zinc-500">Inject affiliate metadata into platform descriptions automatically.</div>
              </div>
              <div className="h-5 w-10 bg-zinc-700 rounded-full relative">
                <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SettingsModule;
