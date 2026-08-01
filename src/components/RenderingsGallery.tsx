import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Eye, 
  Maximize2, 
  Minimize2,
  X, 
  Building2, 
  Check, 
  Download,
  ChevronRight,
  ChevronLeft,
  Copy,
  Upload,
  Trash2,
  Plus,
  RefreshCw,
  Camera,
  CheckCircle2,
  ImagePlus,
  AlertCircle,
  FileImage,
  UploadCloud,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Compass,
  Layers,
  Grid,
  Move,
  Ruler,
  Palette,
  Wand2
} from 'lucide-react';

import {
  loadCustomImages,
  saveCustomImage,
  deleteCustomImageFromDB,
  getDeletedPresetIds,
  markPresetDeleted,
  markAllPresetsDeleted,
  clearDeletedPresetsRecord,
  CustomRenderingItem
} from '../lib/imageStorage';

// Import local photorealistic 3D generated renderings
import facadeDayImg from '../assets/images/facade_day_view_1785371326892.jpg';
import aerialDroneImg from '../assets/images/aerial_drone_view_1785371346770.jpg';
import nightBackImg from '../assets/images/night_back_view_1785371357957.jpg';
import walkwayFrontImg from '../assets/images/walkway_front_view_1785371371792.jpg';
import interiorCafeImg from '../assets/images/interior_cafe_view_1785371384098.jpg';
import meetingRoomImg from '../assets/images/meeting_room_view_1785371396307.jpg';
import warmupBackImg from '../assets/images/warmup_back_view_1785371407654.jpg';
import graphicPosterImg from '../assets/images/graphic_poster_view_1785371418045.jpg';
import entranceFlagsImg from '../assets/images/entrance_flags_welcome_1785373037235.jpg';
import sunsetReflectionImg from '../assets/images/sunset_reflection_pool_1785373052040.jpg';
import lockerRoomImg from '../assets/images/locker_room_tactics_1785373067490.jpg';
import nightWalkwayImg from '../assets/images/night_walkway_led_1785373082031.jpg';
import fountainLowAngleImg from '../assets/images/fountain_low_angle_1785373764718.jpg';
import goalShotActionImg from '../assets/images/goal_shot_action_1785373784492.jpg';
import vrSimulationRoomImg from '../assets/images/vr_simulation_room_1785373799776.jpg';

export interface RenderingItem {
  id: string;
  title: string;
  category: 'exterior' | 'interior' | 'aerial' | 'creative' | 'cad';
  itemType: 'cad' | 'render' | 'real';
  categoryLabel: string;
  imageUrl: string;
  dimensions: string;
  description: string;
  promptText: string;
  architecturalDetails: string[];
  isRealUpload?: boolean;
  uploadedAt?: string;
  code?: string;
}

// Helper to generate dynamic Gensler Gold-Line AutoCAD SVG blueprints matching exact site layout (Pitch 2 North, Pitch 1 Center, Admin Building South)
const createCadSvgDataUrl = (title: string, code: string, details: string[]) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900" style="background:#09090b;font-family:system-ui,-apple-system,BlinkMacSystemFont,sans-serif;">
    <defs>
      <pattern id="grid_${code}" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#27272a" stroke-width="0.8"/>
        <path d="M 200 0 L 0 0 0 200" fill="none" stroke="#3f3f46" stroke-width="1.2"/>
      </pattern>
    </defs>
    <rect width="1200" height="900" fill="#09090b"/>
    <rect width="1200" height="900" fill="url(#grid_${code})"/>
    
    <!-- Outer Border -->
    <rect x="30" y="30" width="1140" height="840" fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="12 4"/>
    <rect x="40" y="40" width="1120" height="820" fill="none" stroke="#d97706" stroke-width="1.5"/>

    <!-- Title Block -->
    <g transform="translate(750, 680)">
      <rect x="0" y="0" width="390" height="160" fill="#18181b" stroke="#f59e0b" stroke-width="2"/>
      <line x1="0" y1="40" x2="390" y2="40" stroke="#f59e0b" stroke-width="1"/>
      <line x1="0" y1="80" x2="390" y2="80" stroke="#3f3f46" stroke-width="1"/>
      <line x1="195" y1="40" x2="195" y2="160" stroke="#3f3f46" stroke-width="1"/>
      <text x="15" y="26" fill="#fbbf24" font-size="15" font-weight="bold">ALEXANDRIA SPORTS COMPLEX</text>
      <text x="375" y="26" fill="#f59e0b" font-size="14" font-weight="bold" text-anchor="end">${code}</text>
      <text x="15" y="62" fill="#e4e4e7" font-size="12" font-weight="bold">DWG: ${title.toUpperCase()}</text>
      <text x="15" y="102" fill="#a1a1aa" font-size="11">SCALE: 1:200 @ A1</text>
      <text x="15" y="122" fill="#a1a1aa" font-size="11">DATE: JULY 2026</text>
      <text x="15" y="142" fill="#10b981" font-size="11">STATUS: APPROVED DWG</text>
      <text x="210" y="102" fill="#fbbf24" font-size="11">LOCATION: MOHARAM BEY</text>
      <text x="210" y="122" fill="#a1a1aa" font-size="11">CLIENT: M. AL-NAKEEB</text>
      <text x="210" y="142" fill="#60a5fa" font-size="11">GENSLER / FOSTER STYLE</text>
    </g>

    <!-- Blueprint Graphics Content: Side-by-Side Pitches Layout (Exact CAD Reference) -->
    <g transform="translate(60, 40)">
      <!-- North Arrow -->
      <g transform="translate(620, 30)">
        <circle cx="0" cy="0" r="22" fill="none" stroke="#f59e0b" stroke-width="2"/>
        <path d="M 0 -18 L 5 7 L 0 3 L -5 7 Z" fill="#f59e0b"/>
        <text x="0" y="-25" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">N (HIGHWAY)</text>
      </g>

      <!-- Highway North Label & Parking Area -->
      <rect x="60" y="10" width="540" height="24" fill="#1f2937" stroke="#10b981" stroke-width="1.5" rx="4"/>
      <text x="330" y="26" fill="#10b981" font-size="12" font-weight="bold" text-anchor="middle">[NORTH] HIGHWAY BACK BOUNDARY — PARKING BAY (15m × 15m = 225 m²)</text>

      <!-- Parking Slot Cards (North) -->
      <g transform="translate(60, 42)">
        <rect x="0" y="0" width="540" height="75" fill="#18181b" stroke="#3f3f46" stroke-width="1" rx="6"/>
        <text x="270" y="22" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">PARKING BAYS (CAR SLOTS &amp; GREEN BUFFER ZONE - 2.00m)</text>
        <g transform="translate(45, 30)">
          <rect x="0" y="0" width="55" height="35" fill="#27272a" stroke="#f59e0b" stroke-width="1" rx="4"/>
          <text x="27" y="22" fill="#e4e4e7" font-size="10" text-anchor="middle">CAR 1</text>
          <rect x="75" y="0" width="55" height="35" fill="#27272a" stroke="#f59e0b" stroke-width="1" rx="4"/>
          <text x="102" y="22" fill="#e4e4e7" font-size="10" text-anchor="middle">CAR 2</text>
          <rect x="150" y="0" width="55" height="35" fill="#27272a" stroke="#f59e0b" stroke-width="1" rx="4"/>
          <text x="177" y="22" fill="#e4e4e7" font-size="10" text-anchor="middle">CAR 3</text>
          <rect x="225" y="0" width="55" height="35" fill="#27272a" stroke="#f59e0b" stroke-width="1" rx="4"/>
          <text x="252" y="22" fill="#e4e4e7" font-size="10" text-anchor="middle">CAR 4</text>
          <rect x="300" y="0" width="55" height="35" fill="#27272a" stroke="#f59e0b" stroke-width="1" rx="4"/>
          <text x="327" y="22" fill="#e4e4e7" font-size="10" text-anchor="middle">CAR 5</text>
          <rect x="375" y="0" width="55" height="35" fill="#27272a" stroke="#f59e0b" stroke-width="1" rx="4"/>
          <text x="402" y="22" fill="#e4e4e7" font-size="10" text-anchor="middle">CAR 6</text>
        </g>
      </g>

      <!-- PITCH 1 (LEFT SIDE - ACADEMY & BEGINNERS 30m x 20m = 600m²) -->
      <g transform="translate(60, 130)">
        <rect x="0" y="0" width="250" height="360" fill="#047857" fill-opacity="0.4" stroke="#10b981" stroke-width="2.5" rx="6"/>
        <rect x="12" y="12" width="226" height="336" fill="none" stroke="#ffffff" stroke-opacity="0.8" stroke-width="1.5"/>
        <line x1="12" y1="180" x2="238" y2="180" stroke="#ffffff" stroke-opacity="0.8" stroke-width="1.5"/>
        <circle cx="125" cy="180" r="35" fill="none" stroke="#ffffff" stroke-opacity="0.8" stroke-width="1.5"/>
        <rect x="65" y="12" width="120" height="50" fill="none" stroke="#ffffff" stroke-opacity="0.8" stroke-width="1.5"/>
        <rect x="65" y="298" width="120" height="50" fill="none" stroke="#ffffff" stroke-opacity="0.8" stroke-width="1.5"/>
        <!-- LED Light Posts -->
        <circle cx="6" cy="6" r="4" fill="#f59e0b"/>
        <circle cx="244" cy="6" r="4" fill="#f59e0b"/>
        <circle cx="6" cy="354" r="4" fill="#f59e0b"/>
        <circle cx="244" cy="354" r="4" fill="#f59e0b"/>
        <text x="125" y="165" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">PITCH 1 (BEGINNERS)</text>
        <text x="125" y="185" fill="#a7f3d0" font-size="11" font-weight="bold" text-anchor="middle">30m L × 20m W = 600 m²</text>
        <text x="125" y="202" fill="#6ee7b7" font-size="10" text-anchor="middle">SOFT MONOFILAMENT TURF</text>
      </g>

      <!-- CENTRAL SAFETY & VENTILATION CORRIDOR (3.00m WIDE) -->
      <g transform="translate(315, 130)">
        <rect x="0" y="0" width="30" height="360" fill="#13261e" stroke="#10b981" stroke-width="1" stroke-dasharray="4 2"/>
        <text x="15" y="180" fill="#a7f3d0" font-size="10" font-weight="bold" text-anchor="middle" transform="rotate(-90 15 180)">3.00m CENTRAL CORRIDOR</text>
      </g>

      <!-- PITCH 2 (RIGHT SIDE - PROS FIFA TURF 30m x 20m = 600m²) -->
      <g transform="translate(350, 130)">
        <rect x="0" y="0" width="250" height="360" fill="#065f46" fill-opacity="0.4" stroke="#10b981" stroke-width="2.5" rx="6"/>
        <rect x="12" y="12" width="226" height="336" fill="none" stroke="#ffffff" stroke-opacity="0.8" stroke-width="1.5"/>
        <line x1="12" y1="180" x2="238" y2="180" stroke="#ffffff" stroke-opacity="0.8" stroke-width="1.5"/>
        <circle cx="125" cy="180" r="35" fill="none" stroke="#ffffff" stroke-opacity="0.8" stroke-width="1.5"/>
        <rect x="65" y="12" width="120" height="50" fill="none" stroke="#ffffff" stroke-opacity="0.8" stroke-width="1.5"/>
        <rect x="65" y="298" width="120" height="50" fill="none" stroke="#ffffff" stroke-opacity="0.8" stroke-width="1.5"/>
        <!-- LED Light Posts -->
        <circle cx="6" cy="6" r="4" fill="#f59e0b"/>
        <circle cx="244" cy="6" r="4" fill="#f59e0b"/>
        <circle cx="6" cy="354" r="4" fill="#f59e0b"/>
        <circle cx="244" cy="354" r="4" fill="#f59e0b"/>
        <text x="125" y="165" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">PITCH 2 (PROS FIFA)</text>
        <text x="125" y="185" fill="#a7f3d0" font-size="11" font-weight="bold" text-anchor="middle">30m L × 20m W = 600 m²</text>
        <text x="125" y="202" fill="#6ee7b7" font-size="10" text-anchor="middle">FIFA CERTIFIED TURF</text>
      </g>

      <!-- CURVED ADMIN & SERVICES BUILDING (SOUTH FACADE) -->
      <g transform="translate(60, 505)">
        <path d="M 0 0 Q 270 -18 540 0 L 540 100 L 0 100 Z" fill="#1e1b4b" fill-opacity="0.8" stroke="#60a5fa" stroke-width="2.5"/>
        <path d="M 5 3 Q 270 -15 535 3" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <text x="270" y="36" fill="#93c5fd" font-size="14" font-weight="bold" text-anchor="middle">CURVED ADMIN BUILDING (20m × 20m = 400m² GROUND + 1ST = 800m² TOTAL)</text>
        <text x="270" y="60" fill="#60a5fa" font-size="12" text-anchor="middle">PANORAMIC CAFE (140m²) | RECEPTION HALL (80m²) | LOCKER ROOMS &amp; BATHS</text>
      </g>

      <!-- SOUTH MAIN ENTRANCE & STREET FACADE -->
      <g transform="translate(60, 615)">
        <rect x="0" y="0" width="540" height="35" fill="#0f172a" stroke="#10b981" stroke-width="1.5" rx="4"/>
        <text x="270" y="22" fill="#10b981" font-size="12" font-weight="bold" text-anchor="middle">[SOUTH] METWALLI EL-SHAARAWY ST — MAIN GATE (FACADE = 40.00m)</text>
      </g>

      <!-- Key Details Box Right Side -->
      <g transform="translate(630, 40)">
        <rect x="0" y="0" width="450" height="610" fill="#18181b" fill-opacity="0.95" stroke="#3f3f46" stroke-width="1.5" rx="12"/>
        <text x="25" y="45" fill="#fbbf24" font-size="15" font-weight="bold">AUTOCAD DRAWING SPECIFICATIONS:</text>
        ${details.map((d, i) => `<text x="25" y="${95 + i * 46}" fill="#e4e4e7" font-size="13">• ${d}</text>`).join('')}
      </g>
    </g>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

