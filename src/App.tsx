import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import ProjectPanel from './components/ProjectPanel';
import PreviewWindow from './components/PreviewWindow';
import TimelineControls from './components/TimelineControls';
import EffectsPanel from './components/EffectsPanel';
import PropertiesPanel from './components/PropertiesPanel';
import PluginsManager from './components/PluginsManager';
import ExportModal from './components/ExportModal';
import StatusBar from './components/StatusBar';
import { ProjectFile } from './types';
import { ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';

export default function App() {
  // 1. Project Files state (importer simulation)
  const [files, setFiles] = useState<ProjectFile[]>([
    {
      id: 'main_video',
      name: 'فيديو_الرئيسي.mp4',
      type: 'video',
      size: '24.5 MB',
      resolution: '1920×1080',
      fps: 30,
      aspectRatio: '16:9',
      pixelFormat: 'YUV 4:2:0',
      colorSpace: 'Rec. 709',
      duration: '00:02:15:30',
      pixelAspectRatio: '1.0',
      fields: 'Progressive'
    },
    {
      id: 'main_audio',
      name: 'مقطع_صوتي.wav',
      type: 'audio',
      size: '12.1 MB',
      duration: '00:02:15:30',
      pixelFormat: 'PCM 16-bit',
      colorSpace: 'Stereo 48kHz'
    },
    {
      id: 'images_folder',
      name: 'صور/',
      type: 'folder',
      size: '2 items',
      children: [
        {
          id: 'bg_image',
          name: 'خلفية.png',
          type: 'image',
          size: '4.2 MB',
          resolution: '1920×1080',
          aspectRatio: '16:9',
          pixelFormat: 'BGRA 8888',
          colorSpace: 'sRGB',
          thumbnailColor: 'from-[#1e3a5f] to-[#12253f]'
        },
        {
          id: 'logo_svg',
          name: 'شعار.svg',
          type: 'image',
          size: '154 KB',
          resolution: '512×512',
          aspectRatio: '1:1',
          pixelFormat: 'Vector RGBA',
          colorSpace: 'sRGB',
          thumbnailColor: 'from-amber-950/40 to-slate-900'
        }
      ]
    },
    {
      id: 'subprojects_folder',
      name: 'مشاريع_فرعية/',
      type: 'folder',
      size: '0 items',
      children: []
    }
  ]);

  const [selectedFileId, setSelectedFileId] = useState<string>('main_video');
  const [gpuActive, setGpuActive] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(12.5); // Initial progresspct
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [appliedEffects, setAppliedEffects] = useState<{ id: string; name: string; value: number; type: string }[]>([]);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>('جاهز');

  const playbackTimerRef = useRef<NodeJS.Timeout | null>(null);

  // 2. Playback Simulation
  useEffect(() => {
    if (isPlaying) {
      playbackTimerRef.current = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + 0.5; // slow advancement
        });
      }, 33); // roughly 30fps update
    } else {
      if (playbackTimerRef.current) {
        clearInterval(playbackTimerRef.current);
      }
    }

    return () => {
      if (playbackTimerRef.current) {
        clearInterval(playbackTimerRef.current);
      }
    };
  }, [isPlaying]);

  // Find currently selected file helper
  const getSelectedFile = (): ProjectFile | null => {
    const findInTree = (items: ProjectFile[]): ProjectFile | null => {
      for (const item of items) {
        if (item.id === selectedFileId) return item;
        if (item.children) {
          const found = findInTree(item.children);
          if (found) return found;
        }
      }
      return null;
    };
    return findInTree(files);
  };

  const selectedFile = getSelectedFile();

  // 3. Callback actions
  const handleSelectFile = (fileId: string) => {
    setSelectedFileId(fileId);
    setStatusMessage(`تم فتح الملف: ${fileId}`);
  };

  const handleApplyEffect = (effectId: string, value: number) => {
    const effectNames: Record<string, { name: string; type: string }> = {
      temperature: { name: 'درجة الحرارة', type: 'color' },
      white_balance: { name: 'توازن البياض', type: 'color' },
      gaussian_blur: { name: 'تمويه غاوسي', type: 'filter' },
      sharpen: { name: 'حدة الصورة', type: 'filter' },
      fade: { name: 'تلاشي المقطع', type: 'transition' },
      wipe: { name: 'مسح هندسي', type: 'transition' }
    };

    const effectInfo = effectNames[effectId] || { name: effectId, type: 'filter' };

    setAppliedEffects(prev => {
      const existing = prev.filter(e => e.id !== effectId);
      return [...existing, { id: effectId, name: effectInfo.name, value, type: effectInfo.type }];
    });
    setStatusMessage(`تم تطبيق تأثير: ${effectInfo.name}`);
  };

  const handleResetEffects = () => {
    setAppliedEffects([]);
    setStatusMessage('تم إعادة تعيين وتصفير جميع التأثيرات الكروكية المطبقة');
  };

  const handleUpdateFileProperties = (fileId: string, updatedProps: Partial<ProjectFile>) => {
    const updateTree = (items: ProjectFile[]): ProjectFile[] => {
      return items.map(item => {
        if (item.id === fileId) {
          return { ...item, ...updatedProps };
        }
        if (item.children) {
          return { ...item, children: updateTree(item.children) };
        }
        return item;
      });
    };
    setFiles(prev => updateTree(prev));
    setStatusMessage('تم تحديث خصائص هيكلة البكسل والترميز بالنجاح');
  };

  const handleImportNewFile = () => {
    // Simulate importing a raw video
    const newId = `imported_${Date.now()}`;
    const newFile: ProjectFile = {
      id: newId,
      name: 'فيديو_جديد_مستورد.mp4',
      type: 'video',
      size: '18.7 MB',
      resolution: '1920×1080',
      fps: 24,
      aspectRatio: '16:9',
      pixelFormat: 'YUV 4:2:2',
      colorSpace: 'Rec. 709',
      duration: '00:01:45:00',
      pixelAspectRatio: '1.0',
      fields: 'Progressive'
    };

    setFiles(prev => [newFile, ...prev]);
    setSelectedFileId(newId);
    setStatusMessage('imFileImporter: تم جلب وترميز المقطع بنجاح');
  };

  const handleRefreshFiles = () => {
    setStatusMessage('imFileImporter: جاري تحديث قائمة المجلد المصدري للمشروع...');
    setTimeout(() => {
      setStatusMessage('جاهز');
    }, 1000);
  };

  const handleSelectNavbarAction = (action: string) => {
    switch (action) {
      case 'new_project':
        setStatusMessage('إنشاء مساحة عمل نظيفة...');
        setAppliedEffects([]);
        setProgress(0);
        break;
      case 'import_video':
      case 'import_audio':
        handleImportNewFile();
        break;
      case 'toggle_gpu':
        setGpuActive(!gpuActive);
        setStatusMessage(gpuActive ? 'تم الانتقال لنمط المعالجة بالسوفتوير' : 'تم تفعيل تسريع كارت الشاشة CUDA/OpenCL');
        break;
      case 'export_mp4':
      case 'export_wav':
      case 'export_advanced':
        setIsExportModalOpen(true);
        break;
      case 'reset_all_effects':
        handleResetEffects();
        break;
      default:
        setStatusMessage(`الحدث المستدعى: ${action}`);
    }
  };

  const handleTakeSnapshot = () => {
    setStatusMessage('تم أخذ لقطة إطار PNG وحفظها في مجلد المخرجات');
  };

  // Convert current pct to actual frame index (0 to 4060)
  const totalFrames = 4060;
  const currentFrameIndex = Math.round((progress / 100) * totalFrames);

  return (
    <div className="min-h-screen bg-[#141414] text-[#e0e0e0] flex flex-col font-sans select-none overflow-x-hidden">
      
      {/* 1. Header Navigation Menu (inspired by Selectors) */}
      <Navbar 
        onSelectAction={handleSelectNavbarAction} 
        gpuActive={gpuActive} 
      />

      {/* 2. Main Editing Workspace Grid Layout */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* Left Column (3 cols): Project Assets & Plugins Panel */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <ProjectPanel 
            files={files}
            selectedFileId={selectedFileId}
            onSelectFile={handleSelectFile}
            onImportFile={handleImportNewFile}
            onRefresh={handleRefreshFiles}
          />

          <PluginsManager 
            gpuActive={gpuActive}
            onToggleGpu={() => setGpuActive(!gpuActive)}
          />
        </div>

        {/* Center Column (6 cols): Preview window & Timeline Controls */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <PreviewWindow 
            selectedFile={selectedFile}
            isPlaying={isPlaying}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
            currentProgress={progress}
            appliedEffects={appliedEffects}
            onResetEffects={handleResetEffects}
            onTakeSnapshot={handleTakeSnapshot}
          />

          <TimelineControls 
            isPlaying={isPlaying}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
            progress={progress}
            onChangeProgress={setProgress}
            isMuted={isMuted}
            onToggleMute={() => setIsMuted(!isMuted)}
            totalDurationFrames={totalFrames}
          />
        </div>

        {/* Right Column (3 cols): Effects parameters, properties struct, and Export button */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <PropertiesPanel 
            selectedFile={selectedFile}
            onUpdateFileProperties={handleUpdateFileProperties}
          />

          <EffectsPanel 
            onApplyEffect={handleApplyEffect}
            gpuActive={gpuActive}
            appliedEffects={appliedEffects}
          />

          {/* Quick Export Panel Section (inspired by Export Controllers) */}
          <div className="bg-[#1e1e1e] border border-[#2d2d2d] rounded-2xl p-4 flex flex-col justify-between shadow-md text-right">
            <h4 className="text-xs font-extrabold text-white mb-2 flex items-center justify-between flex-row-reverse">
              <span>تصدير سريع للمشروع</span>
              <span className="text-[10px] bg-emerald-950/80 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-black">
                MP4 جاهز
              </span>
            </h4>
            
            <p className="text-[10.5px] text-slate-400 leading-relaxed mb-3">
              تصدير الإطارات والطبقات المطبقة بترميز <strong className="font-mono text-[#2d7dff]">H.264 / AAC</strong> مباشرة إلى القرص المحلي.
            </p>

            <button
              onClick={() => setIsExportModalOpen(true)}
              className="w-full py-2.5 bg-gradient-to-l from-blue-600 to-[#2d7dff] hover:from-blue-700 hover:to-blue-600 text-white font-black text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg"
            >
              📤 تصدير المشروع النهائي
            </button>
          </div>
        </div>

      </main>

      {/* 3. Status Bar at the bottom */}
      <StatusBar 
        statusText={statusMessage}
        currentFrame={currentFrameIndex}
        memoryUsed="1.38 GB"
        gpuActive={gpuActive}
        activeFileCode={selectedFile ? (selectedFile.type === 'video' ? 'imFileImporter' : selectedFile.type === 'audio' ? 'imAudioImporter' : 'imImageImporter') : 'imIdle'}
      />

      {/* 4. Export Controllers Modal dialog */}
      <ExportModal 
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        fileName={selectedFile?.name || 'Project'}
      />

    </div>
  );
}
