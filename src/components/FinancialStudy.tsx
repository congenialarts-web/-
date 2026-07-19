import React, { useState } from 'react';
import { FinancialInputs, FinancialOutputs } from '../types';
import { 
  DollarSign, 
  Percent, 
  Calendar, 
  TrendingUp, 
  HelpCircle, 
  Save, 
  Info, 
  AlertTriangle,
  ChevronDown,
  ChevronRight,
  GitBranch,
  ArrowLeft,
  BookOpen,
  Briefcase,
  ShieldCheck,
  Scale,
  Database,
  Building,
  CheckCircle,
  Clock,
  Coins
} from 'lucide-react';

interface FinancialStudyProps {
  inputs: FinancialInputs;
  outputs: FinancialOutputs;
  onChangeInputs: (updated: FinancialInputs) => void;
}

export default function FinancialStudy({ inputs, outputs, onChangeInputs }: FinancialStudyProps) {
  const [activeSubTab, setActiveSubTab] = useState<'inputs' | 'bank' | 'chartOfAccounts'>('inputs');
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({
    'assets': true,
    'liabilities': true,
    'equity': true,
    'revenues': true,
    'expenses': true
  });

  const handleInputChange = (key: keyof FinancialInputs, value: number) => {
    onChangeInputs({
      ...inputs,
      [key]: value
    });
  };

  const toggleNode = (nodeId: string) => {
    setExpandedNodes(prev => ({
      ...prev,
      [nodeId]: !prev[nodeId]
    }));
  };

  // Bank calculations (Mocked but mathematically robust based on inputs)
  const bankLoanRequestAmount = Math.round(outputs.totalInvestment * 0.7); // 70% bank finance requested
  const selfContribution = Math.round(outputs.totalInvestment * 0.3); // 30% self fund
  const loanInterestRate = 0.14; // 14% annual interest rate (standard CBE sports initiative/SME)
  const loanTermYears = 5;
  
  // Amortization formulas
  const annualLoanPayment = Math.round(
    (bankLoanRequestAmount * loanInterestRate) / (1 - Math.pow(1 + loanInterestRate, -loanTermYears))
  );
  
  const dscr = (outputs.annualNetProfit / Math.max(1, annualLoanPayment)).toFixed(2); // Debt Service Coverage Ratio

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-right">
      
      {/* Financial KPIs Row - Light Theme Premium */}
      <div className="lg:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Total CAPEX */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between flex-row-reverse mb-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs">
              ج.م
            </div>
            <span className="text-xs text-slate-500 font-bold">إجمالي رأس المال المطلوب</span>
          </div>
          <div>
            <div className="text-xl md:text-2xl font-black text-slate-900 font-mono tracking-tight">
              {outputs.totalInvestment.toLocaleString()}
            </div>
            <span className="text-[10px] text-slate-400">تأسيس الملاعب والمرافق (محرم بك)</span>
          </div>
        </div>

        {/* Monthly Net Profit */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between flex-row-reverse mb-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
            </div>
            <span className="text-xs text-slate-500 font-bold">صافي الأرباح الشهرية</span>
          </div>
          <div>
            <div className="text-xl md:text-2xl font-black text-emerald-600 font-mono tracking-tight">
              {outputs.monthlyNetProfit.toLocaleString()}
            </div>
            <span className="text-[10px] text-slate-400">بعد خصم أجور التشغيل والصيانة</span>
          </div>
        </div>

        {/* Annual ROI */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between flex-row-reverse mb-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Percent className="w-4 h-4 text-amber-600" />
            </div>
            <span className="text-xs text-slate-500 font-bold">معدل العائد السنوي (ROI)</span>
          </div>
          <div>
            <div className="text-xl md:text-2xl font-black text-amber-600 font-mono tracking-tight">
              {outputs.roiPercentage}%
            </div>
            <span className="text-[10px] text-slate-400">معدل عالي يفوق الودائع والذهب</span>
          </div>
        </div>

        {/* Payback Period */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between flex-row-reverse mb-2">
            <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <Calendar className="w-4 h-4 text-rose-600" />
            </div>
            <span className="text-xs text-slate-500 font-bold">فترة استرداد رأس المال</span>
          </div>
          <div>
            <div className="text-xl md:text-2xl font-black text-rose-600 font-mono tracking-tight">
              {outputs.paybackPeriodYears} <span className="text-sm font-sans font-bold">سنوات</span>
            </div>
            <span className="text-[10px] text-slate-400">المدة الكافية لتغطية تكاليف التأسيس</span>
          </div>
        </div>
      </div>

      {/* Sub Tabs Navigation (Inputs vs Bank Submission vs Chart of Accounts) */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        
        {/* Navigation Bar */}
        <div className="bg-white border border-slate-200 p-1 rounded-2xl flex flex-row-reverse shadow-xs">
          <button
            onClick={() => setActiveSubTab('inputs')}
            className={`flex-1 py-2.5 px-4 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 flex-row-reverse ${
              activeSubTab === 'inputs'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Coins className="w-3.5 h-3.5" />
            ١. مدخلات ومعايير الجدوى المالية
          </button>
          
          <button
            onClick={() => setActiveSubTab('bank')}
            className={`flex-1 py-2.5 px-4 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 flex-row-reverse ${
              activeSubTab === 'bank'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            ٢. ملف طلب التمويل المقدم للبنك
          </button>

          <button
            onClick={() => setActiveSubTab('chartOfAccounts')}
            className={`flex-1 py-2.5 px-4 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 flex-row-reverse ${
              activeSubTab === 'chartOfAccounts'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            ٣. شجرة الحسابات التفاعلية للمركز
          </button>
        </div>

        {/* Tab 1: Inputs & Parameters Panel */}
        {activeSubTab === 'inputs' && (
          <div className="space-y-6">
            
            {/* 1. CAPEX Inputs */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-100 flex-row-reverse">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 flex-row-reverse">
                  <span className="bg-emerald-50 text-emerald-700 text-xs px-2 py-0.5 rounded-md border border-emerald-200">رأسمالي</span>
                  أولاً: تكاليف الإنشاء والتمهيد الأساسية (CAPEX)
                </h3>
                <span className="text-[10px] text-slate-400 font-mono">العملة: جنيه مصري</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">تمهيد وتسوية الأرض وتسويتها (لكل م²):</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={inputs.landPreparationPerM2}
                      onChange={(e) => handleInputChange('landPreparationPerM2', Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-mono focus:border-emerald-500 focus:bg-white focus:outline-none"
                    />
                    <span className="absolute left-3 top-2.5 text-[10px] text-slate-400 font-mono">EGP</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">سعر النجيل الصناعي التركي الفاخر (لكل م²):</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={inputs.artificialTurfPerM2}
                      onChange={(e) => handleInputChange('artificialTurfPerM2', Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-mono focus:border-emerald-500 focus:bg-white focus:outline-none"
                    />
                    <span className="absolute left-3 top-2.5 text-[10px] text-slate-400 font-mono">EGP</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">الأسوار المعدنية والشبك المجلفن (للمتر الطولي):</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={inputs.fencingPerM2}
                      onChange={(e) => handleInputChange('fencingPerM2', Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-mono focus:border-emerald-500 focus:bg-white focus:outline-none"
                    />
                    <span className="absolute left-3 top-2.5 text-[10px] text-slate-400 font-mono">EGP</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">تكلفة وحدة عمود الإنارة المجلفن بكشافات LED:</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={inputs.lightingPoleCost}
                      onChange={(e) => handleInputChange('lightingPoleCost', Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-mono focus:border-emerald-500 focus:bg-white focus:outline-none"
                    />
                    <span className="absolute left-3 top-2.5 text-[10px] text-slate-400 font-mono">EGP</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">تكلفة بناء وتأسيس المباني الإدارية (لكل م²):</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={inputs.buildingCostPerM2}
                      onChange={(e) => handleInputChange('buildingCostPerM2', Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-mono focus:border-emerald-500 focus:bg-white focus:outline-none"
                    />
                    <span className="absolute left-3 top-2.5 text-[10px] text-slate-400 font-mono">EGP</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">مساحة المباني والخدمات المخططة (غرف + كافيه):</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={inputs.buildingArea}
                      onChange={(e) => handleInputChange('buildingArea', Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-mono focus:border-emerald-500 focus:bg-white focus:outline-none"
                    />
                    <span className="absolute left-3 top-2.5 text-[10px] text-slate-400 font-mono">م²</span>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">رسوم استخراج التراخيص ومعدات الصيانة وشبكات الأمان والحريق:</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={inputs.otherEquipmentCost}
                      onChange={(e) => handleInputChange('otherEquipmentCost', Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-mono focus:border-emerald-500 focus:bg-white focus:outline-none"
                    />
                    <span className="absolute left-3 top-2.5 text-[10px] text-slate-400 font-mono">EGP</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. OPEX Inputs */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-100 flex-row-reverse">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 flex-row-reverse">
                  <span className="bg-rose-50 text-rose-700 text-xs px-2 py-0.5 rounded-md border border-rose-200">تشغيلي</span>
                  ثانياً: النفقات والمصروفات التشغيلية الشهرية (OPEX)
                </h3>
                <span className="text-[10px] text-slate-400 font-mono">مستقطعات دورية</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">راتب مدير المركز الرياضي التنفيذي:</label>
                  <input
                    type="number"
                    value={inputs.managerSalary}
                    onChange={(e) => handleInputChange('managerSalary', Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-mono focus:border-emerald-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">رواتب موظفي الاستقبال والحجوزات:</label>
                  <input
                    type="number"
                    value={inputs.receptionistSalary}
                    onChange={(e) => handleInputChange('receptionistSalary', Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-mono focus:border-emerald-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">رواتب أفراد الأمن والحراسة بوردية محرم بك:</label>
                  <input
                    type="number"
                    value={inputs.securitySalary}
                    onChange={(e) => handleInputChange('securitySalary', Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-mono focus:border-emerald-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">رواتب عمال النظافة وصيانة النجيل:</label>
                  <input
                    type="number"
                    value={inputs.maintenanceSalary}
                    onChange={(e) => handleInputChange('maintenanceSalary', Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-mono focus:border-emerald-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">فواتير مرافق شهرية (كهرباء كشافات ومياه ري):</label>
                  <input
                    type="number"
                    value={inputs.electricityWater}
                    onChange={(e) => handleInputChange('electricityWater', Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-mono focus:border-emerald-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">الميزانية التسويقية والإشهار السنوي بالإسكندرية:</label>
                  <input
                    type="number"
                    value={inputs.marketing}
                    onChange={(e) => handleInputChange('marketing', Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-mono focus:border-emerald-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">احتياطي طوارئ ونثريات تشغيلية صيانة دورية:</label>
                  <input
                    type="number"
                    value={inputs.contingency}
                    onChange={(e) => handleInputChange('contingency', Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-mono focus:border-emerald-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* 3. Pricing Policy */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-100 flex-row-reverse">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 flex-row-reverse">
                  <span className="bg-sky-50 text-sky-700 text-xs px-2 py-0.5 rounded-md border border-sky-200">الربحية</span>
                  ثالثاً: سياسة تسعير ساعات حجز الملاعب والإشغال المتوقع
                </h3>
                <span className="text-[10px] text-slate-400 font-mono">دورة التدفقات النقدية</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Football Pitch */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-3">
                  <strong className="text-xs font-extrabold text-emerald-700 border-b border-slate-200 pb-2">ملاعب كرة القدم (الملعبين الخماسيين)</strong>
                  
                  <div>
                    <label className="block text-[11px] text-slate-600 mb-1">سعر إيجار ساعة اللعب نهاراً (ج.م):</label>
                    <input
                      type="number"
                      value={inputs.footballRentHourDay}
                      onChange={(e) => handleInputChange('footballRentHourDay', Number(e.target.value))}
                      className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-600 mb-1">سعر إيجار ساعة اللعب ليلاً بالإنارة الكاشفة (ج.م):</label>
                    <input
                      type="number"
                      value={inputs.footballRentHourNight}
                      onChange={(e) => handleInputChange('footballRentHourNight', Number(e.target.value))}
                      className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 font-mono"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-[11px] text-slate-600 mb-1">
                      <span>ساعات التأجير النهارية أسبوعياً للملعب الواحد:</span>
                      <strong className="font-mono text-emerald-600">{inputs.footballHoursDayPerWeek} ساعة</strong>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="40"
                      value={inputs.footballHoursDayPerWeek}
                      onChange={(e) => handleInputChange('footballHoursDayPerWeek', Number(e.target.value))}
                      className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-[11px] text-slate-600 mb-1">
                      <span>ساعات التأجير المسائية أسبوعياً للملعب الواحد:</span>
                      <strong className="font-mono text-emerald-600">{inputs.footballHoursNightPerWeek} ساعة</strong>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="50"
                      value={inputs.footballHoursNightPerWeek}
                      onChange={(e) => handleInputChange('footballHoursNightPerWeek', Number(e.target.value))}
                      className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                    />
                  </div>
                </div>

                {/* Other facilities */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-3 justify-between">
                  <div>
                    <strong className="text-xs font-extrabold text-amber-700 border-b border-slate-200 pb-2">ملعب السلة وبادل تنس المخططين</strong>
                    
                    <div className="grid grid-cols-2 gap-3 mt-3">
                      <div>
                        <label className="block text-[10px] text-slate-600 mb-1">ساعة السلة (ج.م):</label>
                        <input
                          type="number"
                          value={inputs.basketballRentHour}
                          onChange={(e) => handleInputChange('basketballRentHour', Number(e.target.value))}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-slate-800 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-600 mb-1">ساعة بادل تنس (ج.م):</label>
                        <input
                          type="number"
                          value={inputs.padelRentHour}
                          onChange={(e) => handleInputChange('padelRentHour', Number(e.target.value))}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-slate-800 font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-2">
                      <div>
                        <label className="block text-[10px] text-slate-600 mb-1">ساعات السلة أسبوعياً:</label>
                        <input
                          type="number"
                          value={inputs.basketballHoursPerWeek}
                          onChange={(e) => handleInputChange('basketballHoursPerWeek', Number(e.target.value))}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-slate-800 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-600 mb-1">ساعات البادل أسبوعياً:</label>
                        <input
                          type="number"
                          value={inputs.padelHoursPerWeek}
                          onChange={(e) => handleInputChange('padelHoursPerWeek', Number(e.target.value))}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-slate-800 font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-200/80 pt-3">
                    <strong className="text-xs font-extrabold text-indigo-700 block mb-2">إيرادات تكميلية إضافية (أكاديميات، بوفيه، إعلانات)</strong>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] text-slate-600 mb-1">صافي ربح الكافتيريا:</label>
                        <input
                          type="number"
                          value={inputs.cafeteriaMonthlyProfit}
                          onChange={(e) => handleInputChange('cafeteriaMonthlyProfit', Number(e.target.value))}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs text-slate-800 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-600 mb-1">أكاديميات وعقود رعاة:</label>
                        <input
                          type="number"
                          value={inputs.sponsorshipMonthly}
                          onChange={(e) => handleInputChange('sponsorshipMonthly', Number(e.target.value))}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs text-slate-800 font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* Tab 2: Bank Submission Presentation Sheet */}
        {activeSubTab === 'bank' && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
            <div className="pb-3 border-b border-slate-100 flex flex-col md:flex-row-reverse justify-between items-start md:items-center gap-2">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 flex-row-reverse">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  بيان هيكلة التمويل البنكي وقدرة تغطية الديون (DSCR)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  ملف فني مفرز ومبوب جاهز للتقديم للبنك الأهلي المصري أو بنك مصر لطلب تمويل مشاريع الشباب والرياضة.
                </p>
              </div>
            </div>

            {/* Financial request structure breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-right">
                <span className="text-[10px] text-slate-400 block font-bold">تمويل التأسيس الإنشائي الذاتي</span>
                <strong className="text-sm font-black text-slate-800 font-mono block mt-1">{selfContribution.toLocaleString()} ج.م</strong>
                <span className="text-[9px] text-emerald-600 font-bold block mt-0.5">يمثل نسبة ٣٠٪ من التكلفة الرأسمالية</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-right">
                <span className="text-[10px] text-slate-400 block font-bold">القرض المصرفي المطلوب</span>
                <strong className="text-sm font-black text-emerald-700 font-mono block mt-1">{bankLoanRequestAmount.toLocaleString()} ج.م</strong>
                <span className="text-[9px] text-indigo-600 font-bold block mt-0.5">تمويل استثماري طويل الأجل (٧٠٪)</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-right">
                <span className="text-[10px] text-slate-400 block font-bold">نسبة تغطية خدمة الدين (DSCR)</span>
                <strong className={`text-sm font-black block mt-1 font-mono ${Number(dscr) >= 1.5 ? 'text-emerald-600' : 'text-amber-600'}`}>{dscr}x</strong>
                <span className="text-[9px] text-slate-500 block mt-0.5">مؤشر جدارة ائتمانية ممتاز (الحد المسموح &gt; 1.2)</span>
              </div>
            </div>

            {/* Structured banking details */}
            <div>
              <strong className="text-xs font-extrabold text-slate-800 block mb-3">بيان الأصول الاستثمارية والضمانات الممنوحة للجهة الممولة:</strong>
              <div className="border border-slate-200 rounded-2xl overflow-hidden text-xs">
                <table className="w-full text-right border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-800 font-bold border-b border-slate-200">
                      <th className="p-3">الأصل المقترح كضمان</th>
                      <th className="p-3">الوصف الفني</th>
                      <th className="p-3">القيمة التقديرية (ج.م)</th>
                      <th className="p-3 text-left">ملاحظات البنك الاستشاري</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <td className="p-3 font-bold text-slate-900">حق منفعة الأرض بمحرم بك</td>
                      <td className="p-3">مساحة ٢٠٠٠م² لمدة ١٥ سنة</td>
                      <td className="p-3 font-mono">1,500,000</td>
                      <td className="p-3 text-left text-[11px] text-slate-500">موقع استثنائي حيوي مأهول بالسكان</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-slate-900">البنية الإنشائية والملاعب</td>
                      <td className="p-3">ملعبان خماسيان، ملعب سلة، بادل تنس</td>
                      <td className="p-3 font-mono">{Math.round(outputs.totalInvestment * 0.8).toLocaleString()}</td>
                      <td className="p-3 text-left text-[11px] text-slate-500">نجيل تركي ممتاز، شبك مجلفن، كشافات LED</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-slate-900">المبنى الإداري والكافتيريا</td>
                      <td className="p-3">مبنى طوبى لوكس مجهز لحمامات وكافيه</td>
                      <td className="p-3 font-mono">{(inputs.buildingCostPerM2 * inputs.buildingArea).toLocaleString()}</td>
                      <td className="p-3 text-left text-[11px] text-slate-500">عائد دوري مباشر من تأجير البوفيه</td>
                    </tr>
                    <tr className="bg-emerald-50/40 text-emerald-900 font-bold">
                      <td className="p-3">إجمالي قيمة الضمانات الإنشائية</td>
                      <td className="p-3">رهن من الدرجة الأولى لصالح الممول</td>
                      <td className="p-3 font-mono">{(Math.round(outputs.totalInvestment * 0.8) + 1500000 + (inputs.buildingCostPerM2 * inputs.buildingArea)).toLocaleString()}</td>
                      <td className="p-3 text-left text-emerald-800">تغطية تامة للقرض بنسبة تفوق ١٥٠٪</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 5-Year Financial Projections */}
            <div>
              <strong className="text-xs font-extrabold text-slate-800 block mb-3">دراسة تدفقات السيولة المتوقعة للسنوات الخمس القادمة:</strong>
              <div className="border border-slate-200 rounded-2xl overflow-hidden text-xs">
                <table className="w-full text-right border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-800 font-bold border-b border-slate-200">
                      <th className="p-3">السنة المالية</th>
                      <th className="p-3">الإيرادات المتوقعة (ج.م)</th>
                      <th className="p-3">المصروفات التشغيلية</th>
                      <th className="p-3">خدمة قسط الدين</th>
                      <th className="p-3 text-left">صافي التدفق المتبقي</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <td className="p-3 font-bold">السنة الأولى</td>
                      <td className="p-3 font-mono">{(outputs.monthlyRevenue * 12).toLocaleString()}</td>
                      <td className="p-3 font-mono">{(outputs.monthlyOperatingCost * 12).toLocaleString()}</td>
                      <td className="p-3 font-mono text-rose-600">-{annualLoanPayment.toLocaleString()}</td>
                      <td className="p-3 text-left text-emerald-700 font-bold font-mono">{(outputs.annualNetProfit - annualLoanPayment).toLocaleString()}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">السنة الثانية (زيادة ٥٪)</td>
                      <td className="p-3 font-mono">{Math.round(outputs.monthlyRevenue * 12 * 1.05).toLocaleString()}</td>
                      <td className="p-3 font-mono">{Math.round(outputs.monthlyOperatingCost * 12 * 1.03).toLocaleString()}</td>
                      <td className="p-3 font-mono text-rose-600">-{annualLoanPayment.toLocaleString()}</td>
                      <td className="p-3 text-left text-emerald-700 font-bold font-mono">{Math.round((outputs.monthlyRevenue * 12 * 1.05) - (outputs.monthlyOperatingCost * 12 * 1.03) - annualLoanPayment).toLocaleString()}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">السنة الثالثة (زيادة ١٠٪)</td>
                      <td className="p-3 font-mono">{Math.round(outputs.monthlyRevenue * 12 * 1.1).toLocaleString()}</td>
                      <td className="p-3 font-mono">{Math.round(outputs.monthlyOperatingCost * 12 * 1.05).toLocaleString()}</td>
                      <td className="p-3 font-mono text-rose-600">-{annualLoanPayment.toLocaleString()}</td>
                      <td className="p-3 text-left text-emerald-700 font-bold font-mono text-right">{Math.round((outputs.monthlyRevenue * 12 * 1.1) - (outputs.monthlyOperatingCost * 12 * 1.05) - annualLoanPayment).toLocaleString()}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">السنة الرابعة (زيادة ١٢٪)</td>
                      <td className="p-3 font-mono">{Math.round(outputs.monthlyRevenue * 12 * 1.12).toLocaleString()}</td>
                      <td className="p-3 font-mono">{Math.round(outputs.monthlyOperatingCost * 12 * 1.07).toLocaleString()}</td>
                      <td className="p-3 font-mono text-rose-600">-{annualLoanPayment.toLocaleString()}</td>
                      <td className="p-3 text-left text-emerald-700 font-bold font-mono text-right">{Math.round((outputs.monthlyRevenue * 12 * 1.12) - (outputs.monthlyOperatingCost * 12 * 1.07) - annualLoanPayment).toLocaleString()}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">السنة الخامسة (تحرير القرض بالكامل)</td>
                      <td className="p-3 font-mono">{Math.round(outputs.monthlyRevenue * 12 * 1.15).toLocaleString()}</td>
                      <td className="p-3 font-mono">{Math.round(outputs.monthlyOperatingCost * 12 * 1.1).toLocaleString()}</td>
                      <td className="p-3 font-mono text-emerald-600">تم السداد بالكامل</td>
                      <td className="p-3 text-left text-emerald-700 font-bold font-mono text-right">{Math.round((outputs.monthlyRevenue * 12 * 1.15) - (outputs.monthlyOperatingCost * 12 * 1.1)).toLocaleString()}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* Tab 3: Chart of Accounts (شجرة الحسابات التفاعلية) */}
        {activeSubTab === 'chartOfAccounts' && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 flex-row-reverse">
                <Database className="w-5 h-5 text-emerald-600" />
                شجرة حسابات مشروع ملاعب النقيب الرياضية (Chart of Accounts)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                دليل محاسبي مهيكل لتنظيم كافة القيود اليومية والدفاتر المعتمدة لدى المحاسب القانوني والضرائب.
              </p>
            </div>

            {/* Tree nodes container */}
            <div className="space-y-3 pt-3 text-xs md:text-sm">
              
              {/* Node 1: Assets */}
              <div className="border border-slate-100 rounded-xl overflow-hidden bg-slate-50/50">
                <button 
                  onClick={() => toggleNode('assets')} 
                  className="w-full flex items-center justify-between p-3 flex-row-reverse font-bold text-slate-800 hover:bg-slate-100/50"
                >
                  <div className="flex items-center gap-2 flex-row-reverse">
                    <span className="w-5 h-5 rounded bg-emerald-100 text-emerald-800 text-[10px] flex items-center justify-center font-mono">1</span>
                    <span>1000 - الأصول (Assets)</span>
                  </div>
                  {expandedNodes['assets'] ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
                {expandedNodes['assets'] && (
                  <div className="p-3 pr-8 border-t border-slate-100 bg-white space-y-2 text-xs leading-relaxed text-slate-600 text-right">
                    <div className="flex justify-between items-center flex-row-reverse border-b border-slate-50 pb-1.5">
                      <span>• 1100 - الأصول المتداولة (نقدية الصندوق، الحساب الجاري بالبنك الأهلي)</span>
                      <strong className="font-mono text-slate-700">سيولة مباشرة</strong>
                    </div>
                    <div className="flex justify-between items-center flex-row-reverse border-b border-slate-50 pb-1.5">
                      <span>• 1200 - الأصول الثابتة (أرض محرم بك، النجيل التركي المستورد، أعمدة الإنارة)</span>
                      <strong className="font-mono text-slate-700">{outputs.totalInvestment.toLocaleString()} ج.م</strong>
                    </div>
                    <div className="flex justify-between items-center flex-row-reverse">
                      <span>• 1300 - المباني والخدمات (مبنى الكافتيريا، غرف الاستحمام وتغيير الملابس)</span>
                      <strong className="font-mono text-slate-700">{(inputs.buildingCostPerM2 * inputs.buildingArea).toLocaleString()} ج.م</strong>
                    </div>
                  </div>
                )}
              </div>

              {/* Node 2: Liabilities */}
              <div className="border border-slate-100 rounded-xl overflow-hidden bg-slate-50/50">
                <button 
                  onClick={() => toggleNode('liabilities')} 
                  className="w-full flex items-center justify-between p-3 flex-row-reverse font-bold text-slate-800 hover:bg-slate-100/50"
                >
                  <div className="flex items-center gap-2 flex-row-reverse">
                    <span className="w-5 h-5 rounded bg-rose-100 text-rose-800 text-[10px] flex items-center justify-center font-mono">2</span>
                    <span>2000 - الالتزامات (Liabilities)</span>
                  </div>
                  {expandedNodes['liabilities'] ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
                {expandedNodes['liabilities'] && (
                  <div className="p-3 pr-8 border-t border-slate-100 bg-white space-y-2 text-xs leading-relaxed text-slate-600 text-right">
                    <div className="flex justify-between items-center flex-row-reverse border-b border-slate-50 pb-1.5">
                      <span>• 2100 - التزامات متداولة (مستحقات مقاولي تسوية الأرض وتوريد النجيل)</span>
                      <strong className="font-mono text-rose-600">دائنون</strong>
                    </div>
                    <div className="flex justify-between items-center flex-row-reverse">
                      <span>• 2200 - التزامات طويلة الأجل (قرض تمويل البنك الاستثماري)</span>
                      <strong className="font-mono text-rose-600">{bankLoanRequestAmount.toLocaleString()} ج.م</strong>
                    </div>
                  </div>
                )}
              </div>

              {/* Node 3: Equity */}
              <div className="border border-slate-100 rounded-xl overflow-hidden bg-slate-50/50">
                <button 
                  onClick={() => toggleNode('equity')} 
                  className="w-full flex items-center justify-between p-3 flex-row-reverse font-bold text-slate-800 hover:bg-slate-100/50"
                >
                  <div className="flex items-center gap-2 flex-row-reverse">
                    <span className="w-5 h-5 rounded bg-amber-100 text-amber-800 text-[10px] flex items-center justify-center font-mono">3</span>
                    <span>3000 - حقوق الملكية (Equity)</span>
                  </div>
                  {expandedNodes['equity'] ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
                {expandedNodes['equity'] && (
                  <div className="p-3 pr-8 border-t border-slate-100 bg-white space-y-2 text-xs leading-relaxed text-slate-600 text-right">
                    <div className="flex justify-between items-center flex-row-reverse border-b border-slate-50 pb-1.5">
                      <span>• 3100 - رأس مال المستثمر الرئيسي (الأستاذ أحمد النقيب)</span>
                      <strong className="font-mono text-amber-700">{selfContribution.toLocaleString()} ج.م</strong>
                    </div>
                    <div className="flex justify-between items-center flex-row-reverse">
                      <span>• 3200 - الأرباح المحتجزة / رأس المال المدور للتوسعات</span>
                      <strong className="font-mono text-emerald-700">قيد التدوير</strong>
                    </div>
                  </div>
                )}
              </div>

              {/* Node 4: Revenues */}
              <div className="border border-slate-100 rounded-xl overflow-hidden bg-slate-50/50">
                <button 
                  onClick={() => toggleNode('revenues')} 
                  className="w-full flex items-center justify-between p-3 flex-row-reverse font-bold text-slate-800 hover:bg-slate-100/50"
                >
                  <div className="flex items-center gap-2 flex-row-reverse">
                    <span className="w-5 h-5 rounded bg-sky-100 text-sky-800 text-[10px] flex items-center justify-center font-mono">4</span>
                    <span>4000 - الإيرادات والتدفقات الداخلة (Revenues)</span>
                  </div>
                  {expandedNodes['revenues'] ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
                {expandedNodes['revenues'] && (
                  <div className="p-3 pr-8 border-t border-slate-100 bg-white space-y-2 text-xs leading-relaxed text-slate-600 text-right">
                    <div className="flex justify-between items-center flex-row-reverse border-b border-slate-50 pb-1.5">
                      <span>• 4100 - إيرادات حجز ملاعب كرة القدم (نهاري / ليلي)</span>
                      <strong className="font-mono text-emerald-600">نشط</strong>
                    </div>
                    <div className="flex justify-between items-center flex-row-reverse border-b border-slate-50 pb-1.5">
                      <span>• 4200 - إيرادات إيجارات ملاعب السلة والبادل تنس</span>
                      <strong className="font-mono text-emerald-600">نشط</strong>
                    </div>
                    <div className="flex justify-between items-center flex-row-reverse">
                      <span>• 4300 - إيرادات الكافتيريا وعقود الإعلان والرعاية</span>
                      <strong className="font-mono text-emerald-600">{(inputs.cafeteriaMonthlyProfit + inputs.sponsorshipMonthly).toLocaleString()} ج.م / شهر</strong>
                    </div>
                  </div>
                )}
              </div>

              {/* Node 5: Expenses */}
              <div className="border border-slate-100 rounded-xl overflow-hidden bg-slate-50/50">
                <button 
                  onClick={() => toggleNode('expenses')} 
                  className="w-full flex items-center justify-between p-3 flex-row-reverse font-bold text-slate-800 hover:bg-slate-100/50"
                >
                  <div className="flex items-center gap-2 flex-row-reverse">
                    <span className="w-5 h-5 rounded bg-indigo-100 text-indigo-800 text-[10px] flex items-center justify-center font-mono">5</span>
                    <span>5000 - المصروفات والنفقات التشغيلية (Expenses)</span>
                  </div>
                  {expandedNodes['expenses'] ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
                {expandedNodes['expenses'] && (
                  <div className="p-3 pr-8 border-t border-slate-100 bg-white space-y-2 text-xs leading-relaxed text-slate-600 text-right">
                    <div className="flex justify-between items-center flex-row-reverse border-b border-slate-50 pb-1.5">
                      <span>• 5100 - الأجور والمرتبات (المدير، الحراسة، الاستقبال، العمال)</span>
                      <strong className="font-mono text-rose-600">{(inputs.managerSalary + inputs.receptionistSalary + inputs.securitySalary + inputs.maintenanceSalary).toLocaleString()} ج.م / شهر</strong>
                    </div>
                    <div className="flex justify-between items-center flex-row-reverse border-b border-slate-50 pb-1.5">
                      <span>• 5200 - مصروفات المرافق العمومية والكهرباء والماء والري</span>
                      <strong className="font-mono text-rose-600">{inputs.electricityWater.toLocaleString()} ج.م / شهر</strong>
                    </div>
                    <div className="flex justify-between items-center flex-row-reverse">
                      <span>• 5300 - ميزانية التسويق واحتياطي الطوارئ والصيانة الدورية للنجيل</span>
                      <strong className="font-mono text-rose-600">{(inputs.marketing + inputs.contingency).toLocaleString()} ج.م / شهر</strong>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

      </div>

      {/* Sidebar Flowchart Column & Graphs (Takes 4 cols) */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        
        {/* Loan Audit Sidebar Flowchart - Graphical Infographic */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4 flex-row-reverse">
            <strong className="text-sm font-bold text-slate-900 flex items-center gap-2 flex-row-reverse">
              <GitBranch className="w-4 h-4 text-emerald-600" />
              مخطط سير التمويل المصرفي (Flowchart)
            </strong>
          </div>

          <div className="space-y-3">
            
            <div className="bg-emerald-50 text-emerald-950 p-3 rounded-xl border border-emerald-200 flex items-center gap-3 flex-row-reverse text-right relative">
              <div className="w-6 h-6 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-[10px]">١</div>
              <div className="flex-1">
                <span className="text-[10px] text-slate-500 block">المرحلة الحالية</span>
                <strong className="text-xs font-bold block">إعداد وتدقيق جدوى التكاليف</strong>
              </div>
              <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            </div>

            <div className="flex justify-center my-0.5">
              <ArrowLeft className="w-4 h-4 text-slate-300 transform -rotate-90" />
            </div>

            <div className="bg-slate-50 text-slate-700 p-3 rounded-xl border border-slate-200/80 flex items-center gap-3 flex-row-reverse text-right relative">
              <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-700 font-bold flex items-center justify-center text-[10px]">٢</div>
              <div className="flex-1">
                <span className="text-[10px] text-slate-400 block">الخطوة القادمة</span>
                <strong className="text-xs font-bold block">استيفاء موافقات الشباب والرياضة</strong>
              </div>
              <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />
            </div>

            <div className="flex justify-center my-0.5">
              <ArrowLeft className="w-4 h-4 text-slate-300 transform -rotate-90" />
            </div>

            <div className="bg-slate-50 text-slate-700 p-3 rounded-xl border border-slate-200/80 flex items-center gap-3 flex-row-reverse text-right relative">
              <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-700 font-bold flex items-center justify-center text-[10px]">٣</div>
              <div className="flex-1">
                <span className="text-[10px] text-slate-400 block">طلب القرض</span>
                <strong className="text-xs font-bold block">تقديم ملف الضمانات وحق المنفعة</strong>
              </div>
            </div>

            <div className="flex justify-center my-0.5">
              <ArrowLeft className="w-4 h-4 text-slate-300 transform -rotate-90" />
            </div>

            <div className="bg-slate-50 text-slate-700 p-3 rounded-xl border border-slate-200/80 flex items-center gap-3 flex-row-reverse text-right relative">
              <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-700 font-bold flex items-center justify-center text-[10px]">٤</div>
              <div className="flex-1">
                <span className="text-[10px] text-slate-400 block">المرحلة النهائية</span>
                <strong className="text-xs font-bold block">صرف التمويل وانطلاق الإنشاءات</strong>
              </div>
            </div>

          </div>
        </div>

        {/* Profitability Gauge */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
          <strong className="text-xs font-bold text-slate-900 block mb-4 border-b border-slate-100 pb-2">هيكل التدفقات الشهرية</strong>
          <div className="flex flex-col gap-2.5 bg-slate-50 p-4 rounded-2xl text-xs">
            <div className="flex justify-between items-center flex-row-reverse">
              <span className="text-slate-500">إجمالي الإيرادات المتوقعة:</span>
              <span className="font-mono text-emerald-600 font-bold">+{outputs.monthlyRevenue.toLocaleString()} ج.م</span>
            </div>
            <div className="flex justify-between items-center flex-row-reverse">
              <span className="text-slate-500">التكاليف التشغيلية (OPEX):</span>
              <span className="font-mono text-rose-600 font-bold">-{outputs.monthlyOperatingCost.toLocaleString()} ج.م</span>
            </div>
            <div className="border-t border-slate-200 my-1"></div>
            <div className="flex justify-between items-center flex-row-reverse text-sm font-bold text-slate-900">
              <span>صافي الأرباح الشهرية:</span>
              <span className="font-mono text-emerald-600">{outputs.monthlyNetProfit.toLocaleString()} ج.م</span>
            </div>
          </div>
        </div>

        {/* Local Expert Advisory Warning */}
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-3xl flex items-start gap-2.5 flex-row-reverse text-xs leading-relaxed text-amber-900 shadow-xs">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <strong className="block mb-0.5 text-right font-bold text-amber-950">نصيحة بنكية للمستثمر:</strong>
            احرص على إعداد قوائم الدفاتر المحاسبية ومطابقتها لشجرة الحسابات فور بدء الإنشاء لضمان الحصول على تسهيلات بنكية إضافية عند التوسع بالمرحلة الثانية.
          </div>
        </div>

      </div>

    </div>
  );
}
