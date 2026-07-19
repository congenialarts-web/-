import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Settings, Disc } from 'lucide-react';

interface TimelineControlsProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  progress: number; // 0 to 100
  onChangeProgress: (val: number) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  totalDurationFrames: number; // e.g. 4060 frames (2:15:30 at 30fps)
}

export default function TimelineControls({
  isPlaying,
  onTogglePlay,
  progress,
  onChangeProgress,
  isMuted,
  onToggleMute,
  totalDurationFrames = 4060
}: TimelineControlsProps) {

  const formatTimecode = (pct: number) => {
    // 0% is 00:00:00:00
    // 100% is 00:02:15:30
    const totalFrames = totalDurationFrames;
    const currentFrame = Math.round((pct / 100) * totalFrames);
    
    const fps = 30;
    const hrs = Math.floor(currentFrame / (3600 * fps));
    const mins = Math.floor((currentFrame % (3600 * fps)) / (60 * fps));
    const secs = Math.floor((currentFrame % (60 * fps)) / fps);
    const frames = Math.round(currentFrame % fps);

    const pad = (n: number) => String(n).padStart(2, '0');
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}:${pad(frames)}`;
  };

  const handleScrubberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChangeProgress(Number(e.target.value));
  };

  const currentFrame = Math.round((progress / 100) * totalDurationFrames);

  return (
    <div className="bg-[#1e1e1e] border border-[#2d2d2d] rounded-2xl p-4 flex flex-col gap-3 shadow-md select-none text-right">
      
      {/* Time scrubber bar */}
      <div className="flex items-center gap-3 w-full">
        <span className="font-mono text-xs text-slate-400 min-w-[70px] text-left select-all">
          {formatTimecode(progress)}
        </span>
        
        {/* Progressive range slider slider */}
        <div className="flex-1 relative group flex items-center">
          <input
            type="range"
            min="0"
            max="100"
            step="0.1"
            value={progress}
            onChange={handleScrubberChange}
            className="w-full h-1.5 bg-[#2a2a2a] rounded-lg appearance-none cursor-pointer accent-[#2d7dff] group-hover:h-2 transition-all"
          />
          {/* Tick indicators for standard video editing look */}
          <div className="absolute inset-x-0 -bottom-1.5 flex justify-between px-1 pointer-events-none text-[7px] text-slate-600 font-mono">
            <span>00:00</span>
            <span>00:30</span>
            <span>01:00</span>
            <span>01:30</span>
            <span>02:00</span>
            <span>02:15</span>
          </div>
        </div>

        <span className="font-mono text-xs text-slate-500 min-w-[70px] text-right">
          {formatTimecode(100)}
        </span>
      </div>

      {/* Main Buttons Toolbar row */}
      <div className="flex items-center justify-between border-t border-[#2d2d2d] pt-3 mt-1 flex-row-reverse">
        
        {/* Frame Info Status Indicator */}
        <div className="flex items-center gap-2 flex-row-reverse text-xs text-slate-400 font-mono">
          <Disc className={`w-4 h-4 text-[#2d7dff] ${isPlaying ? 'animate-spin' : ''}`} />
          <span>Frame: <strong className="text-white">{currentFrame}</strong> / {totalDurationFrames}</span>
        </div>

        {/* Media Buttons (Center of toolbar) */}
        <div className="flex items-center gap-3">
          {/* Skip Back */}
          <button
            onClick={() => onChangeProgress(0)}
            className="p-2 rounded-xl bg-[#2a2a2a] hover:bg-[#333] text-slate-300 hover:text-white transition-all cursor-pointer"
            title="رجوع للبداية"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          {/* Play/Pause */}
          <button
            onClick={onTogglePlay}
            className="p-2.5 rounded-xl bg-[#2d7dff] hover:bg-[#1e3a5f] text-white transition-all cursor-pointer shadow-md transform hover:scale-105 active:scale-95"
            title={isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white" />}
          </button>

          {/* Skip Forward */}
          <button
            onClick={() => onChangeProgress(100)}
            className="p-2 rounded-xl bg-[#2a2a2a] hover:bg-[#333] text-slate-300 hover:text-white transition-all cursor-pointer"
            title="تخطي للنهاية"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Mute & Settings controls */}
        <div className="flex items-center gap-2">
          {/* Mute */}
          <button
            onClick={onToggleMute}
            className={`p-2 rounded-xl transition-all cursor-pointer border ${
              isMuted 
                ? 'bg-rose-950/40 text-rose-400 border-rose-500/20 hover:bg-rose-900/40' 
                : 'bg-[#2a2a2a] text-slate-300 border-transparent hover:bg-[#333] hover:text-white'
            }`}
            title={isMuted ? 'إلغاء كتم الصوت' : 'كتم الصوت'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Settings */}
          <button
            className="p-2 rounded-xl bg-[#2a2a2a] hover:bg-[#333] text-slate-300 hover:text-white transition-all cursor-pointer"
            title="إعدادات الـ Filter وتخطيط الإطارات"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
