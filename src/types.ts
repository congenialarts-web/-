export interface LandZone {
  id: string;
  name: string;
  arabicName: string;
  area: number; // in square meters
  count: number;
  dimensions: string;
  description: string;
  specifications: string[];
  equipment: string[];
  baseCost: number; // in EGP
  currentCost: number; // computed
  coordinates: { x: number; y: number; width: number; height: number };
}

export interface FinancialMetrics {
  hourlyRate: number;
  dailyOccupancyHours: number;
  academyMonthlyRevenue: number;
  cafeteriaDailyProfit: number;
  staffCount: number;
  avgStaffSalary: number;
  electricityCost: number;
  waterCost: number;
  maintenanceMonthly: number;
}

export interface GovDocument {
  id: string;
  title: string;
  arabicTitle: string;
  documentNumber: string;
  date: string;
  issuer: string;
  owner: string;
  status: 'approved' | 'under_review' | 'pending';
  statusDetails: string;
  keyContent: string[];
  imageSource?: string; // For descriptive mock visuals or references
  notes: string;
}

export interface GovReviewTask {
  id: string;
  title: string;
  authority: string;
  status: 'completed' | 'in_progress' | 'required' | 'delayed';
  lastUpdated: string;
  progressPercent: number;
  details: string;
  requiredDocuments: string[];
  timeline: { date: string; status: string; note: string }[];
}
