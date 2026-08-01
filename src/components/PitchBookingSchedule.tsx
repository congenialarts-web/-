import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  Phone,
  DollarSign,
  Plus,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Sparkles,
  Filter,
  Search,
  ChevronRight,
  ChevronLeft,
  TrendingUp,
  BarChart2,
  ShieldAlert,
  Layers,
  FileSpreadsheet,
  Zap,
  Tag,
  Check,
  X,
  Printer
} from 'lucide-react';

export interface BookingSlot {
  id: string;
  pitchId: 1 | 2;
  timeLabel: string; // e.g., "04:00 م - 05:00 م"
  hour24: number; // 8 to 25 (where 25 is 1am)
  status: 'available' | 'booked' | 'academy' | 'maintenance';
  customerName?: string;
  customerPhone?: string;
  teamName?: string;
  priceEGP: number;
  isPeakHour: boolean;
  bookingType?: 'casual' | 'academy' | 'tournament' | 'monthly';
  paymentStatus?: 'paid' | 'deposit' | 'pending';
  depositAmount?: number;
  notes?: string;
}

export function PitchBookingSchedule() {
  // Selected Date state
  const [selectedDate, setSelectedDate] = useState<string>('2026-07-29'); // Today
  const [activePitchFilter, setActivePitchFilter] = useState<'all' | 1 | 2>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'available' | 'booked' | 'academy'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modal / Add booking state
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedSlotForBooking, setSelectedSlotForBooking] = useState<BookingSlot | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    teamName: '',
    bookingType: 'casual' as 'casual' | 'academy' | 'tournament' | 'monthly',
    paymentStatus: 'paid' as 'paid' | 'deposit' | 'pending',
    depositAmount: 100,
    priceEGP: 200,
    notes: ''
  });

  // Initial 18 Hourly Slots (from 8 AM to 2 AM) for Pitch 1 and Pitch 2
  const initialSlots: BookingSlot[] = [
    // Pitch 1 (المبتدئين والأكاديميات)
    { id: 'p1-8', pitchId: 1, timeLabel: '08:00 ص - 09:00 ص', hour24: 8, status: 'academy', customerName: 'أكاديمية النجوم للناشئين', customerPhone: '01012345678', teamName: 'فريق البراعم U12', priceEGP: 200, isPeakHour: false, bookingType: 'academy', paymentStatus: 'paid', notes: 'اشتراك شهري منتظم' },
    { id: 'p1-9', pitchId: 1, timeLabel: '09:00 ص - 10:00 ص', hour24: 9, status: 'academy', customerName: 'أكاديمية النجوم للناشئين', customerPhone: '01012345678', teamName: 'فريق الأشبال U15', priceEGP: 200, isPeakHour: false, bookingType: 'academy', paymentStatus: 'paid', notes: 'اشتراك شهري منتظم' },
    { id: 'p1-10', pitchId: 1, timeLabel: '10:00 ص - 11:00 ص', hour24: 10, status: 'available', priceEGP: 200, isPeakHour: false },
    { id: 'p1-11', pitchId: 1, timeLabel: '11:00 ص - 12:00 م', hour24: 11, status: 'available', priceEGP: 200, isPeakHour: false },
    { id: 'p1-12', pitchId: 1, timeLabel: '12:00 م - 01:00 م', hour24: 12, status: 'maintenance', customerName: 'صيانة دورية ورش نجيلة', priceEGP: 0, isPeakHour: false, notes: 'تمشيط العشب وضبط خطوط الملعب' },
    { id: 'p1-13', pitchId: 1, timeLabel: '01:00 م - 02:00 م', hour24: 13, status: 'available', priceEGP: 200, isPeakHour: false },
    { id: 'p1-14', pitchId: 1, timeLabel: '02:00 م - 03:00 م', hour24: 14, status: 'booked', customerName: 'أحمد محمود العبد', customerPhone: '01122334455', teamName: 'أصدقاء محرم بك', priceEGP: 200, isPeakHour: false, bookingType: 'casual', paymentStatus: 'paid' },
    { id: 'p1-15', pitchId: 1, timeLabel: '03:00 م - 04:00 م', hour24: 15, status: 'available', priceEGP: 200, isPeakHour: false },
    { id: 'p1-16', pitchId: 1, timeLabel: '04:00 م - 05:00 م', hour24: 16, status: 'booked', customerName: 'محمود حسن النقيب', customerPhone: '01299887766', teamName: 'فريق الفرسان', priceEGP: 250, isPeakHour: true, bookingType: 'casual', paymentStatus: 'deposit', depositAmount: 100 },
    { id: 'p1-17', pitchId: 1, timeLabel: '05:00 م - 06:00 م', hour24: 17, status: 'academy', customerName: 'أكاديمية الأبطال الخماسية', customerPhone: '01055443322', teamName: 'تدريب براعم أ', priceEGP: 250, isPeakHour: true, bookingType: 'academy', paymentStatus: 'paid' },
    { id: 'p1-18', pitchId: 1, timeLabel: '06:00 م - 07:00 م', hour24: 18, status: 'booked', customerName: 'طارق عبد الفتاح', customerPhone: '01511223344', teamName: 'شباب المنتزه', priceEGP: 300, isPeakHour: true, bookingType: 'casual', paymentStatus: 'paid' },
    { id: 'p1-19', pitchId: 1, timeLabel: '07:00 م - 08:00 م', hour24: 19, status: 'booked', customerName: 'كابتن ياسر إبراهيم', customerPhone: '01088776655', teamName: 'فريق الشعلة', priceEGP: 300, isPeakHour: true, bookingType: 'casual', paymentStatus: 'paid' },
    { id: 'p1-20', pitchId: 1, timeLabel: '08:00 م - 09:00 م', hour24: 20, status: 'booked', customerName: 'م. إسلام السيد', customerPhone: '01233445566', teamName: 'شركة المقاولون', priceEGP: 300, isPeakHour: true, bookingType: 'casual', paymentStatus: 'paid' },
    { id: 'p1-21', pitchId: 1, timeLabel: '09:00 م - 10:00 م', hour24: 21, status: 'booked', customerName: 'د. خالد مصطفى', customerPhone: '01144556677', teamName: 'أطباء الإسكندرية', priceEGP: 300, isPeakHour: true, bookingType: 'casual', paymentStatus: 'paid' },
    { id: 'p1-22', pitchId: 1, timeLabel: '10:00 م - 11:00 م', hour24: 22, status: 'booked', customerName: 'عمر المختار', customerPhone: '01066778899', teamName: 'شباب بحري', priceEGP: 300, isPeakHour: true, bookingType: 'casual', paymentStatus: 'deposit', depositAmount: 150 },
    { id: 'p1-23', pitchId: 1, timeLabel: '11:00 م - 12:00 ص', hour24: 23, status: 'booked', customerName: 'كابتن هيثم علي', customerPhone: '01277889900', teamName: 'نجوم الليل', priceEGP: 300, isPeakHour: true, bookingType: 'casual', paymentStatus: 'paid' },
    { id: 'p1-24', pitchId: 1, timeLabel: '12:00 ص - 01:00 ص', hour24: 24, status: 'available', priceEGP: 250, isPeakHour: true },
    { id: 'p1-25', pitchId: 1, timeLabel: '01:00 ص - 02:00 ص', hour24: 25, status: 'available', priceEGP: 200, isPeakHour: false },

    // Pitch 2 (المحترفين والمباريات الرسمية)
    { id: 'p2-8', pitchId: 2, timeLabel: '08:00 ص - 09:00 ص', hour24: 8, status: 'available', priceEGP: 200, isPeakHour: false },
    { id: 'p2-9', pitchId: 2, timeLabel: '09:00 ص - 10:00 ص', hour24: 9, status: 'available', priceEGP: 200, isPeakHour: false },
    { id: 'p2-10', pitchId: 2, timeLabel: '10:00 ص - 11:00 ص', hour24: 10, status: 'booked', customerName: 'م. حسام الدين', customerPhone: '01000112233', teamName: 'رواد الأعمال', priceEGP: 200, isPeakHour: false, bookingType: 'casual', paymentStatus: 'paid' },
    { id: 'p2-11', pitchId: 2, timeLabel: '11:00 ص - 12:00 م', hour24: 11, status: 'available', priceEGP: 200, isPeakHour: false },
    { id: 'p2-12', pitchId: 2, timeLabel: '12:00 م - 01:00 م', hour24: 12, status: 'available', priceEGP: 200, isPeakHour: false },
    { id: 'p2-13', pitchId: 2, timeLabel: '01:00 م - 02:00 م', hour24: 13, status: 'booked', customerName: 'سامي عبد العزيز', customerPhone: '01133445566', teamName: 'فريق التحدي', priceEGP: 200, isPeakHour: false, bookingType: 'casual', paymentStatus: 'paid' },
    { id: 'p2-14', pitchId: 2, timeLabel: '02:00 م - 03:00 م', hour24: 14, status: 'available', priceEGP: 200, isPeakHour: false },
    { id: 'p2-15', pitchId: 2, timeLabel: '03:00 م - 04:00 م', hour24: 15, status: 'academy', customerName: 'أكاديمية سبورتنج لكرة القدم', customerPhone: '01244556677', teamName: 'فريق المحترفين U17', priceEGP: 250, isPeakHour: false, bookingType: 'academy', paymentStatus: 'paid' },
    { id: 'p2-16', pitchId: 2, timeLabel: '04:00 م - 05:00 م', hour24: 16, status: 'academy', customerName: 'أكاديمية سبورتنج لكرة القدم', customerPhone: '01244556677', teamName: 'فريق المحترفين U17', priceEGP: 250, isPeakHour: true, bookingType: 'academy', paymentStatus: 'paid' },
    { id: 'p2-17', pitchId: 2, timeLabel: '05:00 م - 06:00 م', hour24: 17, status: 'booked', customerName: 'دوري البنوك والشركات', customerPhone: '01099887711', teamName: 'مباراة بنك مصر × الأهلي', priceEGP: 350, isPeakHour: true, bookingType: 'tournament', paymentStatus: 'paid', notes: 'مباراة رسمية مسجلة بالفيديو' },
    { id: 'p2-18', pitchId: 2, timeLabel: '06:00 م - 07:00 م', hour24: 18, status: 'booked', customerName: 'دوري البنوك والشركات', customerPhone: '01099887711', teamName: 'مباراة فودافون × أورنج', priceEGP: 350, isPeakHour: true, bookingType: 'tournament', paymentStatus: 'paid', notes: 'مباراة رسمية مسجلة بالفيديو' },
    { id: 'p2-19', pitchId: 2, timeLabel: '07:00 م - 08:00 م', hour24: 19, status: 'booked', customerName: 'محمد السعيد النقيب', customerPhone: '01188990011', teamName: 'فريق الفرسان ب', priceEGP: 300, isPeakHour: true, bookingType: 'casual', paymentStatus: 'paid' },
    { id: 'p2-20', pitchId: 2, timeLabel: '08:00 م - 09:00 م', hour24: 20, status: 'booked', customerName: 'شريف العوضي', customerPhone: '01211223344', teamName: 'فريق سبورتنج محرم بك', priceEGP: 300, isPeakHour: true, bookingType: 'casual', paymentStatus: 'paid' },
    { id: 'p2-21', pitchId: 2, timeLabel: '09:00 م - 10:00 م', hour24: 21, status: 'booked', customerName: 'كابتن كريم زكي', customerPhone: '01022334455', teamName: 'فريق الأساطير', priceEGP: 300, isPeakHour: true, bookingType: 'casual', paymentStatus: 'paid' },
    { id: 'p2-22', pitchId: 2, timeLabel: '10:00 م - 11:00 م', hour24: 22, status: 'booked', customerName: 'وليد توفيق', customerPhone: '01533445566', teamName: 'أصدقاء سموحة', priceEGP: 300, isPeakHour: true, bookingType: 'casual', paymentStatus: 'paid' },
    { id: 'p2-23', pitchId: 2, timeLabel: '11:00 م - 12:00 ص', hour24: 23, status: 'booked', customerName: 'رامي جلال', customerPhone: '01155667788', teamName: 'نادي الاتحاد الفرعي', priceEGP: 300, isPeakHour: true, bookingType: 'casual', paymentStatus: 'deposit', depositAmount: 100 },
    { id: 'p2-24', pitchId: 2, timeLabel: '12:00 ص - 01:00 ص', hour24: 24, status: 'booked', customerName: 'أحمد جاد', customerPhone: '01266778899', teamName: 'شباب كينج مريوط', priceEGP: 250, isPeakHour: true, bookingType: 'casual', paymentStatus: 'paid' },
    { id: 'p2-25', pitchId: 2, timeLabel: '01:00 ص - 02:00 ص', hour24: 25, status: 'available', priceEGP: 200, isPeakHour: false }
  ];

  const [slots, setSlots] = useState<BookingSlot[]>(initialSlots);

  // Calculated Stats
  const totalSlotsCount = slots.length; // 36 slots
  const bookedSlotsCount = slots.filter(s => s.status === 'booked' || s.status === 'academy').length;
  const availableSlotsCount = slots.filter(s => s.status === 'available').length;
  const occupancyRate = Math.round((bookedSlotsCount / totalSlotsCount) * 100);

  // Revenue Calculations Today
  const totalRevenueToday = slots
    .filter(s => s.status === 'booked' || s.status === 'academy')
    .reduce((acc, s) => acc + s.priceEGP, 0);

  const totalPotentialRevenue = slots
    .reduce((acc, s) => acc + (s.priceEGP || 250), 0);

  const pitch1Revenue = slots
    .filter(s => s.pitchId === 1 && (s.status === 'booked' || s.status === 'academy'))
    .reduce((acc, s) => acc + s.priceEGP, 0);

  const pitch2Revenue = slots
    .filter(s => s.pitchId === 2 && (s.status === 'booked' || s.status === 'academy'))
    .reduce((acc, s) => acc + s.priceEGP, 0);

  // Open booking modal
  const handleSlotClick = (slot: BookingSlot) => {
    setSelectedSlotForBooking(slot);
    setFormData({
      customerName: slot.customerName || '',
      customerPhone: slot.customerPhone || '',
      teamName: slot.teamName || '',
      bookingType: slot.bookingType || 'casual',
      paymentStatus: slot.paymentStatus || 'paid',
      depositAmount: slot.depositAmount || 100,
      priceEGP: slot.priceEGP || 200,
      notes: slot.notes || ''
    });
    setIsModalOpen(true);
  };

  // Save or Edit booking
  const handleSaveBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlotForBooking) return;

    setSlots(prev => prev.map(s => {
      if (s.id === selectedSlotForBooking.id) {
        return {
          ...s,
          status: 'booked',
          customerName: formData.customerName,
          customerPhone: formData.customerPhone,
          teamName: formData.teamName,
          bookingType: formData.bookingType,
          paymentStatus: formData.paymentStatus,
          depositAmount: formData.depositAmount,
          priceEGP: formData.priceEGP,
          notes: formData.notes
        };
      }
      return s;
    }));

    setIsModalOpen(false);
  };

  // Cancel reservation
  const handleCancelBooking = () => {
    if (!selectedSlotForBooking) return;
    setSlots(prev => prev.map(s => {
      if (s.id === selectedSlotForBooking.id) {
        return {
          ...s,
          status: 'available',
          customerName: undefined,
          customerPhone: undefined,
          teamName: undefined,
          bookingType: undefined,
          paymentStatus: undefined,
          depositAmount: undefined,
          notes: undefined
        };
      }
      return s;
    }));
    setIsModalOpen(false);
  };

  // Filter slots
  const filteredSlots = slots.filter(slot => {
    // Pitch filter
    if (activePitchFilter !== 'all' && slot.pitchId !== activePitchFilter) return false;
    // Status filter
    if (statusFilter !== 'all' && slot.status !== statusFilter) return false;
    // Search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = slot.customerName?.toLowerCase().includes(q);
      const matchPhone = slot.customerPhone?.includes(q);
      const matchTeam = slot.teamName?.toLowerCase().includes(q);
      const matchTime = slot.timeLabel.includes(q);
      if (!matchName && !matchPhone && !matchTeam && !matchTime) return false;
    }
    return true;
  });

  // Group slots by pitch for standard display
  const pitch1Slots = filteredSlots.filter(s => s.pitchId === 1);
  const pitch2Slots = filteredSlots.filter(s => s.pitchId === 2);

  return (
    <div className="space-y-6 text-right font-sans" dir="rtl" id="pitch-booking-schedule-section">
      
      {/* Top Banner & Date Controls */}
      <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-600/20 shrink-0">
              <CalendarIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">نظام إدارة حجز الملاعب الربط المالي المباشر</span>
              </div>
              <h2 className="text-lg font-black text-gray-900 dark:text-zinc-100">
                جدول إشغال وحجوزات الملاعب الخماسية (الملعب 1 والملعب 2)
              </h2>
            </div>
          </div>

          {/* Date Picker Switcher */}
          <div className="flex items-center gap-2 self-start md:self-auto bg-gray-50 dark:bg-zinc-900 p-1.5 rounded-2xl border border-gray-200/80 dark:border-zinc-800 text-xs">
            <button className="p-1.5 rounded-xl hover:bg-gray-200 dark:hover:bg-zinc-800 text-gray-600 dark:text-zinc-400 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 px-3 py-1 font-mono font-bold text-gray-900 dark:text-zinc-100">
              <CalendarIcon className="w-4 h-4 text-emerald-500" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="bg-transparent text-gray-900 dark:text-zinc-100 focus:outline-none cursor-pointer"
              />
            </div>
            <button className="p-1.5 rounded-xl hover:bg-gray-200 dark:hover:bg-zinc-800 text-gray-600 dark:text-zinc-400 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dynamic Key Performance Indicators (KPIs) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          
          {/* Revenue Today Card */}
          <div className="bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-900/50 p-3.5 rounded-2xl space-y-1">
            <div className="flex items-center justify-between text-emerald-700 dark:text-emerald-400">
              <span className="text-xs font-bold">إيراد اليوم المحقق</span>
              <DollarSign className="w-4 h-4" />
            </div>
            <div className="text-xl font-black font-mono text-emerald-800 dark:text-emerald-300">
              {totalRevenueToday.toLocaleString()} <span className="text-xs font-sans">ج.م</span>
            </div>
            <div className="text-[10px] text-emerald-600 dark:text-emerald-500 flex justify-between">
              <span>من أصل {totalPotentialRevenue.toLocaleString()} ج.م</span>
              <span className="font-bold">+{Math.round((totalRevenueToday/totalPotentialRevenue)*100)}% من طاقة اليوم</span>
            </div>
          </div>

          {/* Occupancy Rate Card */}
          <div className="bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-900/50 p-3.5 rounded-2xl space-y-1">
            <div className="flex items-center justify-between text-blue-700 dark:text-blue-400">
              <span className="text-xs font-bold">نسبة إشغال الملاعب</span>
              <BarChart2 className="w-4 h-4" />
            </div>
            <div className="text-xl font-black font-mono text-blue-800 dark:text-blue-300">
              {occupancyRate}%
            </div>
            <div className="text-[10px] text-blue-600 dark:text-blue-500 flex justify-between">
              <span>{bookedSlotsCount} ساعة محجوزة</span>
              <span>{availableSlotsCount} ساعة متاحة</span>
            </div>
          </div>

          {/* Pitch 1 Breakdown */}
          <div className="bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200/80 dark:border-purple-900/50 p-3.5 rounded-2xl space-y-1">
            <div className="flex items-center justify-between text-purple-700 dark:text-purple-400">
              <span className="text-xs font-bold">إيراد الملعب 1 (مبتدئين)</span>
              <Zap className="w-4 h-4" />
            </div>
            <div className="text-xl font-black font-mono text-purple-800 dark:text-purple-300">
              {pitch1Revenue.toLocaleString()} <span className="text-xs font-sans">ج.م</span>
            </div>
            <div className="text-[10px] text-purple-600 dark:text-purple-500">
              أكاديميات + حجز أفراد عادية
            </div>
          </div>

          {/* Pitch 2 Breakdown */}
          <div className="bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/50 p-3.5 rounded-2xl space-y-1">
            <div className="flex items-center justify-between text-amber-700 dark:text-amber-400">
              <span className="text-xs font-bold">إيراد الملعب 2 (محترفين)</span>
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="text-xl font-black font-mono text-amber-800 dark:text-amber-300">
              {pitch2Revenue.toLocaleString()} <span className="text-xs font-sans">ج.م</span>
            </div>
            <div className="text-[10px] text-amber-600 dark:text-amber-500">
              دوريات شركات + حجز ليلي ذروة
            </div>
          </div>

        </div>
      </div>

      {/* Filter and Search Controls Bar */}
      <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        
        {/* Pitch Tabs Filter */}
        <div className="flex items-center gap-1.5 bg-gray-100 dark:bg-zinc-900 p-1 rounded-xl border border-gray-200/80 dark:border-zinc-800 text-xs">
          <button
            onClick={() => setActivePitchFilter('all')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
              activePitchFilter === 'all'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200'
            }`}
          >
            جميع الملاعب (1 و 2)
          </button>
          <button
            onClick={() => setActivePitchFilter(1)}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
              activePitchFilter === 1
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200'
            }`}
          >
            الملعب 1 (مبتدئين والأكاديمية)
          </button>
          <button
            onClick={() => setActivePitchFilter(2)}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
              activePitchFilter === 2
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200'
            }`}
          >
            الملعب 2 (المحترفين والدوريات)
          </button>
        </div>

        {/* Status Filters & Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          
          <div className="flex items-center gap-1 bg-gray-100 dark:bg-zinc-900 p-1 rounded-xl border border-gray-200/80 dark:border-zinc-800 text-[11px]">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                statusFilter === 'all'
                  ? 'bg-zinc-800 text-white'
                  : 'text-gray-600 dark:text-zinc-400'
              }`}
            >
              الكل
            </button>
            <button
              onClick={() => setStatusFilter('available')}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                statusFilter === 'available'
                  ? 'bg-emerald-600 text-white'
                  : 'text-gray-600 dark:text-zinc-400'
              }`}
            >
              شاغر ({slots.filter(s=>s.status==='available').length})
            </button>
            <button
              onClick={() => setStatusFilter('booked')}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                statusFilter === 'booked'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 dark:text-zinc-400'
              }`}
            >
              محجوز ({slots.filter(s=>s.status==='booked').length})
            </button>
            <button
              onClick={() => setStatusFilter('academy')}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                statusFilter === 'academy'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-600 dark:text-zinc-400'
              }`}
            >
              أكاديمية ({slots.filter(s=>s.status==='academy').length})
            </button>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="بحث باسم الحجاز أو التليفون..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-48 bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-gray-900 dark:text-zinc-100 placeholder-gray-400 text-xs rounded-xl pr-8 pl-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>

        </div>

      </div>

      {/* Hourly Slots Matrix Grid Display */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Pitch 1 Column */}
        {(activePitchFilter === 'all' || activePitchFilter === 1) && (
          <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-2xl p-5 shadow-sm space-y-4">
            
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-900 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold text-xs">
                  1
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-zinc-100">
                    الملعب الأول (للمبتدئين والأكاديميات)
                  </h3>
                  <p className="text-[10px] text-gray-400">20م × 30م (600 م²) - نجيلة صناعية تركية 50مم</p>
                </div>
              </div>

              <div className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-lg">
                إجمالي: {pitch1Revenue.toLocaleString()} ج.م
              </div>
            </div>

            {/* Slots List for Pitch 1 */}
            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
              {pitch1Slots.length === 0 ? (
                <div className="text-center py-8 text-gray-400 text-xs">لا توجد ساعات تطابق الفلتر الحالي.</div>
              ) : (
                pitch1Slots.map(slot => (
                  <div
                    key={slot.id}
                    onClick={() => handleSlotClick(slot)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer relative group ${
                      slot.status === 'available'
                        ? 'bg-gray-50/60 dark:bg-zinc-900/30 border-dashed border-gray-300 dark:border-zinc-800 hover:border-emerald-500 dark:hover:border-emerald-500'
                        : slot.status === 'academy'
                        ? 'bg-purple-50/80 dark:bg-purple-950/30 border-purple-200 dark:border-purple-900/50 hover:shadow-md'
                        : slot.status === 'maintenance'
                        ? 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900/50'
                        : 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/50 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      
                      {/* Time Slot Label */}
                      <div className="flex items-center gap-2">
                        <Clock className={`w-3.5 h-3.5 ${
                          slot.status === 'available' ? 'text-gray-400' : slot.status === 'academy' ? 'text-purple-500' : 'text-emerald-500'
                        }`} />
                        <span className="font-mono text-xs font-bold text-gray-800 dark:text-zinc-200">
                          {slot.timeLabel}
                        </span>
                        {slot.isPeakHour && (
                          <span className="text-[9px] bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 px-1.5 py-0.5 rounded font-bold">
                            ذروة
                          </span>
                        )}
                      </div>

                      {/* Status & Price */}
                      <div className="flex items-center gap-2">
                        {slot.status === 'available' ? (
                          <span className="text-[11px] font-bold text-gray-500 flex items-center gap-1 group-hover:text-emerald-600 transition-colors">
                            <Plus className="w-3 h-3" />
                            احجز الآن ({slot.priceEGP} ج.م)
                          </span>
                        ) : slot.status === 'maintenance' ? (
                          <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400">
                            صيانة وإعداد
                          </span>
                        ) : (
                          <div className="text-left font-mono">
                            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 block">
                              {slot.priceEGP} ج.م
                            </span>
                            <span className={`text-[9px] font-sans px-1.5 py-0.2 rounded ${
                              slot.paymentStatus === 'paid' 
                                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300' 
                                : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                            }`}>
                              {slot.paymentStatus === 'paid' ? 'مدفوع بالكامل' : `عربون (${slot.depositAmount} ج.م)`}
                            </span>
                          </div>
                        )}
                      </div>

                    </div>

                    {/* Customer Details if booked */}
                    {slot.status !== 'available' && slot.customerName && (
                      <div className="mt-2 pt-2 border-t border-gray-100 dark:border-zinc-900/80 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5 text-gray-900 dark:text-zinc-100 font-bold">
                          <User className="w-3 h-3 text-gray-400" />
                          <span>{slot.customerName}</span>
                          {slot.teamName && (
                            <span className="text-[10px] text-gray-400 font-normal">({slot.teamName})</span>
                          )}
                        </div>
                        {slot.customerPhone && (
                          <div className="flex items-center gap-1 text-[11px] font-mono text-gray-500">
                            <Phone className="w-3 h-3" />
                            <span>{slot.customerPhone}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

          </div>
        )}

        {/* Pitch 2 Column */}
        {(activePitchFilter === 'all' || activePitchFilter === 2) && (
          <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-2xl p-5 shadow-sm space-y-4">
            
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-900 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold text-xs">
                  2
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-zinc-100">
                    الملعب الثاني (المحترفين والمباريات الرسمية)
                  </h3>
                  <p className="text-[10px] text-gray-400">20م × 30م (600 م²) - نجيلة FIFA Monofilament 50mm</p>
                </div>
              </div>

              <div className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-lg">
                إجمالي: {pitch2Revenue.toLocaleString()} ج.م
              </div>
            </div>

            {/* Slots List for Pitch 2 */}
            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
              {pitch2Slots.length === 0 ? (
                <div className="text-center py-8 text-gray-400 text-xs">لا توجد ساعات تطابق الفلتر الحالي.</div>
              ) : (
                pitch2Slots.map(slot => (
                  <div
                    key={slot.id}
                    onClick={() => handleSlotClick(slot)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer relative group ${
                      slot.status === 'available'
                        ? 'bg-gray-50/60 dark:bg-zinc-900/30 border-dashed border-gray-300 dark:border-zinc-800 hover:border-emerald-500 dark:hover:border-emerald-500'
                        : slot.status === 'academy'
                        ? 'bg-purple-50/80 dark:bg-purple-950/30 border-purple-200 dark:border-purple-900/50 hover:shadow-md'
                        : slot.status === 'maintenance'
                        ? 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900/50'
                        : 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/50 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      
                      {/* Time Slot Label */}
                      <div className="flex items-center gap-2">
                        <Clock className={`w-3.5 h-3.5 ${
                          slot.status === 'available' ? 'text-gray-400' : slot.status === 'academy' ? 'text-purple-500' : 'text-emerald-500'
                        }`} />
                        <span className="font-mono text-xs font-bold text-gray-800 dark:text-zinc-200">
                          {slot.timeLabel}
                        </span>
                        {slot.bookingType === 'tournament' && (
                          <span className="text-[9px] bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 px-1.5 py-0.5 rounded font-bold">
                            بطولة/دوري
                          </span>
                        )}
                      </div>

                      {/* Status & Price */}
                      <div className="flex items-center gap-2">
                        {slot.status === 'available' ? (
                          <span className="text-[11px] font-bold text-gray-500 flex items-center gap-1 group-hover:text-emerald-600 transition-colors">
                            <Plus className="w-3 h-3" />
                            احجز الآن ({slot.priceEGP} ج.م)
                          </span>
                        ) : slot.status === 'maintenance' ? (
                          <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400">
                            صيانة وإعداد
                          </span>
                        ) : (
                          <div className="text-left font-mono">
                            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 block">
                              {slot.priceEGP} ج.م
                            </span>
                            <span className={`text-[9px] font-sans px-1.5 py-0.2 rounded ${
                              slot.paymentStatus === 'paid' 
                                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300' 
                                : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                            }`}>
                              {slot.paymentStatus === 'paid' ? 'مدفوع بالكامل' : `عربون (${slot.depositAmount} ج.م)`}
                            </span>
                          </div>
                        )}
                      </div>

                    </div>

                    {/* Customer Details if booked */}
                    {slot.status !== 'available' && slot.customerName && (
                      <div className="mt-2 pt-2 border-t border-gray-100 dark:border-zinc-900/80 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5 text-gray-900 dark:text-zinc-100 font-bold">
                          <User className="w-3 h-3 text-gray-400" />
                          <span>{slot.customerName}</span>
                          {slot.teamName && (
                            <span className="text-[10px] text-gray-400 font-normal">({slot.teamName})</span>
                          )}
                        </div>
                        {slot.customerPhone && (
                          <div className="flex items-center gap-1 text-[11px] font-mono text-gray-500">
                            <Phone className="w-3 h-3" />
                            <span>{slot.customerPhone}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

          </div>
        )}

      </div>

      {/* Booking Modal Dialog */}
      {isModalOpen && selectedSlotForBooking && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 w-full max-w-lg rounded-2xl shadow-2xl p-6 text-right space-y-4 animate-scale-up" dir="rtl">
            
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-900 pb-3">
              <div className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-emerald-500" />
                <h3 className="text-base font-bold text-gray-900 dark:text-zinc-100">
                  {selectedSlotForBooking.status === 'available' ? 'تسجيل حجز جديد للساعة' : 'تعديل بيانات الحجز'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-zinc-200 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-emerald-50/80 dark:bg-emerald-950/40 p-3 rounded-xl border border-emerald-100 dark:border-emerald-900/40 text-xs flex justify-between items-center font-mono">
              <div>
                <span className="text-gray-500">الملعب: </span>
                <span className="font-bold text-emerald-800 dark:text-emerald-300">
                  {selectedSlotForBooking.pitchId === 1 ? 'الملعب 1 (مبتدئين)' : 'الملعب 2 (محترفين)'}
                </span>
              </div>
              <div>
                <span className="text-gray-500">الوقت: </span>
                <span className="font-bold text-emerald-800 dark:text-emerald-300">
                  {selectedSlotForBooking.timeLabel}
                </span>
              </div>
            </div>

            <form onSubmit={handleSaveBooking} className="space-y-3 text-xs">
              <div>
                <label className="block text-gray-700 dark:text-zinc-300 font-bold mb-1">اسم العميل/المسؤول *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: كابتن أحمد النقيب"
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl py-2 px-3 text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 dark:text-zinc-300 font-bold mb-1">رقم المحمول/واتساب *</label>
                  <input
                    type="text"
                    required
                    placeholder="01012345678"
                    value={formData.customerPhone}
                    onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                    className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl py-2 px-3 font-mono text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 dark:text-zinc-300 font-bold mb-1">اسم الفريق/الجهة</label>
                  <input
                    type="text"
                    placeholder="مثال: فريق الفرسان"
                    value={formData.teamName}
                    onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
                    className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl py-2 px-3 text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 dark:text-zinc-300 font-bold mb-1">نوع الحجز</label>
                  <select
                    value={formData.bookingType}
                    onChange={(e: any) => setFormData({ ...formData, bookingType: e.target.value })}
                    className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl py-2 px-3 text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  >
                    <option value="casual">حجز مباراة فردي (ساعة)</option>
                    <option value="academy">تدريب أكاديمية</option>
                    <option value="tournament">مباراة دوري / شركات</option>
                    <option value="monthly">حجز شهري ثابت</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 dark:text-zinc-300 font-bold mb-1">سعر الساعة (ج.م)</label>
                  <input
                    type="number"
                    value={formData.priceEGP}
                    onChange={(e) => setFormData({ ...formData, priceEGP: Number(e.target.value) })}
                    className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl py-2 px-3 font-mono text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 dark:text-zinc-300 font-bold mb-1">حالة الدفع</label>
                  <select
                    value={formData.paymentStatus}
                    onChange={(e: any) => setFormData({ ...formData, paymentStatus: e.target.value })}
                    className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl py-2 px-3 text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  >
                    <option value="paid">مدفوع بالكامل</option>
                    <option value="deposit">عربون مدفوع</option>
                    <option value="pending">آجل / لم يدفع</option>
                  </select>
                </div>
                {formData.paymentStatus === 'deposit' && (
                  <div>
                    <label className="block text-gray-700 dark:text-zinc-300 font-bold mb-1">مبلغ العربون (ج.م)</label>
                    <input
                      type="number"
                      value={formData.depositAmount}
                      onChange={(e) => setFormData({ ...formData, depositAmount: Number(e.target.value) })}
                      className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl py-2 px-3 font-mono text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-gray-700 dark:text-zinc-300 font-bold mb-1">ملاحظات إضافية</label>
                <textarea
                  rows={2}
                  placeholder="ملاحظات مثل كرة معينة أو طلب تجهيز الكشافات..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl py-2 px-3 text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-zinc-900">
                {selectedSlotForBooking.status !== 'available' && (
                  <button
                    type="button"
                    onClick={handleCancelBooking}
                    className="px-3 py-2 bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 text-rose-600 dark:text-rose-400 font-bold rounded-xl transition-colors"
                  >
                    إلغاء الحجز
                  </button>
                )}
                <div className="flex items-center gap-2 mr-auto">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 font-bold rounded-xl transition-colors"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md transition-colors"
                  >
                    حفظ الحجز
                  </button>
                </div>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
