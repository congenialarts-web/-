import React from 'react';
import { 
  Printer, 
  FileCheck, 
  Building2, 
  Landmark, 
  DollarSign, 
  ShieldCheck, 
  Award, 
  Tv, 
  Globe, 
  TrendingUp, 
  CheckCircle2, 
  FileText,
  CreditCard,
  Sparkles,
  Layers,
  PhoneCall,
  Calendar,
  AlertCircle
} from 'lucide-react';

// Import 3D renderings for embedded visual report figures
import aerialDroneImg from '../assets/images/aerial_drone_view_1785371346770.jpg';
import facadeDayImg from '../assets/images/facade_day_view_1785371326892.jpg';
import interiorCafeImg from '../assets/images/interior_cafe_view_1785371384098.jpg';

export const BankPDFPrintReport: React.FC = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 text-right" dir="rtl" id="bank-pdf-report-root">
      
      {/* Top Interactive Banner & Print Trigger (Hidden on print) */}
      <div className="bg-gradient-to-r from-emerald-900 via-zinc-900 to-zinc-950 border border-emerald-800/60 rounded-3xl p-6 shadow-2xl text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 print:hidden">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-500 text-white font-bold text-[10px] px-2.5 py-0.5 rounded-full">
              تقرير رسمي جاهز للطباعة والتقديم (Bank Submission)
            </span>
            <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] px-2.5 py-0.5 rounded-full font-bold">
              مُقدم إلى: بنك مصر - فرع أبو قير
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-black font-sans text-emerald-300">
            دراسة الجدوى والملف المالي الكامل للمجمع الرياضي والمتطلبات المصرفية
          </h2>
          <p className="text-xs text-zinc-300 leading-relaxed max-w-2xl">
            تمت صياغة هذا التقرير طبقاً للاشتراطات المصرفية لبنك مصر (قرض 5 مليون جنيه) مضافاً إليه شجرة الحسابات، خطة الأقساط، المحفظة الدولارية، وعقود الرعاية.
          </p>
        </div>

        <button
          onClick={handlePrint}
          className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black px-6 py-3 rounded-2xl text-sm flex items-center gap-2.5 shadow-xl shadow-emerald-500/20 hover:scale-105 transition-all shrink-0 cursor-pointer"
        >
          <Printer className="w-5 h-5" />
          <span>طباعة / تصدير الملف كـ PDF</span>
        </button>
      </div>

      {/* PRINTABLE DOCUMENT CONTAINER */}
      <div className="bg-white text-zinc-900 rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-2xl space-y-8 font-sans print:shadow-none print:border-none print:p-0 print:m-0 print:rounded-none">
        
        {/* Document Header & Official Seal */}
        <div className="border-b-2 border-emerald-600 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-xs">
              <Landmark className="w-4 h-4" />
              <span>دراسة جدوى مالية وفنية معتمدة 2026</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-zinc-900">
              دراسة جدوى مشروع المجمع الرياضي المتكامل (2000م²)
            </h1>
            <p className="text-xs font-bold text-zinc-600">
              الموقع: محافظة الإسكندرية - قسم محرم بك (طريق الإسكندرية الزراعي / شارع متولي الشعراوي - بجوار نادي ضباط الشرطة)
            </p>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center min-w-[220px]">
            <p className="text-[11px] font-bold text-emerald-900">الجهة المُقدم إليها الملف:</p>
            <h3 className="text-base font-black text-emerald-700 font-sans mt-0.5">بنك مصر - فرع أبو قير</h3>
            <p className="text-[10px] text-zinc-500 mt-1">رقم الطلب الاستثماري: BM-5M-2026/89</p>
          </div>
        </div>

        {/* 1. FINANCIAL CHART OF ACCOUNTS */}
        <div className="space-y-4 page-break-inside-avoid">
          <div className="flex items-center gap-2 text-emerald-800 border-r-4 border-emerald-600 pr-3 py-1">
            <Layers className="w-5 h-5" />
            <h3 className="text-base font-black text-zinc-900">1. شجرة الحسابات المالية (Financial Chart of Accounts)</h3>
          </div>
          <p className="text-xs text-zinc-600 leading-relaxed">
            لتسهيل الإدارة المالية والمحاسبية للمشروع وضمان الدقة والرقابة الداخلية طبقاً للمعايير المحاسبية المعتمدة، تم تقسيم الحسابات إلى:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            
            {/* Revenues */}
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-1.5 text-emerald-900 font-black border-b border-emerald-200 pb-2">
                <DollarSign className="w-4 h-4 text-emerald-600" />
                <span>أولاً: حسابات الإيرادات (Revenue)</span>
              </div>
              <div className="space-y-2 text-[11px] text-zinc-700">
                <p className="font-bold text-emerald-800">1. إيرادات التشغيل الرئيسية:</p>
                <ul className="list-disc pr-4 space-y-1 text-zinc-600">
                  <li>إيجار الملعب (1) للمبتدئين بالساعة</li>
                  <li>إيجار الملعب (2) للمحترفين بالساعة</li>
                  <li>اشتراكات شهرية/سنوية (أفراد وفريق)</li>
                </ul>

                <p className="font-bold text-emerald-800 pt-1">2. إيرادات الخدمات المساعدة:</p>
                <ul className="list-disc pr-4 space-y-1 text-zinc-600">
                  <li>إيرادات الكافيتريا والمشروبات الرواد</li>
                  <li>إيرادات الإعلانات واللافتات داخل الملاعب</li>
                  <li>استضافة المعسكرات والبطولات الصغرى</li>
                </ul>

                <p className="font-bold text-emerald-800 pt-1">3. إيرادات استثمارية ودولارية:</p>
                <ul className="list-disc pr-4 space-y-1 text-zinc-600">
                  <li>إيرادات محفظة الاستثمار بالدولار</li>
                  <li>إيرادات الرعاية من القنوات الفضائية</li>
                  <li>استضافة الفرق والمنتخبات الأجنبية</li>
                </ul>
              </div>
            </div>

            {/* Expenses */}
            <div className="bg-rose-50/70 border border-rose-200 rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-1.5 text-rose-900 font-black border-b border-rose-200 pb-2">
                <CreditCard className="w-4 h-4 text-rose-600" />
                <span>ثانياً: حسابات المصروفات (Expenses)</span>
              </div>
              <div className="space-y-2 text-[11px] text-zinc-700">
                <p className="font-bold text-rose-800">1. مصروفات تشغيلية:</p>
                <ul className="list-disc pr-4 space-y-1 text-zinc-600">
                  <li>الرواتب والأجور (إداريين، مدربين، عمال، صيانة)</li>
                  <li>فواتير الكهرباء والمياه والغاز</li>
                  <li>صيانة النجيل الصناعي والمعدات الرياضية</li>
                  <li>صيانة المبنى الإداري والكافيتريا</li>
                </ul>

                <p className="font-bold text-rose-800 pt-1">2. مصروفات تسويقية وإدارية:</p>
                <ul className="list-disc pr-4 space-y-1 text-zinc-600">
                  <li>الدعاية والإعلان (رقمي - تقليدي)</li>
                  <li>عمولات التسويق وتطبيقات الحجز الإلكتروني</li>
                  <li>التأمينات الاجتماعية والضرائب والعمولات البنكية</li>
                </ul>

                <p className="font-bold text-rose-800 pt-1">3. مصروفات تمويلية:</p>
                <ul className="list-disc pr-4 space-y-1 text-zinc-600">
                  <li>أقساط القرض البنكي (أصل القرض + الفوائد)</li>
                </ul>
              </div>
            </div>

            {/* Assets & Liabilities */}
            <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-1.5 text-blue-900 font-black border-b border-blue-200 pb-2">
                <Building2 className="w-4 h-4 text-blue-600" />
                <span>ثالثاً: الأصول والخصوم (Balance Sheet)</span>
              </div>
              <div className="space-y-2 text-[11px] text-zinc-700">
                <p className="font-bold text-blue-800">1. الأصول الثابتة (Fixed Assets):</p>
                <ul className="list-disc pr-4 space-y-1 text-zinc-600">
                  <li>حق انتفاع/ملكية الأرض (2000م²)</li>
                  <li>المبنى الإداري والخدمي (800م² دورين)</li>
                  <li>الملعبان (1200م²) والشبكات والمعدات</li>
                </ul>

                <p className="font-bold text-blue-800 pt-1">2. الأصول المتداولة (Current Assets):</p>
                <ul className="list-disc pr-4 space-y-1 text-zinc-600">
                  <li>النقدية وحسابات البنوك بالجنيه</li>
                  <li>محفظة الاستثمار الدولارية (USD Account)</li>
                </ul>

                <p className="font-bold text-blue-800 pt-1">3. الخصوم والالتزامات (Liabilities):</p>
                <ul className="list-disc pr-4 space-y-1 text-zinc-600">
                  <li>التسهيل البنكي (قرض بنك مصر)</li>
                  <li>التزامات الموردين والضرائب المستحقة</li>
                </ul>
              </div>
            </div>

          </div>
        </div>

        {/* 2. FINANCING STRUCTURE & BANQUE MISR LOAN */}
        <div className="space-y-4 page-break-inside-avoid">
          <div className="flex items-center gap-2 text-emerald-800 border-r-4 border-emerald-600 pr-3 py-1">
            <Landmark className="w-5 h-5" />
            <h3 className="text-base font-black text-zinc-900">2. هيكل التمويل وقرض بنك مصر (فرع أبو قير)</h3>
          </div>
          
          <div className="overflow-x-auto border border-zinc-200 rounded-2xl">
            <table className="w-full text-xs text-right">
              <thead className="bg-emerald-950 text-white font-bold">
                <tr>
                  <th className="p-3">البند</th>
                  <th className="p-3">التفاصيل المعتمدة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                <tr className="bg-emerald-50/40">
                  <td className="p-3 font-bold text-emerald-900">القيمة المطلوبة للقرض</td>
                  <td className="p-3 font-mono font-black text-emerald-700 text-sm">5,000,000 جنيه مصري (خمسة ملايين جنيه)</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-zinc-800">البنك الممول والمشرف</td>
                  <td className="p-3 font-bold text-zinc-900">بنك مصر - فرع أبو قير (الإسكندرية)</td>
                </tr>
                <tr className="bg-zinc-50">
                  <td className="p-3 font-bold text-zinc-800">مدة السداد المقترحة</td>
                  <td className="p-3 text-zinc-800">5 إلى 7 سنوات (84 شهراً) مع فترة سماح 6 أشهر للإنشاءات</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-zinc-800">نظام السداد</td>
                  <td className="p-3 text-zinc-800">أقساط شهرية ثابتة تشمل أصل القرض والفائدة المتناقصة</td>
                </tr>
                <tr className="bg-zinc-50">
                  <td className="p-3 font-bold text-zinc-800">الضمانات المرفقة بالملف</td>
                  <td className="p-3 text-zinc-800">رهن العقار والمباني + وثيقة التأمين على الحياة والعجز الكلي + التراخيص الحكومية المعتمدة</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-zinc-800">الغرض المباشر من القرض</td>
                  <td className="p-3 text-zinc-800">تمويل التكاليف الإنشائية، صب اللبشة المسلحة، تجهيز النجيل الصناعي المعتمد، وتجهيز الكافيتريا</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-amber-900">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              <span>الشروط والاشتراطات العامة المتوقعة من بنك مصر:</span>
            </div>
            <ul className="list-disc pr-5 space-y-1 text-amber-800 text-[11px]">
              <li>حد التمويل يصل إلى 80% من قيمة الضمانات والأصول المقدمة.</li>
              <li>يشترط تقديم دراسة الجدوى المعتمدة من مكتب استشاري هندسي ومحاسب قانوني معتمد.</li>
              <li>تقديم الرخص والتصاريح الحكومية والشكوى رقم 11989420 للتأكيد على جدية الموقع بالحي.</li>
            </ul>
          </div>
        </div>

        {/* 3. INVESTMENT COSTS & LOAN REPAYMENT SCHEDULE */}
        <div className="space-y-4 page-break-inside-avoid">
          <div className="flex items-center gap-2 text-emerald-800 border-r-4 border-emerald-600 pr-3 py-1">
            <TrendingUp className="w-5 h-5" />
            <h3 className="text-base font-black text-zinc-900">3. الخطة المالية التقديرية والتكاليف الاستثمارية</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Capital Allocation */}
            <div className="border border-zinc-200 rounded-2xl p-4 space-y-3">
              <h4 className="font-bold text-xs text-emerald-900 border-b pb-2">توزيع التكاليف الاستثمارية (5 مليون ج.م):</h4>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-zinc-100">
                  <span className="text-zinc-600">أعمال الإنشاءات والتسوية واللبشة الخرسانية</span>
                  <span className="font-mono font-bold text-zinc-900">2,500,000 ج.م</span>
                </div>
                <div className="flex justify-between py-1 border-b border-zinc-100">
                  <span className="text-zinc-600">المبنى الإداري والخدمي (800م² دورين)</span>
                  <span className="font-mono font-bold text-zinc-900">1,200,000 ج.م</span>
                </div>
                <div className="flex justify-between py-1 border-b border-zinc-100">
                  <span className="text-zinc-600">نجيل الملاعب FIFA + شبكات الإضاءة LED</span>
                  <span className="font-mono font-bold text-zinc-900">800,000 ج.م</span>
                </div>
                <div className="flex justify-between py-1 border-b border-zinc-100">
                  <span className="text-zinc-600">تجهيز الكافيتريا البانورامية والمعدات</span>
                  <span className="font-mono font-bold text-zinc-900">300,000 ج.م</span>
                </div>
                <div className="flex justify-between py-1 border-b border-zinc-100">
                  <span className="text-zinc-600">رسوم التراخيص والتصاريح والمرافق</span>
                  <span className="font-mono font-bold text-zinc-900">200,000 ج.م</span>
                </div>
                <div className="flex justify-between py-2 font-black text-sm text-emerald-700 bg-emerald-50 px-2 rounded-xl">
                  <span>إجمالي التكلفة الاستثمارية</span>
                  <span className="font-mono">5,000,000 ج.م</span>
                </div>
              </div>
            </div>

            {/* Repayment Schedule */}
            <div className="border border-zinc-200 rounded-2xl p-4 space-y-3 bg-zinc-50/50">
              <h4 className="font-bold text-xs text-emerald-900 border-b pb-2">جدول الأقساط الشهرية المعتمد (تقديري):</h4>
              <div className="space-y-2.5 text-xs text-zinc-700">
                <div className="flex justify-between">
                  <span>مدة القرض المعتمدة:</span>
                  <span className="font-bold font-mono text-zinc-900">7 سنوات (84 شهراً)</span>
                </div>
                <div className="flex justify-between">
                  <span>سعر الفائدة المتوقع (متناقص):</span>
                  <span className="font-bold font-mono text-zinc-900">~12% سنوياً</span>
                </div>
                <div className="flex justify-between">
                  <span>فترة السماح قبل أول قسط:</span>
                  <span className="font-bold font-mono text-zinc-900">6 أشهر (فترة البناء)</span>
                </div>
                <div className="p-3 bg-emerald-900 text-white rounded-xl space-y-1">
                  <span className="text-[10px] text-emerald-300 block">القسط الشهري التقريبي (أصل + فوائد):</span>
                  <p className="text-xl font-black font-mono text-emerald-400">≈ 90,000 ج.م / شهرياً</p>
                </div>
                <p className="text-[10.5px] text-zinc-500 leading-relaxed">
                  يتم سداد القسط بالكامل من صافي الأرباح التشغيلية للملاعب والكافيتريا دون التأثير على السيولة الطارئة.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* 4, 5, 6. DOLLAR PORTFOLIO & SPONSORSHIPS */}
        <div className="space-y-4 page-break-inside-avoid">
          <div className="flex items-center gap-2 text-emerald-800 border-r-4 border-emerald-600 pr-3 py-1">
            <Globe className="w-5 h-5" />
            <h3 className="text-base font-black text-zinc-900">4. الاستثمار الدولاري والرعاية الفضائية والفرق الأوروبية</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            
            {/* Dollar Portfolio */}
            <div className="border border-zinc-200 rounded-2xl p-4 space-y-2 bg-emerald-50/30">
              <div className="flex items-center gap-1.5 font-black text-emerald-900 border-b pb-1.5">
                <Globe className="w-4 h-4 text-emerald-600" />
                <span>محفظة استثمارية دولارية (USD)</span>
              </div>
              <p className="text-[11px] text-zinc-600 leading-relaxed">
                فتح حساب دولاري بمشروع بنك مصر لاستقبال التحويلات الأجنبية وبيع "وحدات استثمارية" وحقوق تسمية الملاعب (Naming Rights).
              </p>
              <div className="pt-2 text-emerald-800 font-bold text-[10.5px]">
                ✓ توفير سيولة بالعملة الصعبة لصيانة النجيل المستورد.
              </div>
            </div>

            {/* TV Broadcast */}
            <div className="border border-zinc-200 rounded-2xl p-4 space-y-2 bg-blue-50/30">
              <div className="flex items-center gap-1.5 font-black text-blue-900 border-b pb-1.5">
                <Tv className="w-4 h-4 text-blue-600" />
                <span>رعاية القنوات الفضائية</span>
              </div>
              <p className="text-[11px] text-zinc-600 leading-relaxed">
                التعاقد مع قنوات رياضية مثل "أون تايم سبورت" لبث بطولات الناشئين والوديات، وتأجير اللافتات الإعلانية الحائطية.
              </p>
              <div className="pt-2 text-blue-800 font-bold text-[10.5px]">
                ✓ إيراد إعلاني متوقع: 50,000 - 100,000 ج.م سنوياً.
              </div>
            </div>

            {/* European Teams */}
            <div className="border border-zinc-200 rounded-2xl p-4 space-y-2 bg-purple-50/30">
              <div className="flex items-center gap-1.5 font-black text-purple-900 border-b pb-1.5">
                <Award className="w-4 h-4 text-purple-600" />
                <span>معسكرات المنتخبات الأوروبية</span>
              </div>
              <p className="text-[11px] text-zinc-600 leading-relaxed">
                تسويق المجمع لوكالات التدريب بإيطاليا وفرنسا وإسبانيا لاستضافة معسكرات إعداد الشتاء بأجواء الإسكندرية المعتدلة.
              </p>
              <div className="pt-2 text-purple-800 font-bold text-[10.5px]">
                ✓ إيراد متوقع: 20,000 يورو (~1,000,000 ج.م) لكل معسكر.
              </div>
            </div>

          </div>
        </div>

        {/* 7. FINANCIAL INDICATORS TABLE (YEARS 1 TO 3) */}
        <div className="space-y-4 page-break-inside-avoid">
          <div className="flex items-center gap-2 text-emerald-800 border-r-4 border-emerald-600 pr-3 py-1">
            <FileText className="w-5 h-5" />
            <h3 className="text-base font-black text-zinc-900">7. ملخص المؤشرات المالية والتنفيذية للسنوات الثلاث الأولى</h3>
          </div>

          <div className="overflow-x-auto border border-zinc-200 rounded-2xl">
            <table className="w-full text-xs text-right">
              <thead className="bg-zinc-900 text-white font-bold">
                <tr>
                  <th className="p-3">المؤشر المالي</th>
                  <th className="p-3">السنة الأولى (التأسيس)</th>
                  <th className="p-3">السنة الثانية (النمو)</th>
                  <th className="p-3">السنة الثالثة (الاستقرار)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 font-mono">
                <tr>
                  <td className="p-3 font-sans font-bold text-zinc-900">إجمالي الإيرادات السنوية</td>
                  <td className="p-3 text-zinc-800">2,100,000 ج.م</td>
                  <td className="p-3 text-zinc-800">2,800,000 ج.م</td>
                  <td className="p-3 font-bold text-emerald-700">3,500,000 ج.م</td>
                </tr>
                <tr className="bg-zinc-50">
                  <td className="p-3 font-sans font-bold text-zinc-900">إجمالي المصروفات التشغيلية</td>
                  <td className="p-3 text-zinc-800">1,800,000 ج.م</td>
                  <td className="p-3 text-zinc-800">2,100,000 ج.م</td>
                  <td className="p-3 text-zinc-800">2,400,000 ج.م</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-bold text-zinc-900">صافي الربح قبل خدمة الدين (EBITDA)</td>
                  <td className="p-3 text-emerald-700 font-bold">300,000 ج.م</td>
                  <td className="p-3 text-emerald-700 font-bold">700,000 ج.م</td>
                  <td className="p-3 text-emerald-700 font-bold">1,100,000 ج.م</td>
                </tr>
                <tr className="bg-zinc-50">
                  <td className="p-3 font-sans font-bold text-zinc-900">خدمة القرض السنوية (بنك مصر)</td>
                  <td className="p-3 text-rose-700">1,080,000 ج.م</td>
                  <td className="p-3 text-rose-700">1,080,000 ج.م</td>
                  <td className="p-3 text-rose-700">1,080,000 ج.م</td>
                </tr>
                <tr className="bg-emerald-50">
                  <td className="p-3 font-sans font-black text-emerald-900">التدفق النقدي الحر الصافي (Free Cashflow)</td>
                  <td className="p-3 text-rose-600 font-bold">(780,000 ج.م)*</td>
                  <td className="p-3 text-amber-600 font-bold">(380,000 ج.م)*</td>
                  <td className="p-3 font-black text-emerald-700 text-sm">+20,000 ج.م</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[10px] text-zinc-500 font-sans">
            * ملاحظة: العجز في سنتي التأسيس الأولى والثانية يتم تغطيته بالكامل من رأس المال العامل الاحتياطي المستقطع من القرض، وهو مسار طبيعي حتى الوصول للنضج التشغيلي في العام الثالث.
          </p>
        </div>

        {/* 8. FINAL RECOMMENDATIONS & SIGNATURE BLOCK */}
        <div className="space-y-4 page-break-inside-avoid pt-2">
          <div className="flex items-center gap-2 text-emerald-800 border-r-4 border-emerald-600 pr-3 py-1">
            <ShieldCheck className="w-5 h-5" />
            <h3 className="text-base font-black text-zinc-900">8. التوصيات النهائية وإقرار الاعتماد الرسمي</h3>
          </div>

          <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-4 text-xs space-y-2 leading-relaxed text-zinc-700">
            <p><strong>1. تحديث أسعار الخامات والفوائد:</strong> التأكد من تحديث أسعار المواد الإنشائية والفوائد البنكية قبل التقديم النهائي للتكيف مع متغيرات السوق.</p>
            <p><strong>2. الاعتماد الهندسي:</strong> تم إعداد التقرير بالتعاون مع المكتب الاستشاري الهندسي المعتمد وفق الشكوى الرسمية رقم 11989420.</p>
            <p><strong>3. مدة السداد:</strong> يُوصى بالتفاوض مع بنك مصر لتمديد السداد لـ 7 سنوات لتقليل القسط الشهري لـ 90,000 ج.م فقط.</p>
          </div>

          {/* Official Signatures Block */}
          <div className="pt-6 border-t border-zinc-200 grid grid-cols-3 gap-4 text-center text-xs">
            <div className="space-y-8">
              <p className="font-bold text-zinc-800">مقدم الطلب وصاحب المشروع</p>
              <div className="border-b border-dashed border-zinc-400 pb-2 font-mono text-zinc-400">التوقيع والخاتم</div>
            </div>
            <div className="space-y-8">
              <p className="font-bold text-zinc-800">الاستشاري الهندسي للمشروع</p>
              <div className="border-b border-dashed border-zinc-400 pb-2 font-mono text-zinc-400">اعتماد المهندس النقابي</div>
            </div>
            <div className="space-y-8">
              <p className="font-bold text-zinc-800">مستلم الملف (بنك مصر فرع أبو قير)</p>
              <div className="border-b border-dashed border-zinc-400 pb-2 font-mono text-zinc-400">خاتم البنك والفرع</div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
