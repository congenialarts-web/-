import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Terminal, ChevronDown, User, ShieldAlert, Cpu } from 'lucide-react';

interface NavbarProps {
  onSelectAction: (action: string) => void;
  gpuActive: boolean;
}

export default function Navbar({ onSelectAction, gpuActive }: NavbarProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const menuItems = {
    'الرئيسية': [
      { label: 'إنشاء مشروع جديد (ctrl+N)', action: 'new_project', selector: 'imNewProject' },
      { label: 'فتح مشروع قائم...', action: 'open_project', selector: 'imOpenProject' },
      { label: 'حفظ التغييرات (ctrl+S)', action: 'save_project', selector: 'imSaveProject' },
      { label: 'إعدادات النظام...', action: 'settings', selector: 'imSystemConfig' },
    ],
    'استيراد': [
      { label: 'استيراد ملف فيديو (imFileImporter)', action: 'import_video', selector: 'imImportVideoFile' },
      { label: 'استيراد مقطع صوتي (imAudioImporter)', action: 'import_audio', selector: 'imImportAudioFile' },
      { label: 'استيراد مجلد كامل...', action: 'import_folder', selector: 'imImportFolder' },
      { label: 'فحص مراجع PiPL وموارد المطورين', action: 'scan_pipl', selector: 'imScanPiPL' },
    ],
    'تحرير': [
      { label: 'قص المقطع المحدد (Split)', action: 'edit_split', selector: 'edSplitClip' },
      { label: 'دمج المقاطع (Merge)', action: 'edit_merge', selector: 'edMergeClips' },
      { label: 'ضبط نسبة الأبعاد (Aspect Ratio)', action: 'edit_aspect', selector: 'edSetAspectRatio' },
      { label: 'خصائص الفريمات (Fields & Fields)', action: 'edit_fields', selector: 'edFrameFields' },
    ],
    'تأثيرات': [
      { label: 'تمكين مرشحات الفيديو (Video Filters)', action: 'enable_filters', selector: 'filterVideo' },
      { label: 'تشغيل تسريع GPU (CUDA/OpenCL)', action: 'toggle_gpu', selector: 'gpuRender' },
      { label: 'إعادة تعيين كافة التأثيرات المطبقة', action: 'reset_all_effects', selector: 'resetFilters' },
      { label: 'معاينة أكواد الاستجابة (Return Codes)', action: 'show_return_codes', selector: 'suiteReturn' },
    ],
    'تصدير': [
      { label: 'تصدير كـ MP4 (H.264)', action: 'export_mp4', selector: 'exExportController' },
      { label: 'تصدير صوت منفصل (WAV)', action: 'export_wav', selector: 'exExportAudio' },
      { label: 'خيارات التشفير المتقدمة...', action: 'export_advanced', selector: 'exCodecParams' },
    ]
  };

  return (
    <header className="bg-[#1a1a1a] border-b border-[#2d2d2d] text-[#e0e0e0] sticky top-0 z-50 select-none font-sans" ref={dropdownRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between flex-row-reverse">
        
        {/* Logo & Platform Name (Right Aligned) */}
        <div className="flex items-center gap-3 flex-row-reverse">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#2d7dff] to-[#1e3a5f] flex items-center justify-center shadow-lg border border-[#3b82f6]/40">
            <Cpu className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div className="text-right">
            <span className="text-[10px] font-black tracking-widest text-[#2d7dff] uppercase block">PREMIERE SDK</span>
            <h1 className="text-sm font-bold text-white leading-tight">مستودع المطورين - نظام التحرير المتقدم</h1>
          </div>
        </div>

        {/* Navigation Dropdowns & Tabs (Middle) */}
        <nav className="hidden md:flex items-center gap-1 flex-row-reverse">
          {Object.entries(menuItems).map(([category, items]) => (
            <div key={category} className="relative">
              <button
                onClick={() => setActiveDropdown(activeDropdown === category ? null : category)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
                  activeDropdown === category 
                    ? 'bg-[#1e3a5f] text-white border border-[#2d7dff]/30' 
                    : 'hover:bg-[#282828] text-[#c0c0c0] hover:text-white'
                }`}
              >
                <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                <span>{category}</span>
              </button>

              {activeDropdown === category && (
                <div className="absolute right-0 mt-1.5 w-64 bg-[#222222] border border-[#333333] rounded-xl shadow-2xl overflow-hidden py-1.5 z-50 animate-fade-in text-right">
                  <div className="px-3 py-1 text-[9px] font-bold text-slate-500 border-b border-[#2d2d2d] flex justify-between flex-row-reverse">
                    <span>وظائف الـ SDK</span>
                    <span className="font-mono text-[#2d7dff]">SELECTOR SUITE</span>
                  </div>
                  {items.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => {
                        onSelectAction(item.action);
                        setActiveDropdown(null);
                      }}
                      className="w-full text-right px-3 py-2 text-xs hover:bg-[#1e3a5f] hover:text-white transition-all flex items-center justify-between flex-row-reverse"
                    >
                      <span className="font-bold">{item.label}</span>
                      <span className="font-mono text-[9px] text-[#2d7dff] bg-[#1a1a1a] px-1.5 py-0.5 rounded border border-[#2d2d2d] group-hover:text-white">
                        {item.selector}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* SDK Indicators & Profile Icon (Left Side) */}
        <div className="flex items-center gap-3">
          {/* GPU CUDA Status Light */}
          <div className="flex items-center gap-2 bg-[#222] border border-[#2d2d2d] px-2.5 py-1 rounded-xl text-[10px]">
            <span className={`w-2 h-2 rounded-full ${gpuActive ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
            <span className="text-slate-400 font-mono">CUDA: {gpuActive ? 'ACTIVE' : 'OFF'}</span>
          </div>

          <div className="w-8 h-8 rounded-full bg-[#3a3a3a] border border-[#444] flex items-center justify-center text-white cursor-pointer hover:bg-[#2d7dff] transition-all">
            <User className="w-4 h-4" />
          </div>
        </div>

      </div>
    </header>
  );
}
