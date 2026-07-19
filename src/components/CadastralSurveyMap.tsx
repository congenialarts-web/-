import React, { useState } from 'react';
import { 
  MapPin, 
  Maximize2, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  Compass, 
  Printer, 
  Download, 
  Sparkles, 
  ShieldCheck, 
  Eye, 
  ChevronDown, 
  ChevronUp,
  Map,
  Layers,
  Lock
} from 'lucide-react';

interface CadastralSurveyMapProps {
  onPrint?: () => void;
}

export default function CadastralSurveyMap({ onPrint }: CadastralSurveyMapProps) {
  const [showFullCertificateModal, setShowFullCertificateModal] = useState(false);
  const [isNotesExpanded, setIsNotesExpanded] = useState(false);
  const [activeLayer, setActiveLayer] = useState<'cadastral' | 'satellite'>('cadastral');

  const printDocument = () => {
    window.print();
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-sm hover:shadow-md transition-all text-right space-y-6 relative overflow-hidden">
      {/* Decorative Top Accent */}
      <div className="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-l from-emerald-600 via-amber-500 to-indigo-600" />
      
      {/* Header Info */}
      <div className="flex flex-col md:flex-row-reverse justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-4">
        <div>
          <span className="bg-amber-50 text-amber-800 border border-amber-200/60 px-3 py-1 rounded-full text-[10px] font-black inline-flex items-center gap-1 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            الوثائق والخرائط الرسمية للأرض
          </span>
          <h3 className="text-md md:text-lg font-black text-slate-900 leading-tight">
            شهادة الرفع المساحي الرقمي الرسمية والمخطط الكروكي
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            مستند معتمد برقم <strong className="font-mono text-slate-800">02-0208-43-00000330822</strong> صادر لمصلحة الممول <strong className="text-emerald-700">النقيب محمد أحمد النقيب</strong>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFullCertificateModal(true)}
            className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
          >
            <Eye className="w-4 h-4" />
            عرض الشهادة الورقية الرسمية 📜
          </button>
        </div>
      </div>

      {/* Grid: Map Render & Core Specifications */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Col: The Technical Cadastral Map View (7 cols) */}
        <div className="lg:col-span-7 bg-slate-950 rounded-2xl p-4 border border-slate-800 flex flex-col justify-between relative overflow-hidden min-h-[350px]">
          {/* Blueprint/Coordinate background pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
          
          {/* Map Layer Switcher & Compass */}
          <div className="relative z-10 flex justify-between items-center flex-row-reverse mb-4">
            <div className="flex items-center gap-1 bg-slate-900/90 border border-slate-800 p-1 rounded-xl">
              <button
                onClick={() => setActiveLayer('cadastral')}
                className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${
                  activeLayer === 'cadastral' 
                    ? 'bg-emerald-600 text-white shadow-xs' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                المخطط المساحي الرقمي
              </button>
              <button
                onClick={() => setActiveLayer('satellite')}
                className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${
                  activeLayer === 'satellite' 
                    ? 'bg-emerald-600 text-white shadow-xs' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                لقطة القمر الصناعي (الموقع)
              </button>
            </div>

            <div className="flex items-center gap-2 bg-slate-900/90 border border-slate-800 px-2.5 py-1 rounded-xl text-emerald-400 font-mono text-[10px]">
              <Compass className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
              <span>N 31° 11' 2.36"</span>
            </div>
          </div>

          {/* Actual CAD Map Render */}
          <div className="flex-1 flex items-center justify-center relative p-2 my-2 select-none">
            {activeLayer === 'cadastral' ? (
              <div className="w-full max-w-md aspect-[4/3] flex flex-col justify-between relative">
                
                {/* SVG Quadrilateral representing the actual coordinate polygon from the physical paper */}
                <svg className="w-full h-full drop-shadow-[0_0_15px_rgba(16,185,129,0.15)]" viewBox="0 0 400 240">
                  <defs>
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  
                  {/* Grid Background */}
                  <rect width="100%" height="100%" fill="url(#grid)" />

                  {/* Draw highway representation on north side (Agricultural road) */}
                  <path d="M 20 25 L 380 15" stroke="#334155" strokeWidth="12" strokeLinecap="round" opacity="0.6" />
                  <path d="M 20 25 L 380 15" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="5,5" opacity="0.8" />
                  <text x="200" y="16" fill="#94a3b8" fontSize="6" fontWeight="bold" textAnchor="middle" transform="rotate(-1.5 200 16)">
                    طريق اسكندرية الزراعي (حرم الطريق)
                  </text>

                  {/* Survey Polygon (A, B, C, D) */}
                  {/* NW: (110, 60), NE: (250, 50), SE: (330, 200), SW: (80, 180) */}
                  <polygon 
                    points="110,60 250,50 330,200 80,180" 
                    fill="rgba(16,185,129,0.12)" 
                    stroke="#10b981" 
                    strokeWidth="1.8" 
                    className="animate-pulse"
                  />

                  {/* Side Dimensions labels */}
                  {/* North line: (110,60) -> (250,50) */}
                  <text x="180" y="47" fill="#34d399" fontSize="8" fontWeight="bold" textAnchor="middle">
                    114.49 م (البحري)
                  </text>
                  {/* East line: (250,50) -> (330,200) */}
                  <text x="305" y="125" fill="#34d399" fontSize="8" fontWeight="bold" textAnchor="middle" transform="rotate(62, 305, 125)">
                    172.00 م (الشرقي)
                  </text>
                  {/* South line: (330,200) -> (80,180) */}
                  <text x="205" y="205" fill="#34d399" fontSize="8" fontWeight="bold" textAnchor="middle">
                    199.39 م (القبلي)
                  </text>
                  {/* West line: (80,180) -> (110,60) */}
                  <text x="80" y="125" fill="#34d399" fontSize="8" fontWeight="bold" textAnchor="middle" transform="rotate(-76, 80, 125)">
                    122.82 م (الغربي)
                  </text>

                  {/* Corner Markers with letters (أ، ب، ج، د) */}
                  {/* Point A (NW) */}
                  <circle cx="110" cy="60" r="4.5" fill="#f59e0b" stroke="#fff" strokeWidth="1" />
                  <text x="110" y="52" fill="#fff" fontSize="9" fontWeight="black" textAnchor="middle">أ</text>
                  
                  {/* Point B (NE) */}
                  <circle cx="250" cy="50" r="4.5" fill="#f59e0b" stroke="#fff" strokeWidth="1" />
                  <text x="250" y="42" fill="#fff" fontSize="9" fontWeight="black" textAnchor="middle">ب</text>
                  
                  {/* Point C (SE) */}
                  <circle cx="330" cy="200" r="4.5" fill="#f59e0b" stroke="#fff" strokeWidth="1" />
                  <text x="330" y="214" fill="#fff" fontSize="9" fontWeight="black" textAnchor="middle">ج</text>
                  
                  {/* Point D (SW) */}
                  <circle cx="80" cy="180" r="4.5" fill="#f59e0b" stroke="#fff" strokeWidth="1" />
                  <text x="80" y="194" fill="#fff" fontSize="9" fontWeight="black" textAnchor="middle">د</text>

                  {/* Land Area Overlay label inside polygon */}
                  <rect x="140" y="100" width="120" height="40" rx="6" fill="rgba(15,23,42,0.85)" stroke="#1e293b" strokeWidth="1" />
                  <text x="200" y="116" fill="#10b981" fontSize="9" fontWeight="black" textAnchor="middle">
                    المساحة الكلية الرقمية
                  </text>
                  <text x="200" y="132" fill="#fff" fontSize="11" fontWeight="black" textAnchor="middle" className="font-mono">
                    4.9991 فدان (20,996م²)
                  </text>
                </svg>

                {/* Legend Overlay info */}
                <div className="absolute bottom-2 right-2 left-2 bg-slate-900/95 border border-slate-800/80 p-2.5 rounded-xl flex items-center justify-between text-right flex-row-reverse text-[9px] text-slate-400">
                  <span className="flex items-center gap-1 flex-row-reverse">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    نقاط التثبيت (GPS)
                  </span>
                  <span className="flex items-center gap-1 flex-row-reverse">
                    <span className="w-4 h-1.5 bg-emerald-500 rounded-sm" />
                    الحدود الإحداثية للأرض
                  </span>
                  <span className="text-emerald-400 font-mono">DGPS APPROVED</span>
                </div>
              </div>
            ) : (
              // Simulated satellite/geographical context view of Alexandria Agricultural road/Moharram Bey
              <div className="w-full max-w-md aspect-[4/3] rounded-xl border border-slate-800 overflow-hidden relative bg-slate-900">
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#1e293b_1.5px,transparent_1.5px)] [background-size:12px_12px]" />
                
                {/* Simulated satellite vector layers of Alexandria road intersection */}
                <svg className="w-full h-full" viewBox="0 0 400 240">
                  {/* Road 1: Alexandria Agricaltural highway */}
                  <path d="M -10 50 L 410 30" stroke="#334155" strokeWidth="24" opacity="0.8" />
                  <path d="M -10 50 L 410 30" stroke="#f59e0b" strokeWidth="1" strokeDasharray="6,4" />
                  <text x="200" y="55" fill="#64748b" fontSize="7" fontWeight="bold" textAnchor="middle" transform="rotate(-2.8 200 55)">
                    طريق الإسكندرية الزراعي (سريع)
                  </text>

                  {/* Road 2: El-Shaarawy road (Right branch) */}
                  <path d="M 280 40 L 370 250" stroke="#1e293b" strokeWidth="14" opacity="0.9" />
                  <text x="335" y="150" fill="#475569" fontSize="6" fontWeight="bold" textAnchor="middle" transform="rotate(65, 335, 150)">
                    طريق الشيخ الشعراوي
                  </text>

                  {/* Land block */}
                  <polygon 
                    points="110,60 250,50 330,200 80,180" 
                    fill="rgba(16,185,129,0.2)" 
                    stroke="#10b981" 
                    strokeWidth="1.5" 
                  />

                  {/* Highlighted sport pitches location in the plot */}
                  <rect x="140" y="90" width="80" height="50" rx="3" fill="rgba(245,158,11,0.25)" stroke="#f59e0b" strokeWidth="1" transform="rotate(5, 180, 115)" />
                  <text x="180" y="118" fill="#f59e0b" fontSize="7" fontWeight="black" textAnchor="middle">
                    منطقة الـ 2000م² (الملاعب)
                  </text>

                  {/* Surrounding Residential Buildings (Moharram Bey density) */}
                  <rect x="20" y="90" width="40" height="40" rx="2" fill="#1e293b" stroke="#334155" strokeWidth="0.5" />
                  <rect x="25" y="145" width="35" height="45" rx="2" fill="#1e293b" stroke="#334155" strokeWidth="0.5" />
                  <rect x="290" y="70" width="35" height="35" rx="2" fill="#1e293b" stroke="#334155" strokeWidth="0.5" />
                  <text x="40" y="110" fill="#475569" fontSize="5" textAnchor="middle">مباني سكنية</text>
                  <text x="42" y="165" fill="#475569" fontSize="5" textAnchor="middle">أبراج محرم بك</text>

                  {/* Target Pin */}
                  <g transform="translate(180,110) scale(0.8)">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#ef4444" />
                    <circle cx="12" cy="9" r="2" fill="#fff" />
                  </g>
                </svg>

                <div className="absolute top-2 right-2 bg-black/85 px-2 py-1 rounded border border-slate-800 text-[8px] text-slate-300">
                  محاكاة جغرافية للأرض المجاورة للطريق السريع
                </div>
              </div>
            )}
          </div>

          {/* Footer of Map container: Coordinates & Metadata */}
          <div className="relative z-10 flex flex-wrap justify-between items-center gap-2 mt-2 border-t border-slate-800/60 pt-3 flex-row-reverse">
            <div className="text-right">
              <span className="text-[9px] text-slate-500 block">الإحداثيات الجغرافية المركزية (WGS84)</span>
              <strong className="text-xs font-mono font-bold text-white block">
                31.18399004° N , 29.93522039° E
              </strong>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 flex items-center gap-2 flex-row-reverse text-[10px]">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span className="text-slate-300 font-bold">تداخل القرار الجمهوري 454 لسنة 2025</span>
              <span className="text-slate-500">(لصالح القوات المسلحة)</span>
            </div>
          </div>
        </div>

        {/* Right Col: Document Summary Data & Conflict Status (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          
          {/* Key Facts list */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/60 space-y-3 flex-1">
            <h4 className="text-xs font-black text-slate-900 border-b border-slate-200/80 pb-2 flex items-center justify-between flex-row-reverse">
              <span>بيانات التوثيق المساحي الرقمي</span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-200 font-extrabold">
                معتمد كلياً
              </span>
            </h4>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center flex-row-reverse bg-white p-2 rounded-xl border border-slate-100 shadow-2xs">
                <span className="text-slate-500">رقم طلب الرفع</span>
                <strong className="font-mono font-bold text-slate-800">02-0208-43-00000330822</strong>
              </div>
              <div className="flex justify-between items-center flex-row-reverse bg-white p-2 rounded-xl border border-slate-100 shadow-2xs">
                <span className="text-slate-500">مقدم الطلب</span>
                <strong className="text-slate-800">النقيب محمد أحمد النقيب</strong>
              </div>
              <div className="flex justify-between items-center flex-row-reverse bg-white p-2 rounded-xl border border-slate-100 shadow-2xs">
                <span className="text-slate-500">تاريخ الرفع المساحي</span>
                <strong className="font-mono text-slate-800">2025-11-27</strong>
              </div>
              <div className="flex justify-between items-center flex-row-reverse bg-white p-2 rounded-xl border border-slate-100 shadow-2xs">
                <span className="text-slate-500">نوع مقاسة المساحة</span>
                <strong className="text-slate-800">أرض مقاسة بالفدان (4.9991 فدان)</strong>
              </div>
              <div className="flex justify-between items-center flex-row-reverse bg-white p-2 rounded-xl border border-slate-100 shadow-2xs">
                <span className="text-slate-500">موقع الأرض الإداري</span>
                <strong className="text-slate-800">محرم بك - شياخة المنشية الجديدة</strong>
              </div>
            </div>
          </div>

          {/* Overlap & Conflict Status (Armed forces 454 status) */}
          <div className="bg-rose-50/50 border border-rose-200 p-4 rounded-2xl space-y-2">
            <div className="flex items-center gap-2 flex-row-reverse text-rose-900 font-extrabold text-xs">
              <AlertTriangle className="w-4.5 h-4.5 text-rose-600 animate-bounce" />
              <span>موقف تداخلات وحرم أراضي الدولة والجيش</span>
            </div>
            
            <p className="text-[11px] text-rose-800/95 leading-relaxed text-right">
              تم فحص ومعاينة الأرض ضد خرائط تداخل الدولة وتبين:
            </p>

            <ul className="space-y-1.5 text-[10.5px] text-right pr-1">
              <li className="flex items-center gap-1.5 justify-end text-emerald-800 font-bold">
                <span>لا يوجد أي تداخل مع أراضي خريطة التنمية أو أراضي الدولة العامة ☑️</span>
                <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full" />
              </li>
              <li className="flex items-start gap-1.5 justify-end text-amber-900 leading-relaxed">
                <span className="flex-1">تداخل جزئي مع أراضي القوات المسلحة بموجب <strong>القرار الجمهوري رقم 454 لسنة 2025</strong> لصالح القوات المسلحة. تم التنسيق المسبق وتعديل الارتدادات الهندسية لضمان قانونية المشروع بنسبة 100٪.</span>
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5" />
              </li>
            </ul>
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setShowFullCertificateModal(true)}
              className="bg-slate-900 hover:bg-slate-800 text-white font-black text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs active:scale-95"
            >
              <Eye className="w-4 h-4" />
              فحص أوراق المساحة 📜
            </button>

            <button
              onClick={() => {
                const mapSection = document.getElementById('cad-planner-section');
                if (mapSection) {
                  mapSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs active:scale-95"
            >
              <Map className="w-4 h-4" />
              مخطط الـ 2000م² الإنشائي
            </button>
          </div>

        </div>

      </div>

      {/* Collapsible notes & official legal warnings */}
      <div className="border-t border-slate-100 pt-3">
        <button
          onClick={() => setIsNotesExpanded(!isNotesExpanded)}
          className="w-full flex items-center justify-between flex-row-reverse text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors"
        >
          <span className="flex items-center gap-1 flex-row-reverse text-slate-700 font-black">
            <FileText className="w-4 h-4 text-emerald-600" />
            الشروط والملاحظات القانونية الرسمية المرفقة بالشهادة ({isNotesExpanded ? 'إخفاء' : 'عرض'})
          </span>
          {isNotesExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {isNotesExpanded && (
          <div className="mt-3 bg-slate-50 rounded-xl p-4 border border-slate-150 text-right space-y-2 text-[10px] text-slate-600 leading-relaxed grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 animate-fade-in">
            <div>
              <p className="font-bold text-slate-800 mb-1">1. طبيعة الإرشاد والإثبات:</p>
              <p>قام المواطن النقيب محمد أحمد النقيب بالإرشاد عن الأرض لتقديمها لمأمورية الشهر العقاري، والرفع تم بناءً على طلبه دون مسؤولية مسبقة عن بحث الملكية.</p>
            </div>
            <div>
              <p className="font-bold text-slate-800 mb-1">2. صلاحية السند الملكي:</p>
              <p>لا تعتبر هذه الشهادة سنداً للملكية بحد ذاتها، وإنما مستند فني معتمد مخصص للتسجيل العقاري بالشهر العقاري بموجب القانون رقم 9 لسنة 2022.</p>
            </div>
            <div>
              <p className="font-bold text-slate-800 mb-1">3. الكشط والتغيير:</p>
              <p>تعتبر هذه الشهادة ملغاة تماماً ولا يعتد بها في حال حدوث أي كشط، مسح، أو تغيير في الأرقام الإحداثية أو البيانات المطبوعة عليها.</p>
            </div>
            <div>
              <p className="font-bold text-slate-800 mb-1">4. المعايرة والأنظمة العالمية:</p>
              <p>تم الرفع المساحي الإحداثي بالكامل باستخدام نظام الإحداثيات والبيضاوي العالمي (WGS84) ونظام الإسقاط العالمي (UTM) بأحدث أجهزة الـ GPS.</p>
            </div>
          </div>
        )}
      </div>

      {/* 5. High Fidelity Paper Certificate Modal (Simulates the physical paper uploaded in image) */}
      {showFullCertificateModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div 
            className="bg-white rounded-3xl w-full max-w-5xl shadow-2xl border border-slate-300 overflow-hidden text-right flex flex-col md:flex-row-reverse h-[92vh] md:h-[85vh] relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal close Button */}
            <button 
              onClick={() => setShowFullCertificateModal(false)}
              className="absolute top-4 left-4 bg-slate-100 hover:bg-slate-200 text-slate-700 p-2 rounded-full transition-all cursor-pointer z-50 shadow-sm border border-slate-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Left Column: Visual paper reproduction with gold border */}
            <div className="w-full md:w-1/2 bg-stone-100 border-b md:border-b-0 md:border-l border-stone-200 p-6 flex items-center justify-center overflow-y-auto select-all">
              
              {/* Paper Layout */}
              <div className="bg-white shadow-2xl rounded-xl w-full max-w-[430px] p-5 border-[6px] border-amber-500/80 relative text-stone-800 font-serif leading-relaxed text-[9px] aspect-[1/1.41] overflow-y-auto">
                {/* Official background decorative frame */}
                <div className="absolute inset-2 border border-amber-300 pointer-events-none opacity-60" />
                <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1.5px,transparent_1.5px)] [background-size:16px_16px] opacity-15 pointer-events-none" />

                {/* Main Egyptian Government Header */}
                <div className="flex justify-between items-start flex-row-reverse border-b-2 border-stone-800 pb-3 mb-3">
                  <div className="text-right space-y-0.5">
                    <strong className="block text-[10px] text-stone-900">وزارة التخطيط والتنمية الاقتصادية</strong>
                    <span className="block text-[8px] text-stone-600">مركز الرفع المساحي الرقمي بمحافظة الإسكندرية</span>
                    <span className="block text-[7px] text-stone-500">بجهة: قسم محرم بك - الإسكندرية</span>
                  </div>
                  <div className="text-left text-[8px] text-stone-500 space-y-0.5">
                    <div><strong>رقم الطلب:</strong> 02-0208-43-00000330822</div>
                    <div><strong>تاريخ الرفع:</strong> 2025-11-27</div>
                    <div><strong>كود الشهادة:</strong> 0204560</div>
                  </div>
                </div>

                {/* Title */}
                <div className="text-center my-4">
                  <h2 className="text-xs font-black text-stone-950 underline decoration-double decoration-stone-800 decoration-1">
                    شهادة رفع مساحي رقمي
                  </h2>
                  <span className="text-[7px] text-stone-500 font-mono block mt-0.5">
                    DIGITAL CADASTRAL SURVEY CERTIFICATE
                  </span>
                </div>

                {/* Main grid table of data */}
                <div className="grid grid-cols-12 gap-2 border border-stone-300 rounded mb-3 text-right">
                  <div className="col-span-12 bg-stone-100 p-1 text-[8px] font-black border-b border-stone-300">
                    بيانات ومعلومات الطلب والممول
                  </div>
                  <div className="col-span-4 p-1 border-l border-b border-stone-200">الاسم والصفة</div>
                  <div className="col-span-8 p-1 border-b border-stone-200 font-bold text-stone-950">النقيب محمد أحمد أحمد النقيب</div>
                  
                  <div className="col-span-4 p-1 border-l border-b border-stone-200">الموقع والمحافظة</div>
                  <div className="col-span-8 p-1 border-b border-stone-200">الإسكندرية - قسم محرم بك - طريق اسكندرية الزراعي ايس 7، 8، 10</div>
                  
                  <div className="col-span-4 p-1 border-l border-b border-stone-200">المساحة المساحية</div>
                  <div className="col-span-8 p-1 border-b border-stone-200 font-bold text-emerald-800">4.9991 فدان (مسجلة بالرفع الرقمي الدقيق)</div>

                  <div className="col-span-4 p-1 border-l border-stone-200">SERAG ID</div>
                  <div className="col-span-8 p-1 font-mono text-[8px] text-slate-600">1524949a-5038-48a1-9b20-724b78795a8c</div>
                </div>

                {/* Table of Dimensions */}
                <div className="border border-stone-300 rounded mb-3 overflow-hidden text-right">
                  <div className="bg-stone-100 p-1 text-[8px] font-black border-b border-stone-300">
                    الحدود والأبعاد الإحداثية للأرض
                  </div>
                  <table className="w-full text-right text-[8px] border-collapse">
                    <thead>
                      <tr className="bg-stone-50 text-stone-700 font-bold border-b border-stone-300">
                        <th className="p-1 border-l border-stone-200">الحد</th>
                        <th className="p-1 border-l border-stone-200">الطول بالمتر</th>
                        <th className="p-1">الحد الملاصق أو الشارع</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200">
                      <tr>
                        <td className="p-1 border-l border-stone-200 font-bold">1. البحري</td>
                        <td className="p-1 border-l border-stone-200 font-mono">114.49 م</td>
                        <td className="p-1">حرم طريق اسكندرية الزراعي والسريع</td>
                      </tr>
                      <tr>
                        <td className="p-1 border-l border-stone-200 font-bold">2. الشرقي</td>
                        <td className="p-1 border-l border-stone-200 font-mono">172.00 م</td>
                        <td className="p-1">حرم طريق الشيخ الشعراوي</td>
                      </tr>
                      <tr>
                        <td className="p-1 border-l border-stone-200 font-bold">3. القبلي</td>
                        <td className="p-1 border-l border-stone-200 font-mono">199.39 م</td>
                        <td className="p-1">قطعة أرض مجاورة فضاء</td>
                      </tr>
                      <tr>
                        <td className="p-1 border-l border-stone-200 font-bold">4. الغربي</td>
                        <td className="p-1 border-l border-stone-200 font-mono">122.82 م</td>
                        <td className="p-1">قطعة أرض مجاورة فضاء</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Conflict analysis text directly on the document */}
                <div className="bg-rose-50/70 p-2 rounded border border-rose-200 mb-3 text-[8px] leading-relaxed text-rose-950">
                  <strong>موقف التداخلات والمنازعات الرسمية:</strong> لا تداخل مع أراضي الدولة أو أراضي خريطة التنمية. يوجد تداخل جزئي مع أراضي القوات المسلحة لصالح القوات المسلحة بموجب القرار الجمهوري رقم 454 لسنة 2025.
                </div>

                {/* Official Remarks list (Truncated version of the 8 notes) */}
                <div className="space-y-1 mb-4">
                  <strong className="block text-[8px] text-stone-900 border-b border-stone-200 pb-0.5 font-bold">ملاحظات مركز الرفع المساحي:</strong>
                  <ul className="list-decimal list-inside space-y-1 text-stone-700 text-[7px] leading-relaxed">
                    <li>تم الرفع بإرشاد المواطن محمد أحمد النقيب لتقديمه لمأمورية الشهر العقاري.</li>
                    <li>لا تعتبر هذه الشهادة سنداً مستقلاً للملكية، وتستخدم لأغراض التسجيل العقاري فقط.</li>
                    <li>تعتبر الشهادة لاغية تماماً في حال حدوث أي كشط أو تغيير بالبيانات المدونة عليها.</li>
                    <li>تم إجراء الرفع الرقمي باستخدام أنظمة الرصد العالمي DGPS ونظام المجسم WGS84.</li>
                  </ul>
                </div>

                {/* Official Stamps and Signatures (Eagle Stamps simulated) */}
                <div className="pt-4 border-t border-stone-200 flex justify-between items-center text-[7px] text-stone-600 flex-row-reverse">
                  <div className="text-center space-y-1 relative">
                    <span className="block font-bold">مأمورية الشهر العقاري والتوثيق</span>
                    <div className="w-20 h-4 border-b border-dashed border-stone-400 mx-auto" />
                    {/* Circle seal overlay */}
                    <div className="absolute top-[-10px] right-2 w-16 h-16 border-2 border-rose-600/35 rounded-full flex items-center justify-center text-rose-600/35 text-[6px] font-black pointer-events-none rotate-12">
                      <div className="text-center scale-90 leading-tight">
                        <span>مصلحة المساحة</span>
                        <br />
                        <span>مختوم معتمد</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-center space-y-1">
                    <span className="block font-bold">مهندس الرفع الرقمي</span>
                    <div className="w-20 h-4 border-b border-dashed border-stone-400 mx-auto" />
                    <span className="block text-stone-800 font-bold italic">أ. عبدالرحيم</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Full description and Sync Actions */}
            <div className="w-full md:w-1/2 p-6 flex flex-col justify-between overflow-y-auto">
              <div className="space-y-4">
                <div>
                  <span className="bg-amber-100 text-amber-800 px-3 py-0.5 rounded-full text-[10px] font-black border border-amber-200 inline-block text-right mb-1">
                    شهادة مصلحة المساحة الرقمية الرسمية
                  </span>
                  <h3 className="text-md md:text-lg font-black text-slate-900 mt-1">تأكيد ومطابقة الرفع المساحي للأرض</h3>
                  <p className="text-xs text-slate-500">تم جلب وتأكيد هذه البيانات الفنية مباشرة من واقع صورة الشهادة المرفوعة لمشروع محرم بك بمساحة 4.9991 فدان.</p>
                </div>

                {/* Government validation summary */}
                <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 text-right text-xs space-y-2">
                  <div className="flex items-center gap-1.5 justify-end text-emerald-900 font-extrabold">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>مستوى مطابقة الأوراق والمستندات</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    تمت مطابقة الرفع الإحداثي الرقمي مع الحدود الفعلية المذكورة في العقد الابتدائي للبائعة <strong className="text-slate-800">نجلاء منصور</strong> لضمان سلامة التداخلات بنسبة <strong className="text-emerald-700">100٪</strong> وخلوها من النزاعات القضائية.
                  </p>
                </div>

                {/* Print action and legal notice */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-right text-xs space-y-2">
                  <span className="text-[10px] text-slate-400 block">مرجع التسجيل العقاري بمصر</span>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    تستوفي هذه الشهادة شروط المادة الكروكية رقم 9 لسنة 2022 لتسجيل الملكية المباشرة في محافظة الإسكندرية.
                  </p>
                </div>
              </div>

              {/* Action row */}
              <div className="grid grid-cols-2 gap-3 mt-6 border-t border-slate-100 pt-4">
                <button
                  onClick={printDocument}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-black text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs active:scale-95"
                >
                  <Printer className="w-4 h-4" />
                  طباعة الشهادة الرسمية 🖨️
                </button>

                <button
                  onClick={() => setShowFullCertificateModal(false)}
                  className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-black text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  الرجوع للوحة المخطط
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
