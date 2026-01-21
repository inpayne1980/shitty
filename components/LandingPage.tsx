
import React, { useCallback } from 'react';

interface LandingPageProps {
  onUpload: (file: File) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onUpload }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onUpload(e.target.files[0]);
    }
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onUpload(e.dataTransfer.files[0]);
    }
  }, [onUpload]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-4xl w-full">
        <div className="mb-12">
          <span className="px-4 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-bold border border-indigo-500/20 mb-6 inline-block">
            Powered by Gemini 3 Flash
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
            Your Viral clips, <br />detected in seconds.
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-10">
            EasySlice AI analyzes your long-form videos to find the best moments, hooks, and highlights for TikTok, Reels, and Shorts.
          </p>
        </div>

        <div 
          onDragOver={(e) => e.preventDefault()}
          onDrop={onDrop}
          className="relative group cursor-pointer"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-zinc-900 border-2 border-dashed border-zinc-700 hover:border-indigo-500 rounded-3xl p-12 transition-all">
            <input 
              type="file" 
              accept="video/*" 
              className="absolute inset-0 opacity-0 cursor-pointer" 
              onChange={handleFileChange}
            />
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-zinc-800 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-1">Upload Video</h3>
              <p className="text-zinc-500">Drag & drop or click to browse (up to 2GB)</p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 text-left">
            <div className="text-indigo-500 font-bold mb-2">01</div>
            <h4 className="font-bold mb-2">Smart Slicing</h4>
            <p className="text-zinc-500 text-sm">Our AI scans your video to find the highest-retention moments automatically.</p>
          </div>
          <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 text-left">
            <div className="text-indigo-500 font-bold mb-2">02</div>
            <h4 className="font-bold mb-2">Auto Captions</h4>
            <p className="text-zinc-500 text-sm">Generate engaging, high-contrast captions that keep viewers scrolling.</p>
          </div>
          <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 text-left">
            <div className="text-indigo-500 font-bold mb-2">03</div>
            <h4 className="font-bold mb-2">9:16 Reframing</h4>
            <p className="text-zinc-500 text-sm">Intelligently crops horizontal video into vertical format focused on the speaker.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
