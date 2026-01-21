
import React, { useRef, useEffect } from 'react';
// Changed ClipSuggestion to Clip to match exported member in types.ts
import { Clip } from '../types';

interface VideoPlayerProps {
  url: string;
  clip: Clip | null;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ url, clip }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && clip) {
      videoRef.current.currentTime = clip.startTime;
      videoRef.current.play();
    }
  }, [clip]);

  const handleTimeUpdate = () => {
    if (videoRef.current && clip) {
      if (videoRef.current.currentTime >= clip.endTime) {
        videoRef.current.currentTime = clip.startTime;
      }
    }
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-black">
      <video
        ref={videoRef}
        src={url}
        className="max-w-full max-h-full object-contain"
        controls
        onTimeUpdate={handleTimeUpdate}
      />
      {/* Overlay indicating we are in clip mode */}
      <div className="absolute top-4 left-4 flex space-x-2">
        <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded flex items-center">
          <span className="w-1.5 h-1.5 bg-white rounded-full mr-1.5 animate-pulse"></span>
          CLIP PREVIEW
        </span>
        {clip && (
          <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded">
            {Math.floor(clip.startTime)}s - {Math.floor(clip.endTime)}s
          </span>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;
