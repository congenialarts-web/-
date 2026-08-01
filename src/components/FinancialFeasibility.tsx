import React, { useState } from 'react';
import { FinancialMetrics } from '../types';
import { 
  Calculator, 
  Wallet, 
  Percent, 
  DollarSign, 
  Calendar,
  FileSpreadsheet,
  TrendingUp,
  BarChart3,
  Layers,
  ArrowUpRight,
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Table,
  Filter,
  CheckCircle2,
  Sparkles,
  Sliders,
  Building2,
  Coins,
  Landmark,
  Users,
  Handshake,
  Award,
  ShieldCheck,
  Zap,
  PieChart,
  Activity,
  Gauge,
  FileText,
  Clock,
  ChevronRight,
  Target
} from 'lucide-react';
import {
  ResponsiveContainer,
  ComposedChart,
  AreaChart,
  Area,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine
} from 'recharts';

interface FinancialFeasibilityProps {
  initialFieldsCost: number;
  initialCafeteriaCost: number;
  initialBuildingsCost: number;
  initialParkingCost: number;
}

export const FinancialFeasibility: React.FC<FinancialFeasibilityProps> = ({
  initialFieldsCost,
  initialCafeteriaCost,
  initialBuildingsCost,
  initialParkingCost
}) => {
  // Main View Section Tab Switcher inside FinancialFeasibility
  const [activeSubTab, setActiveSubTab] = useState<'simulator' | 'occupancy' | 'portfolios' | 'debt'>('simulator');

  // Financial metrics defaults
  const [metrics, setMetrics] = useState<FinancialMetrics>({
    hourlyRate: 200,             // EGP per hour per field
    dailyOccupancyHours: 8,      // average hours rented per field per day
    academyMonthlyRevenue: 25000, // EGP monthly from academy rental
    cafeteriaDailyProfit: 850,   // Net daily profit from cafeteria
    staffCount: 4,               // Manager, 2 cafeteria staff, guard/cleaner
    avgStaffSalary: 7500,        // average salary in EGP
    electricityCost: 8000,       // monthly EGP
    waterCost: 2000,             // monthly EGP
    maintenanceMonthly: 5000     // periodic turf & gear maintenance EGP
  });

  // Chart view filters: 36 Months, Year 1, Year 2, Year 3
  const [timeframe, setTimeframe] = useState<'36m' | 'y1' | 'y2' | 'y3'>('36m');
  const [chartType, setChartType] = useState<'composed' | 'cumulative'>('composed');

  // Selected portfolio for viewing marketing program & pitch deck
  const [selectedPortfolioId, setSelectedPortfolioId] = useState<'bank' | 'major' | 'retail' | 'realestate' | 'all'>('retail');

  // -------------------------------------------------------------
  // SUB-MODULE 1: Occupancy Rate Cash Flow Estimation State
  // -------------------------------------------------------------
  const [occupancyRate, setOccupancyRate] = useState<number>(70); // Default 70% occupancy
  const [peakRate, setPeakRate] = useState<number>(250); // EGP/hr during peak (5 PM - 11 PM)
  const [offPeakRate, setOffPeakRate] = useState<number>(180); // EGP/hr during off-peak (8 AM - 5 PM)

  // Occupancy calculations
  const totalAvailableHoursPerDay = 30; // 2 pitches * 15 operational hours (8 AM - 11 PM)
  const totalOccupiedHoursPerDay = (totalAvailableHoursPerDay * occupancyRate) / 100;
  
  // Hours breakdown: ~60% peak, ~40% off-peak
  const occupiedPeakHours = Math.min(12, totalOccupiedHoursPerDay * 0.6);
  const occupiedOffPeakHours = totalOccupiedHoursPerDay - occupiedPeakHours;

  const monthlyPitchIncomeFromOccupancy = Math.round((occupiedPeakHours * peakRate + occupiedOffPeakHours * offPeakRate) * 30);
  const dailyCafeteriaFromOccupancy = Math.round(400 + (occupancyRate / 100) * 1200);
  const monthlyCafeteriaFromOccupancy = dailyCafeteriaFromOccupancy * 30;

  const totalMonthlyRevenueOccupancy = monthlyPitchIncomeFromOccupancy + metrics.academyMonthlyRevenue + monthlyCafeteriaFromOccupancy;
  const totalWages = metrics.staffCount * metrics.avgStaffSalary;
  const totalUtilities = metrics.electricityCost + metrics.waterCost;
  const monthlyOperatingExpenses = totalWages + totalUtilities + metrics.maintenanceMonthly;
  const monthlyDebtService = 90000; // Banque Misr monthly loan installment
  const totalMonthlyOutflowOccupancy = monthlyOperatingExpenses + monthlyDebtService;

  const netMonthlyCashFlowOccupancy = totalMonthlyRevenueOccupancy - totalMonthlyOutflowOccupancy;
  const annualNetCashFlowOccupancy = netMonthlyCashFlowOccupancy * 12;

  // Calculate Break-Even Occupancy %
  const pitchIncome100 = (12 * peakRate + 18 * offPeakRate) * 30;
  const cafeteriaVariable100 = 1200 * 30;
  const variableRevPerPercent = (pitchIncome100 + cafeteriaVariable100) / 100;
  const fixedRev = metrics.academyMonthlyRevenue + (400 * 30);
  const neededFromVariable = Math.max(0, totalMonthlyOutflowOccupancy - fixedRev);
  const breakEvenOccupancyRate = Math.min(100, Math.max(0, Math.round(neededFromVariable / variableRevPerPercent)));

  // Occupancy sensitivity matrix tiers
  const occupancySensitivityTiers = [30, 50, 70, 85, 100].map(occ => {
    const occTotalHrs = (totalAvailableHoursPerDay * occ) / 100;
    const occPeak = Math.min(12, occTotalHrs * 0.6);
    const occOffPeak = occTotalHrs - occPeak;
    const pitchRev = Math.round((occPeak * peakRate + occOffPeak * offPeakRate) * 30);
    const cafRev = Math.round((400 + (occ / 100) * 1200) * 30);
    const totRev = pitchRev + metrics.academyMonthlyRevenue + cafRev;
    const netCash = totRev - totalMonthlyOutflowOccupancy;
    const isBreakEven = occ >= breakEvenOccupancyRate;
    return {
      occ,
      occTotalHrs: occTotalHrs.toFixed(1),
      pitchRev,
      cafRev,
      totRev,
      netCash,
      annualCash: netCash * 12,
      isBreakEven
    };
  });

  const handleSliderChange = (key: keyof FinancialMetrics, value: number) => {
    setMetrics(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // Fixed equipment & startup costs
  const equipmentFurnitureCost = 180000; // Chairs, tables, espresso machine, CCTV, server, video room
  const landscapingFenceCost = 120000;    // Gate, paths, interlock, palm trees, outer fence

  // Dynamic Total Capital Investment (رأس المال التأسيسي)
  const totalCapitalInvestment = 
    initialFieldsCost + 
    initialCafeteriaCost + 
    initialBuildingsCost + 
    initialParkingCost + 
    equipmentFurnitureCost + 
    landscapingFenceCost;

  // Monthly Calculations
  const monthlyRentalRevenue = 2 * metrics.dailyOccupancyHours * metrics.hourlyRate * 30;
  const monthlyCafeteriaProfit = metrics.cafeteriaDailyProfit * 30;
  const totalMonthlyRevenue = monthlyRentalRevenue + metrics.academyMonthlyRevenue + monthlyCafeteriaProfit;

  // Operating Expenses
  const totalExpenses = totalWages + totalUtilities + metrics.maintenanceMonthly;

  // Net Profit
  const netMonthlyProfit = totalMonthlyRevenue - totalExpenses;
  const netAnnualProfit = netMonthlyProfit * 12;

  // Key performance indicators
  const roiPercent = totalCapitalInvestment > 0 ? (netAnnualProfit / totalCapitalInvestment) * 100 : 0;
  const paybackPeriodMonths = netMonthlyProfit > 0 ? totalCapitalInvestment / netMonthlyProfit : 999;
  const paybackPeriodYears = paybackPeriodMonths / 12;

  // Table search, filter and sort states
  const [tableSearch, setTableSearch] = useState<string>('');
  const [tableCategory, setTableCategory] = useState<'all' | 'revenue' | 'expense'>('all');
  const [sortColumn, setSortColumn] = useState<'name' | 'categoryLabel' | 'monthly' | 'annual' | 'share' | 'roi'>('roi');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const [yearSortCol, setYearSortCol] = useState<'year' | 'revenue' | 'expenses' | 'loanPayment' | 'netProfit' | 'roi' | 'cumulativeRoi'>('year');
  const [yearSortOrder, setYearSortOrder] = useState<'asc' | 'desc'>('asc');

  // Dynamic breakdown items calculation
  const breakdownItems = [
    {
      id: 'rev-1',
      name: 'تأجير الملاعب الخماسية (ملعب 1 و 2)',
      category: 'revenue',
      categoryLabel: 'إيرادات الملاعب',
      monthly: monthlyRentalRevenue,
      annual: monthlyRentalRevenue * 12,
      share: totalMonthlyRevenue > 0 ? (monthlyRentalRevenue / totalMonthlyRevenue) * 100 : 0,
      roi: totalCapitalInvestment > 0 ? ((monthlyRentalRevenue * 12) / totalCapitalInvestment) * 100 : 0,
      notes: 'إشغال متوسط 8 ساعات/يومياً للملعبين'
    },
    {
      id: 'rev-2',
      name: 'اشتراكات وإيجار أكاديميات كرة القدم',
      category: 'revenue',
      categoryLabel: 'إيرادات الأكاديميات',
      monthly: metrics.academyMonthlyRevenue,
      annual: metrics.academyMonthlyRevenue * 12,
      share: totalMonthlyRevenue > 0 ? (metrics.academyMonthlyRevenue / totalMonthlyRevenue) * 100 : 0,
      roi: totalCapitalInvestment > 0 ? ((metrics.academyMonthlyRevenue * 12) / totalCapitalInvestment) * 100 : 0,
      notes: 'عقود تدريب ناشئين بمدربين معتمدين'
    },
    {
      id: 'rev-3',
      name: 'أرباح مبيعات الكافيتريا والصالة الخدمية',
      category: 'revenue',
      categoryLabel: 'خدمات وكافيتريا',
      monthly: monthlyCafeteriaProfit,
      annual: monthlyCafeteriaProfit * 12,
      share: totalMonthlyRevenue > 0 ? (monthlyCafeteriaProfit / totalMonthlyRevenue) * 100 : 0,
      roi: totalCapitalInvestment > 0 ? ((monthlyCafeteriaProfit * 12) / totalCapitalInvestment) * 100 : 0,
      notes: 'مشروبات ومأكولات سريعة ومستلزمات رياضية'
    },
    {
      id: 'exp-1',
      name: 'أجور ورواتب الطاقم العامل والتنفيذي',
      category: 'expense',
      categoryLabel: 'أجور وإدارة',
      monthly: totalWages,
      annual: totalWages * 12,
      share: totalExpenses > 0 ? (totalWages / totalExpenses) * 100 : 0,
      roi: totalCapitalInvestment > 0 ? -((totalWages * 12) / totalCapitalInvestment) * 100 : 0,
      notes: `طاقم من ${metrics.staffCount} موظفين وإداريين وعمال صيانة`
    },
    {
      id: 'exp-2',
      name: 'فواتير المرافق العامة (كهرباء ومياه)',
      category: 'expense',
      categoryLabel: 'مرافق وتشغيل',
      monthly: totalUtilities,
      annual: totalUtilities * 12,
      share: totalExpenses > 0 ? (totalUtilities / totalExpenses) * 100 : 0,
      roi: totalCapitalInvestment > 0 ? -((totalUtilities * 12) / totalCapitalInvestment) * 100 : 0,
      notes: 'كشافات LED للملاعب واستهلاك المياه'
    },
    {
      id: 'exp-3',
      name: 'مخصص صيانة النجيلة والأجهزة الدورية',
      category: 'expense',
      categoryLabel: 'صيانة وتطوير',
      monthly: metrics.maintenanceMonthly,
      annual: metrics.maintenanceMonthly * 12,
      share: totalExpenses > 0 ? (metrics.maintenanceMonthly / totalExpenses) * 100 : 0,
      roi: totalCapitalInvestment > 0 ? -((metrics.maintenanceMonthly * 12) / totalCapitalInvestment) * 100 : 0,
      notes: 'صيانة النجيلة والمعدات وشباك الملاعب'
    }
  ];

  // Filter & Sort breakdown items
  const filteredBreakdownItems = breakdownItems
    .filter((item) => {
      const matchesCategory = tableCategory === 'all' || item.category === tableCategory;
      const matchesSearch = 
        item.name.toLowerCase().includes(tableSearch.toLowerCase()) || 
        item.categoryLabel.toLowerCase().includes(tableSearch.toLowerCase()) ||
        item.notes.toLowerCase().includes(tableSearch.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      let aVal: any = a[sortColumn];
      let bVal: any = b[sortColumn];
      if (typeof aVal === 'string') {
        return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
    });

  const handleSort = (col: 'name' | 'categoryLabel' | 'monthly' | 'annual' | 'share' | 'roi') => {
    if (sortColumn === col) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortColumn(col);
      setSortOrder('desc');
    }
  };

  // Multi-year financial comparison data
  const y1Rev = totalMonthlyRevenue * 12 * 0.88;
  const y1Exp = totalExpenses * 12;
  const y1Loan = 90000 * 6; // 6 months grace
  const y1Net = y1Rev - y1Exp - y1Loan;
  const y1Roi = totalCapitalInvestment > 0 ? (y1Net / totalCapitalInvestment) * 100 : 0;

  const y2Rev = totalMonthlyRevenue * 12 * 1.12;
  const y2Exp = totalExpenses * 12 * 1.05;
  const y2Loan = 90000 * 12;
  const y2Net = y2Rev - y2Exp - y2Loan;
  const y2Roi = totalCapitalInvestment > 0 ? (y2Net / totalCapitalInvestment) * 100 : 0;

  const y3Rev = totalMonthlyRevenue * 12 * 1.28;
  const y3Exp = totalExpenses * 12 * 1.10;
  const y3Loan = 90000 * 12;
  const y3Net = y3Rev - y3Exp - y3Loan;
  const y3Roi = totalCapitalInvestment > 0 ? (y3Net / totalCapitalInvestment) * 100 : 0;

  const multiYearRows = [
    {
      year: 1,
      yearLabel: 'السنة الأولى (التأسيس والتشغيل الأولي)',
      revenue: Math.round(y1Rev),
      expenses: Math.round(y1Exp),
      loanPayment: y1Loan,
      netProfit: Math.round(y1Net),
      roi: y1Roi,
      cumulativeRoi: y1Roi,
      status: 'فترة سماح 6 أشهر - تدفق مستقر'
    },
    {
      year: 2,
      yearLabel: 'السنة الثانية (النمو والتوسع المالي)',
      revenue: Math.round(y2Rev),
      expenses: Math.round(y2Exp),
      loanPayment: y2Loan,
      netProfit: Math.round(y2Net),
      roi: y2Roi,
      cumulativeRoi: y1Roi + y2Roi,
      status: 'سداد كامل أقساط القرض + نمو 12%'
    },
    {
      year: 3,
      yearLabel: 'السنة الثالثة (الاستقرار وتدفق الأرباح)',
      revenue: Math.round(y3Rev),
      expenses: Math.round(y3Exp),
      loanPayment: y3Loan,
      netProfit: Math.round(y3Net),
      roi: y3Roi,
      cumulativeRoi: y1Roi + y2Roi + y3Roi,
      status: 'فائض نقدي متصاعد + أرباح مضاعفة'
    }
  ];

  const sortedMultiYearRows = [...multiYearRows].sort((a, b) => {
    let aVal = a[yearSortCol];
    let bVal = b[yearSortCol];
    return yearSortOrder === 'asc' ? aVal - bVal : bVal - aVal;
  });

  const handleYearSort = (col: 'year' | 'revenue' | 'expenses' | 'loanPayment' | 'netProfit' | 'roi' | 'cumulativeRoi') => {
    if (yearSortCol === col) {
      setYearSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setYearSortCol(col);
      setYearSortOrder('desc');
    }
  };

  // Generate 36 Months Projection Data dynamically
  const monthlyLoanPayment = 90000; // Banque Misr monthly installment

  const projectionData36Months = Array.from({ length: 36 }, (_, idx) => {
    const month = idx + 1;
    const year = Math.ceil(month / 12);
    
    // Ramping factor for first 6 months (starting at 70% up to 100%)
    const rampUpFactor = month <= 6 ? 0.65 + (month * 0.0583) : 1.0;
    
    // Organic growth rates year-over-year
    const yoyGrowth = year === 1 ? 1.0 : year === 2 ? 1.08 : 1.18;
    
    // Monthly Revenue
    const revenue = Math.round(totalMonthlyRevenue * rampUpFactor * yoyGrowth);
    
    // Inflation factor on operating expenses
    const expInflation = year === 1 ? 1.0 : year === 2 ? 1.05 : 1.10;
    const operatingExpenses = Math.round(totalExpenses * expInflation);
    
    // Loan repayment (starts Month 7 after 6 months grace period)
    const loanPayment = month > 6 ? monthlyLoanPayment : 0;
    
    // Total Outflow (Operating + Loan)
    const totalExpensesWithLoan = operatingExpenses + loanPayment;
    
    // Net profit after loan
    const netProfit = revenue - totalExpensesWithLoan;

    return {
      month,
      monthLabel: `ش${month}`,
      fullLabel: `الشهر ${month} (السنة ${year})`,
      year,
      revenue,
      operatingExpenses,
      loanPayment,
      totalExpensesWithLoan,
      netProfit,
    };
  });

  // Calculate cumulative cash flow over 36 months starting from initial investment
  let runningCash = -totalCapitalInvestment;
  const full36MonthsData = projectionData36Months.map((item) => {
    runningCash += item.netProfit;
    return {
      ...item,
      cumulativeCashFlow: Math.round(runningCash),
    };
  });

  // Filter 36M data based on selected timeframe
  const filtered36Data = full36MonthsData.filter((d) => {
    if (timeframe === 'y1') return d.year === 1;
    if (timeframe === 'y2') return d.year === 2;
    if (timeframe === 'y3') return d.year === 3;
    return true; // '36m'
  });

  // Custom Recharts Tooltip
  const CustomRechartsTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-zinc-950/95 border border-zinc-800 p-3.5 rounded-2xl shadow-2xl text-right text-white space-y-2 text-xs font-sans min-w-[210px]" dir="rtl">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-1.5">
            <span className="font-black text-emerald-400">{data.fullLabel}</span>
            <span className="text-[10px] text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded-full border border-zinc-800">
              توقعات الميزانية
            </span>
          </div>
          <div className="space-y-1.5 font-mono pt-1 text-[11px]">
            <div className="flex justify-between items-center gap-4">
              <span className="text-emerald-400 font-bold">{data.revenue?.toLocaleString()} ج.م</span>
              <span className="text-zinc-400 text-[10px]">الإيرادات الإجمالية:</span>
            </div>
            <div className="flex justify-between items-center gap-4">
              <span className="text-rose-400 font-bold">{data.operatingExpenses?.toLocaleString()} ج.م</span>
              <span className="text-zinc-400 text-[10px]">المصروفات التشغيلية:</span>
            </div>
            {data.loanPayment > 0 && (
              <div className="flex justify-between items-center gap-4">
                <span className="text-amber-400 font-bold">{data.loanPayment?.toLocaleString()} ج.م</span>
                <span className="text-zinc-400 text-[10px]">قسط قرض بنك مصر:</span>
              </div>
            )}
            <div className="flex justify-between items-center gap-4 pt-1.5 border-t border-zinc-800">
              <span className={`font-black ${data.netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {data.netProfit >= 0 ? '+' : ''}{data.netProfit?.toLocaleString()} ج.م
              </span>
              <span className="text-zinc-200 font-bold text-[10px]">صافي الربح الشهري:</span>
            </div>
            <div className="flex justify-between items-center gap-4 pt-1 border-t border-zinc-800/80">
              <span className={`font-black ${data.cumulativeCashFlow >= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                {data.cumulativeCashFlow >= 0 ? '+' : ''}{data.cumulativeCashFlow?.toLocaleString()} ج.م
              </span>
              <span className="text-zinc-400 text-[10px]">التدفق النقدى التراكمي:</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 text-right" dir="rtl" id="financial-feasibility-container">
      
      {/* TOP NAVIGATION SUB-TABS */}
      <div className="bg-zinc-950 border border-zinc-800 p-2 rounded-2xl flex flex-wrap items-center justify-between gap-2 shadow-xl">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setActiveSubTab('simulator')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeSubTab === 'simulator' 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30' 
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>محاكي الجدوى المباشرة (36 شهراً)</span>
          </button>

          <button
            onClick={() => setActiveSubTab('occupancy')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeSubTab === 'occupancy' 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30' 
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <Gauge className="w-4 h-4" />
            <span>تقدير التدفقات بنسبة إشغال الملاعب</span>
            <span className="bg-amber-500/20 text-amber-300 text-[10px] px-1.5 py-0.5 rounded font-mono">جديد</span>
          </button>

          <button
            onClick={() => setActiveSubTab('portfolios')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeSubTab === 'portfolios' 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30' 
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <Coins className="w-4 h-4" />
            <span>المحافظ المالية الـ 5 للمشروع</span>
          </button>

          <button
            onClick={() => setActiveSubTab('debt')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeSubTab === 'debt' 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30' 
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>قطاع إدارة المديونية والسيولة</span>
          </button>
        </div>

        {/* Quick Summary Pill */}
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-zinc-900 px-3 py-1.5 rounded-xl border border-zinc-800">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>صافي الربح السنوي المقدر: {netAnnualProfit.toLocaleString()} ج.م</span>
        </div>
      </div>

      {/* SUB-TAB 1: FEASIBILITY SIMULATOR & 36M PROJECTION */}
      {activeSubTab === 'simulator' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          
          {/* Simulation Controls - Left 5 Columns */}
          <div className="xl:col-span-5 bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-2xl p-5 shadow-sm space-y-6 text-right">
            <div className="flex items-center gap-2 pb-3 border-b border-gray-100 dark:border-zinc-900">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Calculator className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900 dark:text-zinc-100 font-sans">مُحاكي المتغيرات المالية لملف البنك</h3>
                <p className="text-[10px] text-gray-400">تحكم بالأسعار ونسب الإشغال لحساب الأرباح وملاءة القرض حياً</p>
              </div>
            </div>

            {/* Section 1: Revenue Parameters */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-gray-400 border-r-2 border-emerald-500 pr-2">تعديل الإيرادات المتوقعة</h4>
              
              {/* Hourly Rate */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between font-medium">
                  <span className="text-gray-800 dark:text-zinc-200">{metrics.hourlyRate} ج.م / ساعة</span>
                  <span className="text-gray-500">سعر تأجير الساعة للملعب الواحد:</span>
                </div>
                <input 
                  type="range" 
                  min="150" 
                  max="400" 
                  step="10"
                  value={metrics.hourlyRate} 
                  onChange={(e) => handleSliderChange('hourlyRate', parseInt(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>

              {/* Daily Occupancy Hours */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between font-medium">
                  <span className="text-gray-800 dark:text-zinc-200">{metrics.dailyOccupancyHours} ساعات</span>
                  <span className="text-gray-500">متوسط ساعات التشغيل اليومية (لكل ملعب):</span>
                </div>
                <input 
                  type="range" 
                  min="4" 
                  max="16" 
                  step="1"
                  value={metrics.dailyOccupancyHours} 
                  onChange={(e) => handleSliderChange('dailyOccupancyHours', parseInt(e.target.value))}
                  className="w-full accent-emerald-500"
                />
                <p className="text-[9px] text-gray-400">ملاحظة: الملعبان يعملان بالتوازي. الإجمالي اليومي = {metrics.dailyOccupancyHours * 2} ساعة إيجار.</p>
              </div>

              {/* Academy Revenue */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between font-medium">
                  <span className="text-gray-800 dark:text-zinc-200">{metrics.academyMonthlyRevenue.toLocaleString()} ج.م</span>
                  <span className="text-gray-500">العائد الشهري من أكاديميات الناشئين:</span>
                </div>
                <input 
                  type="range" 
                  min="10000" 
                  max="50000" 
                  step="2000"
                  value={metrics.academyMonthlyRevenue} 
                  onChange={(e) => handleSliderChange('academyMonthlyRevenue', parseInt(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>

              {/* Cafeteria Profit */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between font-medium">
                  <span className="text-gray-800 dark:text-zinc-200">{metrics.cafeteriaDailyProfit} ج.م</span>
                  <span className="text-gray-500">صافي ربح الكافيتريا اليومي (الوسطي):</span>
                </div>
                <input 
                  type="range" 
                  min="300" 
                  max="2500" 
                  step="100"
                  value={metrics.cafeteriaDailyProfit} 
                  onChange={(e) => handleSliderChange('cafeteriaDailyProfit', parseInt(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>
            </div>

            {/* Section 2: Operational Expenses Parameters */}
            <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-zinc-900">
              <h4 className="text-xs font-bold text-gray-400 border-r-2 border-red-400 pr-2">تعديل تكاليف التشغيل الشهرية</h4>

              {/* Staff Settings */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="space-y-2">
                  <label className="text-gray-500 block">عدد الموظفين والعمال:</label>
                  <select 
                    value={metrics.staffCount}
                    onChange={(e) => handleSliderChange('staffCount', parseInt(e.target.value))}
                    className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg p-2 font-bold"
                  >
                    <option value={2}>موظفان (2)</option>
                    <option value={3}>3 موظفين</option>
                    <option value={4}>4 موظفين (قياسي)</option>
                    <option value={5}>5 موظفين</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-gray-500 block">متوسط راتب العامل (ج.م):</label>
                  <input 
                    type="number"
                    min={5000}
                    max={15000}
                    step={500}
                    value={metrics.avgStaffSalary}
                    onChange={(e) => handleSliderChange('avgStaffSalary', parseInt(e.target.value) || 0)}
                    className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg p-2 font-bold font-mono text-left"
                  />
                </div>
              </div>

              {/* Utilities */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="space-y-2">
                  <label className="text-gray-500 block">فاتورة الكهرباء الشهرية:</label>
                  <input 
                    type="number"
                    value={metrics.electricityCost}
                    onChange={(e) => handleSliderChange('electricityCost', parseInt(e.target.value) || 0)}
                    className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg p-2 font-bold font-mono text-left"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-gray-500 block">فاتورة المياه الشهرية:</label>
                  <input 
                    type="number"
                    value={metrics.waterCost}
                    onChange={(e) => handleSliderChange('waterCost', parseInt(e.target.value) || 0)}
                    className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg p-2 font-bold font-mono text-left"
                  />
                </div>
              </div>
              
              {/* Periodic Maintenance */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between font-medium">
                  <span className="text-gray-800 dark:text-zinc-200">{metrics.maintenanceMonthly.toLocaleString()} ج.م</span>
                  <span className="text-gray-500">صيانة دورية مخصصة (نجيلة، كهرباء، شاشات):</span>
                </div>
                <input 
                  type="range" 
                  min="2000" 
                  max="15000" 
                  step="500"
                  value={metrics.maintenanceMonthly} 
                  onChange={(e) => handleSliderChange('maintenanceMonthly', parseInt(e.target.value))}
                  className="w-full accent-red-400"
                />
              </div>
            </div>

          </div>

          {/* Financial Feasibility Dashboard - Right 7 Columns */}
          <div className="xl:col-span-7 flex flex-col gap-6">
            
            {/* Key Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              
              {/* Total Capital */}
              <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 p-4 rounded-2xl shadow-sm text-right space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 p-1 rounded font-bold">إجمالي الإنشاءات</span>
                  <Wallet className="w-4 h-4 text-blue-500" />
                </div>
                <p className="text-[10px] text-gray-400">إجمالي التأسيس المقدر</p>
                <h4 className="text-md sm:text-lg font-black text-gray-900 dark:text-zinc-100 font-mono text-left">
                  {totalCapitalInvestment.toLocaleString()} <span className="text-[10px] font-sans font-bold">ج.م</span>
                </h4>
              </div>

              {/* Net Monthly Profit */}
              <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 p-4 rounded-2xl shadow-sm text-right space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 p-1 rounded font-bold">عائد دوري صافي</span>
                  <DollarSign className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-[10px] text-gray-400">صافي الربح الشهري</p>
                <h4 className={`text-md sm:text-lg font-black font-mono text-left ${netMonthlyProfit >= 40000 ? 'text-emerald-500' : 'text-amber-500'}`}>
                  {netMonthlyProfit.toLocaleString()} <span className="text-[10px] font-sans font-bold">ج.م</span>
                </h4>
              </div>

              {/* Annual ROI */}
              <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 p-4 rounded-2xl shadow-sm text-right space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-400 p-1 rounded font-bold">العائد السنوي</span>
                  <Percent className="w-4 h-4 text-purple-500" />
                </div>
                <p className="text-[10px] text-gray-400">معدل العائد الاستثماري (ROI)</p>
                <h4 className="text-md sm:text-lg font-black text-purple-600 dark:text-purple-400 font-mono text-left">
                  {roiPercent.toFixed(1)}%
                </h4>
              </div>

              {/* Payback Period */}
              <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 p-4 rounded-2xl shadow-sm text-right space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 p-1 rounded font-bold">استرداد رأس المال</span>
                  <Calendar className="w-4 h-4 text-amber-500" />
                </div>
                <p className="text-[10px] text-gray-400">فترة الاسترداد النقدية</p>
                <h4 className="text-md sm:text-lg font-black text-amber-600 dark:text-amber-400 font-mono text-left">
                  {paybackPeriodYears.toFixed(1)} <span className="text-[10px] font-sans font-bold">سنوات</span>
                </h4>
              </div>

            </div>

            {/* 36 Months Projection Chart Container */}
            <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-gray-100 dark:border-zinc-900">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                  <h3 className="font-bold text-xs sm:text-sm text-gray-900 dark:text-zinc-100">
                    رسم بياني للتدفقات النقدية المتوقعة (36 شهراً)
                  </h3>
                </div>

                {/* Controls: Chart Type & Timeframe */}
                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  <div className="bg-gray-100 dark:bg-zinc-900 p-1 rounded-xl flex items-center border border-gray-200 dark:border-zinc-800">
                    <button
                      onClick={() => setChartType('composed')}
                      className={`px-2 py-1 rounded-lg transition-all ${
                        chartType === 'composed'
                          ? 'bg-emerald-600 text-white shadow-sm font-bold'
                          : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      شهري (تفصيلي)
                    </button>
                    <button
                      onClick={() => setChartType('cumulative')}
                      className={`px-2 py-1 rounded-lg transition-all ${
                        chartType === 'cumulative'
                          ? 'bg-emerald-600 text-white shadow-sm font-bold'
                          : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      تراكمي (استرداد)
                    </button>
                  </div>

                  <div className="bg-gray-100 dark:bg-zinc-900 p-1 rounded-xl flex items-center border border-gray-200 dark:border-zinc-800">
                    <button
                      onClick={() => setTimeframe('36m')}
                      className={`px-2 py-1 rounded-lg transition-all ${
                        timeframe === '36m'
                          ? 'bg-zinc-800 text-white shadow-sm'
                          : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      36 شهراً
                    </button>
                    <button
                      onClick={() => setTimeframe('y1')}
                      className={`px-2 py-1 rounded-lg transition-all ${
                        timeframe === 'y1'
                          ? 'bg-zinc-800 text-white shadow-sm'
                          : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      س1
                    </button>
                    <button
                      onClick={() => setTimeframe('y2')}
                      className={`px-2 py-1 rounded-lg transition-all ${
                        timeframe === 'y2'
                          ? 'bg-zinc-800 text-white shadow-sm'
                          : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      س2
                    </button>
                    <button
                      onClick={() => setTimeframe('y3')}
                      className={`px-2 py-1 rounded-lg transition-all ${
                        timeframe === 'y3'
                          ? 'bg-zinc-800 text-white shadow-sm'
                          : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      س3
                    </button>
                  </div>
                </div>
              </div>

              {/* Recharts Chart Container */}
              <div className="w-full h-72 sm:h-80 pt-2 text-xs font-mono">
                <ResponsiveContainer width="100%" height="100%">
                  {chartType === 'composed' ? (
                    <ComposedChart
                      data={filtered36Data}
                      margin={{ top: 15, right: 10, left: 10, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                      <XAxis 
                        dataKey="monthLabel" 
                        stroke="#9ca3af" 
                        fontSize={10} 
                        tickLine={false} 
                      />
                      <YAxis 
                        stroke="#9ca3af" 
                        fontSize={10} 
                        tickFormatter={(val) => `${(val / 1000).toFixed(0)}k`} 
                        orientation="right"
                        tickLine={false}
                      />
                      <Tooltip content={<CustomRechartsTooltip />} />
                      <Legend 
                        verticalAlign="top" 
                        height={36} 
                        formatter={(value) => {
                          const labels: Record<string, string> = {
                            revenue: 'الإيرادات المتوقعة',
                            operatingExpenses: 'المصروفات التشغيلية',
                            loanPayment: 'قسط القرض',
                            netProfit: 'صافي الربح',
                          };
                          return <span className="text-xs text-gray-700 dark:text-zinc-300 font-sans mx-2">{labels[value] || value}</span>;
                        }}
                      />
                      
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        fill="#10b981"
                        stroke="#10b981"
                        fillOpacity={0.15}
                        strokeWidth={2}
                      />
                      <Bar
                        dataKey="operatingExpenses"
                        fill="#f43f5e"
                        radius={[4, 4, 0, 0]}
                        maxBarSize={20}
                      />
                      <Bar
                        dataKey="loanPayment"
                        fill="#f59e0b"
                        radius={[4, 4, 0, 0]}
                        maxBarSize={20}
                      />
                      <Line
                        type="monotone"
                        dataKey="netProfit"
                        stroke="#06b6d4"
                        strokeWidth={2.5}
                        dot={{ r: 2.5, fill: '#06b6d4' }}
                      />
                    </ComposedChart>
                  ) : (
                    <AreaChart
                      data={filtered36Data}
                      margin={{ top: 15, right: 10, left: 10, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                      <XAxis 
                        dataKey="monthLabel" 
                        stroke="#9ca3af" 
                        fontSize={10} 
                        tickLine={false}
                      />
                      <YAxis 
                        stroke="#9ca3af" 
                        fontSize={10} 
                        tickFormatter={(val) => `${(val / 1000).toFixed(0)}k`} 
                        orientation="right"
                        tickLine={false}
                      />
                      <Tooltip content={<CustomRechartsTooltip />} />
                      <ReferenceLine y={0} stroke="#f59e0b" strokeDasharray="4 4" label={{ value: 'Breakeven (0 ج.م)', fill: '#f59e0b', fontSize: 10, position: 'insideTopLeft' }} />
                      <Area
                        type="monotone"
                        dataKey="cumulativeCashFlow"
                        fill="#3b82f6"
                        stroke="#2563eb"
                        fillOpacity={0.25}
                        strokeWidth={2.5}
                      />
                    </AreaChart>
                  )}
                </ResponsiveContainer>
              </div>

              {/* Chart Footer Insights */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100 dark:border-zinc-900 text-[11px] text-gray-500">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    معدل النمو السنوي للإيرادات: 8% (س2) - 18% (س3)
                  </span>
                </div>
                <div className="text-zinc-400 text-[10px]">
                  * يبدأ سداد أقساط القرض (90 ألف ج.م) من الشهر 7 بعد انتهاء فترة السماح (6 أشهر)
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* SUB-TAB 2: OCCUPANCY RATE CASH FLOW ESTIMATION SUB-MODULE */}
      {activeSubTab === 'occupancy' && (
        <div className="space-y-6 animate-fade-in">
          
          {/* Sub-module Header & Overview Banner */}
          <div className="bg-gradient-to-r from-emerald-950 via-zinc-900 to-zinc-950 border border-emerald-800/40 rounded-2xl p-6 text-white shadow-xl space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-emerald-800/50 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-600/30">
                  <Gauge className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-emerald-400">
                    الوحدة الفرعية لتقدير التدفقات النقدية بناءً على نسبة إشغال الملاعب
                  </h3>
                  <p className="text-xs text-zinc-300">
                    حساب سيناريوهات الإشغال من 10% إلى 100% وتحليل حساسيتها المالية وساعة التعادل (Break-even)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 font-mono text-xs">
                <div className="bg-emerald-900/60 border border-emerald-700/60 px-3 py-2 rounded-xl text-emerald-200 text-center">
                  <span className="text-[10px] text-zinc-400 block font-sans">نسبة الإشغال الحالية:</span>
                  <span className="text-lg font-black text-emerald-400">{occupancyRate}%</span>
                </div>
                <div className="bg-blue-900/60 border border-blue-700/60 px-3 py-2 rounded-xl text-blue-200 text-center">
                  <span className="text-[10px] text-zinc-400 block font-sans">نسبة إشغال التعادل:</span>
                  <span className="text-lg font-black text-blue-400">{breakEvenOccupancyRate}%</span>
                </div>
              </div>
            </div>

            {/* Interactive Occupancy Controls Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
              
              {/* Sliders & Inputs Column (7 Cols) */}
              <div className="lg:col-span-7 bg-zinc-900/90 border border-zinc-800 p-5 rounded-2xl space-y-5">
                
                {/* Main Occupancy Slider */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-emerald-400 text-sm font-black font-mono">{occupancyRate}% إشغال</span>
                    <span className="text-zinc-200 flex items-center gap-1.5">
                      <Sliders className="w-4 h-4 text-emerald-400" />
                      نسبة الإشغال المتوقعة للملعبين الخماسيين:
                    </span>
                  </div>

                  <input 
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    value={occupancyRate}
                    onChange={(e) => setOccupancyRate(parseInt(e.target.value))}
                    className="w-full accent-emerald-500 h-2 bg-zinc-800 rounded-lg cursor-pointer"
                  />

                  <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                    <span>10% (تشغيل ضعيف)</span>
                    <span className="text-amber-400 font-bold">{breakEvenOccupancyRate}% التعادل</span>
                    <span>70% (المستهدف)</span>
                    <span>100% (تشغيل كامل)</span>
                  </div>
                </div>

                {/* Peak vs Off-Peak Rates */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2 border-t border-zinc-800">
                  <div className="space-y-2 bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                    <label className="text-zinc-300 font-bold block">سعر الساعة للذروة (5م - 11م):</label>
                    <div className="flex items-center gap-2">
                      <input 
                        type="number"
                        min="150"
                        max="400"
                        step="10"
                        value={peakRate}
                        onChange={(e) => setPeakRate(parseInt(e.target.value) || 0)}
                        className="w-full bg-zinc-900 border border-zinc-700 rounded-lg p-2 font-mono text-emerald-400 font-bold text-left"
                      />
                      <span className="text-zinc-400 font-bold">ج.م/ساعة</span>
                    </div>
                  </div>

                  <div className="space-y-2 bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                    <label className="text-zinc-300 font-bold block">سعر الساعة الصباحية (8ص - 5م):</label>
                    <div className="flex items-center gap-2">
                      <input 
                        type="number"
                        min="100"
                        max="300"
                        step="10"
                        value={offPeakRate}
                        onChange={(e) => setOffPeakRate(parseInt(e.target.value) || 0)}
                        className="w-full bg-zinc-900 border border-zinc-700 rounded-lg p-2 font-mono text-emerald-400 font-bold text-left"
                      />
                      <span className="text-zinc-400 font-bold">ج.م/ساعة</span>
                    </div>
                  </div>
                </div>

                {/* Hours Breakdown Calculation */}
                <div className="p-3.5 bg-zinc-950/80 rounded-xl border border-zinc-800/80 text-xs space-y-2 font-mono">
                  <div className="flex justify-between items-center text-zinc-300">
                    <span>إجمالي ساعات التشغيل اليومية للملعبين (أقصى طاقة = 30 ساعة):</span>
                    <span className="font-bold text-emerald-400">{totalOccupiedHoursPerDay.toFixed(1)} ساعة/يوم</span>
                  </div>
                  <div className="flex justify-between items-center text-zinc-400 text-[11px]">
                    <span>• ساعات الذروة المسائية (12 س أقصى):</span>
                    <span>{occupiedPeakHours.toFixed(1)} ساعة × {peakRate} ج.م</span>
                  </div>
                  <div className="flex justify-between items-center text-zinc-400 text-[11px]">
                    <span>• الساعات الصباحية/النهارية (18 س أقصى):</span>
                    <span>{occupiedOffPeakHours.toFixed(1)} ساعة × {offPeakRate} ج.م</span>
                  </div>
                </div>

              </div>

              {/* Calculated Monthly Cash Flow Outcome (5 Cols) */}
              <div className="lg:col-span-5 bg-zinc-900/90 border border-zinc-800 p-5 rounded-2xl flex flex-col justify-between space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-amber-400 border-r-2 border-amber-400 pr-2 mb-3">
                    نتائج التدفق النقدي الشهري عند إشغال {occupancyRate}%
                  </h4>

                  <div className="space-y-2.5 text-xs">
                    <div className="flex justify-between items-center p-2 bg-zinc-950 rounded-lg">
                      <span className="text-zinc-400">إيراد إيجار الملاعب الشهري:</span>
                      <span className="font-mono font-bold text-emerald-400">{monthlyPitchIncomeFromOccupancy.toLocaleString()} ج.م</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-zinc-950 rounded-lg">
                      <span className="text-zinc-400">إيراد الأكاديميات الثابت:</span>
                      <span className="font-mono font-bold text-emerald-400">{metrics.academyMonthlyRevenue.toLocaleString()} ج.م</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-zinc-950 rounded-lg">
                      <span className="text-zinc-400">أرباح الكافيتريا (مرتبطة بالإشغال):</span>
                      <span className="font-mono font-bold text-emerald-400">{monthlyCafeteriaFromOccupancy.toLocaleString()} ج.م</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-emerald-950/60 border border-emerald-800/60 rounded-lg font-bold">
                      <span className="text-emerald-200">إجمالي الإيرادات الشهرية:</span>
                      <span className="font-mono text-emerald-300 text-sm">{totalMonthlyRevenueOccupancy.toLocaleString()} ج.م</span>
                    </div>

                    <div className="flex justify-between items-center p-2 bg-zinc-950 rounded-lg pt-2 text-rose-300">
                      <span className="text-zinc-400">المصروفات التشغيلية + قسط القرض:</span>
                      <span className="font-mono font-bold text-rose-400">-{totalMonthlyOutflowOccupancy.toLocaleString()} ج.م</span>
                    </div>
                  </div>
                </div>

                {/* Net Cash Flow Box */}
                <div className={`p-4 rounded-xl border space-y-1 ${
                  netMonthlyCashFlowOccupancy >= 0 
                    ? 'bg-emerald-950/80 border-emerald-500 text-emerald-100' 
                    : 'bg-rose-950/80 border-rose-500 text-rose-100'
                }`}>
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold">صافي التدفق النقدي الشهري المتوقع:</span>
                    <span className="text-[10px] bg-zinc-950/50 px-2 py-0.5 rounded font-mono">
                      {netMonthlyCashFlowOccupancy >= 0 ? 'فائض نقدي' : 'عجز نقدي'}
                    </span>
                  </div>
                  <div className="text-2xl font-black font-mono text-left">
                    {netMonthlyCashFlowOccupancy >= 0 ? '+' : ''}{netMonthlyCashFlowOccupancy.toLocaleString()} <span className="text-xs font-sans font-bold">ج.م/شهرياً</span>
                  </div>
                  <div className="text-[11px] opacity-80 pt-1 border-t border-white/10 flex justify-between">
                    <span>التدفق النقدي السنوي الإجمالي:</span>
                    <span className="font-mono font-bold">{annualNetCashFlowOccupancy.toLocaleString()} ج.م/سنوياً</span>
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* Sensitivity Table across 5 Occupancy Tiers */}
          <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-zinc-900">
              <h4 className="font-bold text-sm text-gray-900 dark:text-zinc-100 flex items-center gap-2">
                <Table className="w-4 h-4 text-emerald-500" />
                جدول تحليل الحساسية لنسب الإشغال المختلفة (Occupancy Sensitivity Matrix)
              </h4>
              <span className="text-[11px] text-gray-400">ساعة التعادل = {breakEvenOccupancyRate}% إشغال</span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-zinc-800">
              <table className="w-full text-right border-collapse text-xs">
                <thead>
                  <tr className="bg-gray-100 dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 font-bold border-b border-gray-200 dark:border-zinc-800">
                    <th className="p-3">نسبة الإشغال</th>
                    <th className="p-3">ساعات التشغيل/يوم</th>
                    <th className="p-3">إيراد الملاعب (شهري)</th>
                    <th className="p-3">أرباح الكافيتريا</th>
                    <th className="p-3">إجمالي الإيرادات</th>
                    <th className="p-3">التكاليف والقسط</th>
                    <th className="p-3">صافي التدفق الشهري</th>
                    <th className="p-3">التدفق السنوي</th>
                    <th className="p-3">الحالة المالية</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-zinc-900 text-xs font-mono">
                  {occupancySensitivityTiers.map((tier) => (
                    <tr 
                      key={tier.occ} 
                      className={`hover:bg-gray-50 dark:hover:bg-zinc-900/50 transition-colors ${
                        tier.occ === occupancyRate ? 'bg-emerald-50/60 dark:bg-emerald-950/40 font-bold' : ''
                      }`}
                    >
                      <td className="p-3 font-sans font-bold text-gray-900 dark:text-zinc-100">
                        {tier.occ}% {tier.occ === occupancyRate && '(المحدد)'}
                      </td>
                      <td className="p-3 text-gray-600 dark:text-zinc-300">{tier.occTotalHrs} ساعة</td>
                      <td className="p-3 text-emerald-600 dark:text-emerald-400 font-bold">{tier.pitchRev.toLocaleString()} ج.م</td>
                      <td className="p-3 text-blue-600 dark:text-blue-400">{tier.cafRev.toLocaleString()} ج.م</td>
                      <td className="p-3 text-gray-900 dark:text-zinc-100 font-bold">{tier.totRev.toLocaleString()} ج.م</td>
                      <td className="p-3 text-rose-500">-{totalMonthlyOutflowOccupancy.toLocaleString()} ج.م</td>
                      <td className={`p-3 font-black ${tier.netCash >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {tier.netCash >= 0 ? '+' : ''}{tier.netCash.toLocaleString()} ج.م
                      </td>
                      <td className={`p-3 font-bold ${tier.annualCash >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-400'}`}>
                        {tier.annualCash.toLocaleString()} ج.م
                      </td>
                      <td className="p-3 font-sans">
                        {tier.netCash >= 0 ? (
                          <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded text-[10px] font-bold">
                            ربحي ممتازة ✓
                          </span>
                        ) : (
                          <span className="bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400 px-2 py-0.5 rounded text-[10px] font-bold">
                            دون التعادل ⚠️
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* SUB-TAB 3: THE 5 FINANCIAL PORTFOLIOS (المحافظ المالية الـ 5 للمشروع) */}
      {activeSubTab === 'portfolios' && (
        <div className="space-y-6 animate-fade-in">
          
          {/* Header */}
          <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-2xl p-5 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-base text-gray-900 dark:text-zinc-100 flex items-center gap-2">
                <Coins className="w-5 h-5 text-amber-500" />
                هيكل المحافظ المالية المتقدمة والبرامج التسويقية للمشروع
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                اضغط على أي محفظة لعرض البرنامج التسويقي والعرض المقدم الخاص بهذه الشريحة حصرياً
              </p>
            </div>

            <div className="flex items-center gap-2 bg-gray-100 dark:bg-zinc-900 p-1.5 rounded-xl border border-gray-200 dark:border-zinc-800 text-xs">
              <span className="text-gray-500 font-bold px-2">تصفية المحافظ:</span>
              <button
                onClick={() => setSelectedPortfolioId('retail')}
                className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                  selectedPortfolioId === 'retail' 
                    ? 'bg-amber-500 text-zinc-950 shadow-sm font-black' 
                    : 'text-gray-600 dark:text-zinc-400 hover:text-zinc-100'
                }`}
              >
                صغار المستثمرين (2M)
              </button>
              <button
                onClick={() => setSelectedPortfolioId('bank')}
                className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                  selectedPortfolioId === 'bank' 
                    ? 'bg-blue-600 text-white shadow-sm font-black' 
                    : 'text-gray-600 dark:text-zinc-400 hover:text-zinc-100'
                }`}
              >
                محفظة البنك (5M)
              </button>
              <button
                onClick={() => setSelectedPortfolioId('major')}
                className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                  selectedPortfolioId === 'major' 
                    ? 'bg-purple-600 text-white shadow-sm font-black' 
                    : 'text-gray-600 dark:text-zinc-400 hover:text-zinc-100'
                }`}
              >
                كبار المستثمرين (100M)
              </button>
              <button
                onClick={() => setSelectedPortfolioId('realestate')}
                className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                  selectedPortfolioId === 'realestate' 
                    ? 'bg-emerald-600 text-white shadow-sm font-black' 
                    : 'text-gray-600 dark:text-zinc-400 hover:text-zinc-100'
                }`}
              >
                محفظة الكابتن حسام (1B)
              </button>
              <button
                onClick={() => setSelectedPortfolioId('all')}
                className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                  selectedPortfolioId === 'all' 
                    ? 'bg-zinc-700 text-white shadow-sm font-black' 
                    : 'text-gray-600 dark:text-zinc-400 hover:text-zinc-100'
                }`}
              >
                عرض الجميع
              </button>
            </div>
          </div>

          {/* The 5 Portfolios Cards Grid - Interactive Clickable Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            
            {/* Portfolio 1: Bank Loan */}
            <div 
              onClick={() => setSelectedPortfolioId('bank')}
              className={`bg-white dark:bg-zinc-950 border-t-4 border-t-blue-500 border rounded-2xl p-5 shadow-sm space-y-4 transition-all cursor-pointer hover:scale-[1.02] ${
                selectedPortfolioId === 'bank' 
                  ? 'ring-2 ring-blue-500 border-blue-500 shadow-lg bg-blue-50/20 dark:bg-blue-950/20' 
                  : 'border-gray-200 dark:border-zinc-900 opacity-90 hover:opacity-100'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Landmark className="w-5 h-5" />
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 text-[10px] font-bold px-2.5 py-1 rounded-full">
                    تمويل إنشاءات
                  </span>
                  {selectedPortfolioId === 'bank' && (
                    <span className="bg-blue-600 text-white text-[9px] font-bold px-2 py-0.5 rounded">
                      العرض النشط ✓
                    </span>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-sm text-gray-900 dark:text-zinc-100">1. محفظة البنك (تمويل الإنشاءات)</h4>
                <p className="text-xs text-gray-400 mt-0.5">تمويل المرحلة الأولى من الإنشاءات (المبنى الإداري والملاعب)</p>
              </div>

              <div className="text-2xl font-black text-blue-600 dark:text-blue-400 font-mono">
                5,000,000 <span className="text-xs font-sans font-bold">ج.م</span>
              </div>

              <div className="space-y-2 text-xs bg-gray-50 dark:bg-zinc-900 p-3 rounded-xl border border-gray-200 dark:border-zinc-800">
                <div className="flex justify-between">
                  <span className="text-gray-500">مصدر التمويل:</span>
                  <span className="font-bold text-gray-800 dark:text-zinc-200">قرض بنكي ميسر</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">الشروط:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 font-mono">فائدة 5% - سداد 10 سنوات</span>
                </div>
              </div>

              <button className="w-full py-2 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900 text-blue-700 dark:text-blue-300 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                <span>عرض البرنامج التسويقي للبنك</span>
              </button>
            </div>

            {/* Portfolio 2: Major Investors */}
            <div 
              onClick={() => setSelectedPortfolioId('major')}
              className={`bg-white dark:bg-zinc-950 border-t-4 border-t-purple-500 border rounded-2xl p-5 shadow-sm space-y-4 transition-all cursor-pointer hover:scale-[1.02] ${
                selectedPortfolioId === 'major' 
                  ? 'ring-2 ring-purple-500 border-purple-500 shadow-lg bg-purple-50/20 dark:bg-purple-950/20' 
                  : 'border-gray-200 dark:border-zinc-900 opacity-90 hover:opacity-100'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                  <Handshake className="w-5 h-5" />
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-400 text-[10px] font-bold px-2.5 py-1 rounded-full">
                    استثمار استراتيجي (Equity)
                  </span>
                  {selectedPortfolioId === 'major' && (
                    <span className="bg-purple-600 text-white text-[9px] font-bold px-2 py-0.5 rounded">
                      العرض النشط ✓
                    </span>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-sm text-gray-900 dark:text-zinc-100">2. محفظة كبار المستثمرين</h4>
                <p className="text-xs text-gray-400 mt-0.5">تمويل كامل أو حصص استثمارية رئيسية كاستثمار استراتيجي مباشر</p>
              </div>

              <div className="text-2xl font-black text-purple-600 dark:text-purple-400 font-mono">
                100,000,000 <span className="text-xs font-sans font-bold">ج.م (100 مليون جنيه)</span>
              </div>

              <div className="space-y-2 text-xs bg-gray-50 dark:bg-zinc-900 p-3 rounded-xl border border-gray-200 dark:border-zinc-800">
                <div className="flex justify-between">
                  <span className="text-gray-500">المصدر:</span>
                  <span className="font-bold text-gray-800 dark:text-zinc-200">رجال أعمال / صناديق استثمار</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">التصنيف:</span>
                  <span className="font-bold text-purple-600 dark:text-purple-400 font-mono">Major Equity (100M EGP)</span>
                </div>
              </div>

              <button className="w-full py-2 bg-purple-50 dark:bg-purple-950/60 hover:bg-purple-100 dark:hover:bg-purple-900 text-purple-700 dark:text-purple-300 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                <span>عرض العرض الاستثماري لكبار المستثمرين (Pitch Deck)</span>
              </button>
            </div>

            {/* Portfolio 3: Retail / Small Investors */}
            <div 
              onClick={() => setSelectedPortfolioId('retail')}
              className={`bg-white dark:bg-zinc-950 border-t-4 border-t-amber-500 border rounded-2xl p-5 shadow-sm space-y-4 transition-all cursor-pointer hover:scale-[1.02] ${
                selectedPortfolioId === 'retail' 
                  ? 'ring-2 ring-amber-500 border-amber-500 shadow-xl bg-amber-500/10 dark:bg-amber-950/30' 
                  : 'border-gray-200 dark:border-zinc-900 opacity-90 hover:opacity-100'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 text-[10px] font-bold px-2.5 py-1 rounded-full">
                    استثمار تجميعي (Pooled Fund)
                  </span>
                  {selectedPortfolioId === 'retail' && (
                    <span className="bg-amber-500 text-zinc-950 text-[9px] font-black px-2 py-0.5 rounded animate-pulse">
                      العرض النشط ★
                    </span>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-sm text-gray-900 dark:text-zinc-100 flex items-center gap-1.5">
                  <span>3. محفظة صغار المستثمرين</span>
                </h4>
                <p className="text-xs text-gray-400 mt-0.5">إشراك المجتمع المحلي وزيادة قاعدة الملكية عبر شرائح موحدة</p>
              </div>

              <div className="text-2xl font-black text-amber-600 dark:text-amber-400 font-mono">
                2,000,000 <span className="text-xs font-sans font-bold">ج.م / لكل شريحة</span>
              </div>

              <div className="space-y-2 text-xs bg-gray-50 dark:bg-zinc-900 p-3 rounded-xl border border-gray-200 dark:border-zinc-800">
                <div className="flex justify-between">
                  <span className="text-gray-500">الآلية:</span>
                  <span className="font-bold text-gray-800 dark:text-zinc-200">وضع كل شريحة 2M في محفظة فرعية</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">توزيع الأرباح:</span>
                  <span className="font-bold text-amber-600 dark:text-amber-400 font-mono">توزيع تناسبي ربعي وسنوي</span>
                </div>
              </div>

              <button className="w-full py-2 bg-amber-500 text-zinc-950 hover:bg-amber-400 font-black text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-md">
                <FileText className="w-3.5 h-3.5" />
                <span>عرض العروض التسويقية لشريحة صغار المستثمرين</span>
              </button>
            </div>

            {/* Portfolio 4: Captain Hossam Portfolio (1B EGP Assets) */}
            <div 
              onClick={() => setSelectedPortfolioId('realestate')}
              className={`bg-white dark:bg-zinc-950 border-t-4 border-t-emerald-500 border rounded-2xl p-5 shadow-sm space-y-4 transition-all cursor-pointer hover:scale-[1.02] md:col-span-2 lg:col-span-1 ${
                selectedPortfolioId === 'realestate' 
                  ? 'ring-2 ring-emerald-500 border-emerald-500 shadow-lg bg-emerald-50/20 dark:bg-emerald-950/20' 
                  : 'border-gray-200 dark:border-zinc-900 opacity-90 hover:opacity-100'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold px-2.5 py-1 rounded-full">
                    محفظة استثمارية شاملة
                  </span>
                  {selectedPortfolioId === 'realestate' && (
                    <span className="bg-emerald-600 text-white text-[9px] font-bold px-2 py-0.5 rounded">
                      العرض النشط ✓
                    </span>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-sm text-gray-900 dark:text-zinc-100">4. محفظة الكابتن حسام</h4>
                <p className="text-xs text-gray-400 mt-0.5">إدارة وتداول الأصول والفرنشايز والاستثمارات الكبرى</p>
              </div>

              <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
                1,000,000,000 <span className="text-xs font-sans font-bold">ج.م قيمة أصول</span>
              </div>

              <div className="space-y-2 text-xs bg-gray-50 dark:bg-zinc-900 p-3 rounded-xl border border-gray-200 dark:border-zinc-800">
                <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                  <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-1 rounded font-bold text-center">• أسهم بورصة</span>
                  <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-1 rounded font-bold text-center">• تداول أصول</span>
                  <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-1 rounded font-bold text-center">• تبديل أصول</span>
                  <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-1 rounded font-bold text-center">• إيجار طويل/قصير</span>
                </div>
                <div className="pt-1 text-center border-t border-gray-200 dark:border-zinc-800 font-bold text-purple-600 dark:text-purple-400 text-[11px]">
                  • فرنشايز شركات رياضية عالمية
                </div>
              </div>

              <button className="w-full py-2 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-700 dark:text-emerald-300 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                <span>عرض تفاصيل محفظة الكابتن حسام والفرنشايز</span>
              </button>
            </div>

          </div>

          {/* DEDICATED MARKETING PROGRAMS DISPLAY SECTION (البرامج التسويقية للمحافظ المالية) */}
          <div className="space-y-6 pt-4 border-t border-gray-200 dark:border-zinc-900">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-zinc-900 p-4 rounded-2xl border border-zinc-800 text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-zinc-950 flex items-center justify-center font-black">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-amber-400">
                    البرامج والعروض التسويقية التفصيلية للمحافظ المالية
                  </h3>
                  <p className="text-xs text-zinc-400">
                    الخطط والعروض والضمانات المقدمة للجهات التمويلية والمستثمرين والمجتمع
                  </p>
                </div>
              </div>

              {/* Selector Buttons */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  onClick={() => setSelectedPortfolioId('retail')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedPortfolioId === 'retail' 
                      ? 'bg-amber-500 text-zinc-950 shadow-md ring-2 ring-amber-400 font-black' 
                      : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                  }`}
                >
                  صغار المستثمرين (2M)
                </button>
                <button
                  onClick={() => setSelectedPortfolioId('bank')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedPortfolioId === 'bank' 
                      ? 'bg-blue-600 text-white shadow-md ring-2 ring-blue-400' 
                      : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                  }`}
                >
                  1. البنك (5M)
                </button>
                <button
                  onClick={() => setSelectedPortfolioId('major')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedPortfolioId === 'major' 
                      ? 'bg-purple-600 text-white shadow-md ring-2 ring-purple-400' 
                      : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                  }`}
                >
                  2. كابتن حسام (1B)
                </button>
                <button
                  onClick={() => setSelectedPortfolioId('realestate')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedPortfolioId === 'realestate' 
                      ? 'bg-emerald-600 text-white shadow-md ring-2 ring-emerald-400' 
                      : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                  }`}
                >
                  4. استثمار عقاري (2B)
                </button>
                <button
                  onClick={() => setSelectedPortfolioId('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedPortfolioId === 'all' 
                      ? 'bg-zinc-100 text-zinc-950 font-black' 
                      : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                  }`}
                >
                  عرض جميع المحافظ
                </button>
              </div>
            </div>

            {/* PROGRAM DETAILS DISPLAY */}
            <div className="space-y-6">

              {/* 1. MARKETING OFFER FOR SMALL / RETAIL INVESTORS (محفظة صغار المستثمرين) */}
              {(selectedPortfolioId === 'retail' || selectedPortfolioId === 'all') && (
                <div className="bg-gradient-to-br from-amber-950/30 via-zinc-950 to-zinc-950 border-2 border-amber-500/60 rounded-3xl p-6 shadow-2xl space-y-5 relative overflow-hidden animate-fade-in">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-amber-500/30">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-amber-500 text-zinc-950 flex items-center justify-center font-black shadow-lg shadow-amber-500/30">
                        <Users className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="bg-amber-500/20 text-amber-400 border border-amber-500/40 text-[10px] font-black px-2.5 py-0.5 rounded-full">
                            البرنامج التسويقي المباشر
                          </span>
                          <span className="text-zinc-400 text-xs font-mono">شريحة كل مستثمر: 2,000,000 ج.م</span>
                        </div>
                        <h4 className="text-base sm:text-lg font-black text-amber-300 mt-0.5">
                          العروض التسويقية المخصصة لشريحة صغار المستثمرين (الأفراد والشركات الصغيرة)
                        </h4>
                      </div>
                    </div>

                    <div className="bg-amber-500/10 border border-amber-500/30 px-4 py-2 rounded-2xl text-amber-200 text-xs text-center font-bold">
                      <span className="text-[10px] text-zinc-400 block font-sans">الهدف التسويقي الرئيسي:</span>
                      <span>تجميد 2 مليون جنيه من كل مستثمر صغير عبر صكوك استثمارية</span>
                    </div>
                  </div>

                  {/* Marketing Plan Body Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                    
                    {/* Feature 1: Facility */}
                    <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-2xl space-y-2">
                      <div className="flex items-center gap-2 text-amber-400 font-bold text-xs">
                        <Zap className="w-4 h-4" />
                        <span>1. تسهيل المشاركة الاستثمارية</span>
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        تقديم البرنامج كصك استثماري أو وحدة استثمارية بقيمة 2,000,000 جنيه (منخفضة نسبياً مقارنة بكبار المستثمرين) لإتاحة الفرصة لصغار الكيانات والأفراد للتربح الآمن.
                      </p>
                    </div>

                    {/* Feature 2: Transparency */}
                    <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-2xl space-y-2">
                      <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                        <ShieldCheck className="w-4 h-4" />
                        <span>2. الشفافية والمتابعة الرقمية</span>
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        إنشاء نظام إدارة محفظة إلكتروني مخصص يسمح للمستثمر بمتابعة أداء استثماره لحظياً (العوائد، الأرباح، والتقارير المالية الدورية المعتمدة).
                      </p>
                    </div>

                    {/* Feature 3: Quarterly Distributions */}
                    <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-2xl space-y-2">
                      <div className="flex items-center gap-2 text-purple-400 font-bold text-xs">
                        <Coins className="w-4 h-4" />
                        <span>3. التوزيعات الربعية والسنوية</span>
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        التزام بتوزيع أرباح دورية وسنوية تناسبية (تصل إلى 12% - 18% سنوياً) بناءً على أداء المشروع الفعلي والتدفقات النقدية المحققة.
                      </p>
                    </div>

                    {/* Feature 4: Incentives */}
                    <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-2xl space-y-2">
                      <div className="flex items-center gap-2 text-blue-400 font-bold text-xs">
                        <Award className="w-4 h-4" />
                        <span>4. الحوافز والامتيازات الحصرية</span>
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        تقديم امتيازات خاصة للمستثمرين الصغار وشرباتهم (مثل خصومات حصرية في الأكاديمية وحجز الملاعب، وحقوق حضور الاجتماعات الدورية).
                      </p>
                    </div>

                    {/* Feature 5: Digital Marketing */}
                    <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-2xl space-y-2 lg:col-span-2">
                      <div className="flex items-center gap-2 text-pink-400 font-bold text-xs">
                        <BarChart3 className="w-4 h-4" />
                        <span>5. الحملات التسويقية الرقمية الموجهة (Digital Marketing)</span>
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        إطلاق حملات تسويقية مستهدفة عبر منصات التواصل الاجتماعي ومحركات البحث لجذب الأفراد الراغبين في الاستثمار الرياضي الآمن.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. MARKETING OFFER FOR MAJOR INVESTORS (محفظة كبار المستثمرين - 100 مليون ج.م) */}
              {(selectedPortfolioId === 'major' || selectedPortfolioId === 'all') && (
                <div className="bg-gradient-to-br from-purple-950/30 via-zinc-950 to-zinc-950 border-2 border-purple-500/60 rounded-3xl p-6 shadow-xl space-y-5 animate-fade-in">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-purple-500/30">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center font-black shadow-lg shadow-purple-600/30">
                        <Handshake className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="bg-purple-500/20 text-purple-400 border border-purple-500/40 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                            البرنامج الاستثماري الثاني
                          </span>
                          <span className="text-zinc-400 text-xs font-mono">قيمة التمويل: 100,000,000 ج.م</span>
                        </div>
                        <h4 className="text-base sm:text-lg font-black text-purple-300 mt-0.5">
                          العرض الاستثماري المقدم لكبار المستثمرين (Pitch Deck - 100M EGP)
                        </h4>
                      </div>
                    </div>

                    <div className="bg-purple-500/10 border border-purple-500/30 px-4 py-2 rounded-2xl text-purple-200 text-xs text-center font-bold">
                      <span className="text-[10px] text-zinc-400 block font-sans">الهدف التسويقي:</span>
                      <span>جذب مستثمرين استراتيجيين لضخ 100 مليون جنيه مقابل حصص ملكية وتدفقات أرباح</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                    <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-2xl space-y-2">
                      <span className="text-purple-400 font-bold text-xs block">1. الرؤية المستقبلية للمشروع</span>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        عرض المشروع كمركز رياضي متكامل بمحرم بك يضمن تدفقات مالية عالية وعوائد استثمارية مجزية.
                      </p>
                    </div>

                    <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-2xl space-y-2">
                      <span className="text-emerald-400 font-bold text-xs block">2. العوائد والتدفقات المالية</span>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        تقديم دراسة جدوى موثقة تحدد عوائد الـ 100M ومعدل الاسترداد المالي خلال 3-5 سنوات.
                      </p>
                    </div>

                    <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-2xl space-y-2">
                      <span className="text-amber-400 font-bold text-xs block">3. نسبة المشاركة (Equity)</span>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        تحديد حصص كبار المستثمرين في ملكية أرباح المشروع بنسبة معتمدة في عقد التأسيس الرسمي.
                      </p>
                    </div>

                    <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-2xl space-y-2 lg:col-span-2">
                      <span className="text-blue-400 font-bold text-xs block">4. خطة الخروج وتأمين رأس المال</span>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        وضع آلية واضحة لإعادة الشراء (Buy-Back) أو تسييل الحصص وتوزيع الأرباح السنوية بانتظام.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* 4. MARKETING OFFER FOR CAPTAIN HOSSAM (محفظة الكابتن حسام - 1 مليار ج.م أصول) */}
              {(selectedPortfolioId === 'realestate' || selectedPortfolioId === 'all') && (
                <div className="bg-gradient-to-br from-emerald-950/30 via-zinc-950 to-zinc-950 border-2 border-emerald-500/60 rounded-3xl p-6 shadow-xl space-y-5 animate-fade-in">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-emerald-500/30">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-black shadow-lg shadow-emerald-600/30">
                        <Building2 className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                            محفظة أصول استراتيجية
                          </span>
                          <span className="text-zinc-400 text-xs font-mono">قيمة الأصول: 1,000,000,000 ج.م</span>
                        </div>
                        <h4 className="text-base sm:text-lg font-black text-emerald-300 mt-0.5">
                          العرض الاستثماري الخاص بمحفظة الكابتن حسام (1 مليار جنيه مصري أصول)
                        </h4>
                      </div>
                    </div>

                    <div className="bg-emerald-500/10 border border-emerald-500/30 px-4 py-2 rounded-2xl text-emerald-200 text-xs text-center font-bold">
                      <span className="text-[10px] text-zinc-400 block font-sans">أنشطة المحفظة:</span>
                      <span>بورصة، تداول وتبديل أصول، إيجار قصير وطويل، وفرنشايز شركات رياضية</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                    <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-2xl space-y-2">
                      <span className="text-emerald-400 font-bold text-xs block">1. أسهم بورصة وتداول أصول</span>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        إدارة وتداول أصول مالية وأسهم مقيدة بالبورصة لدعم سيولة المحفظة وزيادة القيمة المضافة.
                      </p>
                    </div>

                    <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-2xl space-y-2">
                      <span className="text-amber-400 font-bold text-xs block">2. تبديل أصول وإيجار طويل / قصير الأجل</span>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        إبرام اتفاقيات تبديل وتدوير أصول عقارية ورياضية، وتأجير تشغيلي طويل وقصير الأجل للمرافق.
                      </p>
                    </div>

                    <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-2xl space-y-2">
                      <span className="text-purple-400 font-bold text-xs block">3. فرنشايز شركات رياضية عالمية</span>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        امتيازات فرنشايز حصري مع علامات وتوكيلات رياضية دولية وأكاديميات تدريب عالمية.
                      </p>
                    </div>

                    <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-2xl space-y-2 lg:col-span-3">
                      <span className="text-blue-400 font-bold text-xs block">4. الضمانات التنفيذية وتسييل الأصول المليارية</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                        <div className="bg-zinc-950 p-2.5 rounded-xl border border-zinc-800">
                          <span className="font-bold text-zinc-200 block">• التنويع الاستثماري:</span>
                          <span className="text-zinc-400 text-[11px]">توزيع الاستثمارات بين أصول عقارية ثابته، فرنشايز رياضي، وأسهم مالية سائلة.</span>
                        </div>
                        <div className="bg-zinc-950 p-2.5 rounded-xl border border-zinc-800">
                          <span className="font-bold text-zinc-200 block">• إدارة التدفقات النقدية:</span>
                          <span className="text-zinc-400 text-[11px]">حسابات بنكية مخصصة لمتابعة الإيجارات والفرنشايز وأرباح التداول بشكل مستمر.</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* URGENT EXECUTIVE REQUIREMENTS (متطلبات تنفيذية عاجلة) */}
            <div className="bg-zinc-950 border border-red-500/30 rounded-3xl p-6 text-white shadow-2xl space-y-4">
              <div className="flex items-center gap-3 border-b border-zinc-800 pb-3">
                <div className="w-10 h-10 rounded-xl bg-red-600/20 text-red-400 border border-red-500/40 flex items-center justify-center font-black">
                  <ShieldCheck className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-red-400">
                    المتطلبات التنفيذية العاجلة لحوكمة وإدارة المحافظ المالية
                  </h4>
                  <p className="text-xs text-zinc-400">خطوات حاسمة لضمان حماية المستثمرين وفصل الذمم المالية</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-zinc-900 p-4 rounded-2xl border border-zinc-800 space-y-1.5">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>1. فصل الحسابات البنكية</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    فتح حسابات بنكية مخصصة ومنفصلة تماماً لكل محفظة لتجنب اختلاط الأموال وضمان الشفافية.
                  </p>
                </div>

                <div className="bg-zinc-900 p-4 rounded-2xl border border-zinc-800 space-y-1.5">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>2. التسجيل القانوني (SPV)</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    تسجيل محفظة كبار وصغار المستثمرين كشركة ذات غرض خاص (SPV) لحماية حقوق المساهمين.
                  </p>
                </div>

                <div className="bg-zinc-900 p-4 rounded-2xl border border-zinc-800 space-y-1.5">
                  <div className="flex items-center gap-2 text-blue-400 font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>3. التدقيق المالي المعتمد</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    التعاقد مع مكتب محاسبة ومراجعة قانوني مرموق لإعداد الميزانيات والتقارير المالية السنوية.
                  </p>
                </div>

                <div className="bg-zinc-900 p-4 rounded-2xl border border-zinc-800 space-y-1.5">
                  <div className="flex items-center gap-2 text-purple-400 font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>4. العقود والالتزامات</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    إعداد عقود استثمارية وإيجارية ملزمة قانوناً تحفظ حقوق كافة الأطراف والبنك الممول.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* SUB-TAB 4: DEBT & LIQUIDITY MANAGEMENT SECTOR (قطاع إدارة المديونية) */}
      {activeSubTab === 'debt' && (
        <div className="space-y-6 animate-fade-in">
          
          {/* Header Banner */}
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-2xl p-6 text-white shadow-xl space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-zinc-100">
                    قطاع إدارة المديونية والالتزامات المالية والسيولة
                  </h3>
                  <p className="text-xs text-zinc-400">
                    القطاع المسؤول عن سداد الديون الخارجية (البنوك) والداخلية (المستثمرين) بدقة وفي موعدها
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  نسبة تغطية خدمة الدين (DSCR) = 1.8 ✓ (ممتازة)
                </span>
              </div>
            </div>

            {/* Debt Division Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
              
              {/* External Debt (Banks) */}
              <div className="bg-zinc-900/90 border border-zinc-800 p-5 rounded-2xl space-y-3">
                <div className="flex justify-between items-center pb-2 border-b border-zinc-800">
                  <h4 className="font-bold text-sm text-blue-400 flex items-center gap-2">
                    <Landmark className="w-4 h-4" />
                    الديون الخارجية (قرض بنك مصر)
                  </h4>
                  <span className="text-[10px] bg-blue-950 text-blue-400 px-2 py-0.5 rounded font-mono font-bold">
                    أصل القرض: 5,000,000 ج.م
                  </span>
                </div>

                <ul className="space-y-2 text-xs text-zinc-300">
                  <li className="flex justify-between p-2 bg-zinc-950 rounded-lg">
                    <span>قسط سداد القرض الشهري:</span>
                    <span className="font-mono font-bold text-amber-400">90,000 ج.م/شهرياً</span>
                  </li>
                  <li className="flex justify-between p-2 bg-zinc-950 rounded-lg">
                    <span>معدل الفائدة السنوية الميسرة:</span>
                    <span className="font-mono font-bold text-emerald-400">5% سنوياً</span>
                  </li>
                  <li className="flex justify-between p-2 bg-zinc-950 rounded-lg">
                    <span>فترة السماح التأسيسية:</span>
                    <span className="font-bold text-zinc-200">6 أشهر (يبدأ السداد الشهر 7)</span>
                  </li>
                </ul>
              </div>

              {/* Internal Debt (Investors) */}
              <div className="bg-zinc-900/90 border border-zinc-800 p-5 rounded-2xl space-y-3">
                <div className="flex justify-between items-center pb-2 border-b border-zinc-800">
                  <h4 className="font-bold text-sm text-purple-400 flex items-center gap-2">
                    <Handshake className="w-4 h-4" />
                    الديون والالتزامات الداخلية (المستثمرون)
                  </h4>
                  <span className="text-[10px] bg-purple-950 text-purple-400 px-2 py-0.5 rounded font-mono font-bold">
                    كبار وصغار المستثمرين
                  </span>
                </div>

                <ul className="space-y-2 text-xs text-zinc-300">
                  <li className="flex justify-between p-2 bg-zinc-950 rounded-lg">
                    <span>توزيعات أرباح كبار المستثمرين:</span>
                    <span className="font-mono font-bold text-purple-400">سنوية (يناير من كل عام)</span>
                  </li>
                  <li className="flex justify-between p-2 bg-zinc-950 rounded-lg">
                    <span>عائد صغار المستثمرين (2M/شريحة):</span>
                    <span className="font-mono font-bold text-emerald-400">12% - 18% سنوياً تناسبي</span>
                  </li>
                  <li className="flex justify-between p-2 bg-zinc-950 rounded-lg">
                    <span>الاحتياطي النقدي للديون:</span>
                    <span className="font-bold text-emerald-400">تغطية 4.2 شهور قادمة ✓</span>
                  </li>
                </ul>
              </div>

            </div>
          </div>

          {/* Financial KPIs Table for Debt Management */}
          <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-2xl p-5 shadow-sm space-y-3">
            <h4 className="font-bold text-sm text-gray-900 dark:text-zinc-100 flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-500" />
              جدول مؤشرات الأداء الرئيسية لقطاع إدارة المديونية (KPIs)
            </h4>

            <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-zinc-800">
              <table className="w-full text-right border-collapse text-xs">
                <thead>
                  <tr className="bg-gray-100 dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 font-bold border-b border-gray-200 dark:border-zinc-800">
                    <th className="p-3">المؤشر المالي</th>
                    <th className="p-3">الهدف المالي</th>
                    <th className="p-3">الوضع الحالي</th>
                    <th className="p-3">التقييم المستندي</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-zinc-900 text-xs font-mono">
                  <tr className="hover:bg-gray-50 dark:hover:bg-zinc-900/50">
                    <td className="p-3 font-sans font-bold text-gray-900 dark:text-zinc-100">
                      نسبة تغطية خدمة الدين (DSCR)
                    </td>
                    <td className="p-3 text-emerald-600 dark:text-emerald-400 font-bold">≥ 1.5 مرة</td>
                    <td className="p-3 font-bold text-emerald-500">1.8 مرة</td>
                    <td className="p-3 font-sans">
                      <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded text-[10px] font-bold">
                        تغطية ممتازة للبنك ✓
                      </span>
                    </td>
                  </tr>

                  <tr className="hover:bg-gray-50 dark:hover:bg-zinc-900/50">
                    <td className="p-3 font-sans font-bold text-gray-900 dark:text-zinc-100">
                      نسبة الأرباح الموزعة إلى صافي الربح
                    </td>
                    <td className="p-3 text-emerald-600 dark:text-emerald-400 font-bold">≤ 40%</td>
                    <td className="p-3 font-bold text-blue-500">35%</td>
                    <td className="p-3 font-sans">
                      <span className="bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 px-2 py-0.5 rounded text-[10px] font-bold">
                        احتجاز 65% للتوسع ✓
                      </span>
                    </td>
                  </tr>

                  <tr className="hover:bg-gray-50 dark:hover:bg-zinc-900/50">
                    <td className="p-3 font-sans font-bold text-gray-900 dark:text-zinc-100">
                      متوسط فترة سداد الذمم الدائنة
                    </td>
                    <td className="p-3 text-emerald-600 dark:text-emerald-400 font-bold">≤ 30 يوماً</td>
                    <td className="p-3 font-bold text-purple-500">25 يوماً</td>
                    <td className="p-3 font-sans">
                      <span className="bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-400 px-2 py-0.5 rounded text-[10px] font-bold">
                        سداد مبكر منتظم ✓
                      </span>
                    </td>
                  </tr>

                  <tr className="hover:bg-gray-50 dark:hover:bg-zinc-900/50">
                    <td className="p-3 font-sans font-bold text-gray-900 dark:text-zinc-100">
                      نسبة الاحتياطي النقدي للديون
                    </td>
                    <td className="p-3 text-emerald-600 dark:text-emerald-400 font-bold">تغطية 3 شهور</td>
                    <td className="p-3 font-bold text-emerald-500">4.2 شهور</td>
                    <td className="p-3 font-sans">
                      <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded text-[10px] font-bold">
                        أمان سيولة مرتفع ✓
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* FOOTER TABULAR BREAKDOWN ACCORDION / SUMMARY FOR FEASIBILITY */}
      <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-2xl p-5 shadow-sm space-y-4">
        
        {/* Breakdown Items Header & Category Filter */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-gray-100 dark:border-zinc-900">
          <div>
            <h3 className="font-bold text-xs sm:text-sm text-gray-900 dark:text-zinc-100 font-sans flex items-center gap-2">
              <Table className="w-4 h-4 text-blue-500" />
              تفاصيل بنود الإيرادات والمصروفات التشغيلية
            </h3>
            <p className="text-[10px] text-gray-400">جدول تفصيلي يتضمن البحث والتصفية والترتيب لجميع البنود المالية</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Category Filter Pills */}
            <div className="bg-gray-100 dark:bg-zinc-900 p-1 rounded-xl flex items-center text-xs border border-gray-200 dark:border-zinc-800">
              <button
                onClick={() => setTableCategory('all')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  tableCategory === 'all' ? 'bg-emerald-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-800 dark:hover:text-zinc-200'
                }`}
              >
                الكل
              </button>
              <button
                onClick={() => setTableCategory('revenue')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  tableCategory === 'revenue' ? 'bg-emerald-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-800 dark:hover:text-zinc-200'
                }`}
              >
                الإيرادات
              </button>
              <button
                onClick={() => setTableCategory('expense')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  tableCategory === 'expense' ? 'bg-red-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-800 dark:hover:text-zinc-200'
                }`}
              >
                المصروفات
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-2.5" />
              <input
                type="text"
                placeholder="بحث..."
                value={tableSearch}
                onChange={(e) => setTableSearch(e.target.value)}
                className="pr-8 pl-3 py-1.5 text-xs bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 w-32 sm:w-44"
              />
            </div>
          </div>
        </div>

        {/* Breakdown Items Table */}
        <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-zinc-800">
          <table className="w-full text-right border-collapse text-xs">
            <thead>
              <tr className="bg-gray-100 dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 font-bold border-b border-gray-200 dark:border-zinc-800 select-none">
                <th className="p-3 cursor-pointer hover:bg-gray-200 dark:hover:bg-zinc-800 transition-colors" onClick={() => handleSort('name')}>
                  <div className="flex items-center gap-1">
                    <span>البند المالي</span>
                    <ArrowUpDown className="w-3 h-3 text-gray-400" />
                  </div>
                </th>
                <th className="p-3 cursor-pointer hover:bg-gray-200 dark:hover:bg-zinc-800 transition-colors" onClick={() => handleSort('categoryLabel')}>
                  <div className="flex items-center gap-1">
                    <span>التصنيف</span>
                    <ArrowUpDown className="w-3 h-3 text-gray-400" />
                  </div>
                </th>
                <th className="p-3 cursor-pointer hover:bg-gray-200 dark:hover:bg-zinc-800 transition-colors" onClick={() => handleSort('monthly')}>
                  <div className="flex items-center gap-1">
                    <span>القيمة الشهرية</span>
                    <ArrowUpDown className="w-3 h-3 text-gray-400" />
                  </div>
                </th>
                <th className="p-3 cursor-pointer hover:bg-gray-200 dark:hover:bg-zinc-800 transition-colors" onClick={() => handleSort('annual')}>
                  <div className="flex items-center gap-1">
                    <span>القيمة السنوية</span>
                    <ArrowUpDown className="w-3 h-3 text-gray-400" />
                  </div>
                </th>
                <th className="p-3 cursor-pointer hover:bg-gray-200 dark:hover:bg-zinc-800 transition-colors" onClick={() => handleSort('share')}>
                  <div className="flex items-center gap-1">
                    <span>النسبة من الإجمالي</span>
                    <ArrowUpDown className="w-3 h-3 text-gray-400" />
                  </div>
                </th>
                <th className="p-3">ملاحظات التشغيل</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-zinc-900 font-mono">
              {filteredBreakdownItems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-gray-400 font-sans">
                    لا توجد بنود مطابقة لنتائج البحث والتصفية.
                  </td>
                </tr>
              ) : (
                filteredBreakdownItems.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-zinc-900/50 transition-colors">
                    <td className="p-3 font-sans font-bold text-gray-900 dark:text-zinc-100">
                      {item.name}
                    </td>
                    <td className="p-3 font-sans">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        item.category === 'revenue' 
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400' 
                          : 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-400'
                      }`}>
                        {item.categoryLabel}
                      </span>
                    </td>
                    <td className={`p-3 font-bold ${item.category === 'revenue' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'}`}>
                      {item.category === 'revenue' ? '+' : '-'}{item.monthly.toLocaleString()} ج.م
                    </td>
                    <td className="p-3 text-gray-700 dark:text-zinc-300">
                      {item.annual.toLocaleString()} ج.م
                    </td>
                    <td className="p-3 text-gray-700 dark:text-zinc-300">
                      {item.share.toFixed(1)}%
                    </td>
                    <td className="p-3 font-sans text-gray-500 text-[11px]">
                      {item.notes}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Multi-Year Summary Accordion Table */}
        <div className="pt-4 border-t border-gray-100 dark:border-zinc-900 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-xs sm:text-sm text-gray-900 dark:text-zinc-100 flex items-center gap-2 font-sans">
              <Calendar className="w-4 h-4 text-amber-500" />
              مقارنة نتائج السنوات الثلاث الأولى (Multi-Year Comparison)
            </h4>
            <span className="text-[10px] text-gray-400 font-sans">نتائج متوقعة مع معدل نمو سنوي</span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-zinc-800">
            <table className="w-full text-right border-collapse text-xs font-mono">
              <thead>
                <tr className="bg-gray-100 dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 font-bold border-b border-gray-200 dark:border-zinc-800">
                  <th className="p-3 font-sans">السنة المالية</th>
                  <th className="p-3 font-sans">الإيرادات السنوية</th>
                  <th className="p-3 font-sans">المصروفات التشغيلية</th>
                  <th className="p-3 font-sans">أقساط القرض (بنك مصر)</th>
                  <th className="p-3 font-sans">صافي الربح السنوي</th>
                  <th className="p-3 font-sans">معدل العائد (ROI)</th>
                  <th className="p-3 font-sans">ملاحظات الاستقرار</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-zinc-900">
                {sortedMultiYearRows.map((row) => (
                  <tr key={row.year} className="hover:bg-gray-50 dark:hover:bg-zinc-900/50 transition-colors">
                    <td className="p-3 font-sans font-bold text-gray-900 dark:text-zinc-100">
                      {row.yearLabel}
                    </td>
                    <td className="p-3 text-emerald-600 dark:text-emerald-400 font-bold">
                      {row.revenue.toLocaleString()} ج.م
                    </td>
                    <td className="p-3 text-rose-500">
                      {row.expenses.toLocaleString()} ج.م
                    </td>
                    <td className="p-3 text-amber-500">
                      {row.loanPayment.toLocaleString()} ج.م
                    </td>
                    <td className="p-3 font-black text-emerald-500">
                      +{row.netProfit.toLocaleString()} ج.م
                    </td>
                    <td className="p-3 font-bold text-purple-600 dark:text-purple-400">
                      {row.roi.toFixed(1)}%
                    </td>
                    <td className="p-3 font-sans text-[11px] text-gray-500">
                      {row.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
};
