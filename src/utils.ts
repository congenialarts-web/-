/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FinancialInputs, FinancialOutputs, PitchElement } from './types';

export const DEFAULT_FINANCIAL_INPUTS: FinancialInputs = {
  // التكاليف الرأسمالية (بالجنيه المصري EGP)
  landPreparationPerM2: 250, // تمهيد ودك الأرض وتسوية المنسوب للمتر المربع
  artificialTurfPerM2: 850, // عشب صناعي تركي 5 سم مع السليكا والمطاط والتركيب للمتر المربع
  fencingPerM2: 750, // سور حديدي شبكي واقي عالي الارتفاع مع الشباك العلوية للمتر المربع من محيط الملعب
  lightingPoleCost: 35000, // تكلفة العمود الواحد (مواسير 6 متر + كشافات LED عالية الكفاءة 200 واط + الكابلات ولوحة التحكم)
  lightingPolesCount: 12, // إجمالي الأعمدة للموقع (مثلاً 4 لكل ملعب خماسي، و4 للملاعب الأخرى)
  buildingCostPerM2: 7000, // بناء غرف تغيير الملابس والحمامات والإدارة والكافتيريا (تشطيب سوبر لوكس)
  buildingArea: 120, // إجمالي مساحة المباني بالمنطقة الخدمية بالمتر المربع
  otherEquipmentCost: 150000, // رخص، رسوم قانونية، مرمى كرة القدم، شبك كرة سلة، تكييفات، أثاث الإدارة

  // التكاليف التشغيلية الشهرية (بالجنيه المصري EGP)
  managerSalary: 12000, // راتب مدير المشروع
  maintenanceSalary: 6000, // راتب عامل النظافة والصيانة
  securitySalary: 7000, // راتب فرد الأمن والحراسة
  receptionistSalary: 7500, // راتب موظف الاستقبال والحجوزات (شيفتات)
  electricityWater: 18000, // متوسط فواتير الكهرباء والمياه شهرياً
  marketing: 5000, // تسويق إلكتروني وإعلانات ممولة
  contingency: 10000, // مصروفات نثرية وطوارئ صيانة شهرياً

  // الإيرادات المتوقعة (سعر الساعة للحجز)
  footballRentHourDay: 250, // إيجار الملعب الخماسي في الساعة نهاراً (قبل 5 مساءً)
  footballRentHourNight: 350, // إيجار الملعب الخماسي في الساعة ليلاً (بعد 5 مساءً بالإنارة)
  footballHoursDayPerWeek: 18, // متوسط الساعات المحجوزة نهاراً بالأسبوع لكل ملعب
  footballHoursNightPerWeek: 28, // متوسط الساعات المحجوزة ليلاً بالأسبوع لكل ملعب (الطلب أعلى ليلاً)

  basketballRentHour: 150, // إيجار ساعة ملعب السلة
  basketballHoursPerWeek: 12, // عدد ساعات حجز السلة أسبوعياً

  padelRentHour: 300, // إيجار ساعة ملعب البادل/الطائرة
  padelHoursPerWeek: 15, // عدد الساعات أسبوعياً

  cafeteriaMonthlyProfit: 25000, // صافي ربح الكافتيريا (مشروبات ومأكولات خفيفة)
  sponsorshipMonthly: 12000 // إيرادات الإعلانات وبانرات الرعاية المحيطة بالملعب
};

