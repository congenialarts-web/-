/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PitchElement } from '../types';
import { Play, Layers, RotateCw, Move, Check, AlertCircle, Trash2, CheckCircle } from 'lucide-react';

interface CADPlannerProps {
  elements: PitchElement[];
  onChangeElements: (updated: PitchElement[]) => void;
}

export default function CADPlanner({ elements, onChangeElements }: CADPlannerProps) {
  const [selectedId, setSelectedId] = useState<string | null>(elements[0]?.id || null);

  // الأرض بأبعاد 40 متر عرض × 50 متر طول = 2000 متر مربع
  const LAND_WIDTH = 40; // meters
  const LAND_LENGTH = 50; // meters
  const SCALE = 8; // 8 pixels per meter for rendering

  const activeElements = elements.filter((e) => e.active);
  const activeAreaSum = activeElements.reduce((acc, curr) => acc + (curr.width * curr.length), 0);
  const remainingArea = 2000 - activeAreaSum;

  const handleToggleActive = (id: string) => {
    const updated = elements.map((elem) => {
      if (elem.id === id) {
        return { ...elem, active: !elem.active };
      }
      return elem;
    });
    onChangeElements(updated);
  };

  const handleRotate = (id: string) => {
    const updated = elements.map((elem) => {
      if (elem.id === id) {
        // Swap width and length for rotation
        return {
          ...elem,
          width: elem.length,
          length: elem.width,
          rotation: elem.rotation === 0 ? 90 : 0,
        };
      }
      return elem;
    });
    onChangeElements(updated);
  };

  const handleMove = (id: string, dx: number, dy: number) => {
    const updated = elements.map((elem) => {
      if (elem.id === id) {
        // Clamp within sensible boundaries
        const newX = Math.max(0, Math.min(LAND_WIDTH - elem.width, elem.x + dx));
        const newY = Math.max(0, Math.min(LAND_LENGTH - elem.length, elem.y + dy));
        return { ...elem, x: newX, y: newY };
      }
      return elem;
    });
    onChangeElements(updated);
  };

  // Check if an element is out of bounds or overlapping other elements
  const checkElementWarning = (elem: PitchElement): string | null => {
    if (!elem.active) return null;
    
    // Out of bounds checks
    if (elem.x < 0 || elem.y < 0 || (elem.x + elem.width) > LAND_WIDTH || (elem.y + elem.length) > LAND_LENGTH) {
      return 'تجاوز حدود الأرض الـ 2000م²!';
    }

    // Overlap checks
    for (const other of elements) {
      if (other.id === elem.id || !other.active) continue;
      
      const hasOverlap = !(
        elem.x + elem.width <= other.x ||
        other.x + other.width <= elem.x ||
        elem.y + elem.length <= other.y ||
        other.y + other.length <= elem.y
      );

      if (hasOverlap) {
        return `تداخل مع: ${other.nameAr}`;
      }
    }

    return null;
  };

  const selectedElement = elements.find((e) => e.id === selectedId);
  const selectedWarning = selectedElement ? checkElementWarning(selectedElement) : null;

  return (
    <div id="cad-planner-section" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Sidebar Controls */}
      <div className="lg:col-span-4 flex flex-col gap-4">
        {/* Project Header Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-right">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs bg-emerald-950 text-emerald-400 border border-emerald-800 px-2.5 py-0.5 rounded-full font-medium">
              محرم بك - 2000م²
            </span>
            <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-500" />
              توزيع مساحة المشروع
            </h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            قم بتفعيل أو إلغاء الملاعب الخدمية والرياضية لتعديل المخطط الهندسي العام للمشروع ورؤية تأثير ذلك فوراً على دراسة الجدوى المالية.
          </p>
        </div>

        {/* Elements Checklist */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col gap-3">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider text-right pb-2 border-b border-slate-800">
            العناصر الإنشائية للمشروع
          </h4>
          <div className="flex flex-col gap-2">
            {elements.map((elem) => {
              const warning = checkElementWarning(elem);
              const isSelected = selectedId === elem.id;
              return (
                <div
                  key={elem.id}
                  onClick={() => setSelectedId(elem.id)}
                  className={`border text-right rounded-lg p-3 transition-all cursor-pointer flex flex-col gap-1.5 ${
                    isSelected
                      ? 'bg-slate-800 border-emerald-500 shadow-md shadow-emerald-950/20'
                      : 'bg-slate-950/40 border-slate-800 hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-500 font-mono">
                      {elem.width}م × {elem.length}م
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-200">{elem.nameAr}</span>
                      <input
                        type="checkbox"
                        checked={elem.active}
                        onChange={(e) => {
                          e.stopPropagation();
                          handleToggleActive(elem.id);
                        }}
                        className="w-4 h-4 text-emerald-600 bg-slate-900 border-slate-700 rounded focus:ring-emerald-500 focus:ring-offset-slate-950"
                      />
                    </div>
                  </div>

                  {elem.active ? (
                    <div className="flex items-center justify-between mt-1 text-[11px]">
                      {warning ? (
                        <span className="text-rose-400 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {warning}
                        </span>
                      ) : (
                        <span className="text-emerald-400 flex items-center gap-1 font-medium">
                          <CheckCircle className="w-3 h-3" />
                          موقع سليم
                        </span>
                      )}
                      <span className="text-slate-400">
                        مساحة البناء: {(elem.width * elem.length).toLocaleString()}م²
                      </span>
                    </div>
                  ) : (
                    <span className="text-[11px] text-slate-500 mt-1">غير نشط (تم إلغاء بناؤه)</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CAD Inspector Tool */}
        {selectedElement && selectedElement.active && (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-right flex flex-col gap-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-800">
              أدوات محاذاة وتدوير: {selectedElement.nameAr}
            </h4>
            
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-mono text-slate-200">
                  X: {selectedElement.x}م، Y: {selectedElement.y}م
                </span>
                <span>الموضع الحالي:</span>
              </div>

              {/* Pad Control buttons */}
              <div className="flex justify-center my-2">
                <div className="grid grid-cols-3 gap-2 w-32">
                  <div></div>
                  <button
                    onClick={() => handleMove(selectedElement.id, 0, -2)}
                    disabled={selectedElement.y <= 0}
                    className="bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-200 p-2 rounded flex items-center justify-center disabled:opacity-30 disabled:hover:bg-slate-800"
                  >
                    ▲
                  </button>
                  <div></div>

                  <button
                    onClick={() => handleMove(selectedElement.id, -2, 0)}
                    disabled={selectedElement.x <= 0}
                    className="bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-200 p-2 rounded flex items-center justify-center disabled:opacity-30 disabled:hover:bg-slate-800"
                  >
                    ◀
                  </button>
                  <div className="bg-slate-950 border border-slate-800 flex items-center justify-center text-[10px] text-emerald-400 font-bold">
                    2م
                  </div>
                  <button
                    onClick={() => handleMove(selectedElement.id, 2, 0)}
                    disabled={selectedElement.x + selectedElement.width >= LAND_WIDTH}
                    className="bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-200 p-2 rounded flex items-center justify-center disabled:opacity-30 disabled:hover:bg-slate-800"
                  >
                    ▶
                  </button>

                  <div></div>
                  <button
                    onClick={() => handleMove(selectedElement.id, 0, 2)}
                    disabled={selectedElement.y + selectedElement.length >= LAND_LENGTH}
                    className="bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-200 p-2 rounded flex items-center justify-center disabled:opacity-30 disabled:hover:bg-slate-800"
                  >
                    ▼
                  </button>
                  <div></div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-2 mt-1">
                <button
                  onClick={() => handleRotate(selectedElement.id)}
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                >
                  <RotateCw className="w-3.5 h-3.5 text-emerald-400" />
                  تدوير 90°
                </button>
                <button
                  onClick={() => handleToggleActive(selectedElement.id)}
                  className="bg-rose-950/40 hover:bg-rose-900/40 border border-rose-900/60 text-xs text-rose-200 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                  تعطيل البناء
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CAD Canvas Visualization Grid */}
      <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl p-5 flex flex-col gap-4 relative overflow-hidden">
        {/* Canvas Header Summary Info */}
        <div className="flex flex-col sm:flex-row-reverse items-center justify-between gap-4 pb-3 border-b border-slate-800">
          <div className="text-right">
            <h4 className="text-sm font-bold text-slate-100">المسقط الأفقي التخيلي للأرض (CAD Layout)</h4>
            <p className="text-xs text-slate-400 mt-0.5">المساحة الإجمالية: 2,000 متر مربع (أبعاد 40م عرض × 50م طول)</p>
          </div>
          
          {/* Space occupancy bar */}
          <div className="flex flex-col gap-1 w-full sm:w-64">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-mono text-emerald-400">{activeAreaSum.toLocaleString()}م²</span>
              <span>المساحة المستغلة:</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden flex flex-row-reverse">
              <div
                className={`h-full ${remainingArea < 0 ? 'bg-rose-500' : 'bg-emerald-500'}`}
                style={{ width: `${Math.min(100, (activeAreaSum / 2000) * 100)}%` }}
              ></div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-500 mt-0.5">
              <span>المتبقي: {remainingArea >= 0 ? `${remainingArea} م²` : 'عجز مساحة!'}</span>
              <span>السعة الإجمالية: 2000 م²</span>
            </div>
          </div>
        </div>

        {/* SVG Render Container */}
        <div className="flex items-center justify-center p-2 bg-slate-900/60 rounded-xl border border-slate-800/40 overflow-auto">
          <div 
            className="relative border-2 border-dashed border-slate-700 bg-slate-950 shadow-inner rounded-md select-none flex-shrink-0"
            style={{
              width: `${LAND_WIDTH * SCALE + 60}px`,
              height: `${LAND_LENGTH * SCALE + 60}px`,
              padding: '30px'
            }}
          >
            {/* Grid Coordinates Labels */}
            {/* Top axis X */}
            <div className="absolute top-1 left-[30px] right-[30px] flex justify-between text-[10px] text-slate-500 font-mono">
              <span>0m</span>
              <span>10m</span>
              <span>20m</span>
              <span>30m</span>
              <span>40m</span>
            </div>
            {/* Left axis Y */}
            <div className="absolute left-1 top-[30px] bottom-[30px] flex flex-col justify-between text-[10px] text-slate-500 font-mono h-[calc(100%-60px)]">
              <span>0m</span>
              <span>10m</span>
              <span>20m</span>
              <span>30m</span>
              <span>40m</span>
              <span>50m</span>
            </div>

            {/* Scale Line Legend bottom right */}
            <div className="absolute bottom-1 right-2 flex items-center gap-1 bg-slate-900/90 px-2 py-0.5 rounded border border-slate-800 text-[10px] text-slate-400 font-mono">
              <div className="w-8 border-t-2 border-emerald-500"></div>
              <span>4m</span>
            </div>

            {/* Absolute Land boundary representing 2000 m² */}
            <svg
              className="w-full h-full relative"
              viewBox={`0 0 ${LAND_WIDTH * SCALE} ${LAND_LENGTH * SCALE}`}
              style={{ width: `${LAND_WIDTH * SCALE}px`, height: `${LAND_LENGTH * SCALE}px` }}
            >
              {/* Grid Background Pattern */}
              <defs>
                <pattern id="grid" width={SCALE * 5} height={SCALE * 5} patternUnits="userSpaceOnUse">
                  <path d={`M ${SCALE * 5} 0 L 0 0 0 ${SCALE * 5}`} fill="none" stroke="#1e293b" strokeWidth="0.8" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />

              {/* Elements Rendering */}
              {elements.map((elem) => {
                if (!elem.active) return null;

                const isSelected = selectedId === elem.id;
                const warning = checkElementWarning(elem);
                const strokeColor = warning ? '#ef4444' : isSelected ? '#10b981' : '#475569';
                const fillColor = isSelected ? `${elem.color}e0` : `${elem.color}95`;

                return (
                  <g
                    key={elem.id}
                    className="cursor-pointer transition-all duration-150"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(elem.id);
                    }}
                  >
                    {/* Element Rectangle */}
                    <rect
                      x={elem.x * SCALE}
                      y={elem.y * SCALE}
                      width={elem.width * SCALE}
                      height={elem.length * SCALE}
                      fill={fillColor}
                      stroke={strokeColor}
                      strokeWidth={isSelected ? 2 : 1.5}
                      rx={2}
                    />

                    {/* Football pitch internal markings decoration */}
                    {elem.type === 'football_5' && (
                      <g opacity="0.3">
                        {/* Center Circle */}
                        <circle
                          cx={(elem.x + elem.width / 2) * SCALE}
                          cy={(elem.y + elem.length / 2) * SCALE}
                          r={3.5 * SCALE}
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="1"
                        />
                        {/* Center line */}
                        <line
                          x1={elem.x * SCALE}
                          y1={(elem.y + elem.length / 2) * SCALE}
                          x2={(elem.x + elem.width) * SCALE}
                          y2={(elem.y + elem.length / 2) * SCALE}
                          stroke="#ffffff"
                          strokeWidth="1"
                        />
                        {/* Goal boxes */}
                        {/* Top Goal Box */}
                        <rect
                          x={(elem.x + elem.width / 2 - 5) * SCALE}
                          y={elem.y * SCALE}
                          width={10 * SCALE}
                          height={5 * SCALE}
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="1"
                        />
                        {/* Bottom Goal Box */}
                        <rect
                          x={(elem.x + elem.width / 2 - 5) * SCALE}
                          y={(elem.y + elem.length - 5) * SCALE}
                          width={10 * SCALE}
                          height={5 * SCALE}
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="1"
                        />
                      </g>
                    )}

                    {/* Basketball lines decoration */}
                    {elem.type === 'basketball' && (
                      <g opacity="0.25">
                        {/* Center circle */}
                        <circle
                          cx={(elem.x + elem.width / 2) * SCALE}
                          cy={(elem.y + elem.length / 2) * SCALE}
                          r={2.5 * SCALE}
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="1"
                        />
                        {/* Standard court divisions */}
                        <line
                          x1={elem.x * SCALE}
                          y1={(elem.y + elem.length / 2) * SCALE}
                          x2={(elem.x + elem.width) * SCALE}
                          y2={(elem.y + elem.length / 2) * SCALE}
                          stroke="#ffffff"
                          strokeWidth="1"
                        />
                      </g>
                    )}

                    {/* Padel net line */}
                    {elem.type === 'padel_volleyball' && (
                      <g opacity="0.3">
                        <line
                          x1={elem.x * SCALE}
                          y1={(elem.y + elem.length / 2) * SCALE}
                          x2={(elem.x + elem.width) * SCALE}
                          y2={(elem.y + elem.length / 2) * SCALE}
                          stroke="#ffffff"
                          strokeWidth="1.5"
                          strokeDasharray="2"
                        />
                      </g>
                    )}

                    {/* Text Labels inside elements */}
                    <foreignObject
                      x={elem.x * SCALE}
                      y={elem.y * SCALE}
                      width={elem.width * SCALE}
                      height={elem.length * SCALE}
                    >
                      <div className="w-full h-full flex flex-col items-center justify-center p-1 text-center text-white overflow-hidden select-none">
                        <span className="text-[10px] font-bold leading-tight drop-shadow-md">
                          {elem.nameAr}
                        </span>
                        <span className="text-[8px] font-mono opacity-80 mt-0.5">
                          {elem.width}م × {elem.length}م
                        </span>
                      </div>
                    </foreignObject>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Drag Hint & Instructions */}
        <div className="flex flex-col sm:flex-row-reverse items-center justify-between text-xs text-slate-400 gap-2 mt-2">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-700/60 border border-emerald-500 inline-block"></span>
              <span>ملاعب كرة قدم خماسية</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-amber-700/60 border border-amber-500 inline-block"></span>
              <span>كرة سلة</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-sky-700/60 border border-sky-500 inline-block"></span>
              <span>بادل / طائرة</span>
            </div>
          </div>
          <span className="text-right">💡 انقر على أي عنصر داخل المخطط لتدويره أو سحبه بواسطة لوحة التحكم بالجانب الأيمن.</span>
        </div>
      </div>
    </div>
  );
}
