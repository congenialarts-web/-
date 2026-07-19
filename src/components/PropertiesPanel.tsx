import React, { useState, useEffect } from 'react';
import { FileText, Sliders, Info, ShieldCheck } from 'lucide-react';
import { ProjectFile } from '../types';

interface PropertiesPanelProps {
  selectedFile: ProjectFile | null;
  onUpdateFileProperties: (fileId: string, updatedProps: Partial<ProjectFile>) => void;
}

export default function PropertiesPanel({ selectedFile, onUpdateFileProperties }: PropertiesPanelProps) {
  const [localFps, setLocalFps] = useState<number>(30);
  const [localResolution, setLocalResolution] = useState<string>('1920×1080');
  const [localColorSpace, setLocalColorSpace] = useState<string>('Rec. 709');

  // Keep state in sync with selected file changes
  useEffect(() => {
    if (selectedFile) {
      setLocalFps(selectedFile.fps || 30);
      setLocalResolution(selectedFile.resolution || '1920×1080');
      setLocalColorSpace(selectedFile.colorSpace || 'Rec. 709');
    }
  }, [selectedFile]);

  const handleUpdate = (field: string, val: any) => {
    if (!selectedFile) return;
    
    const updated: Partial<ProjectFile> = {};
    if (field === 'fps') {
      setLocalFps(Number(val));
      updated.fps = Number(val);
    } else if (field === 'resolution') {
      setLocalResolution(val);
      updated.resolution = val;
    } else if (field === 'colorSpace') {
      setLocalColorSpace(val);
      updated.colorSpace = val;
    }

    onUpdateFileProperties(selectedFile.id, updated);
  };

  return (
    <div className="bg-[#1e1e1e] border border-[#2d2d2d] rounded-2xl p-4 flex flex-col h-[320px] shadow-md select-none text-right justify-between">
      
      {/* Header */}
      <div>
        <div className="flex items-center justify-between flex-row-reverse mb-3 border-b border-[#2d2d2d] pb-2">
          <div className="flex items-center gap-1.5 flex-row-reverse">
            <FileText className="w-4 h-4 text-[#2d7dff]" />
            <h3 className="text-xs font-extrabold text-white">لوحة الخصائص (Structures)</h3>
          </div>
          <span className="text-[9px] bg-[#2a2a2a] text-slate-400 px-2 py-0.5 rounded font-mono">SDK STRUCT INFO</span>
        </div>

        {selectedFile ? (
          <div className="space-y-2 text-xs">
            {/* File Name */}
            <div className="flex justify-between items-center flex-row-reverse bg-[#252525] p-2 rounded-xl border border-[#2d2d2d]">
              <span className="text-slate-500 font-bold">الاسم:</span>
              <strong className="text-slate-200 truncate max-w-[180px]">{selectedFile.name}</strong>
            </div>

            {/* Resolution */}
            <div className="flex justify-between items-center flex-row-reverse bg-[#252525] p-2 rounded-xl border border-[#2d2d2d]">
              <span className="text-slate-500 font-bold">الدقة:</span>
              {selectedFile.type === 'video' || selectedFile.type === 'image' ? (
                <select
                  value={localResolution}
                  onChange={(e) => handleUpdate('resolution', e.target.value)}
                  className="bg-[#1a1a1a] text-white border border-[#333] rounded px-1.5 py-0.5 text-[10px] focus:outline-none"
                >
                  <option value="1920×1080">1920×1080 (FHD)</option>
                  <option value="3840×2160">3840×2160 (4K UHD)</option>
                  <option value="1280×720">1280×720 (HD)</option>
                </select>
              ) : (
                <span className="text-slate-400 font-mono">—</span>
              )}
            </div>

            {/* Framerate */}
            <div className="flex justify-between items-center flex-row-reverse bg-[#252525] p-2 rounded-xl border border-[#2d2d2d]">
              <span className="text-slate-500 font-bold">معدل الإطارات:</span>
              {selectedFile.type === 'video' ? (
                <div className="flex items-center gap-1 font-mono text-slate-300">
                  <select
                    value={localFps}
                    onChange={(e) => handleUpdate('fps', e.target.value)}
                    className="bg-[#1a1a1a] text-white border border-[#333] rounded px-1.5 py-0.5 text-[10px] focus:outline-none"
                  >
                    <option value="24">24 fps</option>
                    <option value="25">25 fps</option>
                    <option value="30">30 fps</option>
                    <option value="60">60 fps</option>
                  </select>
                </div>
              ) : (
                <span className="text-slate-400 font-mono">—</span>
              )}
            </div>

            {/* Aspect Ratio */}
            <div className="flex justify-between items-center flex-row-reverse bg-[#252525] p-2 rounded-xl border border-[#2d2d2d]">
              <span className="text-slate-500 font-bold">نسبة الأبعاد:</span>
              <strong className="text-slate-300 font-mono">{selectedFile.aspectRatio || '16:9'}</strong>
            </div>

            {/* Pixel Format */}
            <div className="flex justify-between items-center flex-row-reverse bg-[#252525] p-2 rounded-xl border border-[#2d2d2d]">
              <span className="text-slate-500 font-bold">الصيغة البكسلية:</span>
              <strong className="text-slate-300 font-mono">{selectedFile.pixelFormat || 'YUV 4:2:0'}</strong>
            </div>

            {/* Color Space */}
            <div className="flex justify-between items-center flex-row-reverse bg-[#252525] p-2 rounded-xl border border-[#2d2d2d]">
              <span className="text-slate-500 font-bold">المساحة اللونية:</span>
              {selectedFile.type !== 'audio' ? (
                <select
                  value={localColorSpace}
                  onChange={(e) => handleUpdate('colorSpace', e.target.value)}
                  className="bg-[#1a1a1a] text-white border border-[#333] rounded px-1.5 py-0.5 text-[10px] focus:outline-none"
                >
                  <option value="Rec. 709">Rec. 709 (SDR)</option>
                  <option value="Rec. 2020">Rec. 2020 (HDR)</option>
                  <option value="DCI-P3">DCI-P3 (Cinema)</option>
                  <option value="sRGB">sRGB</option>
                </select>
              ) : (
                <span className="text-slate-400 font-mono">—</span>
              )}
            </div>

            {/* Duration */}
            <div className="flex justify-between items-center flex-row-reverse bg-[#252525] p-2 rounded-xl border border-[#2d2d2d]">
              <span className="text-slate-500 font-bold">المدة الزمنية:</span>
              <strong className="text-slate-300 font-mono">{selectedFile.duration || '00:02:15:30'}</strong>
            </div>
          </div>
        ) : (
          <div className="text-center py-10 text-xs text-slate-500 flex flex-col items-center justify-center gap-2">
            <Info className="w-8 h-8 text-slate-700" />
            <span>اختر ملفًا لعرض الهيكل الهندسي ومعلومات البكسل</span>
          </div>
        )}
      </div>

      {/* Footer Details */}
      {selectedFile && (
        <div className="border-t border-[#2d2d2d] pt-2 text-[10px] text-right text-slate-500 flex items-center justify-between flex-row-reverse">
          <span>Pixel Aspect Ratio: <strong className="text-slate-400">1.0 (Square)</strong></span>
          <span>Fields: <strong className="text-slate-400">Progressive</strong></span>
        </div>
      )}

    </div>
  );
}
