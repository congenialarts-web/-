/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Layers, 
  HelpCircle, 
  HardHat, 
  FileText, 
  Settings, 
  ShieldAlert, 
  Check, 
  ClipboardList, 
  RotateCcw, 
  Sparkles, 
  Trophy, 
  Hammer, 
  Play,
  CheckCircle2,
  ListTodo,
  Printer,
  X
} from 'lucide-react';

interface ChecklistItem {
  id: string;
  text: string;
  desc: string;
  stage: 'licensing' | 'preparation' | 'construction' | 'operation';
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
  // 1. التراخيص
  { 
    id: 'lic-1', 
    text: 'تقديم طلب لمديرية الشباب والرياضة بالإسكندرية', 
    desc: 'تقديم ملف كروكي للأرض بمحرم بك للحصول على الموافقة المبدئية لإقامة الملاعب.', 
    stage: 'licensing' 
  },
  { 
    id: 'lic-2', 
    text: 'معاينة واعتماد الحماية المدنية (الدفاع المدني)', 
    desc: 'مراجعة اشتراطات الأمان والسلامة ومخارج الطوارئ ومكافحة الحريق بالموقع.', 
    stage: 'licensing' 
  },
  { 
    id: 'lic-3', 
    text: 'رخصة المباني الخدمية الخفيفة من المركز التكنولوجي للحي', 
    desc: 'استخراج رخصة تأسيس غرف الملابس، الاستقبال والمرافق من حي وسط/شرق الإسكندرية.', 
    stage: 'licensing' 
  },
  { 
    id: 'lic-4', 
    text: 'تأسيس السجل التجاري والبطاقة الضريبية للمشروع', 
    desc: 'تسجيل النشاط رسمياً كشركة إدارة منشآت رياضية لتأمين الوضع القانوني والتحصيل.', 
    stage: 'licensing' 
  },

  // 2. التمهيد
  { 
    id: 'prep-1', 
    text: 'رفع المقاسات التفصيلية وتخطيط الـ 2000م²', 
    desc: 'تحديد حدود الموقع بدقة متناهية، ومواقع الأعمدة، والمباني الإدارية لضمان استغلال المساحة.', 
    stage: 'preparation' 
  },
  { 
    id: 'prep-2', 
    text: 'الحفر والتنظيف ورش مبيدات العشب الوقائية', 
    desc: 'إزالة التربة السطحية الرخوة وتطهير الأرض بالكامل لمنع نمو أي نباتات طبيعية أسفل الملعب.', 
    stage: 'preparation' 
  },
  { 
    id: 'prep-3', 
    text: 'دمك التربة بالهراسات والمحادل الاهتزازية الثقيلة', 
    desc: 'ضغط طبقات التربة للحصول على نسبة دك لا تقل عن 95% لتفادي هبوط الأرضية مستقبلاً.', 
    stage: 'preparation' 
  },
  { 
    id: 'prep-4', 
    text: 'فرش طبقات الأساس (الحجر المكسر والرمال بالليزر)', 
    desc: 'فرش طبقة سن (حجر) 15 سم تليها رمل 5 سم وضبط الميول الخفيفة (0.5%) لتصريف المطر الشتوي.', 
    stage: 'preparation' 
  },

  // 3. الإنشاء
  { 
    id: 'const-1', 
    text: 'تثبيت الأعمدة الحديدية للأسوار وكشافات الإنارة', 
    desc: 'تركيب أعمدة مجلفنة معالجة كيميائياً لعزل هواء البحر الرطب وحماية الشبكات من الصدأ.', 
    stage: 'construction' 
  },
  { 
    id: 'const-2', 
    text: 'مد شبكة كابلات الكهرباء السويدي الأصلية', 
    desc: 'تأسيس توصيلات كهربائية آمنة ومعزولة بالكامل، مع تركيب لوحة تحكم وتوزيع فرعية ذكية.', 
    stage: 'construction' 
  },
  { 
    id: 'const-3', 
    text: 'تركيب الكشافات LED وسور السلك وشبكة السقف', 
    desc: 'تثبيت كشافات بقوة 200 واط وتوريد شبكة علوية مانعة لخروج الكرات وسور شبكي بارتفاع 4م.', 
    stage: 'construction' 
  },
  { 
    id: 'const-4', 
    text: 'فرش النجيل التركي المعتمد 5 سم مع الرمل والمطاط', 
    desc: 'لصق النجيل بشريط الغراء المتين، وتوزيع رمل السيليكا المعقم وحبيبات المطاط SBR المرنة بالتساوي.', 
    stage: 'construction' 
  },

  // 4. التشغيل
  { 
    id: 'oper-1', 
    text: 'تثبيت نظام الحجز الرقمي بوابات الدفع الإلكترونية', 
    desc: 'تفعيل الحسابات لاستلام مقدم الحجز عبر فودافون كاش أو إنستا باي وتنظيم جدول الشيفتات.', 
    stage: 'operation' 
  },
  { 
    id: 'oper-2', 
    text: 'توظيف الطاقم الإداري والأمني وفريق الصيانة', 
    desc: 'تعيين موظف استقبال لإدارة المواعيد وعمال أمن وصيانة لضمان نظافة المكان وحيويته.', 
    stage: 'operation' 
  },
  { 
    id: 'oper-3', 
    text: 'شراكات مع أكاديميات الأندية الكبرى بالمحافظة', 
    desc: 'عقد عقود رعاية وتشغيل نهارية مع أكاديميات الأهلي أو الزمالك أو الاتحاد السكندري لضمان إيراد ثابت.', 
    stage: 'operation' 
  },
  { 
    id: 'oper-4', 
    text: 'الدعاية الإعلانية وتنظيم الدوري الافتتاحي الكبير', 
    desc: 'تنظيم دوري رمضاني أو بطولة محلية مع حملات ممولة لجذب شباب منطقة محرم بك والمناطق المجاورة.', 
    stage: 'operation' 
  }
];

