export interface ProjectFile {
  id: string;
  name: string;
  type: 'video' | 'audio' | 'image' | 'folder';
  size: string;
  resolution?: string;
  fps?: number;
  aspectRatio?: string;
  pixelFormat?: string;
  colorSpace?: string;
  duration?: string;
  pixelAspectRatio?: string;
  fields?: string;
  thumbnailColor?: string;
  children?: ProjectFile[];
}

export interface VideoEffect {
  id: string;
  name: string;
  category: 'تصحيح الألوان' | 'ترشيح (Filters)' | 'انتقالات (Transitions)';
  subCategory: string;
  description: string;
  returnCode: string;
}

export interface PluginItem {
  id: string;
  name: string;
  active: boolean;
  type: string;
  details: string;
}

// Compatibility types for unused previous components
export interface ChatMessage {
  id?: string;
  role?: 'user' | 'model';
  content?: string;
  sender?: string;
  text?: string;
  timestamp?: Date | string;
}

export interface FinancialInputs {
  landPreparationPerM2: number;
  artificialTurfPerM2: number;
  fencingPerM2: number;
  lightingPoleCost: number;
  lightingPolesCount: number;
  buildingCostPerM2: number;
  buildingArea: number;
  otherEquipmentCost: number;
  managerSalary: number;
  maintenanceSalary: number;
  securitySalary: number;
  receptionistSalary: number;
  electricityWater: number;
  marketing: number;
  contingency: number;
  footballRentHourDay: number;
  footballRentHourNight: number;
  footballHoursDayPerWeek: number;
  footballHoursNightPerWeek: number;
  basketballRentHour: number;
  basketballHoursPerWeek: number;
  padelRentHour: number;
  padelHoursPerWeek: number;
  cafeteriaMonthlyProfit: number;
  sponsorshipMonthly: number;
}

export interface FinancialOutputs {
  totalInvestment: number;
  monthlyOperatingCost: number;
  monthlyRevenue: number;
  monthlyNetProfit: number;
  annualNetProfit: number;
  roiPercentage: number;
  paybackPeriodYears: number;
  breakEvenHoursPerMonth: number;
}

export interface PitchElement {
  id: string;
  nameAr: string;
  nameEn: string;
  width: number;
  length: number;
  color: string;
  x: number;
  y: number;
  rotation: number;
  active: boolean;
  type: 'football_5' | 'basketball' | 'padel_volleyball' | 'locker_room' | 'parking';
}