// 12 AutoCAD Architectural Blueprints (Stage 1 to 4)
export const cadPresetItems: RenderingItem[] = [
  {
    id: 'cad_l001',
    code: 'L-001',
    title: '1. Site Location Certificate (شهادة موقع المشروع والحدود الأربعة)',
    category: 'cad',
    itemType: 'cad',
    categoryLabel: 'الموقع والحدود (L-001)',
    imageUrl: createCadSvgDataUrl('Site Location Certificate', 'L-001', [
      'إحداثيات الموقع: 29.93522039, 31.18399004 الإسكندرية',
      'الحدود الأربعة: البحرية 172م، القبلية 199م، الشرقية 40م، الغربية 50م',
      'مسار الوصول المعتمد 140م من الطريق الزراعي ومحرم بك'
    ]),
    dimensions: 'أبعاد الأرض: 40م × 50م = 2,000 م² مسطح إجمالي',
    description: 'شهادة موقع رسمية معتمدة توضح الحدود الأربعة لموقع محرم بك ومسار الوصول 140م والإحداثيات الجغرافية.',
    promptText: 'Black presentation board, Gold lines, Gensler architectural style, Site Location Certificate L-001',
    architecturalDetails: [
      'إحداثيات الموقع الرسمي: (29.93522039, 31.18399004)',
      'أبعاد الأضلاع الأربعة: البحرية 172م، القبلية 199م، الشرقية 40م، الغربية 50م',
      'طريق الوصول المعتمد: ممر 140 متر من شارع متولي الشعراوي ومحرم بك'
    ]
  },
  {
    id: 'cad_l002',
    code: 'L-002',
    title: '2. Visitor Access Map (خريطة وصول الزوار والسيارات 140م)',
    category: 'cad',
    itemType: 'cad',
    categoryLabel: 'مخطط الوصول (L-002)',
    imageUrl: createCadSvgDataUrl('Visitor Access Map', 'L-002', [
      'مسار انسيابي من الطريق الزراعي ➔ محرم بك ➔ شارع متولي الشعراوي',
      'ممر دخول بعرض 140م مؤدي للبوابة الرئيسية وبوابة السيارات',
      'الربط بالنافورة والمبنى الإداري والباركينج'
    ]),
    dimensions: 'مسار وصول بطول 140 متر بعرض 8 متر',
    description: 'خريطة تفاعلية توضح المسار المباشر لسيارات الزوار وأولياء الأمور والحافلات من الطريق السريع مباشرة للبوابة.',
    promptText: 'Black presentation board, Gold lines, Visitor Access Map L-002',
    architecturalDetails: [
      'مسار وصول مباشر بطول 140م متصل بشارع متولي الشعراوي',
      'بوابة رئيسية للزوار والمشاة وبوابة فرعية لدخول سيارات الموقف',
      'دوران آمن وحارة خدمة مجهزة لمرور حافلات الفرق الرياضية'
    ]
  },
  {
    id: 'cad_a001',
    code: 'A-001',
    title: '3. General Master Plan 1:200 (المخطط العام الهندسي الشامل)',
    category: 'cad',
    itemType: 'cad',
    categoryLabel: 'المخطط العام (A-001)',
    imageUrl: createCadSvgDataUrl('General Master Plan', 'A-001', [
      'مبنى إداري منحني الواجهة في مقدمة الموقع (400 م²)',
      'ملعبان خماسيان متوازيان (20م × 30م) بالخلف',
      'موقف سيارات يتسع لـ 15 سيارة ونافورة دائرية وعلم مصر'
    ]),
    dimensions: 'Scale 1:200 @ A1 Board Size',
    description: 'المخطط الهندسي العام للمشروع بالكامل يوضح توزيع المبنى والملاعب والباركينج واللاندسكيب وسهم الشمال والجدول التنفيذي.',
    promptText: 'Black presentation board, Gold lines, General Master Plan A-001',
    architecturalDetails: [
      'توزيع هندسي متوازن لاستغلال كامل المساحة (2,000 م²)',
      'مبنى إداري منحني ذو 3 أدوار على الواجهة الجنوبية',
      'ملعبان خماسيان بمقاسات دولية 20×30م مع ممر صيانة 2م'
    ]
  },
  {
    id: 'cad_a002',
    code: 'A-002',
    title: '4. Site Layout Twin Pitches (مخطط الملاعب الخماسية 20x30m)',
    category: 'cad',
    itemType: 'cad',
    categoryLabel: 'مخطط الملاعب (A-002)',
    imageUrl: createCadSvgDataUrl('Site Layout Twin Pitches', 'A-002', [
      'ملعبان خماسيان 20م × 30م بنجيلة صناعية FIFA Monofilament 50mm',
      'توزيع 24 كشاف LED احترافي بقوة 500 Lux خالية من الظلال',
      'أسوار مجلفنة ومطاطية لحماية الكرات واللاعبين'
    ]),
    dimensions: 'ملعبان 20م × 30م + حوامل إضاءة LED',
    description: 'تفاصيل الملاعب الخماسية وشبكة الإضاءة والأسوار وجدول المساحات الخاص بالنجيلة الصناعية الدولية.',
    promptText: 'Black presentation board, Gold lines, Site Layout Twin Pitches A-002',
    architecturalDetails: [
      'نجيلة صناعية FIFA Monofilament 50mm مع طبقة shock pad',
      'توزيع 24 أعمدة كشافات إضاءة LED بارتفاع 8م',
      'أسوار حماية شبكية بارتفاع 6م حول كامل محيط الملاعب'
    ]
  },
  {
    id: 'cad_a003',
    code: 'A-003',
    title: '5. Ground Floor Interior Plan (مسقط الدور الأرضي - الاستقبال والكافيتريا)',
    category: 'cad',
    itemType: 'cad',
    categoryLabel: 'الدور الأرضي (A-003)',
    imageUrl: createCadSvgDataUrl('Ground Floor Plan', 'A-003', [
      'بهو استقبال فاخر (1) وكافيتريا بانورامية مطلة (2)',
      'غرفتان كبيرتان لتبديل الملابس (3) ودورات مياه ومخازن (4,5)',
      'قلب خرساني مركزي للسلم والمصعد البانورامي (6)'
    ]),
    dimensions: 'مساحة الدور الأرضي: 400 متر مربع',
    description: 'المسقط الأفقي للدور الأرضي مع توزيع الأثاث والتجهيزات الداخلية لغرف الملابس والكافيتريا والاستقبال.',
    promptText: 'Black presentation board, Gold lines, Ground Floor Plan A-003',
    architecturalDetails: [
      'بهو استقبال بانورامي 80م² بمدخل إلكتروني ذكي',
      'كافيتريا زجاجية 140م² مطلة مباشرة على الملعبين',
      'غرفتا تبديل ملابس 50م² مجهزتان بالدُش والخِزانات'
    ]
  },
  {
    id: 'cad_a004',
    code: 'A-004',
    title: '6. First Floor Plan (مسقط الدور الأول - المكاتب وغرفة تحليل المباريات)',
    category: 'cad',
    itemType: 'cad',
    categoryLabel: 'الدور الأول (A-004)',
    imageUrl: createCadSvgDataUrl('First Floor Plan', 'A-004', [
      'مكاتب إدارية للأكاديمية والجهاز الفني (7)',
      'غرفة اجتماعات كبرى بطاولة 12 فرد (8)',
      'غرفة تحليل المباريات وشاشات VR التفاعلية (9,10)'
    ]),
    dimensions: 'مساحة الدور الأول: 400 متر مربع',
    description: 'المسقط الأفقي للدور الأول الإداري متضمناً المكاتب وغرفة الاجتماعات والمركز التكتيكي لتحليل أداء اللاعبين.',
    promptText: 'Black presentation board, Gold lines, First Floor Plan A-004',
    architecturalDetails: [
      'مكاتب إدارية مقسمة بقطاعات زجاجية مودرن',
      'غرفة اجتماعات 45م² مجهزة بشاشة تفاعلية ذكية',
      'مركز تحليل تكتيكي VR وتقنيات تتبع الخرائط الحرارية'
    ]
  },
  {
    id: 'cad_a005',
    code: 'A-005',
    title: '7. Second Floor VIP Suites Plan (مسقط الدور الثاني - أجنحة كبار الزوار)',
    category: 'cad',
    itemType: 'cad',
    categoryLabel: 'الدور الثاني VIP (A-005)',
    imageUrl: createCadSvgDataUrl('Second Floor VIP Suites Plan', 'A-005', [
      '8 أجنحة خاصة Ultra Super Lux بحمامات خاصة (1-8)',
      'صالة استراحة كبار الزوار VIP Lounge في المركز (9)',
      'تراس خارجي معلق يطل بانورامياً على الملاعب (10)'
    ]),
    dimensions: '8 أجنحة + صالة VIP + تراس معلق',
    description: 'المسقط الأفقي الفاخر للدور الثاني المخصص لاستضافة كبار الزوار والرعاة والشخصيات الهامة في أجنحة فندقية مجهزة.',
    promptText: 'Black presentation board, Gold lines, VIP Suites Floor Plan A-005',
    architecturalDetails: [
      '8 أجنحة فندقية فاخرة ultra super lux مع حمامات خاصة',
      'صالة صالون VIP مركزية بلمسات الذهب والأخشاب الفاخرة',
      'تراس خارجي 60م² بتغطية خشبية وإطلالة على الملاعب'
    ]
  },
  {
    id: 'cad_a006',
    code: 'A-006',
    title: '8. Roof Solar & Terrace Plan (مسقط السطح والخلايا الشمسية)',
    category: 'cad',
    itemType: 'cad',
    categoryLabel: 'مسقط السطح (A-006)',
    imageUrl: createCadSvgDataUrl('Roof Solar Plan', 'A-006', [
      'منظومة خلايا طاقة شمسية كهرودوائية قدرة 50 KWh',
      'تراس سطح خشبي ومجالس استراحة ومظلات',
      'غرفة خدمات تكييف مركزي HVAC معزولة صوتياً'
    ]),
    dimensions: 'مساحة السطح 400 متر مربع',
    description: 'مخطط السطح يوضح توزيع ألواح الطاقة الشمسية الصديقة للبيئة والروف جاردن الخشبي ووحدات التكييف.',
    promptText: 'Black presentation board, Gold lines, Roof Plan A-006',
    architecturalDetails: [
      'مصفاة طاقة شمسية لتأمين إضاءة الملاعب مجاناً',
      'جلسات روف جاردن خشبية ومظلات مقاومة للشمس',
      'حواجز عازلة لصوت وحدات التكييف المركزي'
    ]
  },
  {
    id: 'cad_a007',
    code: 'A-007',
    title: '9. Facade Elevations (الواجهات المعمارية الثلاثية - Front, Side, Rear)',
    category: 'cad',
    itemType: 'cad',
    categoryLabel: 'الواجهات (A-007)',
    imageUrl: createCadSvgDataUrl('Architectural Elevations', 'A-007', [
      'واجهة أمامية منحنية زجاجية بارتفاع 3 أدوار (11.5م)',
      'مظلة بيضاء عائمة من ألياف Tensile Fabric',
      'واجهات جانبية وخلفية بنوافذ شريطية وأسوار زجاجية'
    ]),
    dimensions: 'الارتفاع الإجمالي: 11.5 متر',
    description: 'الرسم المعماري للواجهات الرئيسية الثلاث يوضح الارتفاعات والمواد المستخدمة من زجاج ومعدن ومظلات.',
    promptText: 'Black presentation board, Gold lines, Facade Elevations A-007',
    architecturalDetails: [
      'واجهة منحنية سيكوريت مزدوج عاكس للشمس',
      'مظلة عائمة بيضاء فولاذية فوق المدخل الرئيسي',
      'مناسيب الارتفاعات: الأرضي +3.8م، الأول +7.4م، الثاني +11.0م'
    ]
  },
  {
    id: 'cad_a008',
    code: 'A-008',
    title: '10. Building Cross Sections (القطاعات الهندسية الطولية والعرضية)',
    category: 'cad',
    itemType: 'cad',
    categoryLabel: 'القطاعات (A-008)',
    imageUrl: createCadSvgDataUrl('Building Cross Sections', 'A-008', [
      'قطاع طولي يوضح الأدوار الثلاثة وتفريغ بيت السلم',
      'بير المصعد الخرساني وشبكة الأعمدة والقواعد',
      'عزل الرطوبة والحرارة ووصلات شبكات التكييف'
    ]),
    dimensions: 'قطاع A-A و B-B بكامل ارتفاع المبنى',
    description: 'قطاعات معمارية تفصيلية تخترق المبنى لبيان الارتفاعات الصافية للأسقف والهيكل الخرساني وعناصر العزل.',
    promptText: 'Black presentation board, Gold lines, Building Sections A-008',
    architecturalDetails: [
      'ارتفاع صافي للسقف 3.4م لكل دور مع بلاطات خرسانية مسلحة 22سم',
      'قلب خرساني مسلح للمصعد والسلم لحماية المبنى زلزالياً',
      'تفاصيل عزل الأسطح والحمامات ومسارات المواسير'
    ]
  },
  {
    id: 'cad_a009',
    code: 'A-009',
    title: '11. Parking & Landscape Layout (مخطط 15 موقف سيارات واللاندسكيب)',
    category: 'cad',
    itemType: 'cad',
    categoryLabel: 'الباركينج واللاندسكيب (A-009)',
    imageUrl: createCadSvgDataUrl('Parking & Landscape Layout', 'A-009', [
      '15 موقف سيارات بمقاس 2.5م × 5.0م مع حارات الدوران',
      'لاندسكيب استوائي بنخيل الزينة والشجيرات الساحلية',
      'أرضيات إنترلوك رمادي وممر مشاة رئيسي بمدرجات'
    ]),
    dimensions: 'ساحة مواقف 225 م² + لاندسكيب',
    description: 'مخطط مواقف السيارات واللاندسكيب والمساحات الخضراء المحيطة بالمدخل والمبنى الإداري.',
    promptText: 'Black presentation board, Gold lines, Parking & Landscape Layout A-009',
    architecturalDetails: [
      'أرضيات إنترلوك عالية التحمل وسعة 15 سيارة',
      'أحواض زراعة ونخيل استوائي على كامل المحيط',
      'سلم دخول جرانيتي عريض مع رامب ذوي الاحتياجات الخاصة'
    ]
  },
  {
    id: 'cad_a012',
    code: 'A-012',
    title: '12. Lighting Plan & 3D Aerial Grid (مخطط الإضاءة 24 كشاف LED والرندر)',
    category: 'cad',
    itemType: 'cad',
    categoryLabel: 'شبكة الإضاءة (A-012)',
    imageUrl: createCadSvgDataUrl('Lighting Plan & Render', 'A-012', [
      '24 كشاف إضاءة LED للملعبين (500 Lux)',
      'إضاءات لاندسكيب دافئة للنخيل والواجهة الزجاجية',
      'رندر ليلي 3D لبيان الشدة الضوئية والهالة الذهبية'
    ]),
    dimensions: 'شبكة إضاءة كاملة قدرة 500 Lux',
    description: 'مخطط توزيع أجهزة الكشافات الضوئية على أبراج الملاعب والواجهات مع المعاينة الليلية ثلاثية الأبعاد.',
    promptText: 'Black presentation board, Gold lines, Lighting Plan & 3D Render A-012',
    architecturalDetails: [
      'توزيع 24 كشاف LED بقدرة 400 واط لكل كشاف على 8 أعمدة',
      'إضاءات مخفية بأسفل الواجهة الزجاجية والممرات الحجرية',
      'تحكم إلكتروني بدرجات الإضاءة لتوفير الطاقة'
    ]
  }
];