export const INITIAL_PITCH_ELEMENTS: PitchElement[] = [
  {
    id: 'football_1',
    nameAr: 'ملعب خماسي رئيسي (أ)',
    nameEn: 'Football Pitch 1',
    width: 20,
    length: 40,
    color: '#15803d', // green-700
    x: 0,
    y: 0,
    rotation: 0,
    active: true,
    type: 'football_5'
  },
  {
    id: 'football_2',
    nameAr: 'ملعب خماسي رئيسي (ب)',
    nameEn: 'Football Pitch 2',
    width: 20,
    length: 40,
    color: '#166534', // green-800
    x: 20,
    y: 0,
    rotation: 0,
    active: true,
    type: 'football_5'
  },
  {
    id: 'basketball_court',
    nameAr: 'ملعب كرة سلة متعدد',
    nameEn: 'Basketball Court',
    width: 15,
    length: 28,
    color: '#b45309', // amber-700
    x: 0,
    y: 40,
    rotation: 90, // rotated to fit better
    active: true,
    type: 'basketball'
  },
  {
    id: 'padel_court',
    nameAr: 'ملعب بادل تنس / طائرة',
    nameEn: 'Padel / Volleyball Court',
    width: 10,
    length: 20,
    color: '#0369a1', // sky-700
    x: 28,
    y: 40,
    rotation: 0,
    active: true,
    type: 'padel_volleyball'
  },
  {
    id: 'services_area',
    nameAr: 'المبنى الخدمي (كافيه + غرف تغيير)',
    nameEn: 'Services Building & Café',
    width: 10,
    length: 12,
    color: '#374151', // gray-700
    x: 0,
    y: 68,
    rotation: 0,
    active: true,
    type: 'locker_room'
  },
  {
    id: 'parking_area',
    nameAr: 'مواقف السيارات والدخول',
    nameEn: 'Parking & Entrance',
    width: 10,
    length: 15,
    color: '#4b5563', // gray-600
    x: 12,
    y: 68,
    rotation: 0,
    active: true,
    type: 'parking'
  }
];

