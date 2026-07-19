import React, { useState, useEffect } from 'react';
import { Download, Sliders, Play, X, ShieldAlert, CheckCircle } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  fileName: string;
}

export default function ExportModal({ isOpen, onClose, fileName }: ExportModalProps) {
  const [format, setFormat] = useState('MP4');
  const [quality, setQuality] = useState('high');
  const [codec, setCodec] = useState('H.264');
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [exportLogs, setExportLogs] = useState<string[]>([]);
  const [exportSuccess, setExportSuccess] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIsExporting(false);
      setProgress(0);
      setExportLogs([]);
      setExportSuccess(false);
    }
  }, [isOpen]);

  const startExport = () => {
    setIsExporting(true);
    setProgress(0);
    setExportLogs(['[ExportController] InitExportSequence()...']);
    setExportSuccess(false);

    const logs = [
      '[ExportController] Querying codec parameters for ' + codec,
      '[ExportController] Opening destination write streams...',
      '[RenderEngine] Allocation cache for ' + format + ' multiplexer',
      '[GPU_Filter] Running final render path on CUDA core',
      '[ExportController] Multiplexing audio/video frames...',
      '[ExportController] Writing Metadata packets (Fields: progressive)...',
      '[ExportController] Finalizing file lock...'
    ];

    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setExportSuccess(true);
          setExportLogs(prev => [...prev, '[ExportController] Export completed with suiteSuccess (0x0)']);
          return 100;
        }

        // Add some technical log outputs based on progress
        const logIndex = Math.floor(p / 15);
        if (logs[logIndex] && !exportLogs.includes(logs[logIndex])) {
          setExportLogs(prev => [...prev, logs[logIndex]]);
        }

        return p + 5;
      });
    }, 150);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div 
        className="bg-[#1e1e1e] border border-[#2d2d2d] rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl text-right font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#151515] p-4 border-b border-[#2d2d2d] flex items-center justify-between flex-row-reverse">
          <div className="flex items-center gap-1.5 flex-row-reverse">
            <Download className="w-5 h-5 text-[#2d7dff]" />
            <h3 className="text-sm font-black text-white">تصدير المشروع النهائي (Export Controllers)</h3>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded hover:bg-[#282828] cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-6 space-y-4">
          {!isExporting ? (
            <div className="space-y-4">
              <span className="text-[10px] bg-[#1e3a5f] text-sky-400 border border-[#2d7dff]/20 px-2.5 py-0.5 rounded-full inline-block">
                مستودع إعدادات برامج المونتاج والـ SDK
              </span>
              
              <div className="grid grid-cols-3 gap-3">
                {/* Format selection */}
                <div className="space-y-1.5">
                  <span className="text-[11px] text-slate-400 font-bold block">الصيغة (Format)</span>
                  <select
                    value={format}
                    onChange={(e) => setFormat(e.target.value)}
                    className="w-full bg-[#252525] text-white border border-[#333] rounded-xl px-3 py-2 text-xs focus:outline-none font-bold"
                  >
                    <option value="MP4">MP4 (Standard)</option>
                    <option value="ProRes">QuickTime ProRes</option>
                    <option value="AVI">AVI uncompressed</option>
                  </select>
                </div>

                {/* Quality selection */}
                <div className="space-y-1.5">
                  <span className="text-[11px] text-slate-400 font-bold block">الجودة (Quality)</span>
                  <select
                    value={quality}
                    onChange={(e) => setQuality(e.target.value)}
                    className="w-full bg-[#252525] text-white border border-[#333] rounded-xl px-3 py-2 text-xs focus:outline-none font-bold"
                  >
                    <option value="high">جودة فائقة (HDR)</option>
                    <option value="medium">جودة متوسطة (SDR)</option>
                    <option value="low">جودة منخفضة (Draft)</option>
                  </select>
                </div>

                {/* Codec selection */}
                <div className="space-y-1.5">
                  <span className="text-[11px] text-slate-400 font-bold block">الترميز (Codec)</span>
                  <select
                    value={codec}
                    onChange={(e) => setCodec(e.target.value)}
                    className="w-full bg-[#252525] text-white border border-[#333] rounded-xl px-3 py-2 text-xs focus:outline-none font-bold"
                  >
                    <option value="H.264">H.264 (MPEG-4)</option>
                    <option value="H.265">H.265 (HEVC)</option>
                    <option value="ProRes 422">Apple ProRes 422</option>
                  </select>
                </div>
              </div>

              {/* Destination Path display */}
              <div className="bg-[#252525] p-3 rounded-xl border border-[#2d2d2d] space-y-1 text-xs">
                <span className="text-[10px] text-slate-500 block">ملف الإخراج المستهدف (Destination)</span>
                <strong className="text-slate-300 font-mono text-[11px] block text-left">
                  /Users/PremUser/Projects/SDK_Output/{fileName.split('.')[0] || 'render'}_output.{format.toLowerCase()}
                </strong>
              </div>

              <button
                onClick={startExport}
                className="w-full py-3 bg-[#2d7dff] hover:bg-[#1e3a5f] text-white font-black text-xs rounded-xl transition-all cursor-pointer shadow-lg active:scale-95"
              >
                بدء تصدير المقطع النهائي 📤
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Progress and status */}
              <div className="space-y-2">
                <div className="flex justify-between items-center flex-row-reverse text-xs font-bold font-mono">
                  <span className="text-slate-300">
                    {exportSuccess ? '✓ اكتمل التصدير!' : 'جاري ترميز ومعالجة الفريمات...'}
                  </span>
                  <span className="text-[#2d7dff]">{progress}%</span>
                </div>

                {/* Bar */}
                <div className="w-full h-2.5 bg-[#252525] rounded-full overflow-hidden border border-[#333]">
                  <div 
                    className={`h-full rounded-full transition-all duration-150 ${
                      exportSuccess 
                        ? 'bg-emerald-500' 
                        : 'bg-gradient-to-r from-[#1e3a5f] to-[#2d7dff] animate-pulse'
                    }`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Live compilation log (Suite console style) */}
              <div className="bg-black/90 rounded-xl p-3 h-32 border border-[#2d2d2d] font-mono text-[9px] text-[#e0e0e0] overflow-y-auto space-y-1 text-left select-text scrollbar-thin">
                {exportLogs.map((log, i) => (
                  <div key={i} className={log.includes('suiteSuccess') ? 'text-emerald-400 font-bold' : ''}>
                    {log}
                  </div>
                ))}
              </div>

              {/* Action row during export */}
              <div className="flex gap-3 justify-end pt-2 border-t border-[#2d2d2d]">
                {!exportSuccess ? (
                  <button
                    onClick={() => {
                      setIsExporting(false);
                      setProgress(0);
                    }}
                    className="bg-[#2a2a2a] hover:bg-rose-950 hover:text-rose-400 text-slate-300 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    إلغاء التصدير (Cancel Export)
                  </button>
                ) : (
                  <button
                    onClick={onClose}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    إغلاق النافذة
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