export default function TechnicalStudy() {
  const [activeSubTab, setActiveSubTab] = useState<'engineering' | 'administrative' | 'licensing'>('engineering');
  
  // Interactive checklist states with LocalStorage persistence
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('naqeeb_pitch_checklist');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  const handleToggleItem = (id: string) => {
    const updated = {
      ...checkedItems,
      [id]: !checkedItems[id]
    };
    setCheckedItems(updated);
    localStorage.setItem('naqeeb_pitch_checklist', JSON.stringify(updated));
  };

  const handleResetChecklist = () => {
    if (window.confirm('هل أنت متأكد من رغبتك في إعادة تعيين كافة خطوات قائمة التحقق والبدء من جديد؟')) {
      setCheckedItems({});
      localStorage.removeItem('naqeeb_pitch_checklist');
    }
  };

  const [showAlexandriaPrintModal, setShowAlexandriaPrintModal] = useState(false);

  const getRegulatoryAuthority = (itemId: string): string => {
    switch (itemId) {
      case 'lic-1': return 'مديرية الشباب والرياضة بالإسكندرية';
      case 'lic-2': return 'إدارة الحماية المدنية (الدفاع المدني)';
      case 'lic-3': return 'المركز التكنولوجي لحي وسط الإسكندرية';
      case 'lic-4': return 'مصلحة الضرائب والسجل التجاري';
      case 'prep-1':
      case 'prep-2':
      case 'prep-3':
      case 'prep-4': return 'المكتب الاستشاري والتنظيم بالحي';
      case 'const-1':
      case 'const-2':
      case 'const-3':
      case 'const-4': return 'إدارة السلامة والصحة المهنية بالحي';
      case 'oper-1':
      case 'oper-2':
      case 'oper-3':
      case 'oper-4': return 'إدارة المشروع والجهات الرقابية بالتفتيش';
      default: return 'الجهات التنظيمية بمحافظة الإسكندرية';
    }
  };

  const handlePrintAlexandriaReport = () => {
    const printContent = document.getElementById('alexandria-regulatory-report-content');
    if (!printContent) return;

    // Create a hidden iframe
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = 'none';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(`
        <html dir="rtl" lang="ar">
          <head>
            <title>تقرير الجهات التنظيمية بمحافظة الإسكندرية - أحمد النقيب</title>
            <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&display=swap" rel="stylesheet">
            <style>
              body {
                font-family: 'Cairo', system-ui, sans-serif;
                padding: 40px;
                direction: rtl;
                text-align: right;
                background-color: #ffffff;
                color: #1e293b;
                line-height: 1.6;
              }
              .header-table {
                width: 100%;
                border-collapse: collapse;
                margin-bottom: 25px;
              }
              .header-table td {
                border: none;
                padding: 4px;
                vertical-align: top;
              }
              .official-stamp-box {
                border: 2px solid #1e293b;
                padding: 12px;
                text-align: center;
                font-size: 11px;
                font-weight: bold;
                border-radius: 6px;
                background-color: #f8fafc;
                line-height: 1.4;
              }
              .title-area {
                text-align: center;
                margin-bottom: 25px;
                border-bottom: 3px double #10b981;
                padding-bottom: 15px;
              }
              .title-area h1 {
                font-size: 18px;
                font-weight: 800;
                margin: 0;
                color: #0f172a;
              }
              .title-area p {
                font-size: 11px;
                color: #475569;
                margin: 5px 0 0 0;
              }
              .metadata-grid {
                display: table;
                width: 100%;
                margin-bottom: 20px;
                border: 1px solid #cbd5e1;
                border-radius: 8px;
                overflow: hidden;
              }
              .metadata-row {
                display: table-row;
              }
              .metadata-cell {
                display: table-cell;
                padding: 10px;
                border: 1px solid #cbd5e1;
                font-size: 11px;
              }
              .metadata-label {
                font-weight: bold;
                background-color: #f1f5f9;
                width: 25%;
              }
              .progress-wrapper {
                background-color: #f8fafc;
                border: 1px solid #e2e8f0;
                padding: 15px;
                border-radius: 8px;
                margin-bottom: 25px;
              }
              .progress-bar-bg {
                background-color: #cbd5e1;
                height: 12px;
                border-radius: 6px;
                overflow: hidden;
                margin: 8px 0;
              }
              .progress-bar-fill {
                background-color: #10b981;
                height: 100%;
                border-radius: 6px;
              }
              table.status-table {
                width: 100%;
                border-collapse: collapse;
                margin-bottom: 25px;
                font-size: 10.5px;
              }
              table.status-table th, table.status-table td {
                border: 1px solid #94a3b8;
                padding: 8px;
              }
              table.status-table th {
                background-color: #f1f5f9;
                color: #0f172a;
                font-weight: bold;
              }
              .badge {
                display: inline-block;
                padding: 3px 6px;
                font-size: 9.5px;
                font-weight: bold;
                border-radius: 4px;
                text-align: center;
              }
              .badge-success {
                background-color: #d1fae5;
                color: #065f46;
                border: 1px solid #34d399;
              }
              .badge-pending {
                background-color: #fef3c7;
                color: #92400e;
                border: 1px solid #fbbf24;
              }
              .alexandria-standards {
                background-color: #f0fdf4;
                border: 1px solid #bbf7d0;
                border-radius: 8px;
                padding: 15px;
                margin-bottom: 25px;
                font-size: 11px;
              }
              .alexandria-standards-title {
                font-weight: bold;
                color: #14532d;
                margin-bottom: 5px;
                font-size: 12px;
              }
              .signatures-container {
                margin-top: 40px;
                width: 100%;
                display: table;
              }
              .signatures-row {
                display: table-row;
              }
              .signature-box {
                display: table-cell;
                width: 33.3%;
                text-align: center;
                padding: 10px;
              }
              .signature-title {
                font-size: 10.5px;
                font-weight: bold;
                color: #475569;
                margin-bottom: 45px;
              }
              .signature-line {
                border-bottom: 1px solid #94a3b8;
                width: 75%;
                margin: 0 auto;
              }
              @media print {
                body {
                  padding: 0;
                  font-size: 11px;
                }
                @page {
                  size: A4;
                  margin: 15mm;
                }
              }
            </style>
          </head>
          <body>
            ${printContent.innerHTML}
            <script>
              window.onload = function() {
                window.print();
                setTimeout(() => {
                  window.frameElement.remove();
                }, 100);
              };
            </script>
          </body>
        </html>
      `);
      doc.close();
    }
  };

  // Calculations for dynamic progress
  const totalItems = CHECKLIST_ITEMS.length;
  const completedCount = Object.values(checkedItems).filter(Boolean).length;
  const completionPercentage = Math.round((completedCount / totalItems) * 100);

  // Encouraging feedback based on progress
  const getProgressMessage = () => {
    if (completionPercentage === 0) {
      return "يا أستاذ أحمد النقيب، ابدأ بتنفيذ الخطوة الأولى لتراخيص المشروع في محرم بك للانطلاق بقوة!";
    } else if (completionPercentage < 30) {
      return "بداية واعدة جداً يا أستاذ أحمد! الخطوات الإدارية تضع أساساً متيناً لحماية استثمارك الرياضي.";
    } else if (completionPercentage < 60) {
      return "مستوى رائع يا باشمهندس أحمد! تم الانتهاء من تخطيط وتهيئة الموقع، وبدأت ملامح الملاعب بالظهور.";
    } else if (completionPercentage < 100) {
      return "عمل بطولي مستمر! أنت في المراحل النهائية من فرش النجيل والتأسيس، استعد لافتتاح تاريخي بمحرم بك!";
    } else {
      return "تهانينا الحارة يا أستاذ أحمد النقيب! 🏆 تم إنجاز كافة مراحل التنفيذ بنسبة 100%، المشروع جاهز للتشغيل والربح!";
    }
  };

  const getStageStats = (stage: 'licensing' | 'preparation' | 'construction' | 'operation') => {
    const stageItems = CHECKLIST_ITEMS.filter(item => item.stage === stage);
    const completed = stageItems.filter(item => checkedItems[item.id]).length;
    const pct = Math.round((completed / stageItems.length) * 100);
    return { completed, total: stageItems.length, pct };
  };

  return (
    <div className="space-y-6">
      {/* Primary Study Tabs Container */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-right">
        {/* Tab Selectors */}
        <div className="flex flex-row-reverse border-b border-slate-800 mb-6 gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveSubTab('engineering')}
            className={`px-4 py-2 text-xs md:text-sm font-bold flex items-center gap-2 flex-row-reverse rounded-t-lg transition-all ${
              activeSubTab === 'engineering'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-emerald-500/5'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <HardHat className="w-4 h-4" />
            الدراسة الهندسية والفنية
          </button>
          <button
            onClick={() => setActiveSubTab('administrative')}
            className={`px-4 py-2 text-xs md:text-sm font-bold flex items-center gap-2 flex-row-reverse rounded-t-lg transition-all ${
              activeSubTab === 'administrative'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-emerald-500/5'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Settings className="w-4 h-4" />
            الدراسة الإدارية والتشغيلية
          </button>
          <button
            onClick={() => setActiveSubTab('licensing')}
            className={`px-4 py-2 text-xs md:text-sm font-bold flex items-center gap-2 flex-row-reverse rounded-t-lg transition-all ${
              activeSubTab === 'licensing'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-emerald-500/5'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            التراخيص والإجراءات القانونية
          </button>
        </div>

        {/* 1. Engineering study content */}
        {activeSubTab === 'engineering' && (
          <div className="space-y-6">
            <div className="bg-slate-950/60 p-4 border border-slate-800/80 rounded-xl leading-relaxed text-slate-300 text-xs md:text-sm">
              <h4 className="text-md font-bold text-white mb-2">الملخص الإنشائي لتجهيز مساحة الـ 2000 متر مربع</h4>
              توزيع المساحة يرتكز على إقامة ملعبين خماسيين متجاورين، مع إتاحة ممرات حركة آمنة ومساحات للمباني الإدارية ومواقف السيارات. يتطلب التأسيس دقة هندسية عالية لضمان استدامة الأرضيات وصلاحيتها في مناخ محافظة الإسكندرية الرطب.
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Base construction */}
              <div className="border border-slate-800 p-5 rounded-xl bg-slate-950/40">
                <h5 className="text-sm font-bold text-emerald-400 flex items-center gap-2 flex-row-reverse mb-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                  تمهيد وتأسيس البنية التحتية للأرض
                </h5>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex justify-between items-start flex-row-reverse gap-1.5">
                    <span className="text-emerald-500">✓</span>
                    <span className="w-full text-right">الحفر وتسوية المنسوب بالليزر لضمان تسطير تام للأرض.</span>
                  </li>
                  <li className="flex justify-between items-start flex-row-reverse gap-1.5">
                    <span className="text-emerald-500">✓</span>
                    <span className="w-full text-right">رش مبيدات الأعشاب لمنع نمو النباتات الطبيعية أسفل طبقات الملعب.</span>
                  </li>
                  <li className="flex justify-between items-start flex-row-reverse gap-1.5">
                    <span className="text-emerald-500">✓</span>
                    <span className="w-full text-right">دمك وضغط التربة بمحادل اهتزازية ثقيلة للوصول لكثافة لا تقل عن 95%.</span>
                  </li>
                  <li className="flex justify-between items-start flex-row-reverse gap-1.5">
                    <span className="text-emerald-500">✓</span>
                    <span className="w-full text-right">فرش طبقة من الحجر المكسر (السن) بسماكة 15 سم تليها طبقة رمل بسماكة 5 سم.</span>
                  </li>
                </ul>
              </div>

              {/* Drainage system */}
              <div className="border border-slate-800 p-5 rounded-xl bg-slate-950/40">
                <h5 className="text-sm font-bold text-emerald-400 flex items-center gap-2 flex-row-reverse mb-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                  نظام تصريف مياه الأمطار والرطوبة
                </h5>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex justify-between items-start flex-row-reverse gap-1.5">
                    <span className="text-emerald-500">✓</span>
                    <span className="w-full text-right">تصميم ميول خفيفة باتجاه الأطراف (بمعدل 0.5%) لتسهيل حركة المياه.</span>
                  </li>
                  <li className="flex justify-between items-start flex-row-reverse gap-1.5">
                    <span className="text-emerald-500">✓</span>
                    <span className="w-full text-right">إنشاء قنوات تصريف محيطية (French Drains) مزودة بمواسير مفرغة لتجميع المطر.</span>
                  </li>
                  <li className="flex justify-between items-start flex-row-reverse gap-1.5">
                    <span className="text-emerald-500">✓</span>
                    <span className="w-full text-right">هذا النظام ضروري جداً لتجنب توقف الملعب عن العمل في شتاء الإسكندرية الماطر.</span>
                  </li>
                </ul>
              </div>

              {/* Turf specs */}
              <div className="border border-slate-800 p-5 rounded-xl bg-slate-950/40">
                <h5 className="text-sm font-bold text-emerald-400 flex items-center gap-2 flex-row-reverse mb-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                  مواصفات العشب الصناعي المعتمد
                </h5>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex justify-between items-start flex-row-reverse gap-1.5">
                    <span className="text-emerald-500">✓</span>
                    <span className="w-full text-right">عشب صناعي (Monofilament) سماكة شعرة لا تقل عن 12,000 Dtex.</span>
                  </li>
                  <li className="flex justify-between items-start flex-row-reverse gap-1.5">
                    <span className="text-emerald-500">✓</span>
                    <span className="w-full text-right">طول الوبرة (الحشوة) 50 ملم (5 سم) لتقليل الإصابات وامتصاص الصدمات.</span>
                  </li>
                  <li className="flex justify-between items-start flex-row-reverse gap-1.5">
                    <span className="text-emerald-500">✓</span>
                    <span className="w-full text-right">كثافة غرز عالية لا تقل عن 10,500 غرزة لكل متر مربع.</span>
                  </li>
                  <li className="flex justify-between items-start flex-row-reverse gap-1.5">
                    <span className="text-emerald-500">✓</span>
                    <span className="w-full text-right">تعبئة طبقات رمل السليكا المعقم وحبيبات مطاط SBR مرنة ومعتمدة.</span>
                  </li>
                </ul>
              </div>

              {/* Lighting and Fencing */}
              <div className="border border-slate-800 p-5 rounded-xl bg-slate-950/40">
                <h5 className="text-sm font-bold text-emerald-400 flex items-center gap-2 flex-row-reverse mb-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                  الإنارة والشبكات والأسوار الحديدية
                </h5>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex justify-between items-start flex-row-reverse gap-1.5">
                    <span className="text-emerald-500">✓</span>
                    <span className="w-full text-right">أعمدة حديدية مجلفنة بارتفاع 6 إلى 8 أمتار لمقاومة التآكل والرطوبة.</span>
                  </li>
                  <li className="flex justify-between items-start flex-row-reverse gap-1.5">
                    <span className="text-emerald-500">✓</span>
                    <span className="w-full text-right">تركيب 4-6 كشافات LED بقوة 200 واط لكل عامود لضمان توزيع ضوء متجانس ليلاً.</span>
                  </li>
                  <li className="flex justify-between items-start flex-row-reverse gap-1.5">
                    <span className="text-emerald-500">✓</span>
                    <span className="w-full text-right">سور شبكي خارجي بارتفاع 4 أمتار مع سلك صلب مقاوم للصدمات.</span>
                  </li>
                  <li className="flex justify-between items-start flex-row-reverse gap-1.5">
                    <span className="text-emerald-500">✓</span>
                    <span className="w-full text-right">شبك سقف بولي إيثيلين معالج ضد أشعة الشمس فوق البنفسجية للاحتفاظ بالكرات.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* 2. Administrative content */}
        {activeSubTab === 'administrative' && (
          <div className="space-y-6">
            <div className="bg-slate-950/60 p-4 border border-slate-800/80 rounded-xl leading-relaxed text-slate-300 text-xs md:text-sm">
              <h4 className="text-md font-bold text-white mb-2">خطة الإدارة والتشغيل اليومية للملاعب</h4>
              الربحية العالية للمشروع تعتمد على التنظيم الإداري الفعال ومستوى النظافة والأمن، وتطبيق نظام حجز رقمي للتحكم بالشيفتات وتفادي تداخل الحجوزات.
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Staff roles */}
              <div className="border border-slate-800 p-5 rounded-xl bg-slate-950/40">
                <h5 className="text-sm font-bold text-emerald-400 mb-3 pb-1 border-b border-slate-800">
                  الهيكل الإداري والوظائف
                </h5>
                <div className="space-y-3 text-xs text-slate-300">
                  <div>
                    <strong className="text-white block">مدير المشروع (Executive Director):</strong>
                    مسؤول عن الإشراف المالي، التسويق، الشراكات مع الأكاديميات وتنظيم الدوريات.
                  </div>
                  <div>
                    <strong className="text-white block">موظف الاستقبال (Booking Clerk):</strong>
                    إدارة المواعيد، استلام الحجوزات، تحصيل الاشتراكات اليومية وتوجيه اللاعبين.
                  </div>
                  <div>
                    <strong className="text-white block">فريق الأمن والصيانة:</strong>
                    تأمين الملاعب واللاعبين طوال ساعات التشغيل، وتنظيف غرف الملابس والملعب.
                  </div>
                </div>
              </div>

              {/* Operating policies */}
              <div className="border border-slate-800 p-5 rounded-xl bg-slate-950/40">
                <h5 className="text-sm font-bold text-emerald-400 mb-3 pb-1 border-b border-slate-800">
                  ساعات العمل والسياسات
                </h5>
                <div className="space-y-3 text-xs text-slate-300">
                  <div>
                    <strong className="text-white block">أوقات العمل اليومية:</strong>
                    من الساعة 9:00 صباحاً وحتى الساعة 2:00 بعد منتصف الليل طوال أيام الأسبوع.
                  </div>
                  <div>
                    <strong className="text-white block">سياسة الحجز والإلغاء:</strong>
                    تأكيد الحجز بمقدم (فودافون كاش أو إنستا باي) لضمان التزام الحاجزين، مع إمكانية الإلغاء قبل الموعد بـ 24 ساعة.
                  </div>
                  <div>
                    <strong className="text-white block">الأنشطة التكميلية:</strong>
                    شراكات مع أكاديميات تدريب الناشئين لتغطية الساعات الميتة نهاراً (من 1 ظهراً لـ 4 عصراً).
                  </div>
                </div>
              </div>

              {/* Maintenance plan */}
              <div className="border border-slate-800 p-5 rounded-xl bg-slate-950/40">
                <h5 className="text-sm font-bold text-emerald-400 mb-3 pb-1 border-b border-slate-800">
                  الصيانة الدورية الوقائية
                </h5>
                <div className="space-y-3 text-xs text-slate-300">
                  <div>
                    <strong className="text-white block">تمشيط العشب أسبوعياً:</strong>
                    تمشيط خيوط النجيل الصناعي بروافع مخصصة للحفاظ على استقامة الشعيرات ومظهرها.
                  </div>
                  <div>
                    <strong className="text-white block">إعادة توزيع المطاط شهرياً:</strong>
                    إعادة دك حبيبات المطاط في الأماكن الأكثر حيوية مثل منطقة المرمى ووسط الملعب.
                  </div>
                  <div>
                    <strong className="text-white block">صيانة الكشافات والإنارة:</strong>
                    الفحص الأسبوعي للإنارة واستبدال أي خلايا محترقة للحفاظ على جودة التصوير واللعب.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. Licensing content */}
        {activeSubTab === 'licensing' && (
          <div className="space-y-6">
            <div className="bg-slate-950/60 p-4 border border-slate-800/80 rounded-xl leading-relaxed text-slate-300 text-xs md:text-sm">
              <h4 className="text-md font-bold text-white mb-2">إجراءات وخطوات الترخيص الرسمية في جمهورية مصر العربية</h4>
              من الضروري جداً اتباع الطرق القانونية وتفادي أي بناء مخالف لضمان استقرار التشغيل والتمتع بالحماية القانونية الكاملة وتوصيل المرافق الدائمة (الكهرباء والماء).
            </div>

            <div className="relative border-r-2 border-emerald-500 mr-4 pr-6 space-y-6 text-xs md:text-sm">
              {/* Step 1 */}
              <div className="relative">
                <span className="absolute -right-9 top-0.5 bg-emerald-500 text-slate-950 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs">١</span>
                <h5 className="font-bold text-white mb-1">تقديم طلب لوزارة الشباب والرياضة</h5>
                <p className="text-slate-400">
                  يتقدم المستثمر بطلب لمديرية الشباب والرياضة التابع لها الموقع في الإسكندرية لطلب ترخيص إقامة ملاعب خماسية على الأرض، مرفقاً بها رسم كروكي وصورة إثبات الملكية أو عقد الإيجار مسجل بالشهر العقاري.
                </p>
              </div>

              {/* Step 2 */}
              <div className="relative">
                <span className="absolute -right-9 top-0.5 bg-emerald-500 text-slate-950 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs">٢</span>
                <h5 className="font-bold text-white mb-1">موافقة وتفتيش الحماية المدنية</h5>
                <p className="text-slate-400">
                  معاينة إدارة الدفاع المدني للموقع للتأكد من اشتراطات الأمان والسلامة، وجود مخارج طوارئ كافية، طفايات حريق موزعة بشكل سليم بالممرات الإدارية وتوافق توصيلات لوحات الكهرباء للكشافات مع المعايير الفنية.
                </p>
              </div>

              {/* Step 3 */}
              <div className="relative">
                <span className="absolute -right-9 top-0.5 bg-emerald-500 text-slate-950 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs">٣</span>
                <h5 className="font-bold text-white mb-1">الحصول على رخصة البناء من الحي</h5>
                <p className="text-slate-400">
                  التقدم للمركز التكنولوجي لحي شرق أو وسط الإسكندرية (حسب الموقع المحدد بمحرم بك) بملف هندسي متكامل من مهندس نقابي لتجهيز موافقة التنظيم وبناء المباني الخدمية الخفيفة وغرف تغيير الملابس والمرافق.
                </p>
              </div>

              {/* Step 4 */}
              <div className="relative">
                <span className="absolute -right-9 top-0.5 bg-emerald-500 text-slate-950 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs">٤</span>
                <h5 className="font-bold text-white mb-1">إنشاء السجل التجاري والبطاقة الضريبية</h5>
                <p className="text-slate-400">
                  تسجيل النشاط كشركة إدارة منشآت رياضية لضمان قانونية التحصيل الضريبي وتفادي العقوبات أو إغلاق المكان، وفتح حسابات بنكية للمشروع لتسهيل تعاملات الحجوزات والرعاية الرسمية.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 4. Interactive Implementation Checklist Dashboard */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-right">
        {/* Header Title with animated effect */}
        <div className="flex flex-col md:flex-row-reverse justify-between items-start md:items-center border-b border-slate-800 pb-5 mb-6 gap-4">
          <div className="flex items-center gap-3 flex-row-reverse">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/10 border border-emerald-500/30 flex items-center justify-center">
              <ListTodo className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-md md:text-lg font-bold text-white flex items-center gap-2 flex-row-reverse">
                مخطط المتابعة التنفيذي للأستاذ أحمد النقيب
                <Sparkles className="w-4.5 h-4.5 text-amber-400 animate-pulse" />
              </h3>
              <p className="text-xs text-slate-400 mt-1">قائمة تفاعلية ذكية لحفظ ومتابعة مراحل التنفيذ الفعلي على أرض الواقع</p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-row-reverse flex-wrap">
            <button
              onClick={() => setShowAlexandriaPrintModal(true)}
              className="flex items-center gap-1.5 flex-row-reverse text-[11px] font-bold text-emerald-400 hover:text-emerald-300 bg-emerald-950/40 hover:bg-emerald-950/60 border border-emerald-800/80 py-1.5 px-3 rounded-lg transition-all shadow-md active:scale-95"
            >
              <Printer className="w-3.5 h-3.5" />
              طباعة تقرير الجهات التنظيمية (الإسكندرية)
            </button>

            <button
              onClick={handleResetChecklist}
              className="flex items-center gap-1.5 flex-row-reverse text-[11px] font-bold text-slate-400 hover:text-rose-400 bg-slate-950 border border-slate-800 hover:border-rose-950/50 py-1.5 px-3 rounded-lg transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              إعادة تعيين التقدم
            </button>
          </div>
        </div>

        {/* Dynamic Progress Hub */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8 bg-slate-950/40 border border-slate-800/60 p-5 rounded-xl">
          {/* Completion Bar Gauge */}
          <div className="md:col-span-2 flex flex-col justify-center space-y-3">
            <div className="flex justify-between items-center flex-row-reverse">
              <span className="text-xs font-bold text-slate-300">نسبة الإنجاز الكلي للمشروع</span>
              <span className="text-sm font-black text-emerald-400 font-mono">{completionPercentage}%</span>
            </div>
            
            {/* Horizontal progress bar */}
            <div className="w-full bg-slate-850 h-3 rounded-full overflow-hidden border border-slate-800 flex flex-row-reverse">
              <div 
                className="bg-gradient-to-l from-emerald-400 to-teal-500 h-full rounded-full transition-all duration-500 ease-out" 
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>

            {/* AI Advisor Message Box */}
            <div className="bg-slate-900/80 border border-slate-800/80 p-3 rounded-lg text-[11px] md:text-xs text-slate-300 leading-relaxed flex items-start gap-2 flex-row-reverse">
              <div className="w-6 h-6 rounded-full bg-emerald-950 text-emerald-400 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <p className="flex-1 text-right">{getProgressMessage()}</p>
            </div>
          </div>

          {/* Master Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-900 border border-slate-800/50 p-3.5 rounded-lg text-center flex flex-col justify-center">
              <span className="text-[10px] text-slate-500 block mb-1">المهام المكتملة</span>
              <span className="text-xl font-bold text-white font-mono">{completedCount} <span className="text-slate-500 text-xs">/ {totalItems}</span></span>
            </div>
            <div className="bg-slate-900 border border-slate-800/50 p-3.5 rounded-lg text-center flex flex-col justify-center">
              <span className="text-[10px] text-slate-500 block mb-1">المرحلة النشطة</span>
              <span className="text-xs font-bold text-emerald-400">
                {completionPercentage === 100 ? 'جاهز بالكامل 🏆' :
                 completionPercentage >= 75 ? 'مرحلة التشغيل 🚀' :
                 completionPercentage >= 50 ? 'مرحلة الإنشاء 🏗️' :
                 completionPercentage >= 25 ? 'مرحلة التمهيد 🚜' : 'مرحلة التراخيص 📋'}
              </span>
            </div>
          </div>
        </div>

        {/* 4-Stage Accordion Columns Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Stage 1: التراخيص والإجراءات القانونية */}
          <div className="border border-slate-800/80 rounded-xl bg-slate-950/20 overflow-hidden">
            <div className="bg-slate-950/80 border-b border-slate-800 p-4 flex justify-between items-center flex-row-reverse">
              <div className="flex items-center gap-2 flex-row-reverse">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                  <FileText className="w-4 h-4 text-indigo-400" />
                </div>
                <div>
                  <h4 className="text-xs md:text-sm font-bold text-white">١. التراخيص والإجراءات القانونية</h4>
                  <p className="text-[10px] text-slate-500">تمهيد قانوني صلب وحماية كاملة للاستثمار</p>
                </div>
              </div>
              <span className="text-xs font-bold text-indigo-400 font-mono bg-indigo-950/30 border border-indigo-900/50 px-2.5 py-0.5 rounded-full">
                {getStageStats('licensing').pct}%
              </span>
            </div>
            
            <div className="p-4 space-y-3">
              {CHECKLIST_ITEMS.filter(item => item.stage === 'licensing').map(item => {
                const checked = !!checkedItems[item.id];
                return (
                  <label 
                    key={item.id}
                    onClick={() => handleToggleItem(item.id)}
                    className={`flex gap-3 p-3 rounded-lg border text-right cursor-pointer select-none transition-all items-start flex-row-reverse hover:bg-slate-850 ${
                      checked 
                        ? 'bg-emerald-950/15 border-emerald-800/50 text-slate-100' 
                        : 'bg-slate-900/30 border-slate-850 text-slate-300'
                    }`}
                  >
                    {/* Visual Checkbox */}
                    <div className="mt-0.5 flex-shrink-0">
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                        checked 
                          ? 'bg-emerald-600 border-emerald-500 text-slate-950' 
                          : 'border-slate-700 bg-slate-900 hover:border-slate-500'
                      }`}>
                        {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                    {/* Content text */}
                    <div className="flex-1 space-y-0.5">
                      <span className={`text-xs font-bold block ${checked ? 'line-through text-slate-400' : 'text-slate-200'}`}>
                        {item.text}
                      </span>
                      <p className="text-[10px] text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Stage 2: تمهيد وتجهيز الموقع */}
          <div className="border border-slate-800/80 rounded-xl bg-slate-950/20 overflow-hidden">
            <div className="bg-slate-950/80 border-b border-slate-800 p-4 flex justify-between items-center flex-row-reverse">
              <div className="flex items-center gap-2 flex-row-reverse">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                  <Layers className="w-4 h-4 text-amber-400" />
                </div>
                <div>
                  <h4 className="text-xs md:text-sm font-bold text-white">٢. تمهيد وتجهيز الموقع الإنشائي</h4>
                  <p className="text-[10px] text-slate-500">دراسة هندسية للتربة وضبط المناسيب</p>
                </div>
              </div>
              <span className="text-xs font-bold text-amber-400 font-mono bg-amber-950/30 border border-amber-900/50 px-2.5 py-0.5 rounded-full">
                {getStageStats('preparation').pct}%
              </span>
            </div>
            
            <div className="p-4 space-y-3">
              {CHECKLIST_ITEMS.filter(item => item.stage === 'preparation').map(item => {
                const checked = !!checkedItems[item.id];
                return (
                  <label 
                    key={item.id}
                    onClick={() => handleToggleItem(item.id)}
                    className={`flex gap-3 p-3 rounded-lg border text-right cursor-pointer select-none transition-all items-start flex-row-reverse hover:bg-slate-850 ${
                      checked 
                        ? 'bg-emerald-950/15 border-emerald-800/50 text-slate-100' 
                        : 'bg-slate-900/30 border-slate-850 text-slate-300'
                    }`}
                  >
                    {/* Visual Checkbox */}
                    <div className="mt-0.5 flex-shrink-0">
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                        checked 
                          ? 'bg-emerald-600 border-emerald-500 text-slate-950' 
                          : 'border-slate-700 bg-slate-900 hover:border-slate-500'
                      }`}>
                        {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                    {/* Content text */}
                    <div className="flex-1 space-y-0.5">
                      <span className={`text-xs font-bold block ${checked ? 'line-through text-slate-400' : 'text-slate-200'}`}>
                        {item.text}
                      </span>
                      <p className="text-[10px] text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Stage 3: التأسيس والإنشاء الفني */}
          <div className="border border-slate-800/80 rounded-xl bg-slate-950/20 overflow-hidden">
            <div className="bg-slate-950/80 border-b border-slate-800 p-4 flex justify-between items-center flex-row-reverse">
              <div className="flex items-center gap-2 flex-row-reverse">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <HardHat className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-xs md:text-sm font-bold text-white">٣. التأسيس والإنشاء الفني للملعب</h4>
                  <p className="text-[10px] text-slate-500">توريد وفرش النجيل، الإنارة والشبكات</p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-400 font-mono bg-emerald-950/30 border border-emerald-900/50 px-2.5 py-0.5 rounded-full">
                {getStageStats('construction').pct}%
              </span>
            </div>
            
            <div className="p-4 space-y-3">
              {CHECKLIST_ITEMS.filter(item => item.stage === 'construction').map(item => {
                const checked = !!checkedItems[item.id];
                return (
                  <label 
                    key={item.id}
                    onClick={() => handleToggleItem(item.id)}
                    className={`flex gap-3 p-3 rounded-lg border text-right cursor-pointer select-none transition-all items-start flex-row-reverse hover:bg-slate-850 ${
                      checked 
                        ? 'bg-emerald-950/15 border-emerald-800/50 text-slate-100' 
                        : 'bg-slate-900/30 border-slate-850 text-slate-300'
                    }`}
                  >
                    {/* Visual Checkbox */}
                    <div className="mt-0.5 flex-shrink-0">
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                        checked 
                          ? 'bg-emerald-600 border-emerald-500 text-slate-950' 
                          : 'border-slate-700 bg-slate-900 hover:border-slate-500'
                      }`}>
                        {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                    {/* Content text */}
                    <div className="flex-1 space-y-0.5">
                      <span className={`text-xs font-bold block ${checked ? 'line-through text-slate-400' : 'text-slate-200'}`}>
                        {item.text}
                      </span>
                      <p className="text-[10px] text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Stage 4: التشغيل والتسويق التجاري */}
          <div className="border border-slate-800/80 rounded-xl bg-slate-950/20 overflow-hidden">
            <div className="bg-slate-950/80 border-b border-slate-800 p-4 flex justify-between items-center flex-row-reverse">
              <div className="flex items-center gap-2 flex-row-reverse">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
                  <Play className="w-4 h-4 text-teal-400" strokeWidth={2.5} />
                </div>
                <div>
                  <h4 className="text-xs md:text-sm font-bold text-white">٤. التشغيل، التسويق والربح التجاري</h4>
                  <p className="text-[10px] text-slate-500">حجوزات، أكاديميات وعقود رعاية مستدامة</p>
                </div>
              </div>
              <span className="text-xs font-bold text-teal-400 font-mono bg-teal-950/30 border border-teal-900/50 px-2.5 py-0.5 rounded-full">
                {getStageStats('operation').pct}%
              </span>
            </div>
            
            <div className="p-4 space-y-3">
              {CHECKLIST_ITEMS.filter(item => item.stage === 'operation').map(item => {
                const checked = !!checkedItems[item.id];
                return (
                  <label 
                    key={item.id}
                    onClick={() => handleToggleItem(item.id)}
                    className={`flex gap-3 p-3 rounded-lg border text-right cursor-pointer select-none transition-all items-start flex-row-reverse hover:bg-slate-850 ${
                      checked 
                        ? 'bg-emerald-950/15 border-emerald-800/50 text-slate-100' 
                        : 'bg-slate-900/30 border-slate-850 text-slate-300'
                    }`}
                  >
                    {/* Visual Checkbox */}
                    <div className="mt-0.5 flex-shrink-0">
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                        checked 
                          ? 'bg-emerald-600 border-emerald-500 text-slate-950' 
                          : 'border-slate-700 bg-slate-900 hover:border-slate-500'
                      }`}>
                        {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                    {/* Content text */}
                    <div className="flex-1 space-y-0.5">
                      <span className={`text-xs font-bold block ${checked ? 'line-through text-slate-400' : 'text-slate-200'}`}>
                        {item.text}
                      </span>
                      <p className="text-[10px] text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

        </div>

        {/* Master Completion Status (Shown only when fully complete) */}
        {completionPercentage === 100 && (
          <div className="mt-8 bg-gradient-to-r from-emerald-950/50 via-teal-950/50 to-slate-950 p-6 rounded-xl border border-emerald-500/30 text-center animate-bounce">
            <Trophy className="w-12 h-12 text-amber-400 mx-auto mb-3" />
            <h4 className="text-md font-bold text-white mb-1">لقد أتممت كافة الخطوات بنجاح يا أستاذ أحمد النقيب!</h4>
            <p className="text-xs text-emerald-400 font-semibold">الملاعب في محرم بك جاهزة الآن بنسبة 100% لإطلاق النشاط واستقبل اللاعبين وتحقيق الأرباح المتوقعة.</p>
          </div>
        )}

        {/* Alexandria Regulatory Print Modal */}
        {showAlexandriaPrintModal && (
          <div className="fixed inset-0 bg-slate-950/95 z-50 overflow-y-auto p-4 flex items-center justify-center backdrop-blur-sm animate-fade-in print:hidden">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl relative text-right flex flex-col my-8">
              
              {/* Modal Controls (Header) */}
              <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between flex-row-reverse">
                <div className="flex items-center gap-2 flex-row-reverse">
                  <button
                    onClick={handlePrintAlexandriaReport}
                    className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs md:text-sm py-2 px-4 rounded-xl flex items-center gap-2 transition-all shadow-lg active:scale-95"
                  >
                    <Printer className="w-4 h-4" />
                    طباعة التقرير / تصدير PDF
                  </button>
                  <button
                    onClick={() => setShowAlexandriaPrintModal(false)}
                    className="text-slate-400 hover:text-slate-200 py-2 px-3 bg-slate-900 rounded-xl border border-slate-800 text-xs font-bold"
                  >
                    إغلاق المعاينة
                  </button>
                </div>
                <div className="flex items-center gap-2 flex-row-reverse">
                  <ShieldAlert className="w-5 h-5 text-emerald-400" />
                  <h3 className="text-sm md:text-base font-bold text-white">تقرير الجهات التنظيمية والرقابية بمحافظة الإسكندرية</h3>
                </div>
              </div>

              {/* Document Preview (A4 styled, white page) */}
              <div className="p-4 md:p-8 bg-slate-950/50 max-h-[70vh] overflow-y-auto flex justify-center">
                <div 
                  id="alexandria-regulatory-report-content" 
                  className="bg-white p-8 md:p-12 text-slate-800 w-full max-w-[800px] rounded-xl shadow-lg leading-relaxed text-right text-xs md:text-sm"
                  style={{ direction: 'rtl' }}
                >
                  
                  {/* Formal Arabic Header Table */}
                  <table className="w-full border-none mb-6 header-table" style={{ border: 'none', borderCollapse: 'collapse' }}>
                    <tbody>
                      <tr>
                        <td className="w-1/3 text-right" style={{ border: 'none', padding: '4px' }}>
                          <span className="text-[10px] text-slate-400 block mb-0.5">جمهورية مصر العربية</span>
                          <strong className="text-xs text-slate-900 block">محافظة الإسكندرية</strong>
                          <span className="text-[11px] text-slate-600 block">مديرية الشباب والرياضة</span>
                          <span className="text-[10px] text-slate-500 block">إدارة الهيئات الرياضية والتراخيص</span>
                        </td>
                        <td className="w-1/3 text-center flex flex-col items-center justify-center" style={{ border: 'none', padding: '4px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <div className="w-16 h-16 border-2 border-slate-900 rounded-full flex items-center justify-center p-1 font-bold text-[10px] text-slate-900 text-center leading-tight mx-auto">
                            موافقة<br/>التراخيص
                          </div>
                        </td>
                        <td className="w-1/3 text-left" style={{ border: 'none', padding: '4px', textAlign: 'left' }}>
                          <div className="border-2 border-slate-900 p-2.5 rounded-lg text-center bg-slate-50 inline-block text-[10px] font-bold text-slate-900 leading-tight">
                            طلب ترخيص رقم:<br/>
                            <span className="font-mono text-xs">ALX-NQP-2026</span>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  {/* Document Title */}
                  <div className="text-center border-b-2 border-emerald-600 pb-4 mb-6 title-area">
                    <h1 className="text-lg md:text-xl font-black text-slate-900">تقرير المتابعة التنفيذي وتدقيق الجاهزية التنظيمية</h1>
                    <p className="text-xs text-slate-500 mt-1">معد خصيصاً للاجتماعات مع الجهات الرقابية بمحافظة الإسكندرية لتأسيس ملاعب محرم بك</p>
                  </div>

                  {/* Primary Metadata Table */}
                  <div className="border border-slate-300 rounded-lg overflow-hidden mb-6 text-xs metadata-grid" style={{ display: 'table', width: '100%', marginBottom: '20px', border: '1px solid #cbd5e1', borderRadius: '8px' }}>
                    <div className="metadata-row" style={{ display: 'table-row' }}>
                      <div className="metadata-cell metadata-label" style={{ display: 'table-cell', padding: '10px', border: '1px solid #cbd5e1', fontWeight: 'bold', backgroundColor: '#f1f5f9', width: '25%' }}>اسم صاحب الطلب / المستثمر:</div>
                      <div className="metadata-cell" style={{ display: 'table-cell', padding: '10px', border: '1px solid #cbd5e1' }}>الأستاذ أحمد النقيب</div>
                      <div className="metadata-cell metadata-label" style={{ display: 'table-cell', padding: '10px', border: '1px solid #cbd5e1', fontWeight: 'bold', backgroundColor: '#f1f5f9', width: '25%' }}>الهاتف المحمول للتواصل:</div>
                      <div className="metadata-cell font-mono" style={{ display: 'table-cell', padding: '10px', border: '1px solid #cbd5e1' }}>01010781451</div>
                    </div>
                    <div className="metadata-row" style={{ display: 'table-row' }}>
                      <div className="metadata-cell metadata-label" style={{ display: 'table-cell', padding: '10px', border: '1px solid #cbd5e1', fontWeight: 'bold', backgroundColor: '#f1f5f9', width: '25%' }}>موقع الأرض المقترحة:</div>
                      <div className="metadata-cell" style={{ display: 'table-cell', padding: '10px', border: '1px solid #cbd5e1' }}>منطقة محرم بك، حي وسط الإسكندرية</div>
                      <div className="metadata-cell metadata-label" style={{ display: 'table-cell', padding: '10px', border: '1px solid #cbd5e1', fontWeight: 'bold', backgroundColor: '#f1f5f9', width: '25%' }}>إجمالي المساحة المستغلة:</div>
                      <div className="metadata-cell font-mono" style={{ display: 'table-cell', padding: '10px', border: '1px solid #cbd5e1' }}>2,000 متر مربع</div>
                    </div>
                    <div className="metadata-row" style={{ display: 'table-row' }}>
                      <div className="metadata-cell metadata-label" style={{ display: 'table-cell', padding: '10px', border: '1px solid #cbd5e1', fontWeight: 'bold', backgroundColor: '#f1f5f9', width: '25%' }}>نوع المنشأة الرياضية:</div>
                      <div className="metadata-cell" style={{ display: 'table-cell', padding: '10px', border: '1px solid #cbd5e1' }}>مجمع ملاعب خماسية وأنشطة ترفيهية</div>
                      <div className="metadata-cell metadata-label" style={{ display: 'table-cell', padding: '10px', border: '1px solid #cbd5e1', fontWeight: 'bold', backgroundColor: '#f1f5f9', width: '25%' }}>تاريخ استخراج التقرير:</div>
                      <div className="metadata-cell" style={{ display: 'table-cell', padding: '10px', border: '1px solid #cbd5e1' }}>{new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                    </div>
                  </div>

                  {/* Overall Completion Progress */}
                  <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg mb-6 progress-wrapper" style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', padding: '15px', borderRadius: '8px', marginBottom: '25px' }}>
                    <div className="flex justify-between items-center mb-1" style={{ display: 'flex', justifyContent: 'between', alignItems: 'center' }}>
                      <span className="text-xs font-bold text-slate-800">مؤشر الجاهزية التنظيمية والاستيفاء الكلي للبنود:</span>
                      <strong className="text-sm text-emerald-700 font-mono">{completionPercentage}%</strong>
                    </div>
                    <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden progress-bar-bg" style={{ backgroundColor: '#cbd5e1', height: '12px', borderRadius: '6px', overflow: 'hidden', margin: '8px 0' }}>
                      <div className="bg-emerald-600 h-full rounded-full progress-bar-fill" style={{ backgroundColor: '#10b981', height: '100%', borderRadius: '6px', width: `${completionPercentage}%` }}></div>
                    </div>
                    <p className="text-[10.5px] text-slate-500 mt-1.5 leading-relaxed text-right">
                      تم تدقيق ومراجعة البنود التنفيذية والإنشائية للملاعب للتوافق مع شروط الهيئات الحكومية (وزارة الشباب والرياضة، الحماية المدنية، حي وسط الإسكندرية). الحالة الحالية: <span className="font-bold text-emerald-700">{completedCount} مهمة مستوفاة</span> من أصل <span className="font-bold">{totalItems} بنود ملزمة</span>.
                    </p>
                  </div>

                  {/* Itemized Status Matrix */}
                  <div className="mb-6">
                    <h2 className="text-xs md:text-sm font-bold text-slate-900 border-b border-slate-300 pb-1.5 mb-3" style={{ borderBottom: '1px solid #cbd5e1', paddingBottom: '8px' }}>بيان تدقيق حالة البنود والمطالب التنظيمية:</h2>
                    <table className="w-full text-right border-collapse status-table" style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '25px', fontSize: '10.5px' }}>
                      <thead>
                        <tr className="bg-slate-100 text-slate-900 font-bold border-b border-slate-300">
                          <th className="p-2 w-[35%]" style={{ border: '1px solid #94a3b8', padding: '8px', backgroundColor: '#f1f5f9', fontWeight: 'bold', textAlign: 'right' }}>البند المطلـوب</th>
                          <th className="p-2 w-[40%]" style={{ border: '1px solid #94a3b8', padding: '8px', backgroundColor: '#f1f5f9', fontWeight: 'bold', textAlign: 'right' }}>التفاصيل والأهمية الفنية</th>
                          <th className="p-2 text-center w-[12%]" style={{ border: '1px solid #94a3b8', padding: '8px', backgroundColor: '#f1f5f9', fontWeight: 'bold', textAlign: 'center' }}>حالة البند</th>
                          <th className="p-2 w-[13%]" style={{ border: '1px solid #94a3b8', padding: '8px', backgroundColor: '#f1f5f9', fontWeight: 'bold', textAlign: 'right' }}>الجهة الرقابية المعنية</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {CHECKLIST_ITEMS.map((item) => {
                          const checked = !!checkedItems[item.id];
                          return (
                            <tr key={item.id} className="hover:bg-slate-50/50">
                              <td className="p-2 font-bold text-slate-900 text-right" style={{ border: '1px solid #94a3b8', padding: '8px', textAlign: 'right' }}>{item.text}</td>
                              <td className="p-2 text-slate-600 text-right text-[10px] leading-relaxed" style={{ border: '1px solid #94a3b8', padding: '8px', textAlign: 'right' }}>{item.desc}</td>
                              <td className="p-2 text-center" style={{ border: '1px solid #94a3b8', padding: '8px', textAlign: 'center' }}>
                                <span 
                                  className="badge" 
                                  style={{ 
                                    display: 'inline-block', 
                                    padding: '3px 6px', 
                                    fontSize: '9.5px', 
                                    fontWeight: 'bold', 
                                    borderRadius: '4px',
                                    backgroundColor: checked ? '#d1fae5' : '#fef3c7',
                                    color: checked ? '#065f46' : '#92400e',
                                    border: checked ? '1px solid #34d399' : '1px solid #fbbf24'
                                  }}
                                >
                                  {checked ? '✓ مستوفى' : '⋯ قيد الاستيفاء'}
                                </span>
                              </td>
                              <td className="p-2 text-slate-500 text-right text-[10px]" style={{ border: '1px solid #94a3b8', padding: '8px', textAlign: 'right' }}>{getRegulatoryAuthority(item.id)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Specific Alexandria Regulatory Directives */}
                  <div className="bg-green-50/50 border border-green-200 p-4 rounded-xl mb-6 text-slate-700 text-right alexandria-standards" style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '15px', marginBottom: '25px', fontSize: '11px' }}>
                    <h4 className="text-xs font-bold text-emerald-800 mb-2 flex items-center gap-1.5 flex-row-reverse alexandria-standards-title" style={{ fontWeight: 'bold', color: '#14532d', marginBottom: '5px', fontSize: '12px' }}>
                      توصيات واشتراطات خاصة بمناخ وبيئة محافظة الإسكندرية (ملزمة):
                    </h4>
                    <ul className="list-disc list-inside space-y-1.5 text-[10.5px] leading-relaxed text-emerald-950 pr-2">
                      <li>
                        <strong>تأمين شبكة الإنارة وعزل الرطوبة الساحلية:</strong> يجب الالتزام بتوريد كابلات الكهرباء السويدي معزولة بالكامل، وتركيب لوحة تحكم فرعية IP65، وتثبيت كشافات LED معالجة لمقاومة الأمطار ومخاطر الصدأ الساحلي.
                      </li>
                      <li>
                        <strong>الميول ونظام تصريف مياه الأمطار (النوات):</strong> نظراً لشدة نوات المطر الشتوية بمدينة الإسكندرية، يتعين المحافظة على ميول تسوية التربة بنسبة 0.5% باتجاه قنوات تصريف (French Drains) متصلة بشبكة الحي لضمان استمرارية التشغيل.
                      </li>
                      <li>
                        <strong>مخارج الطوارئ ومكافحة الحريق (الحماية المدنية):</strong> يلتزم المشروع بتأمين ممرات حركة لا تقل عن 2 متر، وتوزيع طفايات الحريق المعتمدة سعة 6 كجم بجانب غرف تغيير الملابس والمناطق الإدارية، وخلو مسارات الخروج من العوائق.
                      </li>
                    </ul>
                  </div>

                  {/* Official Regulatory Endorsements Signatures */}
                  <div className="flex justify-between items-center flex-row-reverse pt-6 mt-8 border-t border-slate-300 signatures-container" style={{ marginTop: '40px', width: '100%', display: 'table' }}>
                    <div className="signatures-row" style={{ display: 'table-row' }}>
                      <div className="text-center signature-box" style={{ display: 'table-cell', width: '33.3%', textAlign: 'center', padding: '10px' }}>
                        <span className="text-[10px] text-slate-500 block mb-12 signature-title" style={{ fontSize: '10.5px', fontWeight: 'bold', color: '#475569', marginBottom: '45px', display: 'block' }}>صاحب المشروع المتقدم بالطلب</span>
                        <div className="w-32 border-b border-slate-400 mx-auto signature-line" style={{ borderBottom: '1px solid #94a3b8', width: '75%', margin: '0 auto' }}></div>
                        <span className="text-[10px] text-slate-900 block mt-1 font-bold">أ. أحمد النقيب</span>
                      </div>
                      <div className="text-center signature-box" style={{ display: 'table-cell', width: '33.3%', textAlign: 'center', padding: '10px' }}>
                        <span className="text-[10px] text-slate-500 block mb-12 signature-title" style={{ fontSize: '10.5px', fontWeight: 'bold', color: '#475569', marginBottom: '45px', display: 'block' }}>اعتماد الاستشاري الهندسي</span>
                        <div className="w-32 border-b border-slate-400 mx-auto signature-line" style={{ borderBottom: '1px solid #94a3b8', width: '75%', margin: '0 auto' }}></div>
                        <span className="text-[10px] text-slate-400 block mt-1">توقيع وختم المهندس</span>
                      </div>
                      <div className="text-center signature-box" style={{ display: 'table-cell', width: '33.3%', textAlign: 'center', padding: '10px' }}>
                        <span className="text-[10px] text-slate-500 block mb-12 signature-title" style={{ fontSize: '10.5px', fontWeight: 'bold', color: '#475569', marginBottom: '45px', display: 'block' }}>ممثل الجهة التنظيمية بالإسكندرية</span>
                        <div className="w-32 border-b border-slate-400 mx-auto signature-line" style={{ borderBottom: '1px solid #94a3b8', width: '75%', margin: '0 auto' }}></div>
                        <span className="text-[10px] text-slate-400 block mt-1">توقيع وموافقة المندوب</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Modal Footer Controls */}
              <div className="bg-slate-950 p-4 border-t border-slate-800 flex justify-end gap-2 flex-row-reverse">
                <button
                  onClick={handlePrintAlexandriaReport}
                  className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs md:text-sm font-bold py-2.5 px-5 rounded-xl flex items-center gap-2 transition-all shadow-lg active:scale-95"
                >
                  <Printer className="w-4 h-4" />
                  بدء الطباعة الآن
                </button>
                <button
                  onClick={() => setShowAlexandriaPrintModal(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs md:text-sm font-bold py-2.5 px-4 rounded-xl transition-all"
                >
                  إغلاق المعاينة
                </button>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}