export function calculateFinancials(inputs: FinancialInputs, elements: PitchElement[]): FinancialOutputs {
  // 1. حساب التكاليف الاستثمارية الكلية (Capital Expenditure - CAPEX)
  let totalInvestment = 0;

  // المساحة الإجمالية للأرض هي 2000 متر مربع
  const totalLandArea = 2000;
  // تكلفة تمهيد دك وتسوية الأرض الإجمالية
  const landPrepCost = totalLandArea * inputs.landPreparationPerM2;
  totalInvestment += landPrepCost;

  // تكلفة الملاعب حسب العناصر النشطة
  elements.forEach((elem) => {
    if (!elem.active) return;

    const area = elem.width * elem.length;
    const perimeter = 2 * (elem.width + elem.length);

    if (elem.type === 'football_5') {
      // نجيل صناعي + دك وسليكا ومطاط
      const turfCost = area * inputs.artificialTurfPerM2;
      // تكلفة الأسوار والشبك للملعب
      const fenceCost = perimeter * inputs.fencingPerM2;
      totalInvestment += turfCost + fenceCost;
    } else if (elem.type === 'basketball') {
      // طلاء أكريليك مخصص ومعدات كرة السلة
      const acrylicCost = area * 600; // تكلفة الأكريليك للمتر
      const basketCost = 40000; // تكلفة البوردات والشبك والخطوط
      const fenceCost = perimeter * inputs.fencingPerM2;
      totalInvestment += acrylicCost + basketCost + fenceCost;
    } else if (elem.type === 'padel_volleyball') {
      // ملاعب البادل تحتاج هيكل زجاج سكيريت وحديد وأرضية عشب بادل أزرق
      const padelStructureCost = 350000; // تكلفة تركيب الملعب بالكامل
      totalInvestment += padelStructureCost;
    } else if (elem.type === 'locker_room') {
      // بناء غرف تغيير ملابس وحمامات وإدارة وتجهيز كافتيريا
      const buildingCost = inputs.buildingArea * inputs.buildingCostPerM2;
      totalInvestment += buildingCost;
    }
  });

  // تكلفة الأعمدة والإنارة للكشافات
  const activeFootballCount = elements.filter(e => e.type === 'football_5' && e.active).length;
  const activeSallaCount = elements.filter(e => e.type === 'basketball' && e.active).length;
  const activePadelCount = elements.filter(e => e.type === 'padel_volleyball' && e.active).length;
  
  // ديناميكياً نحدد الأعمدة المطلوبة
  const calculatedPoles = (activeFootballCount * 4) + (activeSallaCount * 4) + (activePadelCount * 4);
  const lightingCost = calculatedPoles * inputs.lightingPoleCost;
  totalInvestment += lightingCost;

  // المصروفات القانونية ومعدات الصيانة وتجهيز الموقع
  totalInvestment += inputs.otherEquipmentCost;

  // 2. حساب التكاليف التشغيلية الشهرية (Operating Expenditure - OPEX)
  const monthlyOperatingCost = 
    inputs.managerSalary +
    inputs.maintenanceSalary +
    inputs.securitySalary +
    inputs.receptionistSalary +
    inputs.electricityWater +
    inputs.marketing +
    inputs.contingency;

  // 3. حساب الإيرادات الشهرية (Monthly Revenues)
  let monthlyRevenue = 0;

  // إيرادات ملاعب كرة القدم (أسبوعياً وتحول لشهري بضربها في 4.33 أسبوع في الشهر)
  elements.forEach((elem) => {
    if (!elem.active) return;

    if (elem.type === 'football_5') {
      const weeklyRent = 
        (inputs.footballHoursDayPerWeek * inputs.footballRentHourDay) +
        (inputs.footballHoursNightPerWeek * inputs.footballRentHourNight);
      monthlyRevenue += weeklyRent * 4.33; // متوسط الأسابيع في الشهر
    } else if (elem.type === 'basketball') {
      const weeklyRent = inputs.basketballHoursPerWeek * inputs.basketballRentHour;
      monthlyRevenue += weeklyRent * 4.33;
    } else if (elem.type === 'padel_volleyball') {
      const weeklyRent = inputs.padelHoursPerWeek * inputs.padelRentHour;
      monthlyRevenue += weeklyRent * 4.33;
    }
  });

  // إضافة إيرادات الكافتيريا وعقود الرعاية النشطة في حال وجود مبنى خدمي نشط
  const hasServices = elements.find(e => e.type === 'locker_room' && e.active);
  if (hasServices) {
    monthlyRevenue += inputs.cafeteriaMonthlyProfit;
  }
  monthlyRevenue += inputs.sponsorshipMonthly;

  // 4. مؤشرات الجدوى المالية
  const monthlyNetProfit = Math.max(0, monthlyRevenue - monthlyOperatingCost);
  const annualNetProfit = monthlyNetProfit * 12;

  // العائد على الاستثمار المئوي السنوي
  const roiPercentage = totalInvestment > 0 ? (annualNetProfit / totalInvestment) * 100 : 0;

  // فترة استرداد رأس المال بالسنوات
  const paybackPeriodYears = annualNetProfit > 0 ? totalInvestment / annualNetProfit : 99;

  // نقطة التعادل (عدد ساعات حجز ملاعب كرة القدم شهرياً المطلوبة لتغطية التكاليف التشغيلية فقط)
  // بافتراض أن متوسط سعر الساعة لكرة القدم هو مزيج بين نهاراً وليلاً
  const avgRentRate = (inputs.footballRentHourDay + inputs.footballRentHourNight) / 2;
  const breakEvenHoursPerMonth = avgRentRate > 0 ? monthlyOperatingCost / avgRentRate : 0;

  return {
    totalInvestment: Math.round(totalInvestment),
    monthlyOperatingCost: Math.round(monthlyOperatingCost),
    monthlyRevenue: Math.round(monthlyRevenue),
    monthlyNetProfit: Math.round(monthlyNetProfit),
    annualNetProfit: Math.round(annualNetProfit),
    roiPercentage: parseFloat(roiPercentage.toFixed(1)),
    paybackPeriodYears: parseFloat(paybackPeriodYears.toFixed(1)),
    breakEvenHoursPerMonth: Math.round(breakEvenHoursPerMonth)
  };
}
