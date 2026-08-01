import React, { useState } from 'react';
import { GovDocument, GovReviewTask } from '../types';
import { 
  FileText, 
  ShieldCheck, 
  Clock, 
  AlertCircle, 
  Search, 
  Download, 
  ExternalLink,
  ChevronLeft,
  Building,
  CheckCircle,
  RotateCcw,
  User,
  MapPin,
  Calendar,
  Layers,
  ArrowUpLeft,
  Stamp
} from 'lucide-react';

interface GovernmentDocumentsProps {
  documents: GovDocument[];
  reviewTasks: GovReviewTask[];
  onVerifyDocument: (docId: string) => void;
}

export const GovernmentDocuments: React.FC<GovernmentDocumentsProps> = ({
  documents,
  reviewTasks,
  onVerifyDocument
}) => {
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'cabinet' | 'tracker'>('cabinet');
  const [searchTerm, setSearchTerm] = useState('');

  // Selected document data
  const selectedDoc = documents.find(d => d.id === selectedDocId);

  // Filter documents based on search
  const filteredDocs = documents.filter(doc => 
    doc.arabicTitle.includes(searchTerm) || 
    doc.issuer.includes(searchTerm) || 
    doc.documentNumber.includes(searchTerm)
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-right" dir="rtl" id="gov-documents-module">
      
      {/* Tab Navigation & List - Left Side (8 Columns on desktop) */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        
        {/* Navigation Tabs */}
        <div className="flex bg-gray-100 dark:bg-zinc-900/60 p-1 rounded-xl border border-gray-200 dark:border-zinc-800">
          <button 
            onClick={() => setActiveTab('cabinet')}
            className={`flex-1 py-2 px-4 rounded-lg font-bold text-xs flex items-center justify-center gap-2 transition-all ${activeTab === 'cabinet' ? 'bg-white dark:bg-zinc-950 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-zinc-300'}`}
          >
            <FileText className="w-4 h-4" />
            خزانة المستندات والوثائق الرسمية
          </button>
          <button 
            onClick={() => setActiveTab('tracker')}
            className={`flex-1 py-2 px-4 rounded-lg font-bold text-xs flex items-center justify-center gap-2 transition-all ${activeTab === 'tracker' ? 'bg-white dark:bg-zinc-950 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-zinc-300'}`}
          >
            <Building className="w-4 h-4" />
            متابع التراخيص والمراجعات الحكومية
          </button>
        </div>

        {activeTab === 'cabinet' ? (
          /* Cabinet View */
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <input 
                type="text"
                placeholder="ابحث برقم المستند، العنوان أو الجهة المصدرة..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-xl py-2.5 pl-4 pr-10 text-xs text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <Search className="w-4 h-4 text-gray-400 absolute top-3 right-3" />
            </div>

            {/* Documents List Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredDocs.map((doc) => {
                const isSelected = doc.id === selectedDocId;
                return (
                  <div 
                    key={doc.id}
                    onClick={() => setSelectedDocId(doc.id)}
                    className={`cursor-pointer border p-4 rounded-2xl flex flex-col justify-between transition-all duration-200 ${
                      isSelected 
                        ? 'bg-blue-50/50 dark:bg-blue-950/20 border-blue-500 shadow-md' 
                        : 'bg-white dark:bg-zinc-950 border-gray-200 dark:border-zinc-900 hover:border-blue-400 hover:shadow-sm'
                    }`}
                  >
                    <div className="space-y-2">
                      {/* Badge Status */}
                      <div className="flex justify-between items-center">
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                          doc.status === 'approved' 
                            ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400' 
                            : doc.status === 'under_review'
                            ? 'bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400'
                            : 'bg-gray-100 dark:bg-zinc-900 text-gray-600 dark:text-zinc-400'
                        }`}>
                          {doc.status === 'approved' ? 'معتمد وموثق' : doc.status === 'under_review' ? 'قيد المراجعة الفعالة' : 'مسودة معلقة'}
                        </span>
                        <FileText className={`w-4 h-4 ${isSelected ? 'text-blue-500' : 'text-gray-400'}`} />
                      </div>

                      {/* Title */}
                      <h4 className="text-xs font-bold text-gray-900 dark:text-zinc-100 leading-relaxed">
                        {doc.arabicTitle}
                      </h4>
                      <p className="text-[10px] text-gray-400 font-mono">رقم: {doc.documentNumber}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-gray-100 dark:border-zinc-900 flex justify-between items-center text-[10px] text-gray-500">
                      <span>الجهة: {doc.issuer}</span>
                      <span className="flex items-center gap-1 text-blue-500 font-bold">
                        معاينة الوثيقة 
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Tracker View */
          <div className="space-y-4">
            {reviewTasks.map((task) => (
              <div 
                key={task.id}
                className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4 text-right"
              >
                {/* Header info */}
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-gray-900 dark:text-zinc-100">{task.title}</h4>
                    <p className="text-[10px] text-gray-400">الجهة المسؤولة: {task.authority}</p>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${
                    task.status === 'completed' 
                      ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400' 
                      : task.status === 'in_progress'
                      ? 'bg-blue-100 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400'
                      : task.status === 'delayed'
                      ? 'bg-red-100 dark:bg-red-950/40 text-red-700 dark:text-red-400'
                      : 'bg-gray-100 dark:bg-zinc-900 text-gray-500'
                  }`}>
                    {task.status === 'completed' ? 'تم الاعتماد النهائي' : task.status === 'in_progress' ? 'جاري الفحص الميداني' : task.status === 'delayed' ? 'متوقف لتوافق الأوراق' : 'مطلوب التقديم'}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-mono">
                    <span className="text-gray-400">التحديث الأخير: {task.lastUpdated}</span>
                    <span className="font-bold text-blue-500">{task.progressPercent}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 dark:bg-zinc-900 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        task.status === 'completed' ? 'bg-emerald-500' : 'bg-blue-500'
                      }`}
                      style={{ width: `${task.progressPercent}%` }}
                    />
                  </div>
                </div>

                <p className="text-xs text-gray-600 dark:text-zinc-300 leading-relaxed bg-gray-50 dark:bg-zinc-900/30 p-3 rounded-xl border border-gray-100 dark:border-zinc-850">
                  {task.details}
                </p>

                {/* Requirements list */}
                <div className="space-y-2">
                  <p className="text-[10px] font-bold text-gray-400">المستندات المطلوبة للخطوة:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {task.requiredDocuments.map((req, idx) => (
                      <span key={idx} className="bg-gray-100 dark:bg-zinc-900 text-gray-600 dark:text-zinc-400 px-2 py-1 rounded text-[9px] font-medium border border-gray-150 dark:border-zinc-800">
                        {req}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Timeline history log */}
                <div className="space-y-2 pt-2 border-t border-gray-100 dark:border-zinc-900">
                  <p className="text-[10px] font-bold text-gray-400">سجل الإجراءات الحكومية والردود التفاعلية:</p>
                  <div className="relative pr-4 space-y-3 before:absolute before:right-1.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-gray-200 dark:before:bg-zinc-800">
                    {task.timeline.map((item, idx) => (
                      <div key={idx} className="relative text-[10px]">
                        {/* Dot */}
                        <span className="absolute -right-[19px] top-1 w-2.5 h-2.5 rounded-full bg-blue-500 border-2 border-white dark:border-zinc-950" />
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-gray-800 dark:text-zinc-200">{item.status}</span>
                          <span className="text-gray-400 font-mono">{item.date}</span>
                        </div>
                        <p className="text-gray-500 mt-0.5">{item.note}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      {/* Document High-Fidelity Official Preview Panel - Right Side (4 Columns on desktop) */}
      <div className="lg:col-span-5">
        {!selectedDoc ? (
          <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-2xl p-8 text-center text-gray-400 dark:text-zinc-500 space-y-3 shadow-sm h-full flex flex-col justify-center items-center">
            <FileText className="w-12 h-12 stroke-1 text-blue-500/80 animate-pulse" />
            <h4 className="font-bold text-sm text-gray-800 dark:text-zinc-200">بوابة فحص الوثائق العقارية والضريبية</h4>
            <p className="text-xs leading-relaxed max-w-[240px]">
              اختر أي مستند رسمي أو عقد من القائمة الجانبية لعرض نموذج الفحص الحكومي عالي الدقة والأختام والتوثيقات القضائية بصيغة ورقية ملموسة.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            
            {/* The Document Model styled as a real official paper sheet */}
            <div className="bg-[#fcfbf7] text-zinc-900 border border-[#e5dfce] rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden font-serif min-h-[460px] flex flex-col justify-between" style={{ backgroundImage: 'radial-gradient(#fbf0dc 0.5px, transparent 0.5px)', bgSize: '16px 16px' }}>
              
              {/* Retro/Official Watermark background effect */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04]">
                <div className="w-64 h-64 border-8 border-emerald-900 rounded-full flex items-center justify-center">
                  <Stamp className="w-40 h-40" />
                </div>
              </div>

              {/* Document Header with Official Emblem Style */}
              <div className="border-b border-zinc-300 pb-4 mb-4 relative z-10">
                <div className="flex justify-between items-start text-[9px] font-bold text-zinc-700">
                  <div className="text-right">
                    <p>جمهورية مصر العربية</p>
                    <p>محافظة الإسكندرية</p>
                    <p>{selectedDoc.issuer}</p>
                  </div>
                  <div className="text-center flex flex-col items-center">
                    {/* Simulated Republic Eagle/Seal Emblem */}
                    <div className="w-8 h-8 rounded-full border border-zinc-400 flex items-center justify-center mb-1 bg-white shadow-sm">
                      <Stamp className="w-4.5 h-4.5 text-zinc-700" />
                    </div>
                    <span className="text-[7px]">شعار الجمهورية</span>
                  </div>
                  <div className="text-left font-mono">
                    <p>الرقم: {selectedDoc.documentNumber}</p>
                    <p>التاريخ: {selectedDoc.date}</p>
                    <p>الحالة: موثق</p>
                  </div>
                </div>
                
                <h3 className="text-center text-xs font-black text-zinc-900 mt-4 underline decoration-double decoration-zinc-400 tracking-wider font-sans">
                  {selectedDoc.arabicTitle}
                </h3>
              </div>

              {/* Document Content Details */}
              <div className="space-y-4 text-right text-xs leading-relaxed text-zinc-800 flex-1 relative z-10">
                
                {/* Specific field items */}
                <div className="grid grid-cols-2 gap-3 pb-3 border-b border-dashed border-zinc-200">
                  <div>
                    <span className="text-[9px] text-zinc-500 block">صاحب الشأن / الممول:</span>
                    <span className="font-bold font-sans text-zinc-950">{selectedDoc.owner}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-zinc-500 block">الرقم التعريفي للمستند:</span>
                    <span className="font-mono font-bold text-zinc-950">{selectedDoc.documentNumber}</span>
                  </div>
                </div>

                {/* Extracted contents */}
                <div className="space-y-2">
                  <span className="text-[9px] text-zinc-500 font-bold block">أهم البنود والبيانات المستخرجة من الصورة الرسمية:</span>
                  <ul className="space-y-1.5 list-disc pr-4 text-[10px] text-zinc-900 font-sans">
                    {selectedDoc.keyContent.map((clause, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {clause}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Additional custom notes */}
                {selectedDoc.notes && (
                  <div className="bg-amber-50/70 border border-amber-100 p-2.5 rounded-lg text-[9.5px] text-amber-900 font-sans leading-relaxed">
                    <strong>ملاحظة المراجع:</strong> {selectedDoc.notes}
                  </div>
                )}
              </div>

              {/* Simulated Blue Legal Stamp / Seal Element */}
              <div className="flex justify-between items-end mt-4 pt-4 border-t border-zinc-200 relative z-10">
                <div className="text-[9px] text-zinc-500 font-sans">
                  <p>توقيع الموظف المختص</p>
                  <p className="mt-4 font-bold text-zinc-800 underline">معتمد ومطابق للأصل</p>
                </div>
                
                {/* Visual Stamp stamp of Egyptian Gov */}
                <div className="relative w-16 h-16 rounded-full border-2 border-blue-600/60 flex items-center justify-center transform -rotate-12 select-none pointer-events-none">
                  <div className="absolute inset-1 rounded-full border border-blue-600/40 border-dashed" />
                  <div className="text-center font-bold text-[7px] text-blue-600/80 leading-tight">
                    <p>مصلحة الضرائب</p>
                    <p className="font-black font-sans text-[8px]">الجمهورية</p>
                    <p>مأمورية المنتزه</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Document Action Panel */}
            <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-2xl p-4 shadow-sm flex items-center justify-between">
              <span className="text-[10px] text-gray-400">آخر فحص رقمي: {selectedDoc.date}</span>
              
              <div className="flex gap-2">
                <button 
                  onClick={() => onVerifyDocument(selectedDoc.id)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] py-1.5 px-3 rounded-lg flex items-center gap-1 transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  تحقق من سلامة العقد
                </button>
                <button 
                  onClick={() => alert(`جاري تنزيل نسخة رقمية لـ ${selectedDoc.arabicTitle} بصيغة PDF`)}
                  className="bg-gray-100 dark:bg-zinc-900 hover:bg-gray-200 dark:hover:bg-zinc-800 text-gray-700 dark:text-zinc-300 font-bold text-[11px] py-1.5 px-3 rounded-lg flex items-center gap-1 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  تنزيل PDF
                </button>
              </div>
            </div>

          </div>
        )}
      </div>

    </div>
  );
};