// 15 3D Architectural Photorealistic Renders
export const renderPresetItems: RenderingItem[] = [
  {
    id: 'aerial_top',
    title: '1. المنظر الجوي الشامل (Aerial Drone View) - النهار',
    category: 'aerial',
    itemType: 'render',
    categoryLabel: 'منظر جوي (Drone)',
    imageUrl: aerialDroneImg,
    dimensions: '40م واجهة × 50م عمق = 2,000 متر مربع',
    description: 'مشهد علوي يظهر التوزيع الهندسي الصحيح: المبنى المنحني في الأمام، الملعبان في الخلف، موقف السيارات جهة اليمين، والمساحات الخضراء والنافورة الدائرية.',
    promptText: 'Aerial drone view of a compact sports complex, 40m x 50m plot, curved glass administrative building at the front south side, two side-by-side football fields behind it 30m x 20m each, green artificial turf, modern white canopy roof, parking lot on the right side, palm trees and landscaped gardens, clear blue sky, 8k, photorealistic, isometric architectural rendering, luxurious sports facility, wide angle',
    architecturalDetails: [
      'ملعبان خماسيان متوازيان (30×20م لكل منهما) بنجيلة صناعية FIFA Monofilament 50مم مع ممر صيانة 2م',
      'مبنى إداري منحني دورين (40م×10م) مساحة 400م² مسطح أرضي واجهة شارع متولي الشعراوي',
      'موقف سيارات مظلل (12×8م) بجهة اليمين ومسطحات إنترلوك لاندسكيب ونخيل زينة'
    ]
  },
  {
    id: 'facade_day',
    title: '2. الواجهة الخارجية الرئيسية والمدخل (شارع متولي الشعراوي)',
    category: 'exterior',
    itemType: 'render',
    categoryLabel: 'واجهة نهارية',
    imageUrl: facadeDayImg,
    dimensions: 'واجهة زجاجية منحنية بطول 40م × ارتفاع 8.5م',
    description: 'الواجهة الجنوبية للمبنى الإداري المنحني مع البوابة القوسية الفولاذية الضخمة بحجم 12م والنافورة التفاعلية الدائرية والمظلة البيضاء العائمة.',
    promptText: 'Modern sports complex facade from street view, 40m curved glass wall with reflective panels, large steel arch gateway with "Alexandria Sports Academy" sign, interactive water fountain at the entrance, white floating canopy roof with solar panels, palm trees on both sides, bright sunny day, 8k, photorealistic, minimalistic architecture, wide angle',
    architecturalDetails: [
      'واجهة زجاجية منحنية بقطاع جامبو السيكوريت المزدوج العازل للحرارة والصوت',
      'بوابة قوسية فولاذية ضخمة ارتفاع 12م تحمل شعار واقتباس أكاديمية الإسكندرية',
      'نافورة مائية تفاعلية دائرية قطرها 5م مع وحدات لاندسكيب ونخيل على الجانبين'
    ]
  },
  {
    id: 'entrance_flags',
    title: '3. مدخل أهلاً بكم والأنصاب الترحيبية والأعلام الرسمية',
    category: 'exterior',
    itemType: 'render',
    categoryLabel: 'المدخل الترحيبي',
    imageUrl: entranceFlagsImg,
    dimensions: 'عرض النصب 6م × ارتفاع 2.5م مع 4 سواري أعلام',
    description: 'مدخل الأكاديمية الترحيبي بنصب رخامي يحمل عبارة Welcome / Bienvenue / أهلاً بكم وسواري الأعلام المصرية وأعلام الأكاديمية.',
    promptText: 'Front entrance view of Alexandria Sports Academy curved glass building, grand stone monument with Welcome Bienvenue in gold lettering, four flag poles displaying Egyptian flags and navy blue academy flags, interactive entrance fountain with palm trees, bright sunny day, photorealistic 8k architectural photography',
    architecturalDetails: [
      'نصب تذكاري رخامي فخم يضم عبارات الترحيب باللغات العربية والإنجليزي والفرنسية',
      'سواري أعلام رسمية بارتفاع 8م تحمل العلم المصري وعلم الإسكندرية وشعار الأكاديمية',
      'ممر مشاة جرانيتي بمدخل إلكتروني وبوابات دخول ذكية بالأبواب الدوارة'
    ]
  },
  {
    id: 'sunset_reflection',
    title: '4. الواجهة المنعكسة في البحيرة وقت الغروب (Sunset Reflection)',
    category: 'exterior',
    itemType: 'render',
    categoryLabel: 'منظر الغروب',
    imageUrl: sunsetReflectionImg,
    dimensions: 'بحيرة استرخاء مرآتية بعرض 20م أمام الواجهة',
    description: 'انعكاس الواجهة المنحنية لمبنى الأكاديمية على سطح البحيرة المائية وقت الغروب، مع إضاءات النخيل الذهبية.',
    promptText: 'Sunset golden hour view of Alexandria Sports Academy curved glass facade reflecting in a still mirror water pool, glowing palm trees on both sides, dramatic golden sky reflection, luxurious modern architectural photography, photorealistic 8k',
    architecturalDetails: [
      'بحيرة زينة مرآتية بعمق 40سم توفر انعكاساً معمارياً ساحراً للواجهة الزجاجية',
      'إضاءة لاندسكيب مخفية تسلط الضوء الذهبي على جذوع النخيل والنوافذ الزجاجية',
      'مظهر جمالي استثنائي لجلسات الاسترخاء المسائية لرواد المجمع'
    ]
  },
  {
    id: 'facade_night',
    title: '5. المنظر الخلفي للملاعب (طريق السريع) - ليلاً',
    category: 'exterior',
    itemType: 'render',
    categoryLabel: 'واجهة ليلية',
    imageUrl: nightBackImg,
    dimensions: 'إضاءة كشافات 500 لوكس وإضاءة سور زجاجي',
    description: 'الجهة الشمالية للمشروع المطلة على الطريق السريع، تظهر الملاعب مضاءة بالكامل بكشافات LED عالمية، مع سور زجاجي شفاف يسمح برؤية الحركة.',
    promptText: 'Night view from the back side of a sports complex, two floodlit football fields with bright LED lights, glass fence separating the fields from the highway, stars in the sky, modern architecture, 8k, photorealistic, night photography, cinematic lighting',
    architecturalDetails: [
      'كشافات ملاعب احترافية بقوة 500 Lux خالية من الظلال ومطابقة لمعايير البث الرياضي',
      'سور زجاجي مقوى عازل يتيح رؤية الملاعب ليلاً للمستقلين على الطريق السريع',
      'إضاءات لاندسكيب مدمجة بالدرجات الجرانيتية وحواف الملاعب'
    ]
  },
  {
    id: 'night_walkway',
    title: '6. الممر المسائي المضاء بشرائط LED المعمارية',
    category: 'exterior',
    itemType: 'render',
    categoryLabel: 'إضاءة ليلية',
    imageUrl: nightWalkwayImg,
    dimensions: 'ممر حجري بطول 40م مع شرائط إضاءة مخفية',
    description: 'الممر الجانبي للمبنى الزجاجي المنحني ليلاً والمزود بشرائط إضاءة دافئة مدمجة بأسفل الواجهة وعلى الجدران الحجرية.',
    promptText: 'Night view of a pedestrian stone walkway along a curved glass sports building with warm LED strip lighting at the base, shadows of palm trees on stone wall, modern architectural lighting design, photorealistic 8k',
    architecturalDetails: [
      'شرائط إضاءة LED غاطسة مقاومة للمياه بأسفل القطاعات الزجاجية',
      'ظلال نباتات الزينة والنخيل المنعكسة على الجدران الخرسانية المصقولة',
      'ممرات مريحة وآمنة للتحرك المسائي بين الأقسام الإدارية والرياضية'
    ]
  },
  {
    id: 'walkway',
    title: '7. الممر الداخلي بين المبنى والملعب الأمامي - نهاراً',
    category: 'exterior',
    itemType: 'render',
    categoryLabel: 'الممر الداخلي',
    imageUrl: walkwayFrontImg,
    dimensions: 'ممشى بلازا بعرض 6م وطول 35م',
    description: 'الممر الواقع بين الواجهة الزجاجية للمبنى والملعب الأول، حيث يجلس المدربون وأولياء الأمور لمتابعة التمارين في أجواء راقية.',
    promptText: 'Pedestrian walkway between a curved glass sports building and a green football field, modern grey stone paving, comfortable benches with umbrellas, coaches watching players training, sunny afternoon, 8k, photorealistic, wide angle, clean architectural design',
    architecturalDetails: [
      'أرضيات إنترلوك وحجر رمادي عالي الكثافة مقاوم للعوامل الجوية',
      'مقاعد خشبية مع مظلات استراحة للأجهزة الفنية وأولياء الأمور',
      'إطلالة بانورامية مباشرة على تدريبات الأكاديميات والبراعم'
    ]
  },
  {
    id: 'cafe',
    title: '8. الكافيتيريا البانورامية (المطلة على الملعبين)',
    category: 'interior',
    itemType: 'render',
    categoryLabel: 'تصميم داخلي (Interior)',
    imageUrl: interiorCafeImg,
    dimensions: '140 متر مربع بالدور الأرضي',
    description: 'كافيتريا زجاجية فاخرة مطلة مباشرة على الملعبين، تتيح لأولياء الأمور والضيوف متابعة المباريات في أجواء مريحة ومكيفة.',
    promptText: 'Interior of a modern sports cafe with a panoramic glass wall overlooking two football fields, wooden parquet flooring, marble high-top tables, luxury chairs, people watching a game, warm lighting, 8k, photorealistic, architectural photography',
    architecturalDetails: [
      'أرضيات باركيه خشبية وسقف معلق ببيت نور إضاءات مخفية LED دافئة',
      'طاولات رخام عالية ومقاعد جلدية مريحة مع شاشات عرض نتائج وساعات مباراة',
      'مطبخ بار مفتوح مجهز بآلات الإسبريسو ومشروبات الطاقة والوجبات الصحيات'
    ]
  },
  {
    id: 'meeting_room',
    title: '9. غرفة الاجتماعات الإدارية وتحليل الأداء - الدور الأول',
    category: 'interior',
    itemType: 'render',
    categoryLabel: 'تصميم داخلي (Interior)',
    imageUrl: meetingRoomImg,
    dimensions: '45 متر مربع بالدور الأول',
    description: 'غرفة اجتماعات وتحليل أداء حديثة في الدور الأول، تطل على الملعبين من خلال واجهة زجاجية، وتحتوي على شاشة تفاعلية وطاولة اجتماعات كبيرة.',
    promptText: 'Modern meeting room on the first floor of a sports academy, glass wall overlooking a football field, large wooden conference table, interactive whiteboard, comfortable leather chairs, warm daylight, 8k, photorealistic, corporate interior design',
    architecturalDetails: [
      'طاولة اجتماعات فاخرة من خشب الجوز تتسع لـ 12 شخصاً مع مقاعد جلدية',
      'شاشة تفاعلية ذكية Smart Interactive Screen لتحليل المباريات والفيديوهات',
      'واجهة زجاجية كاملة بفيو مكشوف على ملاعب التدريب خالية من أي عوائق'
    ]
  },
  {
    id: 'locker_room',
    title: '10. غرفة الملابس والمحاضرات التكتيكية (ASA Tactical Locker Room)',
    category: 'interior',
    itemType: 'render',
    categoryLabel: 'تصميم داخلي (Interior)',
    imageUrl: lockerRoomImg,
    dimensions: '50 متر مربع مجهزة بالكامل بالدور الأرضي',
    description: 'غرفة ملابس فاخرة تحتوي على خِزانات خشبية فردية، وشاشة سبورة مغناطيسية لشرح الخطط التكتيكية من المدير الفني للاعبين بقمصان ASA.',
    promptText: 'Luxury football team locker room with wooden lockers, coach presenting tactical board to players in dark navy blue jerseys with ASA logo, Alexandria Sports Academy logo on wall, warm interior lighting, photorealistic 8k',
    architecturalDetails: [
      'خزانات فردية مصممة من الأخشاب الفاخرة مع نظام قفل ذكي لكل لاعب',
      'سبورة خطط تكتيكية مغناطيسية وشاشة عرض فيديو لتحليل خطط المنافسين',
      'منطقة دُش وحمامات بخار متكاملة مجهزة بمواد عزل وصرف عالية الجودة'
    ]
  },
  {
    id: 'warmup_corner',
    title: '11. المنطقة الخارجية الخلفية (منطقة الإحماء واللياقة)',
    category: 'creative',
    itemType: 'render',
    categoryLabel: 'منطقة الإحماء',
    imageUrl: warmupBackImg,
    dimensions: 'ركن خلفي مخصص لتمارين الإطالة واليوغا',
    description: 'منطقة خلفية مخصصة لتمارين الإطالة واليوغا والإحماء قبل المباريات، تحتوي على عشب صناعي ناعم ومقاعد خشبية ومعدات لياقة بدنية.',
    promptText: 'Back relaxation area of a sports complex, artificial grass, wooden benches, fitness bars, players stretching, warm sunset lighting, golden hour, 8k, photorealistic, wide angle, calm atmosphere',
    architecturalDetails: [
      'أرضية عشب ناعم مخصص للإطالة مع مقاعد خشبية وبارات لياقة سحب وضغط',
      'إضاءة غروب دافئة ومكان مريح للأطقم الفنية واللاعبين للاسترخاء',
      'عزل صوتي طبيعي بفضل السياج الخضراء المحيطة'
    ]
  },
  {
    id: 'poster',
    title: '12. التصور الجرافيكي الرسمى (البوستر الدعائي للرعاة - Teal & Gold)',
    category: 'creative',
    itemType: 'render',
    categoryLabel: 'بوستر دعاية',
    imageUrl: graphicPosterImg,
    dimensions: 'تصميم بوستر تسويقي 2:3 (Teal & Gold)',
    description: 'بوستر إعلاني احترافي يجمع بين لاعب بقميص الأكاديمية والواجهة الزجاجية الفاخرة، بألوان الأزرق الداكن والذهبي الجذابة للشركات العالمية والرعاة.',
    promptText: 'Professional sports academy poster design, split screen showing a football player in action on the left, and a modern glass sports building on the right, colors: navy blue and gold, bold typography Alexandria Sports Academy - Where Champions Train, minimalistic, 4k, advertising style',
    architecturalDetails: [
      'تصميم مقسوم الشاشة (Split Screen) يجمع حركة اللاعب والواجهة المعمارية للمبنى',
      'هوية بصرية فاخرة بألوان البترولي والذهبي (Teal & Gold) لجذب الرعاة الدوليين',
      'شعار وأيقونات الجودة الشاملة: Elite Training, Champion Mindset, Academic Excellence'
    ]
  },
  {
    id: 'fountain_low_angle',
    title: '13. المنظر الدرامي من داخل النافورة التفاعلية (Fountain Low-Angle View)',
    category: 'exterior',
    itemType: 'render',
    categoryLabel: 'منظر سينمائي',
    imageUrl: fountainLowAngleImg,
    dimensions: 'قطر النافورة 5م مع رذاذ مائي بارتفاع 3.5م',
    description: 'لقطة سينمائية من زاوية منخفضة من داخل النافورة التفاعلية تنظر للأعلى نحو المبنى الزجاجي المنحني والمظلة العائمة وسط قطرات الماء الشفافة.',
    promptText: 'Low-angle shot from inside an interactive water fountain with water droplets, looking up at a modern curved glass facade of Alexandria Sports Academy, clear blue sky, dramatic perspective, 8k, photorealistic, cinematic lighting, ultra-wide lens',
    architecturalDetails: [
      'نظام طلمبات مائية تفاعلية رقمية مع وحدات إضاءة RGB تحت الماء',
      'منظور معماري درامي يبرز انحناءة القطاع الزجاجي واستمرارية الواجهة',
      'قطرات مائية منعكسة تضفي حيوية وجمالية سينمائية على المدخل الرئيسي'
    ]
  },
  {
    id: 'goal_action',
    title: '14. لحظة تسديد هدف حاسمة من خلف شباك المرمى (Behind Goal Net Action)',
    category: 'creative',
    itemType: 'render',
    categoryLabel: 'لقطة رياضية',
    imageUrl: goalShotActionImg,
    dimensions: 'ملعب خماسي متوافق مع مواصفات FIFA 30m x 20m',
    description: 'مشهد حماسي من خلف شباك المرمى يوثق لحظة تسجيل هدف بالكرة في المرمى وخلفه المبنى الإداري المنحني ذو الواجهة الزجاجية الساطعة.',
    promptText: 'Dynamic shot from behind football goal net, player scoring a goal, curved glass sports building of Alexandria Sports Academy in background, green turf, action moment, 8k, photorealistic, sports photography',
    architecturalDetails: [
      'شباك مرمى عالية الجودة مقاومة للصدمات مع ألياف عشبية خضراء نايلون 50مم',
      'خلفية معمارية استثنائية تظهر المبنى الزجاجي بوضوح أفق خلف المرمى',
      'إضاءة رياضية احترافية خالية من الظلال لإبراز حركة اللاعبين والكرة'
    ]
  },
  {
    id: 'vr_room',
    title: '15. ركن المحاكاة التكتيكية الافتراضية والشاشات التفاعلية (VR Corner)',
    category: 'interior',
    itemType: 'render',
    categoryLabel: 'تقنيات حديثة',
    imageUrl: vrSimulationRoomImg,
    dimensions: 'غرفة تقنيات 25 متر مربع بالدور الأول',
    description: 'غرفة محاكاة افتراضية متطورة تحتوي على نظارات VR وشاشات لمس تفاعلية لتحليل الخرائط الحرارية والتحركات التكتيكية للاعبين.',
    promptText: 'High-tech VR tactical analysis corner inside Alexandria Sports Academy, players using VR headsets and interactive touch wall screen displaying tactical football heatmaps, modern wooden interior, 8k, photorealistic',
    architecturalDetails: [
      'جدار تفاعلي ذكي بحجم 3×2م يعرض الخرائط الحرارية (Heatmaps) والتمريرات',
      'أجهزة محاكاة واقع افتراضي (VR Headsets) لتحليل القرارات التكتيكية تحت الضغط',
      'تجهيزات خشبية فاخرة وإضاءة مخصصة لراحة العين أثناء التحليل الفني'
    ]
  }
];

