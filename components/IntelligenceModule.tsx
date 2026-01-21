
import React from 'react';
import { AuditLog } from '../types';

interface IntelligenceModuleProps {
  logs: AuditLog[];
}

const IntelligenceModule: React.FC<IntelligenceModuleProps> = ({ logs }) => {
  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold tracking-tight mb-2">Audit & Logic</h1>
        <p className="text-zinc-500">Full audit trail of all automated actions, platform calls, and rule triggers. Trust is built on explainability.</p>
      </div>

      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="bg-zinc-900/50 border-b border-zinc-800">
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-zinc-500">Timestamp</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-zinc-500">Action</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-zinc-500">Asset Ref</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-zinc-500">Details</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(log => (
              <tr key={log.id} className="border-b border-zinc-800/50 hover:bg-zinc-900/20 transition-colors">
                <td className="px-6 py-4 font-mono text-xs text-zinc-500">
                  {new Date(log.timestamp).toLocaleTimeString()}
                </td>
                <td className="px-6 py-4">
                  <span className="bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded text-[10px] font-bold border border-zinc-700">
                    {log.action}
                  </span>
                </td>
                <td className="px-6 py-4 text-xs font-mono text-indigo-400">
                  {log.assetId || '-'}
                </td>
                <td className="px-6 py-4 text-xs text-zinc-400">
                  {log.details}
                </td>
              </tr>
            ))}
            {logs.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-20 text-center text-zinc-600 font-medium">
                  No automation activity logged in the current session.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IntelligenceModule;
