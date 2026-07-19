import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Camera, Sparkles, Sliders, ShieldCheck, Image as ImageIcon, Video as VideoIcon, Music as MusicIcon } from 'lucide-react';
import { ProjectFile } from '../types';

interface PreviewWindowProps {
  selectedFile: ProjectFile | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  currentProgress: number; // 0 to 100
  appliedEffects: { id: string; name: string; value: number; type: string }[];
  onResetEffects: () => void;
  onTakeSnapshot: () => void;
}

export default function PreviewWindow({
  selectedFile,
  isPlaying,
  onTogglePlay,
  currentProgress,
  appliedEffects,
  onResetEffects,
  onTakeSnapshot
}: PreviewWindowProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<number>(100);
  const [snapshotTaken, setSnapshotTaken] = useState(false);

  // Generate CSS filter string dynamically based on applied effects
  const getFilterStyles = () => {
    let filterString = '';
    
    // Find effects and translate to CSS Filters
    const blurEffect = appliedEffects.find(e => e.id === 'gaussian_blur');
    const tempEffect = appliedEffects.find(e => e.id === 'temperature');
    const sharpEffect = appliedEffects.find(e => e.id === 'sharpen');
    const fadeEffect = appliedEffects.find(e => e.id === 'fade');

    if (blurEffect) {
      filterString += `blur(${blurEffect.value}px) `;
    }
    if (tempEffect) {
      // warm/cool shift via sepia and hue-rotate/saturate
      const val = tempEffect.value; // -100 to 100
      if (val > 0) {
        filterString += `sepia(${val / 150}) saturate(${1 + val / 200}) hue-rotate(${-val / 10}deg) `;
      } else {
        filterString += `saturate(${1 - val / 300}) hue-rotate(${val / 5}deg) `;
      }
    }
    if (sharpEffect) {
      filterString += `contrast(${100 + sharpEffect.value * 0.4}%) brightness(${100 + sharpEffect.value * 0.1}%) `;
    }
    if (fadeEffect) {
      // simulate fade using opacity
      filterString += `opacity(${100 - fadeEffect.value}%) `;
    }

    return filterString.trim() || 'none';
  };

  const handleSnapshot = () => {
    onTakeSnapshot();
    setSnapshotTaken(true);
    setTimeout(() => setSnapshotTaken(false), 2000);
  };

  // Render a simulated scene on a canvas or stylized frame
  // We'll create a gorgeous video rendering box that moves according to the progress!
  return (
    <div className="bg-[#1e1e1e] border border-[#2d2d2d] rounded-2xl p-4 flex flex-col h-[400px] shadow-lg select-none text-right justify-between relative overflow-hidden">
      
      {/* Top Controls */}
      <div className="flex items-center justify-between flex-row-reverse mb-3 border-b border-[#2d2d2d] pb-2 z-10">
        <div className="flex items-center gap-1.5 flex-row-reverse">
          <Sliders className="w-4 h-4 text-[#2d7dff]" />
          <h3 className="text-xs font-extrabold text-white">شاشة المعاينة ومعالجة GPU</h3>
        </div>

        {/* Specs Badge */}
        <div className="flex items-center gap-2 bg-[#262626] border border-[#333] px-2.5 py-1 rounded-xl text-[10px] text-slate-400 font-mono">
          <span className="text-emerald-400">● GPU COMPATIBLE</span>
          <span>|</span>
          <span>{selectedFile?.pixelFormat || 'YUV 4:2:0'}</span>
          <span>|</span>
          <span>{selectedFile?.colorSpace || 'Rec. 709'}</span>
        </div>
      </div>

      {/* Main Preview Screen */}
      <div 
        ref={containerRef}
        className="flex-1 bg-[#0f0f0f] rounded-xl relative overflow-hidden flex items-center justify-center border border-[#282828] group"
      >
        {/* Animated Background Grids to simulate video editing software transparency check/coordinate lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

        {/* The video graphic canvas */}
        <div 
          className="w-full h-full relative flex items-center justify-center transition-transform duration-300"
          style={{ 
            transform: `scale(${zoom / 100})`,
            filter: getFilterStyles()
          }}
        >
          {selectedFile ? (
            selectedFile.type === 'video' ? (
              // Simulated high fidelity video frame
              <div className="w-full h-full relative">
                {/* Simulated background footage: rotating geometric elements and gradient lights */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#121214] via-[#1a2d4c] to-[#0d1e3d] flex items-center justify-center">
                  
                  {/* Rotating graphic based on frame/progress to simulate video playback */}
                  <div 
                    className="w-48 h-48 rounded-full border-4 border-dashed border-[#2d7dff]/30 flex items-center justify-center relative transition-transform duration-500"
                    style={{ transform: isPlaying ? `rotate(${currentProgress * 3.6 * 5}deg)` : `rotate(${currentProgress * 3.6}deg)` }}
                  >
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-500/10 to-blue-600/40 border border-[#2d7dff]/60 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-slate-950 flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-[#2d7dff] animate-pulse" />
                      </div>
                    </div>
                    {/* Orbit dots */}
                    <div className="absolute top-0 w-3.5 h-3.5 bg-emerald-400 rounded-full shadow-lg" />
                    <div className="absolute bottom-0 w-3.5 h-3.5 bg-rose-500 rounded-full shadow-lg" />
                    <div className="absolute left-0 w-3.5 h-3.5 bg-amber-400 rounded-full shadow-lg" />
                  </div>

                  {/* Horizontal wave representation at the bottom */}
                  <div className="absolute bottom-8 left-0 right-0 h-10 px-6 opacity-60">
                    <svg className="w-full h-full" viewBox="0 0 400 40">
                      <path 
                        d={`M 0 20 Q 50 ${15 + Math.sin(currentProgress) * 15} 100 20 T 200 20 T 300 20 T 400 20`} 
                        fill="none" 
                        stroke="#2d7dff" 
                        strokeWidth="1.5" 
                      />
                    </svg>
                  </div>

                  {/* On-screen text metadata */}
                  <div className="absolute top-4 right-4 text-right">
                    <span className="text-[10px] bg-black/75 text-emerald-400 px-2 py-0.5 rounded border border-[#2d2d2d] font-mono">
                      LIVE RENDER
                    </span>
                    <h4 className="text-xs text-white font-black mt-1.5">{selectedFile.name}</h4>
                  </div>

                  <div className="absolute bottom-4 right-4 text-right text-[10px] text-slate-400 font-mono">
                    FRAME {Math.round(currentProgress * 2.45)} | {selectedFile.fps} FPS
                  </div>
                </div>
              </div>
            ) : selectedFile.type === 'audio' ? (
              // Simulated high fidelity audio waveform preview
              <div className="w-full h-full bg-slate-950 flex flex-col justify-center items-center p-6 text-center">
                <div className="flex gap-1 h-32 items-center justify-center w-full max-w-sm mb-4">
                  {Array.from({ length: 24 }).map((_, i) => {
                    // height fluctuates based on progress and static indices
                    const factor = isPlaying ? Math.abs(Math.sin((currentProgress + i * 15) * 0.1)) : 0.15;
                    const h = Math.max(8, factor * 110 + (i % 3) * 10);
                    return (
                      <div 
                        key={i} 
                        className="w-1.5 rounded-full bg-gradient-to-t from-emerald-600 to-emerald-400 transition-all duration-75"
                        style={{ height: `${h}px` }}
                      />
                    );
                  })}
                </div>
                <MusicIcon className="w-8 h-8 text-emerald-500 animate-pulse mb-1" />
                <span className="text-xs text-slate-200 font-bold">{selectedFile.name}</span>
                <span className="text-[10px] text-slate-500 mt-1 font-mono">AUDIO CHANNEL OVERLAY (WAV 48kHz)</span>
              </div>
            ) : (
              // Image preview
              <div className="w-full h-full bg-[#111] flex items-center justify-center p-4">
                <div 
                  className={`w-72 h-48 rounded-xl bg-gradient-to-tr ${selectedFile.thumbnailColor || 'from-[#1e3a5f] to-indigo-950'} border border-slate-700 flex items-center justify-center shadow-inner relative`}
                >
                  <ImageIcon className="w-12 h-12 text-[#2d7dff]/60" />
                  <div className="absolute bottom-3 right-3 text-right">
                    <span className="text-[10px] font-bold text-white block">{selectedFile.name}</span>
                    <span className="text-[9px] text-slate-400 block font-mono">{selectedFile.resolution} | RGB IMAGE</span>
                  </div>
                </div>
              </div>
            )
          ) : (
            <div className="text-center text-slate-500">
              <VideoIcon className="w-12 h-12 mx-auto text-slate-700 animate-pulse mb-3" />
              <p className="text-xs">الرجاء تحديد ملف من لوحة المشروع للمعاينة</p>
            </div>
          )}
        </div>

        {/* Snapshot Success Alert */}
        {snapshotTaken && (
          <div className="absolute top-4 left-4 bg-emerald-600 border border-emerald-400 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-lg animate-bounce flex-row-reverse">
            <ShieldCheck className="w-4 h-4" />
            <span>تم حفظ اللقطة بنجاح! 📸</span>
          </div>
        )}
      </div>

      {/* Under Screen Specs and Interactive Options */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#2d2d2d] pt-3 mt-3 flex-row-reverse">
        
        {/* Render Specs Toolbar */}
        <div className="flex items-center gap-4 text-xs font-bold text-slate-400 flex-row-reverse">
          <div className="flex items-center gap-1">
            <span>🎯</span>
            <select 
              value={zoom} 
              onChange={(e) => setZoom(Number(e.target.value))}
              className="bg-[#262626] text-white border border-[#333] rounded px-1.5 py-0.5 text-[10px] focus:outline-none"
            >
              <option value="50">50%</option>
              <option value="75">75%</option>
              <option value="100">100%</option>
              <option value="125">125%</option>
              <option value="150">150%</option>
            </select>
          </div>

          <div>
            <span>📐 {selectedFile?.aspectRatio || '16:9'}</span>
          </div>

          <div>
            <span className="bg-[#1e3a5f] text-sky-400 px-2 py-0.5 rounded text-[9px] border border-[#2d7dff]/20 font-black">
              🎨 HDR ENABLED
            </span>
          </div>
        </div>

        {/* Dynamic Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onResetEffects}
            disabled={appliedEffects.length === 0}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer transition-all ${
              appliedEffects.length > 0 
                ? 'bg-[#3a3a3a] hover:bg-rose-950 hover:text-rose-400 text-slate-200 border border-[#444]' 
                : 'bg-[#222] text-slate-600 border border-[#2d2d2d] cursor-not-allowed'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            إعادة تعيين التأثيرات
          </button>

          <button
            onClick={handleSnapshot}
            disabled={!selectedFile}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer transition-all ${
              selectedFile 
                ? 'bg-[#2d7dff] hover:bg-[#1e3a5f] text-white' 
                : 'bg-[#222] text-slate-600 border border-[#2d2d2d] cursor-not-allowed'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            لقطة الكاميرا (Snapshot)
          </button>
        </div>

      </div>

    </div>
  );
}
