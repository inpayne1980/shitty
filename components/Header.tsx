
import React from 'react';

interface HeaderProps {
  onReset: () => void;
}

const Header: React.FC<HeaderProps> = ({ onReset }) => {
  return (
    <header className="h-16 border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-xl px-6 flex items-center justify-between z-50">
      <div 
        className="flex items-center space-x-2 cursor-pointer group"
        onClick={onReset}
      >
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </div>
        <span className="text-xl font-bold tracking-tight">EasySlice<span className="text-indigo-500">.ai</span></span>
      </div>
      
      <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-zinc-400">
        <a href="#" className="hover:text-white transition-colors">Pricing</a>
        <a href="#" className="hover:text-white transition-colors">Templates</a>
        <a href="#" className="hover:text-white transition-colors">API</a>
        <button className="bg-zinc-100 text-zinc-950 px-4 py-1.5 rounded-full hover:bg-white transition-colors">
          Pro Dashboard
        </button>
      </div>

      <button className="md:hidden p-2 text-zinc-400">
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
      </button>
    </header>
  );
};

export default Header;
