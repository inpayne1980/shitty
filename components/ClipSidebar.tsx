
import React from 'react';
// Changed ClipSuggestion to Clip to match exported member in types.ts
import { Clip } from '../types';

interface ClipSidebarProps {
  clips: Clip[];
  activeId: string;
  onSelect: (clip: Clip) => void;
}

const ClipSidebar: React.FC<ClipSidebarProps> = ({ clips, activeId, onSelect }) => {
  return (
    <div className="w-80 border-l border-zinc-800 bg-zinc-950 flex flex-col overflow-hidden">
      <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
        <h3 className="font-bold flex items-center">
          <svg className="w-4 h-4 mr-2 text-indigo-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
          </svg>
          AI Suggestions
        </h3>
        <span className="bg-zinc-800 text-zinc-400 text-[10px] px-1.5 py-0.5 rounded border border-zinc-700 font-bold uppercase tracking-wider">
          {clips.length} Clips
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {clips.map((clip) => {
          const isActive = clip.id === activeId;
          const duration = Math.floor(clip.endTime - clip.startTime);
          
          return (
            <button
              key={clip.id}
              onClick={() => onSelect(clip)}
              className={`w-full text-left p-3 rounded-xl border transition-all group ${
                isActive 
                ? 'bg-indigo-500/10 border-indigo-500/50 shadow-lg shadow-indigo-500/5' 
                : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                  isActive ? 'bg-indigo-500 text-white' : 'bg-zinc-800 text-zinc-400'
                }`}>
                  {duration}s
                </span>
                {/* Changed viralityScore to confidence to match Clip interface */}
                <span className="text-[10px] font-bold text-indigo-400">
                  {clip.confidence}% Viral
                </span>
              </div>
              
              <h4 className={`text-sm font-bold mb-1 truncate ${isActive ? 'text-white' : 'text-zinc-300'}`}>
                {clip.title}
              </h4>
              
              <div className="flex items-center space-x-1 mt-2">
                <div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-indigo-500" 
                    /* Changed viralityScore to confidence to match Clip interface */
                    style={{ width: `${clip.confidence}%` }}
                  ></div>
                </div>
              </div>

              {/* Removed keyHooks section as it is not present in the Clip interface defined in types.ts */}
            </button>
          );
        })}
      </div>

      <div className="p-4 border-t border-zinc-800 bg-zinc-900/50">
        <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold py-2.5 rounded-lg transition-colors shadow-lg shadow-indigo-500/10">
          Save All to Dashboard
        </button>
      </div>
    </div>
  );
};

export default ClipSidebar;