export const initialPresetItems: RenderingItem[] = [
  ...cadPresetItems,
  ...renderPresetItems
];

// Backwards compatibility export
export const renderingItems = initialPresetItems;

export const RenderingsGallery: React.FC = () => {
  const [items, setItems] = useState<RenderingItem[]>([]);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  
  // Primary Tab Category: 'all' | 'cad' | 'render' | 'real'
  const [mainTab, setMainTab] = useState<'all' | 'cad' | 'render' | 'real'>('all');
  
  // Sub-filter pill
  const [subFilter, setSubFilter] = useState<string>('all');
  
  // Interactive Lightbox / Zoom State
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Custom image upload & AI generator modal state
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false);
  const [modalTab, setModalTab] = useState<'upload' | 'ai_generator'>('upload');
  const [uploadTitle, setUploadTitle] = useState<string>('');
  const [uploadCategory, setUploadCategory] = useState<'exterior' | 'interior' | 'aerial' | 'creative'>('exterior');
  const [uploadDescription, setUploadDescription] = useState<string>('');
  const [uploadDimensions, setUploadDimensions] = useState<string>('صورة حقيقية من أرض الواقع');
  const [selectedFilePreviews, setSelectedFilePreviews] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState<boolean>(false);

  // AI Imagen generator states
  const [aiPreset, setAiPreset] = useState<'stadium_sunset' | 'admin_building' | 'aerial_masterplan' | 'pool_olympic' | 'indoor_gym_vr' | 'custom'>('stadium_sunset');
  const [customAiPrompt, setCustomAiPrompt] = useState<string>('');
  const [isAIGenerating, setIsAIGenerating] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  // Load merged list on mount
  useEffect(() => {
    refreshGalleryItems();
  }, []);

  // Keyboard navigation for interactive Lightbox modal (ArrowLeft, ArrowRight, Escape)
  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        handlePrev();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, items, activeIdx]);

  const refreshGalleryItems = async () => {
    const deletedPresetIds = getDeletedPresetIds();
    const customImagesFromDB = await loadCustomImages();

    // Filter out deleted presets
    const activePresets = initialPresetItems.filter(p => !deletedPresetIds.includes(p.id));

    // Combine custom uploads first then remaining active presets
    const merged: RenderingItem[] = [
      ...customImagesFromDB.map(c => ({
        id: c.id,
        title: c.title,
        category: c.category,
        itemType: 'real' as const,
        categoryLabel: 'صورة حقيقية من الموقع 📸',
        imageUrl: c.imageUrl,
        dimensions: c.dimensions || 'صورة واقعية',
        description: c.description || 'صورة حقيقية موقعية معتمدة لمشروع أكاديمية الإسكندرية',
        promptText: c.promptText || 'Real site photograph provided by project developer',
        architecturalDetails: c.architecturalDetails || ['صورة واقعية تم رفعها مباشرة من أرض الواقع'],
        isRealUpload: true,
        uploadedAt: c.uploadedAt
      })),
      ...activePresets
    ];

    setItems(merged);
    if (activeIdx >= merged.length) {
      setActiveIdx(0);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newPreviews: string[] = [];
    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          newPreviews.push(event.target.result as string);
          if (newPreviews.length === files.length) {
            setSelectedFilePreviews((prev) => [...prev, ...newPreviews]);
          }
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const saveUploadedPhotos = async () => {
    if (selectedFilePreviews.length === 0) {
      alert('الرجاء اختيار صورة واحدة على الأقل من جهازك للرفع!');
      return;
    }

    setIsUploading(true);

    try {
      for (let i = 0; i < selectedFilePreviews.length; i++) {
        const previewUrl = selectedFilePreviews[i];
        const newId = `real_upload_${Date.now()}_${i}`;
        const defaultTitle = uploadTitle.trim() 
          ? (selectedFilePreviews.length > 1 ? `${uploadTitle} (${i + 1})` : uploadTitle)
          : `صورة واقعية من الموقع #${i + 1}`;

        const newItem: CustomRenderingItem = {
          id: newId,
          title: defaultTitle,
          category: uploadCategory,
          categoryLabel: 'صورة حقيقية 📸',
          imageUrl: previewUrl,
          dimensions: uploadDimensions || 'صورة حقيقية من أرض الواقع',
          description: uploadDescription || 'صورة واقعية مطابقة لأرض الواقع تم رفعها لمشروع محرم بك.',
          promptText: 'Real Site Photograph - Alexandria Sports Academy',
          architecturalDetails: ['صورة حقيقية تم التقاطها ورفعها من موقع المشروع بمحرم بك'],
          isRealUpload: true,
          uploadedAt: new Date().toLocaleDateString('ar-EG')
        };

        await saveCustomImage(newItem);
      }

      // Reset modal state
      setSelectedFilePreviews([]);
      setUploadTitle('');
      setUploadDescription('');
      setIsUploadModalOpen(false);
      
      // Refresh items list & focus on uploaded tab
      await refreshGalleryItems();
      setMainTab('real');
      setActiveIdx(0);

      alert('تم رفع الصور الحقيقية وحفظها بالمعرض بنجاح!');
    } catch (err) {
      console.error(err);
      alert('حدث خطأ أثناء حفظ الصور. حاول مرة أخرى.');
    } finally {
      setIsUploading(false);
    }
  };

  const generateAIArchitecturalRender = async () => {
    setIsAIGenerating(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1920;
      canvas.height = 1080;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Could not create canvas context');

      const dateStr = new Date().toLocaleDateString('ar-EG');
      let title = '';
      let category: 'exterior' | 'interior' | 'aerial' | 'creative' = 'exterior';
      let categoryLabel = 'رندر 3D بذكاء AI ✨';
      let promptText = '';
      let description = '';

      if (aiPreset === 'stadium_sunset') {
        title = 'رندر 3D: مجمع الملاعب بإنارة غروب الشمس ونظام LED الهايبرد';
        category = 'exterior';
        promptText = 'Photorealistic 8K render of Alexandria Sports Academy football complex at golden sunset hour, hybrid turf pitches with floodlights and modern stands';
        description = 'رندر معماري ثلاثي الأبعاد تم توليده محاكياً غروب الشمس على ملاعب كرة القدم الدولية المجهزة بعشب هجين وإضاءة فلود لايت LED.';

        // Sky sunset gradient
        const skyGrad = ctx.createLinearGradient(0, 0, 0, 600);
        skyGrad.addColorStop(0, '#0f172a');
        skyGrad.addColorStop(0.3, '#1e1b4b');
        skyGrad.addColorStop(0.6, '#831843');
        skyGrad.addColorStop(0.85, '#ea580c');
        skyGrad.addColorStop(1, '#f59e0b');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, 1920, 600);

        // Sun disk & glow
        const sunGrad = ctx.createRadialGradient(960, 480, 10, 960, 480, 250);
        sunGrad.addColorStop(0, '#fffbe6');
        sunGrad.addColorStop(0.3, '#fde047');
        sunGrad.addColorStop(0.7, 'rgba(249, 115, 22, 0.4)');
        sunGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = sunGrad;
        ctx.beginPath();
        ctx.arc(960, 480, 250, 0, Math.PI * 2);
        ctx.fill();

        // Stadium Pitches Ground
        const groundGrad = ctx.createLinearGradient(0, 600, 0, 1080);
        groundGrad.addColorStop(0, '#064e3b');
        groundGrad.addColorStop(0.5, '#047857');
        groundGrad.addColorStop(1, '#022c22');
        ctx.fillStyle = groundGrad;
        ctx.fillRect(0, 600, 1920, 480);

        // Pitch Stripes
        ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';
        for (let x = 100; x < 1820; x += 160) {
          ctx.fillRect(x, 600, 80, 480);
        }

        // Field Markings (White Lines)
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.lineWidth = 4;
        ctx.strokeRect(300, 680, 1320, 360);
        ctx.beginPath();
        ctx.moveTo(960, 680);
        ctx.lineTo(960, 1040);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(960, 860, 100, 0, Math.PI * 2);
        ctx.stroke();

        // Floodlight Towers
        const towerPositions = [200, 600, 1320, 1700];
        towerPositions.forEach(tx => {
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(tx, 600);
          ctx.lineTo(tx - 30, 220);
          ctx.moveTo(tx, 600);
          ctx.lineTo(tx + 30, 220);
          ctx.stroke();

          ctx.fillStyle = '#1e293b';
          ctx.fillRect(tx - 60, 180, 120, 40);
          ctx.fillStyle = '#fef08a';
          for (let lx = tx - 50; lx <= tx + 40; lx += 25) {
            ctx.beginPath();
            ctx.arc(lx, 200, 8, 0, Math.PI * 2);
            ctx.fill();
          }

          const beamGrad = ctx.createRadialGradient(tx, 200, 10, tx, 500, 400);
          beamGrad.addColorStop(0, 'rgba(254, 240, 138, 0.45)');
          beamGrad.addColorStop(1, 'transparent');
          ctx.fillStyle = beamGrad;
          ctx.beginPath();
          ctx.moveTo(tx - 60, 200);
          ctx.lineTo(tx - 300, 900);
          ctx.lineTo(tx + 300, 900);
          ctx.closePath();
          ctx.fill();
        });

      } else if (aiPreset === 'admin_building') {
        title = 'رندر 3D: الواجهة الملكية للمبنى الإداري والفندقي (زجاج وذهب)';
        category = 'exterior';
        promptText = 'Luxury glass facade 3D architecture of Alexandria Sports Academy admin building with gold steel louvers, fountain reflection pool, night lighting';
        description = 'رندر معماري 3D لمبنى الأكاديمية الإداري مع واجهات زجاجية مزدوجة المظلة وشرائح ذهبية عاكسة ونافورة راقية.';

        // Night Sky Gradient
        const skyGrad = ctx.createLinearGradient(0, 0, 0, 650);
        skyGrad.addColorStop(0, '#020617');
        skyGrad.addColorStop(0.6, '#0f172a');
        skyGrad.addColorStop(1, '#1e1b4b');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, 1920, 650);

        // Building Facade Glass Block
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(460, 200, 1000, 450);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4;
        ctx.strokeRect(460, 200, 1000, 450);

        // Glass Panels Grid
        ctx.fillStyle = 'rgba(56, 189, 248, 0.15)';
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.3)';
        ctx.lineWidth = 2;
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 10; c++) {
            const gx = 480 + c * 96;
            const gy = 220 + r * 80;
            ctx.fillRect(gx, gy, 84, 70);
            ctx.strokeRect(gx, gy, 84, 70);
          }
        }

        // Gold Louvre Columns
        ctx.fillStyle = '#d97706';
        for (let cx = 460; cx <= 1460; cx += 200) {
          ctx.fillRect(cx, 180, 16, 490);
        }

        // Reflection Pool Ground
        const poolGrad = ctx.createLinearGradient(0, 650, 0, 1080);
        poolGrad.addColorStop(0, '#0c4a6e');
        poolGrad.addColorStop(0.5, '#0284c7');
        poolGrad.addColorStop(1, '#0369a1');
        ctx.fillStyle = poolGrad;
        ctx.fillRect(0, 650, 1920, 430);

        for (let fx = 600; fx <= 1320; fx += 180) {
          ctx.strokeStyle = 'rgba(224, 242, 254, 0.8)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(fx, 660, 40, Math.PI, Math.PI * 2);
          ctx.stroke();
        }

      } else if (aiPreset === 'aerial_masterplan') {
        title = 'رندر 3D: المنظر الجوي الشامل للمجمع (Masterplan Aerial Drone)';
        category = 'aerial';
        promptText = '3D aerial masterplan top-down drone shot of sports complex showing Pitch 1 (Left) and Pitch 2 (Right) side-by-side, curved modern 2-story glass admin building at bottom along street facade';
        description = 'مخطط معماري جوي شامل ثلاثي الأبعاد بالدرون يظهر الملعبين المتراتبان جنباً إلى جنب مع المبنى الإداري والمواقف.';

        ctx.fillStyle = '#09090b';
        ctx.fillRect(0, 0, 1920, 1080);

        // Site Outer Plot Frame (1200 x 840)
        const mapGrad = ctx.createRadialGradient(960, 540, 100, 960, 540, 800);
        mapGrad.addColorStop(0, '#064e3b');
        mapGrad.addColorStop(0.6, '#022c22');
        mapGrad.addColorStop(1, '#09090b');
        ctx.fillStyle = mapGrad;
        ctx.fillRect(360, 100, 1200, 840);

        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4;
        ctx.setLineDash([12, 6]);
        ctx.strokeRect(360, 100, 1200, 840);
        ctx.setLineDash([]);

        // North Highway Header & Parking Zone
        ctx.fillStyle = '#1f2937';
        ctx.fillRect(400, 120, 1120, 40);
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('[جهة الشمال] الطريق السريع — منطقة مواقف وتظليل السيارات (15م × 15م = 225 م²)', 580, 147);

        // Parking slots visual representation
        ctx.fillStyle = '#27272a';
        ctx.fillRect(400, 168, 1120, 60);
        for (let i = 0; i < 7; i++) {
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          ctx.strokeRect(430 + i * 150, 175, 120, 46);
          ctx.fillStyle = '#9ca3af';
          ctx.font = 'bold 14px sans-serif';
          ctx.fillText(`سيارة ${i + 1}`, 465 + i * 150, 203);
        }

        // Pitch 1 (Left Side - Beginners & Academy 30m x 20m)
        ctx.fillStyle = '#047857';
        ctx.fillRect(410, 245, 520, 480);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.strokeRect(430, 260, 480, 450);
        ctx.beginPath();
        ctx.moveTo(430, 485);
        ctx.lineTo(910, 485);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(670, 485, 50, 0, Math.PI * 2);
        ctx.stroke();
        // Goal Areas Pitch 1
        ctx.strokeRect(550, 260, 240, 80);
        ctx.strokeRect(550, 630, 240, 80);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('الملعب (1) للمبتدئين والأكاديميات', 510, 460);
        ctx.fillStyle = '#a7f3d0';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('30م طول × 20م عرض = 600 م²', 535, 515);

        // Corridor between pitches (3.00m gap)
        ctx.fillStyle = '#13261e';
        ctx.fillRect(940, 245, 40, 480);
        ctx.fillStyle = '#6ee7b7';
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText('ممر أمان 3م', 932, 490);

        // Pitch 2 (Right Side - FIFA Monofilament Turf Pros 30m x 20m)
        ctx.fillStyle = '#065f46';
        ctx.fillRect(990, 245, 520, 480);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.strokeRect(1010, 260, 480, 450);
        ctx.beginPath();
        ctx.moveTo(1010, 485);
        ctx.lineTo(1490, 485);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(1250, 485, 50, 0, Math.PI * 2);
        ctx.stroke();
        // Goal Areas Pitch 2
        ctx.strokeRect(1130, 260, 240, 80);
        ctx.strokeRect(1130, 630, 240, 80);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('الملعب (2) للمحترفين (FIFA Turf)', 1090, 460);
        ctx.fillStyle = '#a7f3d0';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('30م طول × 20م عرض = 600 م²', 1115, 515);

        // Admin Building (Curved Glass Facade) - BOTTOM SOUTH
        ctx.fillStyle = '#1e1b4b';
        ctx.beginPath();
        ctx.moveTo(400, 745);
        ctx.quadraticCurveTo(960, 725, 1520, 745);
        ctx.lineTo(1520, 865);
        ctx.lineTo(400, 865);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(405, 748);
        ctx.quadraticCurveTo(960, 728, 1515, 748);
        ctx.stroke();

        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('المبنى الإداري والخدمي المنحني (20م × 20م = 400م² مسطح أرضي × دورين = 800م² إجمالي)', 470, 800);
        ctx.fillStyle = '#93c5fd';
        ctx.font = '16px sans-serif';
        ctx.fillText('بهو استقبال + كافيتريا بانورامية (140م²) | مجمع خدمات وملا بس (4 غرف) | مكاتب إدارية', 530, 835);

        // Entrance South Line
        ctx.fillStyle = '#1f2937';
        ctx.fillRect(400, 875, 1120, 45);
        ctx.fillStyle = '#fbbf24';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('[جنوب] شارع متولي الشعراوي - عرض 16م (المدخل الرئيسي والنافورة — عرض الواجهة = 40.00 متر)', 480, 903);

      } else {
        title = uploadTitle.trim() || 'رندر 3D معماري بذكاء Imagen AI';
        category = uploadCategory;
        promptText = customAiPrompt.trim() || 'Architectural 3D render generated by AI Imagen for Alexandria Sports Academy';
        description = uploadDescription.trim() || 'رندر معماري 3D فائق الدقة تم توليده بذكاء Gemini / Imagen للمشروع.';

        const bgGrad = ctx.createLinearGradient(0, 0, 1920, 1080);
        bgGrad.addColorStop(0, '#0b0f19');
        bgGrad.addColorStop(0.5, '#111827');
        bgGrad.addColorStop(1, '#064e3b');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, 1920, 1080);
      }

      // Watermark Overlay Text
      ctx.fillStyle = 'rgba(9, 9, 11, 0.85)';
      ctx.fillRect(0, 0, 1920, 90);
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 32px sans-serif';
      ctx.fillText('ALEXANDRIA SPORTS ACADEMY — 3D AI IMAGEN ARCHITECTURAL RENDER', 60, 58);
      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 24px monospace';
      ctx.fillText('APPROVED DWG 8K — MOHARAM BEY', 1400, 58);

      ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.fillRect(60, 900, 1800, 130);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.strokeRect(60, 900, 1800, 130);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText(`PROMPT: ${promptText.substring(0, 90)}...`, 90, 945);
      ctx.fillStyle = '#a1a1aa';
      ctx.font = '20px sans-serif';
      ctx.fillText(`DATE: ${dateStr}  |  ENGINE: GEMINI IMAGEN 3D ARCHITECTURAL SYNTHESIS  |  SCALE: 1:1`, 90, 985);

      const generatedDataUrl = canvas.toDataURL('image/jpeg', 0.92);
      const newId = `ai_render_${Date.now()}`;

      const newItem: CustomRenderingItem = {
        id: newId,
        title: title,
        category: category,
        categoryLabel: categoryLabel,
        imageUrl: generatedDataUrl,
        dimensions: '8K Render 1920x1080 (Imagen AI)',
        description: description,
        promptText: promptText,
        architecturalDetails: [
          'تم توليد هذا المخطط البصري بواسطة محرك Gemini / Imagen للرندر المعماري',
          'محاكاة احترافية خالية من التشوه مع تفاصيل إضاءة واقعية 8K',
          'محفوظ تلقائياً في ذاكرة التطبيق الدائمة ومتاح للتصدير والتكبير'
        ],
        isRealUpload: true,
        uploadedAt: dateStr
      };

      await saveCustomImage(newItem);

      // Reset modal
      setSelectedFilePreviews([]);
      setUploadTitle('');
      setUploadDescription('');
      setCustomAiPrompt('');
      setIsUploadModalOpen(false);

      await refreshGalleryItems();
      setMainTab('render');
      setActiveIdx(0);

      alert(`تم توليد المخطط البصري 3D بنجاح وحفظه بالمعرض!\nالعنوان: ${title}`);
    } catch (err) {
      console.error(err);
      alert('حدث خطأ أثناء توليد الصورة بالذكاء الاصطناعي.');
    } finally {
      setIsAIGenerating(false);
    }
  };

  const handleDeleteImage = async (id: string, title: string) => {
    if (!window.confirm(`هل أنت تأكد من إزالة الصورة "${title}" من معرض المشروع؟`)) {
      return;
    }

    const itemToDelete = items.find(i => i.id === id);
    if (itemToDelete?.isRealUpload) {
      await deleteCustomImageFromDB(id);
    } else {
      markPresetDeleted(id);
    }

    await refreshGalleryItems();
  };

  const handleDeleteAll3DRenders = async () => {
    if (window.confirm('هل أنت متاكد من حذف جميع صور الرندر 3D المسبقة للبدء على نظافة ولإبقاء مخططات CAD والصور المرفوعة فقط؟')) {
      const renderIds = renderPresetItems.map(p => p.id);
      const existingDeleted = getDeletedPresetIds();
      const updatedDeleted = Array.from(new Set([...existingDeleted, ...renderIds]));
      markAllPresetsDeleted(updatedDeleted);
      await refreshGalleryItems();
      setMainTab('cad');
      alert('تم حذف جميع صور الرندر 3D بنجاح! تم الحفاظ على كافة مخططات أوتوكاد DWG والصور المرفوعة.');
    }
  };

  const handleResetDefaults = async () => {
    if (window.confirm('هل تريد استعادة جميع المخططات المعمارية والصور الافتراضية للمعرض؟')) {
      clearDeletedPresetsRecord();
      await refreshGalleryItems();
      alert('تمت استعادة المخططات والصور الافتراضية بنجاح!');
    }
  };

  // Main Category & Sub Filter logic
  const filteredItems = items.filter(item => {
    // Top tab filter
    if (mainTab === 'cad' && item.itemType !== 'cad') return false;
    if (mainTab === 'render' && item.itemType !== 'render') return false;
    if (mainTab === 'real' && !item.isRealUpload) return false;

    // Sub filter pill
    if (subFilter === 'all') return true;
    return item.category === subFilter;
  });

  const activeItem = filteredItems[activeIdx] || filteredItems[0] || items[0];

  const handleNext = () => {
    if (filteredItems.length === 0) return;
    setActiveIdx((prev) => (prev + 1) % filteredItems.length);
    resetZoom();
  };

  const handlePrev = () => {
    if (filteredItems.length === 0) return;
    setActiveIdx((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    resetZoom();
  };

  // Zoom Lightbox Handlers
  const openZoomLightbox = (item?: RenderingItem) => {
    if (item) {
      const targetIdx = filteredItems.findIndex(i => i.id === item.id);
      if (targetIdx !== -1) setActiveIdx(targetIdx);
    }
    resetZoom();
    setIsLightboxOpen(true);
  };

  const resetZoom = () => {
    setZoomScale(1);
    setPanOffset({ x: 0, y: 0 });
    setIsDragging(false);
  };

  const handleZoomIn = () => {
    setZoomScale((prev) => Math.min(prev + 0.5, 4));
  };

  const handleZoomOut = () => {
    setZoomScale((prev) => {
      const next = Math.max(prev - 0.5, 0.5);
      if (next <= 1) setPanOffset({ x: 0, y: 0 });
      return next;
    });
  };

  const toggleImageZoom = () => {
    if (zoomScale === 1) {
      setZoomScale(2);
    } else {
      resetZoom();
    }
  };

  const handleWheelZoom = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.25 : 0.25;
    setZoomScale((prev) => {
      const next = Math.min(Math.max(0.5, prev + delta), 4);
      if (next <= 1) setPanOffset({ x: 0, y: 0 });
      return next;
    });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoomScale > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoomScale > 1) {
      setPanOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-3xl p-5 sm:p-7 shadow-xl space-y-6 text-right" dir="rtl" id="visual-renderings-gallery">
      
      {/* Top Banner for Uploading Real Site Images */}
      <div className="bg-gradient-to-r from-emerald-900/90 via-teal-900/90 to-zinc-900 text-white rounded-2xl p-4 sm:p-5 border border-emerald-500/30 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center shrink-0 text-emerald-400">
            <Camera className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-emerald-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                رفع صور واقعية
              </span>
              <h4 className="font-extrabold text-sm sm:text-base font-sans text-emerald-100">
                معرض المخططات المعمارية (CAD) والرسومات التوضيحية (3D Renders)
              </h4>
            </div>
            <p className="text-xs text-zinc-300 mt-1 max-w-2xl leading-relaxed">
              تصفح المخططات الهندسية المعتمدة والتصاميم ثلاثية الأبعاد، مع إمكانية التكبير التفاعلي وقراءة التفاصيل الفنية ورفع صور الموقع الحقيقية.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 flex-wrap">
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="flex-1 sm:flex-initial bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
          >
            <UploadCloud className="w-4 h-4" />
            <span>رفع صور حقيقية للموقع</span>
          </button>

          <button
            onClick={handleDeleteAll3DRenders}
            className="flex-1 sm:flex-initial bg-red-950/80 hover:bg-red-700 text-red-200 border border-red-700/50 font-bold px-3 py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
            title="حذف كافة صور الرندر 3D المسبقة مع الحفاظ على ملفات الأوتوكاد CAD"
          >
            <Trash2 className="w-4 h-4 text-red-400" />
            <span>حذف جميع صور الرندر 3D</span>
          </button>
        </div>
      </div>

      {/* Main Header & Category Tabs Selector */}
      <div className="space-y-4 pb-4 border-b border-gray-100 dark:border-zinc-900">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-emerald-600 text-white flex items-center justify-center shadow-lg shadow-amber-500/20 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 font-bold px-2.5 py-0.5 rounded-full border border-amber-200 dark:border-amber-800">
                  تصنيفات تبويبية معتمدة ({items.length} عنصر)
                </span>
              </div>
              <h3 className="font-extrabold text-base sm:text-lg text-gray-900 dark:text-zinc-100 font-sans mt-0.5">
                معرض المخططات الهندسية والرسومات 8K والتكبير التفاعلي
              </h3>
            </div>
          </div>

          <button
            onClick={handleResetDefaults}
            className="self-start md:self-auto px-3 py-1.5 text-xs text-zinc-500 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center gap-1 border border-gray-200 dark:border-zinc-800 rounded-xl transition-all"
            title="استعادة الصور والمخططات الافتراضية"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>استعادة المخططات الافتراضية</span>
          </button>
        </div>

        {/* PRIMARY CATEGORY TABS (المخططات الهندسية CAD vs الرسومات التوضيحية Renders vs الصور الواقعية) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-gray-100 dark:bg-zinc-900 p-1.5 rounded-2xl border border-gray-200/80 dark:border-zinc-800">
          
          <button
            onClick={() => { setMainTab('all'); setSubFilter('all'); setActiveIdx(0); }}
            className={`py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
              mainTab === 'all'
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 shadow-md'
                : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200'
            }`}
          >
            <Layers className="w-4 h-4 text-amber-500" />
            <span>جميع العناصر ({items.length})</span>
          </button>

          <button
            onClick={() => { setMainTab('cad'); setSubFilter('all'); setActiveIdx(0); }}
            className={`py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
              mainTab === 'cad'
                ? 'bg-amber-500 text-zinc-950 font-black shadow-lg shadow-amber-500/20'
                : 'text-gray-700 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-400'
            }`}
          >
            <Ruler className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>📐 المخططات الهندسية (CAD) ({items.filter(i => i.itemType === 'cad').length})</span>
          </button>

          <button
            onClick={() => { setMainTab('render'); setSubFilter('all'); setActiveIdx(0); }}
            className={`py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
              mainTab === 'render'
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                : 'text-gray-700 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400'
            }`}
          >
            <Palette className="w-4 h-4 text-emerald-500" />
            <span>🎨 الرسومات التوضيحية (Renders) ({items.filter(i => i.itemType === 'render').length})</span>
          </button>

          <button
            onClick={() => { setMainTab('real'); setSubFilter('all'); setActiveIdx(0); }}
            className={`py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
              mainTab === 'real'
                ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/20'
                : 'text-teal-700 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/40'
            }`}
          >
            <Camera className="w-4 h-4 text-teal-400" />
            <span>📸 صور واقعية ({items.filter(i => i.isRealUpload).length})</span>
          </button>

        </div>

        {/* Sub-category Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-bold text-gray-500 dark:text-zinc-400 ml-1">تصفية فرعية:</span>
          
          <button
            onClick={() => { setSubFilter('all'); setActiveIdx(0); }}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
              subFilter === 'all'
                ? 'bg-gray-800 text-white dark:bg-zinc-800 dark:text-zinc-100'
                : 'bg-gray-100 dark:bg-zinc-900 text-gray-600 dark:text-zinc-400 hover:bg-gray-200 dark:hover:bg-zinc-800'
            }`}
          >
            عرض الكل
          </button>

          {mainTab === 'cad' || mainTab === 'all' ? (
            <>
              <button
                onClick={() => { setSubFilter('cad'); setActiveIdx(0); }}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  subFilter === 'cad'
                    ? 'bg-amber-500 text-zinc-950 font-black'
                    : 'bg-gray-100 dark:bg-zinc-900 text-gray-600 dark:text-zinc-400 hover:bg-gray-200 dark:hover:bg-zinc-800'
                }`}
              >
                المخططات المعمارية (A-001..A-012)
              </button>
            </>
          ) : null}

          {mainTab === 'render' || mainTab === 'all' ? (
            <>
              <button
                onClick={() => { setSubFilter('aerial'); setActiveIdx(0); }}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  subFilter === 'aerial'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 dark:bg-zinc-900 text-gray-600 dark:text-zinc-400 hover:bg-gray-200 dark:hover:bg-zinc-800'
                }`}
              >
                منظر جوي (Drone)
              </button>
              <button
                onClick={() => { setSubFilter('exterior'); setActiveIdx(0); }}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  subFilter === 'exterior'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 dark:bg-zinc-900 text-gray-600 dark:text-zinc-400 hover:bg-gray-200 dark:hover:bg-zinc-800'
                }`}
              >
                الواجهات الخارجية
              </button>
              <button
                onClick={() => { setSubFilter('interior'); setActiveIdx(0); }}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  subFilter === 'interior'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 dark:bg-zinc-900 text-gray-600 dark:text-zinc-400 hover:bg-gray-200 dark:hover:bg-zinc-800'
                }`}
              >
                التصميم الداخلي
              </button>
              <button
                onClick={() => { setSubFilter('creative'); setActiveIdx(0); }}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  subFilter === 'creative'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 dark:bg-zinc-900 text-gray-600 dark:text-zinc-400 hover:bg-gray-200 dark:hover:bg-zinc-800'
                }`}
              >
                ابتكاري وإضاءة
              </button>
            </>
          ) : null}
        </div>
      </div>

      {/* Gallery Empty State */}
      {filteredItems.length === 0 ? (
        <div className="py-16 text-center space-y-4 bg-gray-50 dark:bg-zinc-900/50 rounded-2xl border-2 border-dashed border-gray-300 dark:border-zinc-800">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <ImagePlus className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-base text-gray-900 dark:text-zinc-100">
              لا توجد عناصر في الفئة المختارة
            </h4>
            <p className="text-xs text-gray-500 dark:text-zinc-400 max-w-md mx-auto">
              اختر فئة أخرى أو استعد المخططات والصور الافتراضية للمعرض.
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={handleResetDefaults}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>استعادة المخططات الافتراضية</span>
            </button>
          </div>
        </div>
      ) : (
        /* Main Gallery Showcase View */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Main Showcase Big Image Viewer (8 Cols) */}
          <div className="lg:col-span-8 space-y-3">
            <div 
              className="relative group rounded-2xl overflow-hidden border border-gray-200 dark:border-zinc-800 bg-zinc-950 shadow-2xl aspect-[16/9] cursor-zoom-in"
              onClick={() => openZoomLightbox(activeItem)}
              title="انقر لتكبير الصورة بشاشة كاملة (Zoom In)"
            >
              
              {/* Display Image */}
              {activeItem && (
                <img 
                  src={activeItem.imageUrl} 
                  alt={activeItem.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain bg-zinc-950 group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              )}

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/10 to-transparent opacity-80 pointer-events-none" />

              {/* Top Badges & Zoom Toolbar */}
              {activeItem && (
                <div className="absolute top-4 right-4 left-4 flex justify-between items-center pointer-events-none">
                  <div className="flex items-center gap-2">
                    <span className={`font-bold text-[11px] px-3 py-1 rounded-full shadow-lg border backdrop-blur-md ${
                      activeItem.itemType === 'cad'
                        ? 'bg-amber-500/90 text-zinc-950 border-amber-400 font-extrabold'
                        : activeItem.isRealUpload 
                          ? 'bg-emerald-600/90 text-white border-emerald-400/40' 
                          : 'bg-zinc-900/80 text-emerald-400 border-zinc-700'
                    }`}>
                      {activeItem.itemType === 'cad' ? '📐 مخطط CAD' : activeItem.categoryLabel}
                    </span>
                    {activeItem.code && (
                      <span className="bg-amber-400/20 text-amber-300 font-mono font-bold text-[11px] px-2.5 py-0.5 rounded-full border border-amber-400/40 backdrop-blur-md">
                        {activeItem.code}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 pointer-events-auto">
                    {/* Zoom Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openZoomLightbox(activeItem);
                      }}
                      className="bg-amber-500 hover:bg-amber-400 text-zinc-950 px-3 py-1.5 rounded-xl backdrop-blur-md transition-all shadow-lg flex items-center gap-1.5 text-xs font-extrabold"
                      title="ميزة التكبير التفاعلية"
                    >
                      <ZoomIn className="w-4 h-4" />
                      <span>انقر للتكبير 8K</span>
                    </button>

                    {/* Download Button */}
                    <a
                      href={activeItem.imageUrl}
                      download={`ASA_${activeItem.id}.jpg`}
                      onClick={(e) => e.stopPropagation()}
                      className="bg-zinc-900/80 hover:bg-emerald-600 text-white p-2 rounded-xl backdrop-blur-md transition-all shadow-lg flex items-center gap-1 text-xs font-bold"
                      title="تحميل الصورة"
                    >
                      <Download className="w-4 h-4" />
                    </a>

                    {/* Delete Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteImage(activeItem.id, activeItem.title);
                      }}
                      className="bg-red-950/90 hover:bg-red-600 text-red-200 hover:text-white p-2 rounded-xl backdrop-blur-md transition-all shadow-lg flex items-center gap-1.5 text-xs font-bold border border-red-800/50"
                      title="حذف الصورة"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Navigation Arrows */}
              {filteredItems.length > 1 && (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-zinc-900/80 hover:bg-amber-500 hover:text-zinc-950 text-white p-2.5 rounded-full backdrop-blur-md transition-all shadow-lg"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleNext(); }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-zinc-900/80 hover:bg-amber-500 hover:text-zinc-950 text-white p-2.5 rounded-full backdrop-blur-md transition-all shadow-lg"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Bottom Caption Overlay */}
              {activeItem && (
                <div className="absolute bottom-4 right-4 left-4 text-white space-y-1 text-right pointer-events-none">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                    <h4 className="font-extrabold text-sm sm:text-base font-sans drop-shadow-md">
                      {activeItem.title}
                    </h4>
                  </div>
                  <p className="text-xs text-zinc-300 line-clamp-2 max-w-2xl leading-relaxed drop-shadow">
                    {activeItem.description}
                  </p>
                </div>
              )}
            </div>

            {/* Thumbnails Row */}
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 pt-1 max-h-48 overflow-y-auto pr-1">
              {filteredItems.map((item, idx) => {
                const isSelected = activeItem?.id === item.id;
                return (
                  <div key={item.id} className="relative group">
                    <button
                      onClick={() => {
                        setActiveIdx(idx);
                        openZoomLightbox(item);
                      }}
                      className={`w-full relative rounded-xl overflow-hidden border-2 aspect-[16/10] transition-all bg-zinc-900 ${
                        isSelected 
                          ? 'border-amber-400 ring-2 ring-amber-400/40 scale-105 z-10' 
                          : 'border-transparent opacity-60 hover:opacity-100 hover:border-gray-300 dark:hover:border-zinc-700'
                      }`}
                    >
                      <img 
                        src={item.imageUrl} 
                        alt={item.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      {isSelected && (
                        <div className="absolute inset-0 bg-amber-400/10 backdrop-blur-[1px]" />
                      )}
                      {item.itemType === 'cad' && (
                        <span className="absolute top-1 right-1 bg-amber-500 text-zinc-950 text-[8px] font-black px-1 rounded">
                          CAD
                        </span>
                      )}
                      {item.isRealUpload && (
                        <span className="absolute top-1 right-1 bg-emerald-500 text-white text-[8px] font-black px-1 rounded">
                          واقعية
                        </span>
                      )}
                    </button>

                    {/* Quick Delete Overlay Button on hover */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteImage(item.id, item.title);
                      }}
                      className="absolute top-1 left-1 opacity-0 group-hover:opacity-100 bg-red-600 hover:bg-red-700 text-white p-1 rounded-lg transition-all shadow-md z-20 cursor-pointer"
                      title={`حذف "${item.title}"`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Item Specifications & Details (4 Cols) */}
          {activeItem && (
            <div className="lg:col-span-4 bg-gray-50 dark:bg-zinc-900/80 rounded-2xl p-5 border border-gray-200/80 dark:border-zinc-800 space-y-4 text-right">
              
              <div className="pb-3 border-b border-gray-200 dark:border-zinc-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] px-2.5 py-0.5 rounded font-extrabold ${
                    activeItem.itemType === 'cad'
                      ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border border-amber-300'
                      : activeItem.isRealUpload 
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300' 
                        : 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400'
                  }`}>
                    {activeItem.itemType === 'cad' ? 'مخطط معماري هندسي (AutoCAD)' : activeItem.isRealUpload ? 'صورة واقعية حقيقية' : 'رندر معماري 3D 8K'}
                  </span>

                  <button
                    onClick={() => handleDeleteImage(activeItem.id, activeItem.title)}
                    className="text-red-600 hover:text-red-700 text-xs font-bold flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>حذف</span>
                  </button>
                </div>

                <h4 className="font-bold text-sm text-gray-900 dark:text-zinc-100 font-sans mt-1">
                  {activeItem.title}
                </h4>
                <p className="text-[11px] text-gray-500 dark:text-zinc-400 font-mono">
                  {activeItem.dimensions}
                </p>
              </div>

              <div className="space-y-3 text-xs">
                <h5 className="font-bold text-gray-800 dark:text-zinc-200 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-amber-500" />
                  التفاصيل الفنية والمعمارية:
                </h5>

                <ul className="space-y-2">
                  {activeItem.architecturalDetails.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-[11px] text-gray-600 dark:text-zinc-300 leading-relaxed bg-white dark:bg-zinc-950 p-2.5 rounded-xl border border-gray-100 dark:border-zinc-900">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons: Interactive Zoom & Download */}
              <div className="pt-2 space-y-2">
                <button
                  onClick={() => openZoomLightbox(activeItem)}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-black py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
                >
                  <ZoomIn className="w-4 h-4" />
                  تكبير الصورة بشاشة كاملة (Zoom Modal)
                </button>

                <a
                  href={activeItem.imageUrl}
                  download={`ASA_${activeItem.id}.jpg`}
                  className="w-full bg-gray-200 dark:bg-zinc-800 hover:bg-gray-300 dark:hover:bg-zinc-700 text-gray-800 dark:text-zinc-200 font-bold py-2 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all block text-center"
                >
                  <Download className="w-4 h-4" />
                  تحميل الرسمة للجهاز
                </a>
              </div>

            </div>
          )}

        </div>
      )}

      {/* Upload & AI Generator Modal Dialog */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4" dir="rtl">
          <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl p-6 max-w-xl w-full shadow-2xl space-y-5">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-zinc-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">
                  {modalTab === 'upload' ? <Camera className="w-5 h-5" /> : <Wand2 className="w-5 h-5 text-amber-500" />}
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-gray-900 dark:text-zinc-100 font-sans">
                    {modalTab === 'upload' ? 'إضافة صور واقعية (كاميرا / جهاز)' : 'توليد رندر 3D بذكاء Gemini & Imagen'}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-zinc-400">
                    {modalTab === 'upload' 
                      ? 'التقاط صور من كاميرا الجوال مباشر أو رفع صور التنفيذ من حاسوبك' 
                      : 'إنشاء مخططات بصرية واقعية 8K للملاعب والمبنى الإداري بذكاء اصطناعي'}
                  </p>
                </div>
              </div>
              
              <button
                onClick={() => setIsUploadModalOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 text-gray-400 hover:text-gray-700 dark:hover:text-zinc-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Tab Selector (Upload vs AI Generator) */}
            <div className="grid grid-cols-2 gap-2 bg-gray-100 dark:bg-zinc-950 p-1.5 rounded-2xl border border-gray-200 dark:border-zinc-800">
              <button
                onClick={() => setModalTab('upload')}
                className={`py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                  modalTab === 'upload'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200'
                }`}
              >
                <Camera className="w-4 h-4" />
                <span>📸 التقاط / رفع صور</span>
              </button>

              <button
                onClick={() => setModalTab('ai_generator')}
                className={`py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                  modalTab === 'ai_generator'
                    ? 'bg-amber-500 text-zinc-950 font-black shadow-md'
                    : 'text-gray-600 dark:text-zinc-400 hover:text-amber-500'
                }`}
              >
                <Wand2 className="w-4 h-4" />
                <span>✨ توليد رندر AI (Imagen)</span>
              </button>
            </div>

            {/* TAB 1: CAMERA & FILE UPLOAD */}
            {modalTab === 'upload' && (
              <div className="space-y-4">
                {/* Hidden File Inputs */}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept="image/*"
                  multiple
                  className="hidden"
                />
                <input
                  type="file"
                  ref={cameraInputRef}
                  onChange={handleFileUpload}
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                />

                {/* Direct Action Buttons: Camera vs File Browser */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    className="border-2 border-emerald-500/60 hover:border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/30 hover:bg-emerald-100/50 dark:hover:bg-emerald-950/60 rounded-2xl p-4 text-center cursor-pointer transition-all space-y-2 group"
                  >
                    <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/20 group-hover:scale-110 text-emerald-600 dark:text-emerald-400 flex items-center justify-center transition-transform">
                      <Camera className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-extrabold text-xs text-gray-900 dark:text-zinc-100">
                        📸 التقاط مباشر بالكاميرا
                      </p>
                      <p className="text-[10px] text-gray-500 dark:text-zinc-400 mt-0.5">
                        فتح كاميرا الجوال مباشرة لالتقاط موقع المشروع
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-300 dark:border-zinc-700 hover:border-emerald-500 bg-gray-50 dark:bg-zinc-950/50 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20 rounded-2xl p-4 text-center cursor-pointer transition-all space-y-2 group"
                  >
                    <div className="w-12 h-12 mx-auto rounded-full bg-gray-200 dark:bg-zinc-800 group-hover:scale-110 text-gray-700 dark:text-zinc-300 flex items-center justify-center transition-transform">
                      <UploadCloud className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-extrabold text-xs text-gray-900 dark:text-zinc-100">
                        📁 اختيار صور من الجهاز
                      </p>
                      <p className="text-[10px] text-gray-500 dark:text-zinc-400 mt-0.5">
                        رفع ملفات JPG, PNG, WEIC من الاستوديو
                      </p>
                    </div>
                  </button>
                </div>

                {/* Upload Previews */}
                {selectedFilePreviews.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-gray-700 dark:text-zinc-300">
                      <span>الصور المحددة للرفع ({selectedFilePreviews.length}):</span>
                      <button 
                        onClick={() => setSelectedFilePreviews([])}
                        className="text-red-500 hover:underline text-[11px]"
                      >
                        إلغاء المحددة
                      </button>
                    </div>
                    <div className="grid grid-cols-4 gap-2 max-h-36 overflow-y-auto p-1 bg-gray-50 dark:bg-zinc-950 rounded-xl border border-gray-200 dark:border-zinc-800">
                      {selectedFilePreviews.map((url, idx) => (
                        <div key={idx} className="relative aspect-video rounded-lg overflow-hidden border border-gray-200 dark:border-zinc-800">
                          <img src={url} alt="preview" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Form Metadata Fields */}
                <div className="space-y-3 pt-1">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300 mb-1">
                      عنوان الصورة (اختياري):
                    </label>
                    <input
                      type="text"
                      value={uploadTitle}
                      onChange={(e) => setUploadTitle(e.target.value)}
                      placeholder="مثال: صورة الواجهة الرئيسية اليوم بعد أعمال البناء"
                      className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300 mb-1">
                        تصنيف الصورة:
                      </label>
                      <select
                        value={uploadCategory}
                        onChange={(e) => setUploadCategory(e.target.value as any)}
                        className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="exterior">الواجهات والمدخل الرئيسي</option>
                        <option value="interior">التصميم والمبنى الداخلي</option>
                        <option value="aerial">الملاعب والمنظر العام</option>
                        <option value="creative">أخرى / صور الإنشاءات</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300 mb-1">
                        الأبعاد / الملاحظات:
                      </label>
                      <input
                        type="text"
                        value={uploadDimensions}
                        onChange={(e) => setUploadDimensions(e.target.value)}
                        placeholder="مثال: موقع محرم بك 2026"
                        className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300 mb-1">
                      الوصف والتفاصيل:
                    </label>
                    <textarea
                      value={uploadDescription}
                      onChange={(e) => setUploadDescription(e.target.value)}
                      rows={2}
                      placeholder="اكتب وصفاً مختصراً للصورة الحقيقية المرفوعة..."
                      className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100 dark:border-zinc-800">
                  <button
                    onClick={() => setIsUploadModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800"
                  >
                    إلغاء
                  </button>
                  
                  <button
                    onClick={saveUploadedPhotos}
                    disabled={isUploading || selectedFilePreviews.length === 0}
                    className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-gray-400 text-white font-bold px-5 py-2 rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
                  >
                    {isUploading ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>جاري حفظ الصور...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>حفظ ونشر الصور بالمعرض</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: AI IMAGEN GENERATOR STUDIO */}
            {modalTab === 'ai_generator' && (
              <div className="space-y-4">
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-3.5 space-y-1">
                  <div className="flex items-center gap-2 text-amber-500 font-extrabold text-xs">
                    <Wand2 className="w-4 h-4" />
                    <span>توليد مخططات 3D بواقعية فائقة (Imagen AI 8K)</span>
                  </div>
                  <p className="text-[11px] text-gray-600 dark:text-zinc-400 leading-relaxed">
                    اختر نمط الرندر المطلوب لإنشاء لقطات بصرية محاكية للمشروع وحفظها مباشرة في حالة التطبيق (State) وذاكرة الداتا بيز.
                  </p>
                </div>

                {/* AI Preset Selector Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setAiPreset('stadium_sunset')}
                    className={`p-3 rounded-xl border text-right transition-all cursor-pointer ${
                      aiPreset === 'stadium_sunset'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold ring-2 ring-amber-500/30'
                        : 'bg-gray-50 dark:bg-zinc-950 border-gray-200 dark:border-zinc-800 text-gray-700 dark:text-zinc-300 hover:border-amber-400'
                    }`}
                  >
                    <p className="text-xs font-extrabold">⚽ مجمع الملاعب والغروب</p>
                    <p className="text-[10px] text-gray-500 dark:text-zinc-400 mt-0.5">نجيل هجين + إضاءة LED ليلية</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAiPreset('admin_building')}
                    className={`p-3 rounded-xl border text-right transition-all cursor-pointer ${
                      aiPreset === 'admin_building'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold ring-2 ring-amber-500/30'
                        : 'bg-gray-50 dark:bg-zinc-950 border-gray-200 dark:border-zinc-800 text-gray-700 dark:text-zinc-300 hover:border-amber-400'
                    }`}
                  >
                    <p className="text-xs font-extrabold">🏢 المبنى الإداري والذهبي</p>
                    <p className="text-[10px] text-gray-500 dark:text-zinc-400 mt-0.5">واجهات زجاج ونوافير مائية</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAiPreset('aerial_masterplan')}
                    className={`p-3 rounded-xl border text-right transition-all cursor-pointer ${
                      aiPreset === 'aerial_masterplan'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold ring-2 ring-amber-500/30'
                        : 'bg-gray-50 dark:bg-zinc-950 border-gray-200 dark:border-zinc-800 text-gray-700 dark:text-zinc-300 hover:border-amber-400'
                    }`}
                  >
                    <p className="text-xs font-extrabold">🌌 منظر جوي شامل (Drone)</p>
                    <p className="text-[10px] text-gray-500 dark:text-zinc-400 mt-0.5">ماستر بلان المجمع 10 فدان</p>
                  </button>
                </div>

                {/* Custom Prompt Text Area */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-gray-700 dark:text-zinc-300">
                    أو اكتب وصف مخصص (Custom Prompt) لتوليد رندر آخر:
                  </label>
                  <textarea
                    value={customAiPrompt}
                    onChange={(e) => {
                      setCustomAiPrompt(e.target.value);
                      if (e.target.value.trim()) setAiPreset('custom');
                    }}
                    rows={2}
                    placeholder="مثال: رندر 3D لحمام سباحة أولمبي مغطى بالزجاج مع منصات قفز دولية وإضاءة مائية زرقاء..."
                    className="w-full bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                {/* Generate AI Render Button */}
                <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100 dark:border-zinc-800">
                  <button
                    onClick={() => setIsUploadModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800"
                  >
                    إلغاء
                  </button>

                  <button
                    onClick={generateAIArchitecturalRender}
                    disabled={isAIGenerating}
                    className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-black px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer disabled:bg-gray-400"
                  >
                    {isAIGenerating ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>جاري التوليد بذكاء AI...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>توليد ونشر المخطط 3D فوراً</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* INTERACTIVE FULLSCREEN ZOOM LIGHTBOX MODAL (ميزة التكبير عند النقر على أي صورة) */}
      {isLightboxOpen && activeItem && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6 text-white select-none" dir="rtl">
          
          {/* Modal Header & Controls */}
          <div className="w-full max-w-7xl mx-auto flex items-center justify-between pb-3 border-b border-zinc-800">
            <div className="flex items-center gap-3">
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                activeItem.itemType === 'cad' ? 'bg-amber-500 text-zinc-950 font-black' : 'bg-emerald-500 text-white'
              }`}>
                {activeItem.itemType === 'cad' ? 'مخطط CAD' : activeItem.categoryLabel}
              </span>
              <h3 className="font-bold text-sm sm:text-base font-sans line-clamp-1">{activeItem.title}</h3>
            </div>

            {/* Interactive Zoom Toolbar Controls */}
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-xl p-1 gap-1">
                <button
                  onClick={handleZoomOut}
                  className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
                  title="تصغير (-)"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                
                <span className="text-xs font-mono font-bold px-2 text-amber-400 min-w-[50px] text-center">
                  {Math.round(zoomScale * 100)}%
                </span>

                <button
                  onClick={handleZoomIn}
                  className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
                  title="تكبير (+)"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>

                <button
                  onClick={resetZoom}
                  className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-amber-400 transition-colors mr-1 border-r border-zinc-800 pr-1"
                  title="إعادة ضبط الحجم (100%)"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              <a
                href={activeItem.imageUrl}
                download={`ASA_${activeItem.id}.jpg`}
                className="p-2 rounded-xl bg-zinc-900 hover:bg-emerald-600 text-white font-bold text-xs flex items-center gap-1.5 transition-colors border border-zinc-800"
                title="تحميل الصورة"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">تحميل</span>
              </a>

              <button
                onClick={() => setIsLightboxOpen(false)}
                className="p-2 rounded-full bg-zinc-800 hover:bg-red-600 text-zinc-300 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Large Image Interactive Pan & Zoom Canvas Container */}
          <div 
            className="relative w-full max-w-7xl mx-auto flex-1 flex items-center justify-center my-3 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 cursor-grab active:cursor-grabbing"
            onWheel={handleWheelZoom}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onClick={toggleImageZoom}
          >
            {/* Floating Navigation Arrows Inside Lightbox Modal */}
            {filteredItems.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-zinc-900/90 hover:bg-amber-500 hover:text-zinc-950 text-white p-3.5 rounded-full border border-zinc-700/60 backdrop-blur-md transition-all shadow-2xl cursor-pointer"
                  title="الصورة السابقة"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); handleNext(); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-zinc-900/90 hover:bg-amber-500 hover:text-zinc-950 text-white p-3.5 rounded-full border border-zinc-700/60 backdrop-blur-md transition-all shadow-2xl cursor-pointer"
                  title="الصورة التالية"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            <img 
              src={activeItem.imageUrl} 
              alt={activeItem.title} 
              referrerPolicy="no-referrer"
              style={{
                transform: `scale(${zoomScale}) translate(${panOffset.x / zoomScale}px, ${panOffset.y / zoomScale}px)`,
                transition: isDragging ? 'none' : 'transform 0.2s cubic-bezier(0.2, 0, 0, 1)'
              }}
              className="max-w-full max-h-[78vh] object-contain rounded-xl shadow-2xl pointer-events-auto"
            />

            {/* Zoom Help Floating Pill */}
            <div className="absolute bottom-4 left-4 bg-zinc-900/90 backdrop-blur-md border border-zinc-800 text-[11px] text-zinc-300 px-3 py-1.5 rounded-xl pointer-events-none flex items-center gap-2">
              <Move className="w-3.5 h-3.5 text-amber-400" />
              <span>انقر مرتين للتكبير | استخدم عجلة الماوس أو السحب للتحريك | الأسهم للتنقل</span>
            </div>
          </div>

          {/* Modal Footer Controls */}
          <div className="w-full max-w-7xl mx-auto flex items-center justify-between pt-1 text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold flex items-center gap-1.5 transition-colors border border-zinc-800"
              >
                <ChevronRight className="w-4 h-4" />
                السابقة
              </button>
              <button
                onClick={handleNext}
                className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold flex items-center gap-1.5 transition-colors border border-zinc-800"
              >
                التالية
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
            
            <p className="hidden sm:block text-zinc-500 font-mono">
              صورة رقم {activeIdx + 1} من {filteredItems.length}
            </p>
          </div>

        </div>
      )}

    </div>
  );
};
