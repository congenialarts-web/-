import React, { useState } from 'react';
import { 
  CheckCircle, 
  Clock, 
  Layers, 
  CheckSquare, 
  Wrench,
  ShieldCheck,
  Zap,
  Building2,
  Layers3,
  Box,
  Droplet,
  FileSpreadsheet,
  Cpu,
  Tv
} from 'lucide-react';

export const TechnicalSpecs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'specs' | 'materials' | 'timeline'>('specs');
  const [activeMonth, setActiveMonth] = useState<number>(1);

  // Month detailed milestones
  const monthsData = [
    {
      num: 1,
      title: "الشهر الأول: التأسيس والتراخيص والتمهيد الأرضي واللبشة الخرسانية",
      progress: 100,
      description: "يركز هذا الشهر على الحصول على الموافقات الميدانية والشكوى رقم 11989420، ثم بدء أعمال الحفر والتسوية لموقع الـ 2000م² وصب اللبشة المسلحة والميدات للمبنى الرئيسي (400م²).",
      milestones: [
        { name: "تقديم الشكوى الحكومية رقم 11989420 لتسريع موافقة التخطيط العمراني", done: true },
        { name: "أعمال رفع المخلفات وتسوية التربة بالكامل بالجريدر والميول الهندسية", done: true },
        { name: "تأسيس اللبشة الخرسانية المسلحة والميدات للمبنى الإداري (400م² مسطح أرضي)", done: true },
        { name: "حفر وتأسيس القواعد الخرسانية لأعمدة أسوار الملاعب وأبراج الإضاءة الـ 8", done: true }
      ]
    },
    {
      num: 2,
      title: "الشهر الثاني: هيكل الخرسانة المسلحة والمباني والتمديدات",
      progress: 90,
      description: "إقامة هيكل الأعمدة والسقف الخرساني (Flat Slab) للدور الأول، وبناء جدران الطوب المفرغ لغرف الملابس والكافيتريا وتأسيس شبكات الكابلات والصرف.",
      milestones: [
        { name: "صب أعمدة وسقف الدور الأرضي والدور الأول (إجمالي 800م² مبني)", done: true },
        { name: "تركيب أعمدة شبكة الإضاءة والأسوار الحاملة للملعبين (حديد مجلفن مقاوم للصدأ)", done: true },
        { name: "تأسيس شبكة تصريف مياه الأمطار تحت أرضية الملاعب (مواسير مثقبة وغرف تفتيش)", done: true },
        { name: "تركيب عوازل الملوحة والصدأ على هياكل الأسلاك بالكامل وعزل الحمامات", done: true }
      ]
    },
    {
      num: 3,
      title: "الشهر الثالث: النجيلة والواجهات الزجاجية وتشطيب المكاتب",
      progress: 40,
      description: "تركيب النجيلة الصناعية المعتمدة، وتركيب قطاعات ألوميتال الجامبو للواجهات الزجاجية وتشطيب السيراميك والباركيه وأنظمة التكييف والشبكات.",
      milestones: [
        { name: "فرد طبقات السن والرماد وضغطها بدقة هندسية 0.5% ميول للتصريف", done: true },
        { name: "فرش وتدبيس نجيلة FIFA Monofilament 50mm للمحترفين والنواعم للمبتدئين", done: false },
        { name: "تركيب الواجهات الزجاجية السيكوريت 12مم بقطاعات الألوميتال جامبو عازلة الحرارة", done: false },
        { name: "تشطيب أرضيات الباركيه للمكاتب وسيراميك الحمامات وتمديد شبكة CCTV وVRF", done: false }
      ]
    },
    {
      num: 4,
      title: "الشهر الرابع: الافتتاح التجريبي والتسويق وتأثيث الكافيتريا",
      progress: 0,
      description: "التأكد من جاهزية المشروع الفنية وبداية تشغيل حجز الملاعب عبر منصة الحجز وتدشين أكاديميات كرة القدم.",
      milestones: [
        { name: "اختبار كفاءة تصريف المياه تحت الأمطار وتعديل زوايا الميل", done: false },
        { name: "مباريات تجريبية مجانية لفرق محلية واختبار الإضاءة بقدرة 500 لوكس ليلاً", done: false },
        { name: "تجهيز وتأثيث كافيتريا الرواد البانورامية وشاشات العرض وغرفة تحليل الفيديو", done: false },
        { name: "تنظيم حفل الافتتاح بحضور قادة الرياضة وممثلي حي محرم بك بالإسكندرية", done: false }
      ]
    }
  ];

  // Material Market Price References (Alexandria Egypt Current Prices)
  const materialPrices = [
    { name: "حديد التسليح (عز / بشاي)", unit: "طن", price: "39,850 ج.م", quantity: "44.4 طن", total: "1,769,340 ج.م", usage: "أساسات وأعمدة وأسقف الدورين للمبنى الرئيسي" },
    { name: "الخرسانة الجاهزة (مجهدة C30/C35)", unit: "متر مكعب", price: "3,500 ج.م", quantity: "370 م³", total: "1,295,000 ج.م", usage: "اللبشة الخرسانية، الأسقف، والقواعد المسلحة" },
    { name: "طوب مفرغ إسمنتي (40×20×20)", unit: "ألف طوبة", price: "13,340 ج.م", quantity: "18 ألف طوبة", total: "240,120 ج.م", usage: "الجدران الخارجية والفاصلة لغرف الملابس والكافيتريا" },
    { name: "نجيل صناعي FIFA Monofilament", unit: "متر مربع", price: "450 ج.م", quantity: "1,200 م²", total: "540,000 ج.م", usage: "فرش الملعبين 1 و 2 بالكامل مع حشو السيليكا والمطاط" },
    { name: "ألوميتال وزجاج سيكوريت 12مم (جامبو)", unit: "متر مسطح", price: "4,200 ج.م", quantity: "160 م²", total: "672,000 ج.م", usage: "الواجهات البانورامية للكافيتريا والمكاتب الإدارية" },
    { name: "أرضيات باركيه خشب ألماني (للإدارة)", unit: "متر مربع", price: "548 ج.م", quantity: "240 م²", total: "131,520 ج.م", usage: "مكاتب الدور الأول وغرفة الاجتماعات والتحليل" },
    { name: "سيراميك فرز أول عالي الجودة (حمامات)", unit: "متر مربع", price: "150 ج.م", quantity: "320 م²", total: "48,000 ج.م", usage: "أرضيات وحوائط الحمامات وغرف الملابس والكافيتريا" }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-right" dir="rtl" id="technical-specs-container">
      
      {/* Specs Section Header with Navigation Tabs */}
      <div className="lg:col-span-12 bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-base text-gray-900 dark:text-zinc-100 font-sans flex items-center gap-2">
            <Wrench className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            الدراسة الفنية والهندسية المعتمدة لحجم مشروع الـ 2000م²
          </h3>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1">
            المواصفات الإنشائية للمبنى الإداري (800م² مبني)، كميات الخامات بأسعار السوق الفعلية، والجدول الزمني بالتفصيل.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-2 bg-gray-100 dark:bg-zinc-900 p-1 rounded-xl border border-gray-200 dark:border-zinc-800 self-stretch sm:self-auto justify-stretch">
          <button
            onClick={() => setActiveTab('specs')}
            className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'specs' 
                ? 'bg-emerald-600 text-white shadow-sm' 
                : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            المواصفات المعمارية والربط الساحلي
          </button>
          <button
            onClick={() => setActiveTab('materials')}
            className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'materials' 
                ? 'bg-emerald-600 text-white shadow-sm' 
                : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            كميات وأسعار خامات السوق
          </button>
          <button
            onClick={() => setActiveTab('timeline')}
            className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'timeline' 
                ? 'bg-emerald-600 text-white shadow-sm' 
                : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200'
            }`}
          >
            <Clock className="w-4 h-4" />
            مخطط التنفيذ (Gantt 4 أشهر)
          </button>
        </div>
      </div>

      {/* TAB 1: ARCHITECTURAL & MEP SPECIFICATIONS */}
      {activeTab === 'specs' && (
        <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          
          {/* Structural & Foundation Specs */}
          <div className="bg-white dark:bg-zinc-950 p-5 rounded-2xl border border-gray-200 dark:border-zinc-900 shadow-sm space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-100 dark:border-zinc-900 text-emerald-600 dark:text-emerald-400">
              <Building2 className="w-5 h-5" />
              <h4 className="font-bold text-sm text-gray-900 dark:text-zinc-100">النظام الإنشائي والأساسات</h4>
            </div>
            <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
              المبنى الإداري قائم على مساحة أرضية 400م² (20م × 20م) ويتألف من دورين (إجمالي 800م² مبني):
            </p>
            <ul className="text-xs text-gray-600 dark:text-zinc-300 space-y-1.5 list-disc pr-4">
              <li><strong>الأساسات:</strong> لبشة خرسانية مسلحة سمك 60 سم مرتكزة على إحلال سن وزلط بارتفاع 80 سم لمقاومة ملوحة تربة الإسكندرية.</li>
              <li><strong>الأعمدة والأسقف:</strong> أسقف خرسانية بلاكمية (Flat Slab) بسمك 22 سم لتسهيل تعديل القواطع وحرية التصميم الداخلي.</li>
              <li><strong>الخرسانة:</strong> خرسانة مجهدة C30/C35 معالجة بمواد إضافة مقاومة للكبريتات والملوحة.</li>
            </ul>
          </div>

          {/* Aluminum & Curtain Walls */}
          <div className="bg-white dark:bg-zinc-950 p-5 rounded-2xl border border-gray-200 dark:border-zinc-900 shadow-sm space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-100 dark:border-zinc-900 text-blue-600 dark:text-blue-400">
              <Box className="w-5 h-5" />
              <h4 className="font-bold text-sm text-gray-900 dark:text-zinc-100">قطاعات الألوميتال والزجاج السيكوريت</h4>
            </div>
            <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
              تم اعتماد 3 قطاعات من الألوميتال لتأمين العزل الحراري ومقاومة الرياح الساحلية:
            </p>
            <ul className="text-xs text-gray-600 dark:text-zinc-300 space-y-1.5 list-disc pr-4">
              <li><strong>قطاع جامبو (Jumbo):</strong> مُخصص للواجهة البانورامية الزجاجية للكافيتريا والدور الأول بسيكوريت مزدوج 12مم عازل للصوت.</li>
              <li><strong>قطاع تانجو (Tango):</strong> مُخصص لمكاتب الإدارة ومكتب المدير العام بالدور الأول لمرونة الفتح العزلي.</li>
              <li><strong>قطاع السعد (PS):</strong> مُخصص لنوافذ غرف تبديل الملابس والحمامات لتأمين التهوية الجيدة.</li>
            </ul>
          </div>

          {/* MEP & Fire Safety Systems */}
          <div className="bg-white dark:bg-zinc-950 p-5 rounded-2xl border border-gray-200 dark:border-zinc-900 shadow-sm space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-100 dark:border-zinc-900 text-purple-600 dark:text-purple-400">
              <Zap className="w-5 h-5" />
              <h4 className="font-bold text-sm text-gray-900 dark:text-zinc-100">الأنظمة الكهروميكانيكية (MEP) والتكييف</h4>
            </div>
            <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
              تأمين استمرارية التشغيل والخدمة الفندقية للرواد والمشتركين:
            </p>
            <ul className="text-xs text-gray-600 dark:text-zinc-300 space-y-1.5 list-disc pr-4">
              <li><strong>التكييف المركزي:</strong> نظام VRF الموفر للطاقة لتكييف الكافيتريا والمكاتب وغرفة تحليل الفيديو.</li>
              <li><strong>الطوارئ والكهرباء:</strong> مولد كهربائي أوتوماتيكي بقدرة 100 kVA لتشغيل كشافات الملاعب والكافيتريا عند انقطاع التيار.</li>
              <li><strong>الأمن والمراقبة:</strong> 16 كاميرة مراقبة شبكية CCTV بدقة 4K متصلة بغرفة الخادم والسيرفر بالدور الأول.</li>
            </ul>
          </div>

          {/* Turf & Drainage Systems */}
          <div className="bg-white dark:bg-zinc-950 p-5 rounded-2xl border border-gray-200 dark:border-zinc-900 shadow-sm space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-100 dark:border-zinc-900 text-emerald-600 dark:text-emerald-400">
              <Droplet className="w-5 h-5" />
              <h4 className="font-bold text-sm text-gray-900 dark:text-zinc-100">تجهيز أرضيات الملاعب والنجيل والتصريف</h4>
            </div>
            <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
              إنشاء الملعبين 1 و 2 على مساحة 1,200م² إجمالية بأعلى معايير الاتحاد الدولي:
            </p>
            <ul className="text-xs text-gray-600 dark:text-zinc-300 space-y-1.5 list-disc pr-4">
              <li><strong>نجيل FIFA Monofilament 50mm:</strong> للملعب رقم 2 (المحترفين) مزود ببطانة صدمات Shock Pad لامتصاص الصدمات.</li>
              <li><strong>شبكة تصريف مياه الأمطار:</strong> شبكة مواسير بلاستيكية مثقبة تحت طبقة الدبش بميول 0.5% لتفريغ 100% من مياه النوات.</li>
              <li><strong>أبراج الإضاءة LED:</strong> 8 أبراج إضاءة مجلفنة بارتفاع 12م مع 16 كشاف بقدرة 500 لوكس للمباريات المصورة.</li>
            </ul>
          </div>

          {/* Interior Finishes & Acoustics */}
          <div className="bg-white dark:bg-zinc-950 p-5 rounded-2xl border border-gray-200 dark:border-zinc-900 shadow-sm space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-100 dark:border-zinc-900 text-amber-600 dark:text-amber-400">
              <Layers3 className="w-5 h-5" />
              <h4 className="font-bold text-sm text-gray-900 dark:text-zinc-100">التشطيبات الداخلية والباركيه والعزل الصوتي</h4>
            </div>
            <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
              توفير بيئة عمل فاخرة ومظهر عصري جذاب:
            </p>
            <ul className="text-xs text-gray-600 dark:text-zinc-300 space-y-1.5 list-disc pr-4">
              <li><strong>أرضيات الباركيه:</strong> باركيه ألماني HDF عالي التحمل بمساحة 240م² لمكاتب الدور الأول وغرفة الاجتماعات.</li>
              <li><strong>السيراميك والبورسلين:</strong> سيراميك فرز أول عالي الصلابة للخدمات وحوائط وأرضيات الحمامات والكافيتريا.</li>
              <li><strong>غرفة تحليل الأداء بالفيديو:</strong> مبطنة بألواح أكوستيك عازلة للصوت ومجهزة بمدرج وشاشة عرض لمراجعة الخطط.</li>
            </ul>
          </div>

          {/* Coastal Weather Proofing */}
          <div className="bg-white dark:bg-zinc-950 p-5 rounded-2xl border border-gray-200 dark:border-zinc-900 shadow-sm space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-100 dark:border-zinc-900 text-rose-600 dark:text-rose-400">
              <ShieldCheck className="w-5 h-5" />
              <h4 className="font-bold text-sm text-gray-900 dark:text-zinc-100">الحماية الساحلية وضمانات الضمان</h4>
            </div>
            <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
              تدابير هندسية متخصصة لمواجهة طقس الإسكندرية الرطب والمحمل بالملوحة:
            </p>
            <ul className="text-xs text-gray-600 dark:text-zinc-300 space-y-1.5 list-disc pr-4">
              <li><strong>الجلفنة على الساخن:</strong> لجميع الأسوار والأعمدة بوزن لا يقل عن 80 ميكرون.</li>
              <li><strong>الدهانات الإيبوكسية:</strong> دهانات بريمر إيبوكسي وطبقة بولي يوريثان فوقية مضادة لأشعة الشمس فوق البنفسجية.</li>
              <li><strong>ضمان الأعمال الإنشائية:</strong> ضمان 10 سنوات على الملاط والأساسات والنجيلة الصناعية.</li>
            </ul>
          </div>

        </div>
      )}

      {/* TAB 2: MARKET MATERIAL PRICES & ESTIMATES */}
      {activeTab === 'materials' && (
        <div className="lg:col-span-12 bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-zinc-900">
            <div>
              <h4 className="font-bold text-sm text-gray-900 dark:text-zinc-100 font-sans">جدول كميات وأسعار الخامات بالسوق المصري الفعلي</h4>
              <p className="text-xs text-gray-400">أسعار تحديث السوق المحلي (السوق المصري - الإسكندرية)</p>
            </div>
            <span className="text-xs font-mono font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 px-3 py-1 rounded-lg">
              إجمالي خامات البناء: 4,694,000 ج.م
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-right border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 border-b border-gray-200 dark:border-zinc-800">
                  <th className="p-3 font-bold">مادة البناء / الخامة</th>
                  <th className="p-3 font-bold">الوحدة</th>
                  <th className="p-3 font-bold">سعر الوحدة</th>
                  <th className="p-3 font-bold">الكمية المطلوبة</th>
                  <th className="p-3 font-bold">الإجمالي المتوقع</th>
                  <th className="p-3 font-bold">موقع ومجال الاستخدام بالمنشأة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-zinc-900">
                {materialPrices.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/50 dark:hover:bg-zinc-900/50 transition-colors">
                    <td className="p-3 font-bold text-gray-900 dark:text-zinc-100">{row.name}</td>
                    <td className="p-3 text-gray-500 dark:text-zinc-400 font-mono">{row.unit}</td>
                    <td className="p-3 font-mono font-bold text-emerald-600 dark:text-emerald-400">{row.price}</td>
                    <td className="p-3 font-mono text-gray-700 dark:text-zinc-300">{row.quantity}</td>
                    <td className="p-3 font-mono font-black text-gray-900 dark:text-zinc-100">{row.total}</td>
                    <td className="p-3 text-gray-500 dark:text-zinc-400">{row.usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: GANTT EXECUTION TIMELINE */}
      {activeTab === 'timeline' && (
        <div className="lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-zinc-900">
              <h4 className="font-bold text-sm text-gray-900 dark:text-zinc-100 font-sans">تفاصيل مراحل الجدول الزمني (4 أشهر)</h4>
              <span className="text-xs bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 px-2.5 py-1 rounded-lg font-bold">
                تأكيد التسليم الميداني
              </span>
            </div>

            {/* Month Buttons */}
            <div className="grid grid-cols-4 gap-2 font-mono">
              {[1, 2, 3, 4].map((m) => (
                <button 
                  key={m}
                  onClick={() => setActiveMonth(m)}
                  className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                    activeMonth === m 
                      ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm scale-105' 
                      : 'bg-gray-50 dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-850'
                  }`}
                >
                  الشهر {m}
                </button>
              ))}
            </div>

            {/* Active Month Detail Box */}
            <div className="p-4 bg-gray-50 dark:bg-zinc-900/40 rounded-xl border border-gray-100 dark:border-zinc-800 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 px-2.5 py-1 rounded font-bold font-mono">
                  نسبة الإنجاز: {monthsData[activeMonth-1].progress}%
                </span>
                <h4 className="text-xs font-bold text-gray-900 dark:text-zinc-100">{monthsData[activeMonth-1].title}</h4>
              </div>

              <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
                {monthsData[activeMonth-1].description}
              </p>

              <div className="space-y-2 pt-2 border-t border-gray-200 dark:border-zinc-800">
                <p className="text-[10px] font-bold text-gray-400">المهام التنفيذية الميدانية لهذه المرحلة:</p>
                <div className="space-y-2">
                  {monthsData[activeMonth-1].milestones.map((milestone, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs">
                      <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${milestone.done ? 'text-emerald-500 fill-emerald-100 dark:fill-zinc-900' : 'text-gray-300 dark:text-zinc-700'}`} />
                      <span className={milestone.done ? 'text-gray-500 line-through decoration-gray-300 dark:decoration-zinc-800' : 'text-gray-700 dark:text-zinc-200'}>
                        {milestone.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Gantt Bar Chart Representation */}
          <div className="lg:col-span-5 bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-2xl p-5 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <h4 className="font-bold text-sm text-gray-900 dark:text-zinc-100 font-sans pb-3 border-b border-gray-100 dark:border-zinc-900">
                مخطط جانت للتتابع الخطي للمشروع (Gantt Chart)
              </h4>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-[11px] font-bold text-gray-700 dark:text-zinc-300 mb-1">
                    <span>الشهر 1: التأسيس والتصاريح واللبشة</span>
                    <span className="text-emerald-600">100% (مكتمل)</span>
                  </div>
                  <div className="w-full h-3 bg-gray-100 dark:bg-zinc-900 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '100%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-bold text-gray-700 dark:text-zinc-300 mb-1">
                    <span>الشهر 2: الهيكل الخرساني والدور الأول</span>
                    <span className="text-emerald-600">90% (جاري الإنهاء)</span>
                  </div>
                  <div className="w-full h-3 bg-gray-100 dark:bg-zinc-900 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '90%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-bold text-gray-700 dark:text-zinc-300 mb-1">
                    <span>الشهر 3: النجيلة والواجهات التشطيبات</span>
                    <span className="text-amber-500">40% (مرحلة التوريد)</span>
                  </div>
                  <div className="w-full h-3 bg-gray-100 dark:bg-zinc-900 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: '40%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-bold text-gray-700 dark:text-zinc-300 mb-1">
                    <span>الشهر 4: التشغيل والافتتاح والتأثيث</span>
                    <span className="text-gray-400">0% (مخطط)</span>
                  </div>
                  <div className="w-full h-3 bg-gray-100 dark:bg-zinc-900 rounded-full overflow-hidden">
                    <div className="h-full bg-gray-300 dark:bg-zinc-800 rounded-full" style={{ width: '0%' }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-100 dark:border-emerald-900/50 text-center space-y-1">
              <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300">معدل الإنجاز الكلي المستهدف للمشروع: 58%</span>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400">مستهدف الافتتاح الرسمي والبدء الفعلي للحجوزات خلال 60 يوماً</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
