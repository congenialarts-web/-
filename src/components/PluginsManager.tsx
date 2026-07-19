import React, { useState } from 'react';
import { Plug, CheckCircle2, Circle, RefreshCw, Cpu, Volume2, Gamepad2, Settings } from 'lucide-react';

interface PluginsManagerProps {
  gpuActive: boolean;
  onToggleGpu: () => void;
}

export default function PluginsManager({ gpuActive, onToggleGpu }: PluginsManagerProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [discoveredPiPLs, setDiscoveredPiPLs] = useState<string[]>([]);
  const [externalControls, setExternalControls] = useState(false);

  const startScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    setDiscoveredPiPLs([]);
    
    const pipls = [
      'RenderEngine_CUDA.pipl',
      'AudioFilter_VST3.pipl',
      'Transitions_GLSL.pipl',
      'H265_HardwareEncoder.pipl'
    ];

    const interval = setInterval(() => {
      setScanProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsScanning(false);
          }, 600);
          return 100;
        }
        
        // Push items based on progress
        const index = Math.floor(p / 25);
        if (pipls[index] && !discoveredPiPLs.includes(pipls[index])) {
          setDiscoveredPiPLs(prev => [...prev, pipls[index]]);
        }

        return p + 10;
      });
    }, 150);
  };

  return (
    <div className="bg-[#1e1e1e] border border-[#2d2d2d] rounded-2xl p-4 flex flex-col h-[280px] shadow-md select-none text-right justify-between">
      
      {/* Header */}
      <div>
        <div className="flex items-center justify-between flex-row-reverse mb-3 border-b border-[#2d2d2d] pb-2">
          <div className="flex items-center gap-1.5 flex-row-reverse">
            <Plug className="w-4 h-4 text-emerald-500" />
            <h3 className="text-xs font-extrabold text-white">نظام الإضافات (Plug-Ins Manager)</h3>
          </div>
          <span className="text-[9px] bg-[#2a2a2a] text-[#2d7dff] px-2 py-0.5 rounded font-mono">PiPL RESOURCE</span>
        </div>

        {/* Plugin Checks List */}
        <div className="space-y-2 text-xs">
          {/* GPU CUDA Toggle */}
          <div 
            onClick={onToggleGpu}
            className="flex items-center justify-between flex-row-reverse bg-[#252525] p-2.5 rounded-xl border border-[#2d2d2d] cursor-pointer hover:bg-[#2c2c2c] transition-all"
          >
            <div className="flex items-center gap-2 flex-row-reverse">
              <Cpu className="w-4 h-4 text-[#2d7dff]" />
              <span className="text-slate-300 font-bold">تأثيرات GPU (CUDA/OpenCL)</span>
            </div>
            {gpuActive ? (
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500" />
            ) : (
              <Circle className="w-4.5 h-4.5 text-slate-600" />
            )}
          </div>

          {/* Audio Filters (Read-Only Checkbox for representation) */}
          <div className="flex items-center justify-between flex-row-reverse bg-[#252525] p-2.5 rounded-xl border border-[#2d2d2d]">
            <div className="flex items-center gap-2 flex-row-reverse">
              <Volume2 className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-300 font-bold">مرشحات وفلاتر صوتية (VST3)</span>
            </div>
            <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500" />
          </div>

          {/* External Controls Toggle */}
          <div 
            onClick={() => setExternalControls(!externalControls)}
            className="flex items-center justify-between flex-row-reverse bg-[#252525] p-2.5 rounded-xl border border-[#2d2d2d] cursor-pointer hover:bg-[#2c2c2c] transition-all"
          >
            <div className="flex items-center gap-2 flex-row-reverse">
              <Gamepad2 className="w-4 h-4 text-amber-500" />
              <span className="text-slate-300 font-bold">أجهزة تحكم خارجية (Transmitters)</span>
            </div>
            {externalControls ? (
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500" />
            ) : (
              <Circle className="w-4.5 h-4.5 text-slate-600" />
            )}
          </div>
        </div>
      </div>

      {/* Actions / Scanning progress */}
      <div className="border-t border-[#2d2d2d] pt-3">
        {isScanning ? (
          <div className="space-y-1.5 text-right">
            <div className="flex justify-between text-[10px] font-mono text-slate-400 flex-row-reverse">
              <span>جاري فحص موارد الـ PiPL...</span>
              <span>{scanProgress}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#2a2a2a] rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 to-[#2d7dff] transition-all duration-150"
                style={{ width: `${scanProgress}%` }}
              />
            </div>
            {discoveredPiPLs.length > 0 && (
              <div className="text-[8px] font-mono text-emerald-400 truncate">
                تم تسجيل: {discoveredPiPLs[discoveredPiPLs.length - 1]}
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={startScan}
            className="w-full py-2 bg-[#3a3a3a] hover:bg-[#2d7dff] text-white hover:text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>فحص الإضافات الجديدة (Scan PiPL)</span>
          </button>
        )}
      </div>

    </div>
  );
}
