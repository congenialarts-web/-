import React from 'react';
import { Terminal, ShieldCheck, Database, Cpu, Activity } from 'lucide-react';

interface StatusBarProps {
  statusText: string;
  currentFrame: number;
  memoryUsed: string;
  gpuActive: boolean;
  activeFileCode: string;
}

export default function StatusBar({
  statusText = 'جاهز',
  currentFrame = 0,
  memoryUsed = '1.2GB',
  gpuActive = true,
  activeFileCode = 'imFileImporter'
}: StatusBarProps) {
  return (
    <footer className="bg-[#151515] border-t border-[#2d2d2d] text-slate-400 text-[11px] py-2 px-4 select-none font-mono">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between flex-row-reverse gap-3">
        
        {/* Right Aligned: Ready status and suiteSuccess check */}
        <div className="flex items-center gap-2 flex-row-reverse">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span className="text-slate-200 font-bold font-sans">الحالة: {statusText}</span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">Selector Active: <strong className="text-sky-400">{activeFileCode}</strong></span>
        </div>

        {/* Middle Details: Active Frame and RAM */}
        <div className="flex items-center gap-4 flex-row-reverse">
          <div className="flex items-center gap-1.5 flex-row-reverse">
            <Activity className="w-3.5 h-3.5 text-[#2d7dff]" />
            <span className="font-sans">الإطار النشط:</span>
            <strong className="text-white font-mono">{currentFrame}</strong>
          </div>

          <span className="text-slate-700">|</span>

          <div className="flex items-center gap-1.5 flex-row-reverse">
            <Database className="w-3.5 h-3.5 text-amber-500" />
            <span className="font-sans">الذاكرة المستخدمة:</span>
            <strong className="text-white font-mono">{memoryUsed} / 16.0GB</strong>
          </div>
        </div>

        {/* Left Aligned: GPU rendering mode */}
        <div className="flex items-center gap-2">
          <Cpu className={`w-3.5 h-3.5 ${gpuActive ? 'text-emerald-400' : 'text-amber-500'}`} />
          <span>GPU Processing:</span>
          <strong className={gpuActive ? 'text-emerald-400' : 'text-amber-500'}>
            {gpuActive ? 'ACTIVE (CUDA 12.4)' : 'IDLE (SOFTWARE)'}
          </strong>
        </div>

      </div>
    </footer>
  );
}
