import React, { useState } from 'react';
import { 
  Folder, 
  FolderOpen, 
  Video, 
  Music, 
  Image, 
  Search, 
  Plus, 
  RefreshCw, 
  ChevronRight, 
  ChevronDown 
} from 'lucide-react';
import { ProjectFile } from '../types';

interface ProjectPanelProps {
  files: ProjectFile[];
  selectedFileId: string | null;
  onSelectFile: (fileId: string) => void;
  onImportFile: () => void;
  onRefresh: () => void;
}

export default function ProjectPanel({ 
  files, 
  selectedFileId, 
  onSelectFile, 
  onImportFile, 
  onRefresh 
}: ProjectPanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    'images': true,
    'subprojects': false
  });

  const toggleFolder = (folderId: string) => {
    setExpandedFolders(prev => ({
      ...prev,
      [folderId]: !prev[folderId]
    }));
  };

  // Simple filtering based on search query
  const matchesSearch = (file: ProjectFile): boolean => {
    if (file.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return true;
    }
    if (file.children) {
      return file.children.some(child => matchesSearch(child));
    }
    return false;
  };

  const filteredFiles = files.filter(matchesSearch);

  const renderFileTree = (file: ProjectFile, depth = 0) => {
    const isFolder = file.type === 'folder';
    const isExpanded = expandedFolders[file.id] || false;
    const isSelected = selectedFileId === file.id;

    const getIcon = () => {
      if (isFolder) {
        return isExpanded ? <FolderOpen className="w-4 h-4 text-amber-500" /> : <Folder className="w-4 h-4 text-amber-500" />;
      }
      switch (file.type) {
        case 'video':
          return <Video className="w-4 h-4 text-sky-400" />;
        case 'audio':
          return <Music className="w-4 h-4 text-emerald-400" />;
        case 'image':
          return <Image className="w-4 h-4 text-[#2d7dff]" />;
        default:
          return <Folder className="w-4 h-4 text-slate-400" />;
      }
    };

    return (
      <div key={file.id} className="select-none text-right">
        <div
          onClick={() => {
            if (isFolder) {
              toggleFolder(file.id);
            } else {
              onSelectFile(file.id);
            }
          }}
          style={{ paddingRight: `${depth * 14 + 8}px` }}
          className={`flex items-center justify-between py-1.5 px-2 rounded-lg cursor-pointer transition-all flex-row-reverse ${
            isSelected 
              ? 'bg-[#1e3a5f] text-white border-r-2 border-[#2d7dff]' 
              : 'hover:bg-[#252525] text-slate-300 hover:text-white'
          }`}
        >
          {/* File/Folder Name and Icon */}
          <div className="flex items-center gap-2 flex-row-reverse text-right">
            {getIcon()}
            <span className="text-xs font-medium truncate max-w-[150px]">{file.name}</span>
          </div>

          {/* Sizing/Metadata or Folder arrow */}
          <div className="flex items-center gap-2 font-mono text-[10px] text-slate-500">
            {isFolder ? (
              isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />
            ) : (
              <span>{file.size}</span>
            )}
          </div>
        </div>

        {/* Render children recursively if folder is expanded */}
        {isFolder && isExpanded && file.children && (
          <div className="mt-0.5 border-r border-[#2d2d2d] mr-2">
            {file.children.map(child => renderFileTree(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-[#1e1e1e] border border-[#2d2d2d] rounded-2xl p-4 flex flex-col h-[320px] shadow-md select-none text-right">
      
      {/* Header Panel */}
      <div className="flex items-center justify-between flex-row-reverse mb-3 border-b border-[#2d2d2d] pb-2">
        <div className="flex items-center gap-1.5 flex-row-reverse">
          <Folder className="w-4 h-4 text-amber-500" />
          <h3 className="text-xs font-extrabold text-white">لوحة المشروع (Importers)</h3>
        </div>
        
        {/* Actions Row */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={onImportFile}
            className="p-1.5 rounded-lg bg-[#2a2a2a] hover:bg-[#2d7dff] text-slate-300 hover:text-white transition-all cursor-pointer"
            title="استيراد ملف جديد (imFileImporter)"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onRefresh}
            className="p-1.5 rounded-lg bg-[#2a2a2a] hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
            title="تحديث ملفات المجلد"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative mb-3 flex items-center bg-[#252525] rounded-lg border border-[#333] px-2.5 py-1.5 flex-row-reverse">
        <Search className="w-3.5 h-3.5 text-slate-500" />
        <input
          type="text"
          placeholder="ابحث في الملفات والمستوردات..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-transparent text-right text-xs text-white placeholder-slate-500 focus:outline-none w-full pr-2"
        />
      </div>

      {/* File Tree View */}
      <div className="flex-1 overflow-y-auto space-y-0.5 custom-scrollbar pr-1">
        {filteredFiles.length > 0 ? (
          filteredFiles.map(file => renderFileTree(file))
        ) : (
          <div className="text-center text-slate-500 text-xs py-10">
            لم يتم العثور على ملفات مطابقة
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="border-t border-[#2d2d2d] pt-2 mt-2 text-[9px] text-slate-500 font-mono text-center">
        SDK IMPORTER ACTIVE | PiPL VALIDATED
      </div>

    </div>
  );
}
