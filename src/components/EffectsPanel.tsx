import React, { useState } from 'react';
import { Sparkles, Search, Plus, Play, Cpu, AlertTriangle } from 'lucide-react';
import { VideoEffect } from '../types';

interface EffectsPanelProps {
  onApplyEffect: (effectId: string, value: number) => void;
  gpuActive: boolean;
  appliedEffects: { id: string; name: string; value: number }[];
}

export default function EffectsPanel({ onApplyEffect, gpuActive, appliedEffects }: EffectsPanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEffectId, setSelectedEffectId] = useState<string | null>(null);
  const [paramValue, setParamValue] = useState<number>(50);
  const [lastReturnCode, setLastReturnCode] = useState<string | null>(null);

  // Hardcoded effects specification
  const effects: {
    id: string;
    name: string;
    category: 'تصحيح الألوان' | 'ترشيح (Filters)' | 'انتقالات (Transitions)';
    description: string;
    min: number;
    max: number;
    defaultVal: number;
    unit: string;
    requiresGpu: boolean;
  }[] = [
    {
      id: 'temperature',
      name: 'درجة الحرارة (Temperature)',
      category: 'تصحيح الألوان',
      description: 'ضبط توازن الألوان ودرجة حرارة الصورة (بارد أو دافئ).',
      min: -100,
      max: 100,
      defaultVal: 20,
      unit: 'K',
      requiresGpu: false
    },
    {
      id: 'white_balance',
      name: 'توازن البياض (White Balance)',
      category: 'تصحيح الألوان',
      description: 'تصحيح تلقائي أو يدوي للمستويات اللونية البيضاء.',
      min: 0,
      max: 100,
      defaultVal: 50,
      unit: '%',
      requiresGpu: false
    },
    {
      id: 'gaussian_blur',
      name: 'تمويه غاوسي (Gaussian Blur)',
      category: 'ترشيح (Filters)',
      description: 'إضافة تأثير ضبابي ناعم للغاية ومعالج على كرت الشاشة.',
      min: 0,
      max: 20,
      defaultVal: 5,
      unit: 'px',
      requiresGpu: true
    },
    {
      id: 'sharpen',
      name: 'حدة الصورة (Sharpen)',
      category: 'ترشيح (Filters)',
      description: 'إظهار تفاصيل حواف الفريم ومستويات التباين العالية.',
      min: 0,
      max: 100,
      defaultVal: 30,
      unit: '%',
      requiresGpu: true
    },
    {
      id: 'fade',
      name: 'تلاشي (Fade)',
      category: 'انتقالات (Transitions)',
      description: 'مؤثر تلاشي كلاسيكي ناعم بين المقاطع أو عند البداية.',
      min: 0,
      max: 100,
      defaultVal: 50,
      unit: '%',
      requiresGpu: false
    },
    {
      id: 'wipe',
      name: 'مسح (Wipe)',
      category: 'انتقالات (Transitions)',
      description: 'انتقال هندسي يقوم بمسح الشاشة من اليسار إلى اليمين.',
      min: 0,
      max: 100,
      defaultVal: 50,
      unit: '%',
      requiresGpu: false
    }
  ];

  // Filter effects based on search query
  const filteredEffects = effects.filter(e => 
    e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectEffect = (effect: typeof effects[0]) => {
    setSelectedEffectId(effect.id);
    setParamValue(effect.defaultVal);
  };

  const handleAddEffect = () => {
    if (!selectedEffectId) return;

    const effect = effects.find(e => e.id === selectedEffectId);
    if (!effect) return;

    // Check GPU support
    if (effect.requiresGpu && !gpuActive) {
      setLastReturnCode('errGpuUnsupported (0x80040154)');
      return;
    }

    onApplyEffect(selectedEffectId, paramValue);
    setLastReturnCode('suiteSuccess (0x00000000)');
  };

  // Grouped effects for rendering
  const categories = ['تصحيح الألوان', 'ترشيح (Filters)', 'انتقالات (Transitions)'] as const;

  return (
    <div className="bg-[#1e1e1e] border border-[#2d2d2d] rounded-2xl p-4 flex flex-col h-[380px] shadow-md select-none text-right justify-between">
      
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between flex-row-reverse mb-3 border-b border-[#2d2d2d] pb-2">
          <div className="flex items-center gap-1.5 flex-row-reverse">
            <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
            <h3 className="text-xs font-extrabold text-white">لوحة التأثيرات (PrGPUFilter)</h3>
          </div>
          <span className="text-[9px] bg-[#2a2a2a] text-[#2d7dff] px-2 py-0.5 rounded font-mono">SDK FILTER API</span>
        </div>

        {/* Search */}
        <div className="relative mb-3 flex items-center bg-[#252525] rounded-lg border border-[#333] px-2.5 py-1.5 flex-row-reverse">
          <Search className="w-3.5 h-3.5 text-slate-500" />
          <input
            type="text"
            placeholder="ابحث عن تأثير أو مرشح فلاتر..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-right text-xs text-white placeholder-slate-500 focus:outline-none w-full pr-2"
          />
        </div>

        {/* Categories List */}
        <div className="overflow-y-auto max-h-[160px] space-y-3 pr-1 custom-scrollbar">
          {categories.map(category => {
            const catEffects = filteredEffects.filter(e => e.category === category);
            if (catEffects.length === 0) return null;

            return (
              <div key={category} className="space-y-1">
                <span className="text-[10px] font-bold text-slate-500 block mr-1">{category}</span>
                <div className="space-y-1">
                  {catEffects.map(effect => {
                    const isSelected = selectedEffectId === effect.id;
                    const isApplied = appliedEffects.some(e => e.id === effect.id);
                    return (
                      <div
                        key={effect.id}
                        onClick={() => handleSelectEffect(effect)}
                        className={`p-2 rounded-lg cursor-pointer transition-all flex items-center justify-between flex-row-reverse border ${
                          isSelected 
                            ? 'bg-[#1e3a5f] text-white border-[#2d7dff]/60' 
                            : 'bg-[#252525] hover:bg-[#2c2c2c] text-slate-300 border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 flex-row-reverse text-right">
                          <span className="text-xs font-medium">{effect.name}</span>
                          {effect.requiresGpu && (
                            <Cpu className="w-3.5 h-3.5 text-sky-400" title="يتطلب معالجة GPU" />
                          )}
                        </div>
                        {isApplied && (
                          <span className="text-[9px] bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded-full font-black">
                            مطبق
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Control sliders & Applying */}
      <div className="border-t border-[#2d2d2d] pt-3 mt-3 space-y-2.5">
        {selectedEffectId ? (
          (() => {
            const activeEff = effects.find(e => e.id === selectedEffectId)!;
            return (
              <div className="space-y-2">
                <div className="flex justify-between items-center flex-row-reverse text-[11px]">
                  <span className="text-slate-400">{activeEff.description}</span>
                  <span className="font-mono text-[#2d7dff] font-bold">{paramValue}{activeEff.unit}</span>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={activeEff.min}
                    max={activeEff.max}
                    value={paramValue}
                    onChange={(e) => setParamValue(Number(e.target.value))}
                    className="w-full h-1 bg-[#2a2a2a] rounded-lg appearance-none cursor-pointer accent-[#2d7dff]"
                  />
                </div>

                <button
                  onClick={handleAddEffect}
                  className="w-full py-2 bg-[#2d7dff] hover:bg-[#1e3a5f] text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 shadow"
                >
                  <Plus className="w-4 h-4" />
                  <span>تطبيق هذا التأثير على المقطع (Apply Effect)</span>
                </button>
              </div>
            );
          })()
        ) : (
          <div className="text-center py-4 text-xs text-slate-500">
            اختر تأثيراً من القائمة أعلاه لضبط خصائصه وتطبيقه
          </div>
        )}

        {/* Return Code suite */}
        {lastReturnCode && (
          <div className={`text-[10px] p-1.5 rounded-lg font-mono flex items-center justify-between flex-row-reverse ${
            lastReturnCode.includes('suiteSuccess') 
              ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/20' 
              : 'bg-rose-950/40 text-rose-400 border border-rose-500/20'
          }`}>
            <span>SDK Return Code:</span>
            <span className="font-bold">{lastReturnCode}</span>
          </div>
        )}
      </div>

    </div>
  );
}
