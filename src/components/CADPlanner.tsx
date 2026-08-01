import React, { useState } from 'react';
import { LandZone } from '../types';
import { 
  Maximize2, 
  Layers, 
  Settings2, 
  Info, 
  CheckCircle, 
  TrendingUp, 
  Compass,
  Building2,
  Eye,
  Copy,
  Check,
  Sparkles,
  Layers3,
  Grid,
  ShieldCheck,
  Zap,
  Box,
  MapPin,
  Ruler,
  Table,
  FileCode,
  ArrowUpRight,
  Download
} from 'lucide-react';

interface CADPlannerProps {
  zones: LandZone[];
  onUpdateZoneCost: (zoneId: string, updatedCost: number) => void;
  selectedZoneId: string | null;
  onSelectZone: (zoneId: string | null) => void;
}

export const CADPlanner: React.FC<CADPlannerProps> = ({
  zones,
  onUpdateZoneCost,
  selectedZoneId,
  onSelectZone
}) => {
  // Mode switch: General site map vs Ground Floor CAD vs First Floor CAD vs Elevations & Coordinates
  const [viewMode, setViewMode] = useState<'site' | 'ground' | 'first' | 'elevations' | 'coordinates'>('site');
  
  // Custom interactive settings
  const [field1Turf, setField1Turf] = useState<'turkish' | 'european' | 'standard'>('standard');
  const [field2Turf, setField2Turf] = useState<'turkish' | 'european' | 'standard'>('european');
  const [aluminumSector, setAluminumSector] = useState<'jumbo' | 'tango' | 'ps'>('jumbo');
  const [buildingStructure, setBuildingStructure] = useState<'reinforced' | 'portable'>('reinforced');
  
  // Copy state
  const [copiedScript, setCopiedScript] = useState<boolean>(false);
  const [copiedTitleBlockScript, setCopiedTitleBlockScript] = useState<boolean>(false);
  const [copiedPromptIdx, setCopiedPromptIdx] = useState<number | null>(null);

  const titleBlockLispCode = `;; AutoLISP Title Block Code for AutoCAD (1:1 Scale, Black & Gold Visual Identity)
(defun c:TitleBlockASA ()
  (command "_COLOR" "7")
  (command "_RECTANG" "0,0" "390,160")
  (command "_LINE" "0,40" "390,40" "")
  (command "_LINE" "0,80" "390,80" "")
  (command "_LINE" "195,40" "195,160" "")
  (command "_TEXT" "15,130" "5" "0" "ALEXANDRIA SPORTS ACADEMY")
  (command "_TEXT" "15,100" "4" "0" "PROJECT: MOHARAM BEY SPORTS COMPLEX")
  (command "_TEXT" "15,60" "3.5" "0" "DWG: GENERAL MASTER PLAN 1:200")
  (command "_TEXT" "15,20" "3.5" "0" "SCALE: 1:1 @ A1 BOARD")
  (command "_TEXT" "210,100" "3.5" "0" "DEVELOPER: HIGH-NET-WORTH INVESTORS PORTFOLIO")
  (command "_TEXT" "210,60" "3.5" "0" "LOCATION: METWALLI EL-SHAARAWY ST, ALEXANDRIA")
  (command "_TEXT" "210,20" "3.5" "0" "APPROVED DWG - 2026")
  (princ "\\n[Success] Title Block Generated Successfully in AutoCAD 1:1!")
  (princ)
)`;

  const handleCopyTitleBlockLisp = () => {
    navigator.clipboard.writeText(titleBlockLispCode);
    setCopiedTitleBlockScript(true);
    setTimeout(() => setCopiedTitleBlockScript(false), 3000);
  };

  // AutoCAD coordinates data
  const autocadCoordinates = [
    { point: 'A', x: '0.00', y: '0.00', z: '0.00', description: 'الزاوية الجنوبية الغربية (المدخل الرئيسي)' },
    { point: 'B', x: '40.00', y: '0.00', z: '0.00', description: 'الزاوية الجنوبية الشرقية (شارع متولي الشعراوي)' },
    { point: 'C', x: '40.00', y: '50.00', z: '0.00', description: 'الزاوية الشمالية الشرقية (جهة الطريق السريع)' },
    { point: 'D', x: '0.00', y: '50.00', z: '0.00', description: 'الزاوية الشمالية الغربية (حدود المشروع)' },
    { point: 'مركز الملعب (1)', x: '10.00', y: '25.00', z: '0.00', description: 'منتصف ملعب المبتدئين الأيسر (30×20م طولي)' },
    { point: 'مركز الملعب (2)', x: '30.00', y: '25.00', z: '0.00', description: 'منتصف ملعب المحترفين الأيمن FIFA (30×20م طولي)' },
    { point: 'نقطة المدخل الرئيسي', x: '20.00', y: '0.00', z: '0.00', description: 'منتصف الواجهة الجنوبية على شارع الشعراوي' }
  ];

  // Areas schedule
  const areasSchedule = [
    { id: 1, name: 'الملعب (1) للمبتدئين الأيسر', area: '600.00 م²', ratio: '30.00%', dims: '30.00م طول × 20.00م عرض', turf: 'نجيل صناعي طولي درجة أولى للبراعم' },
    { id: 2, name: 'الملعب (2) للمحترفين الأيمن', area: '600.00 م²', ratio: '30.00%', dims: '30.00م طول × 20.00م عرض', turf: 'نجيل صناعي FIFA Monofilament' },
    { id: 3, name: 'المبنى الإداري والخدمي (أرضي)', area: '400.00 م²', ratio: '20.00%', dims: '20.00م × 20.00م (400م²)', turf: 'استقبال، كافيتريا بانورامية، 4 غرف ملابس، حمامات' },
    { id: 4, name: 'المبنى الإداري (دور أول إداري)', area: '400.00 م²', ratio: '20.00%', dims: '20.00م × 20.00م (400م²)', turf: 'مكاتب مدراء، اجتماعات، تحليل فيديو VR' },
    { id: 5, name: 'مواقف وتظليل السيارات (شمال)', area: '225.00 م²', ratio: '11.25%', dims: '15.00م × 15.00م (مظلات خلفية)', turf: 'إنترلوك مع مظلات معلقة ومساحات خضراء' },
    { id: 6, name: 'ممرات الأمان وممشى الجمهور', area: '175.00 م²', ratio: '8.75%', dims: 'ممر وسطى 3م + ممشى الجمهور 3م', turf: 'إنترلوك وحجر عالي الكثافة مقاوم للانزلاق' }
  ];

  // Ground floor detailed rooms
  const groundRooms = [
    { name: 'بهو الاستقبال الرئيسي', dims: '8.00م × 6.00م', area: '48.00 م²', usage: 'كونسيرج واستقبال واشتراكات' },
    { name: 'الكافيتريا البانورامية', dims: '16.00م × 10.00م', area: '160.00 م²', usage: 'جلسات زجاجية مطلة على الملعبين' },
    { name: 'مطبخ الكافيتريا والمخزن', dims: '4.00م × 6.00م', area: '24.00 م²', usage: 'تجهيز المشروبات والوجبات الصحية' },
    { name: 'غرفة تبديل ملابس رجال (1)', dims: '4.00م × 5.00م', area: '20.00 م²', usage: 'خزانات وبنكات مجهزة' },
    { name: 'غرفة تبديل ملابس رجال (2)', dims: '4.00م × 5.00م', area: '20.00 م²', usage: 'خزانات وبنكات مجهزة' },
    { name: 'غرفة تبديل ملابس سيدات (1)', dims: '4.00م × 5.00م', area: '20.00 م²', usage: 'خزانات وحمامات خاصة' },
    { name: 'غرفة تبديل ملابس سيدات (2)', dims: '4.00م × 5.00م', area: '20.00 م²', usage: 'خزانات وحمامات خاصة' },
    { name: 'مجمع الحمامات العمومية', dims: '4.00م × 4.00م', area: '16.00 م²', usage: 'دش ومغاسل سيراميك فرز أول' },
    { name: 'مخزن المعدات الرياضية', dims: '4.00م × 4.00م', area: '16.00 م²', usage: 'حفظ الكرات والأقماع ومعدات التدريب' },
    { name: 'الممرات والمساحات الداخلية', dims: 'متعددة', area: '~56.00 م²', usage: 'حركة وهروب وطوارئ' }
  ];

  // AutoCAD 12 Prompts grouped into 4 Stages
  const autocadStages = [
    {
      stageId: 1,
      title: '📁 Stage 1: Site & Location',
      arabicTitle: 'المرحلة 1: شهادة الموقع وخريطة وصول الزوار',
      prompts: [
        {
          code: 'L-001',
          name: 'Site Location Certificate (شهادة موقع المشروع)',
          aspectRatio: '3:4',
          prompt: `Black presentation board, Gold lines, Gensler/Foster + Partners architectural style, dark blue accents, premium commercial branding. Subject: Architectural site location certificate. Composition: Include a real satellite view of Alexandria, Egypt (coordinates: 29.93522039, 31.18399004) with a red location pin. Show the North arrow, scale bar, and date of issue. Show a stylized map indicating the 140-meter access route from the main highway to the project gate. Add a "Project Location Certificate" title, Egyptian flag, and project logo. Include a box for the four site boundaries (172m, 199m, 40m, 50m). Lighting: Studio lighting, glossy finish, --ar 3:4 --v 6.0`,
          details: 'إحداثيات الإسكندرية (29.93522039, 31.18399004)، الحدود الأربعة (172م، 199م، 40م، 50م)، سهم الشمال، وممر الوصول 140م.'
        },
        {
          code: 'L-002',
          name: 'Visitor Access Map (خريطة وصول الزوار والسيارات)',
          aspectRatio: '3:4',
          prompt: `Black presentation board, Gold lines, Gensler style, dark blue accents. Subject: Visitor Access Map infographic. Composition: A vertical flow-chart style diagram showing an aerial road map from the Agricultural Highway, turning into Moharram Bey, then right into Metwally El Shaarawy St. Show a clear 140m dashed path leading to the project main gate, secondary car gate, fountain, and administrative building. Use glossy glassmorphism design. Layout the sequence visually: Highway ➔ Moharram Bey ➔ Metwally St ➔ 140m ➔ Gate ➔ Fountain ➔ Admin. Lighting: High-contrast, --ar 3:4 --v 6.0`,
          details: 'رسم انسيابي: الطريق الزراعي ➔ محرم بك ➔ شارع متولي الشعراوي ➔ 140م ➔ البوابة والنافورة والمبنى.'
        }
      ]
    },
    {
      stageId: 2,
      title: '📁 Stage 2: Architectural Master Plans',
      arabicTitle: 'المرحلة 2: المخطط العام الهندسي وتوزيع الملاعب',
      prompts: [
        {
          code: 'A-001',
          name: 'General Master Plan (المخطط العام الشامل)',
          aspectRatio: '4:3',
          prompt: `Black presentation board, Gold lines, Gensler style, dark blue accents. Subject: 2D architectural master plan of a sports complex. Composition: Top-down view. Show an administrative building at the front near the gate. To the right, a car park with 15 stalls. Behind the building, two full-sized rectangular 5-a-side football pitches (20m x 30m). In front of the main entrance, place a circular water fountain and an Egyptian flagpole. Include a complete drawing title block in the bottom right (PROJECT: International Football Sports Complex, SCALE: 1:200). Include a legend, north arrow, and complete dimensions. Lighting: Studio lighting, glossy finish, --ar 4:3 --v 6.0`,
          details: 'مخرجات DWG 1:200: المبنى الإداري بالواجهة، 15 موقف سيارات، ملعبان خماسيان (20×30م)، النافورة وعلم مصر.'
        },
        {
          code: 'A-002',
          name: 'Site Layout (توزيع الموقع)',
          aspectRatio: '4:3',
          prompt: `Detailed Site Layout plan. Black background, gold architectural lines. Show the curved glass administrative building at the front. Behind it, two identical 5-a-side football pitches (20m x 30m). Right side: parking area with 82 stalls. Front central entrance: a circular water fountain and an Egyptian flag. Include full dimensions, area schedule table, and a title block. Foster + Partners style, high contrast, glossy, --ar 4:3 --v 6.0`,
          details: 'توزيع الموقع المعتمَد: المبنى الإداري بالواجهة، خلفه ملعبان متجاوران (20م × 30م)، مواقف السيارات، النافورة والعلم وجدول الأبعاد.'
        }
      ]
    },
    {
      stageId: 3,
      title: '📁 Stage 3: Building Floor Plans (The 3-Story Building)',
      arabicTitle: 'المرحلة 3: المساقط الأفقية للمبنى الإداري (3 أدوار)',
      prompts: [
        {
          code: 'A-003',
          name: 'Ground Floor Plan (المسقط الأفقي للدور الأرضي)',
          aspectRatio: '3:4',
          prompt: `Ground floor architectural plan of a 3-story modern building. Black background, gold lines, dark blue accents. Layout contains: Large Reception (1), Cafeteria with tables (2), Two large Changing Rooms with showers (7, 8), Male/Female Toilets (4), Storage (5), Central Staircase and Elevator core (11, 12). Include room names legend, dimension grid, and scale bar. Gensler style, crisp gold text, glossy finish, --ar 3:4 --v 6.0`,
          details: 'المسقط الأفقي للدور الأرضي: الاستقبال (1)، الكافيتريا (2)، غرفتان لتبديل الملابس (7، 8)، الحمامات (4)، المخزن (5)، السلم والأسانسير (11، 12).'
        },
        {
          code: 'A-004',
          name: 'First Floor Plan (المسقط الأفقي للدور الأول)',
          aspectRatio: '3:4',
          prompt: `First floor interior architectural plan. Black background, gold lines. Layout contains: Administrative Center (1), Manager's Office (2), Meeting Room with large table (4), Match Analysis Room with screens (6), and open-plan office cubicles (7). Include a room names legend, scale bar, and professional title block. Foster + Partners graphic style, luxury aesthetic, dark blue accents, glossy, --ar 3:4 --v 6.0`,
          details: 'المسقط الأفقي للدور الأول الإداري: المركز الإداري (1)، مكتب المدير (2)، غرفة الاجتماعات (4)، غرفة تحليل المباريات (6)، ومكاتب الموظفين (7).'
        },
        {
          code: 'A-005',
          name: 'Second Floor Plan (المسقط الأفقي للدور الثاني - VIP)',
          aspectRatio: '3:4',
          prompt: `Second floor plan of a sports complex. Black background, gold lines. Layout contains: 8 Ultra Super Lux private suites for Captain Hossam, each with en-suite bathroom (1-8). A central VIP lounge with luxury seating (9), and an outdoor viewing terrace overlooking the twin football pitches (10). Include room names, dimensions, gold decorative elements. Gensler style, premium, glossy, --ar 3:4 --v 6.0`,
          details: 'الدور الثاني كبار الزوار: 8 أجنحة VIP فائقة الفخامة للكابتن حسام بحمامات خاصة (1-8)، صالة VIP مركزي (9)، وتراس إطلالة على الملاعب (10).'
        }
      ]
    },
    {
      stageId: 4,
      title: '📁 Stage 4: Secondary Plans & Details',
      arabicTitle: 'المرحلة 4: السقف والقطاعات والواجهات والإضاءة',
      prompts: [
        {
          code: 'A-006',
          name: 'Roof Plan (سطح المبنى)',
          aspectRatio: '4:3',
          prompt: `Architectural roof plan. Black background, gold lines, dark blue accents. Top-down view of a curved flat roof. Large array of photovoltaic solar panels on both left and right sides. Central rooftop terrace with wood decking, outdoor lounge furniture, and planters. Enclosed HVAC mechanical units at the back. Include dimensions, scale bar, and title block. Gensler / Zaha Hadid style, crisp lines, glossy, --ar 4:3 --v 6.0`,
          details: 'مسقط السطح المعماري: الخلايا الشمسية Solar Panels، التراس الخشبي، وحدات التكييف HVAC، وجدول الأبعاد.'
        },
        {
          code: 'A-007',
          name: 'Elevations (الواجهات المعمارية)',
          aspectRatio: '4:3',
          prompt: `Architectural elevations (Front, Rear, Left, Right) of a modern 3-story sports building. Black background, gold lines. Show a curved glass facade, a white canopy roof, and tall football netting behind the building. Elevation heights marked (0.00, +4.20, +8.80, +13.00). Include a material legend (glass, stone, metal). Foster + Partners style, crisp orthographic projection, glossy finish, --ar 4:3 --v 6.0`,
          details: 'الواجهات المعمارية (أمامي، خلفي، يسار، يمين): واجهة زجاجية منحنية، مظلة بيضاء، ارتفاعات (0.00، +4.20، +8.80، +13.00م)، وجدول الخامات.'
        },
        {
          code: 'A-008',
          name: 'Sections (المقاطع المعمارية)',
          aspectRatio: '4:3',
          prompt: `Architectural cross-sections (A-A, B-B, C-C, D-D) of a 3-story sports building. Black background, gold structural lines. Show floors: Ground (+4.20m), 1st (+8.80m), 2nd (+13.00m). Show central staircase, elevator shaft, and the high football netting structure extending from the roof. Include section markers, scale bar, and title block. Gensler technical style, detailed, crisp, glossy, --ar 4:3 --v 6.0`,
          details: 'المقاطع المعمارية (A-A, B-B, C-C, D-D): ارتفاعات الأدوار والأرضيات، السلم والمصعد، وشبكة الحماية.'
        },
        {
          code: 'A-009',
          name: 'Parking Layout (مخطط الجراج)',
          aspectRatio: '4:3',
          prompt: `Detailed parking layout board. Black background, gold lines. Top-down view of a 82-car parking lot. Show angled parking stalls, driveways, turning radii, and landscape islands. Include a Parking Schedule Table showing: 56 standard, 8 VIP, 4 handicap, 12 motorcycles. Include a legend and title block. Gensler infographic style, dark blue accents, glossy finish, --ar 4:3 --v 6.0`,
          details: 'مخطط مواقف السيارات التفصيلي: 82 موقف (56 قياسي، 8 VIP، 4 ذوي احتياجات، 12 دراجة)، مسارات الحركة وجدول المواقف.'
        },
        {
          code: 'A-010',
          name: 'Landscape Plan (مخطط تنسيق الموقع)',
          aspectRatio: '4:3',
          prompt: `Architectural landscape master plan. Black background, gold and green lines. Show the 2 football pitches in deep green. The curved glass building, front water fountain, and paved walkways. Surround the plot with rows of palm trees (28 date palms, 16 king palms), Ficus trees, and shrubs. Include a Plant Schedule (Type, Count), a legend, and scale bar. Gensler style, high-end presentation, glossy, --ar 4:3 --v 6.0`,
          details: 'مخطط تنسيق الموقع واللاندسكيب: الملعبان، المبنى المنحني، النافورة، 28 نخلة بلح، 16 نخل ملوكي، وجدول النباتات.'
        },
        {
          code: 'A-011',
          name: 'Lighting Plan (مخطط الإضاءة)',
          aspectRatio: '4:3',
          prompt: `Nighttime architectural lighting plan board. Black background, glowing gold and cool blue LED lights. Show the layout of 24 powerful LED spotlights illuminating the two green pitches. 28 high lighting towers, warm street lighting. Include a Lighting Legend table (LUX levels) and a title block. Gensler / Arup style, cinematic, glowing aesthetic, glossy, --ar 4:3 --v 6.0`,
          details: 'مخطط الإضاءة الليلي: 24 كشاف LED للملعبين، 28 برج إضاءة، إضاءة الواجهة والممرات وجدول شدة الإضاءة LUX.'
        },
        {
          code: 'A-012',
          name: 'Presentation Render (المنظور التقديمي)',
          aspectRatio: '16:9',
          prompt: `Highly detailed 3D night render of a modern international football sports complex. Black presentation board frame, gold lines. Twin football pitches lit with bright LED floodlights. Curved glass building glowing warm yellow from inside. Palm trees lining the perimeter. A water fountain illuminated with RGB lights. A car park with glowing lights. Cinematic night atmosphere, luxury, architectural photography style, 8k, glossy finish, --ar 16:9 --v 6.0`,
          details: 'المنظور التقديمي ثلاثي الأبعاد 3D: منظور ليلي سينمائي للمجمع بالكامل، الإضاءة الغامرة للملعبين، والمبنى والنافورة والمواقف.'
        }
      ]
    }
  ];

  const handleCopyCADScript = () => {
    const cadText = `; AutoCAD Script for Alexandria Sports Academy (2000 sqm - 40m x 50m)
; Units: Meters
RECTANGLE 0,0 40,50
; North Parking Lot (15m x 15m = 225m²)
RECTANGLE 12.5,35 27.5,50
; Pitch 1 (Left - Beginners 20m Width x 30m Length)
RECTANGLE 2.0,12.0 22.0,42.0
; Central Safety Corridor (3m)
RECTANGLE 22.0,12.0 25.0,42.0
; Pitch 2 (Right - Pros FIFA 20m Width x 30m Length)
RECTANGLE 25.0,12.0 45.0,42.0
; Spectator Walkway & Waiting Area (3m depth)
RECTANGLE 2.0,9.0 45.0,12.0
; Curved Admin & Services Building (Front South Facade - 20m x 20m = 400m²)
RECTANGLE 0,0 40,10
; Main Entrance Gate South
LINE 16,0 24,0
`;
    navigator.clipboard.writeText(cadText);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 3000);
  };

  const handleCopyPrompt = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedPromptIdx(idx);
    setTimeout(() => setCopiedPromptIdx(null), 3000);
  };

  // Compute live modifications to base costs
  const getZoneCurrentCost = (zone: LandZone): number => {
    let cost = zone.baseCost;
    if (zone.id === 'field1') {
      if (field1Turf === 'european') cost += 120000;
      if (field1Turf === 'turkish') cost += 60000;
    } else if (zone.id === 'field2') {
      if (field2Turf === 'european') cost += 150000;
      if (field2Turf === 'turkish') cost += 70000;
    } else if (zone.id === 'building_complex' || zone.id === 'buildings') {
      if (buildingStructure === 'portable') cost -= 250000;
      if (aluminumSector === 'jumbo') cost += 180000;
      if (aluminumSector === 'tango') cost += 90000;
    }
    return cost;
  };

  const selectedZone = zones.find(z => z.id === selectedZoneId || (selectedZoneId === 'buildings' && z.id === 'building_complex'));
  const activeZoneCost = selectedZone ? getZoneCurrentCost(selectedZone) : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-right" dir="rtl" id="cad-planner-container">
      
      {/* Blueprint Visualizer - Left 8 Columns */}
      <div className="lg:col-span-8 bg-zinc-950 border border-zinc-800 rounded-3xl p-4 sm:p-6 shadow-2xl relative overflow-hidden flex flex-col justify-between space-y-4">
        
        {/* Technical Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.04)_1px,transparent_1px)] bg-[size:25px_25px] pointer-events-none" />
        
        {/* Header & View Mode Selector */}
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800/80">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <h3 className="text-sm sm:text-base font-bold text-zinc-100 font-sans">
                المخطط الهندسي وأبعاد أوتوكاد DWG (40م واجهة × 50م عمق = 2,000م²)
              </h3>
            </div>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              شارع متولي الشعراوي (عرض 16م) • المبنى المنحني 40م × 10م • الملعبان 30م × 20م
            </p>
          </div>

          {/* Blueprint Layer Switcher Buttons */}
          <div className="flex flex-wrap items-center gap-1 bg-zinc-900/90 p-1 rounded-xl border border-zinc-800">
            <button
              onClick={() => setViewMode('site')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                viewMode === 'site' 
                  ? 'bg-emerald-600 text-white shadow-sm' 
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              المخطط العام (Layout)
            </button>
            <button
              onClick={() => setViewMode('ground')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                viewMode === 'ground' 
                  ? 'bg-emerald-600 text-white shadow-sm' 
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              الأرضي (400م²)
            </button>
            <button
              onClick={() => setViewMode('first')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                viewMode === 'first' 
                  ? 'bg-emerald-600 text-white shadow-sm' 
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800'
              }`}
            >
              <Layers3 className="w-3.5 h-3.5" />
              الأول (400م²)
            </button>
            <button
              onClick={() => setViewMode('elevations')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                viewMode === 'elevations' 
                  ? 'bg-emerald-600 text-white shadow-sm' 
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800'
              }`}
            >
              <Ruler className="w-3.5 h-3.5" />
              القطاعات والارتفاعات
            </button>
            <button
              onClick={() => setViewMode('coordinates')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                viewMode === 'coordinates' 
                  ? 'bg-emerald-600 text-white shadow-sm' 
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800'
              }`}
            >
              <Table className="w-3.5 h-3.5" />
              الإحداثيات والمساحات
            </button>
          </div>
        </div>

        {/* Dynamic Blueprint SVG Container */}
        <div className="relative flex justify-center bg-zinc-900/80 rounded-2xl p-3 border border-zinc-800/80 shadow-inner overflow-x-auto min-h-[480px] items-center">
          
          {/* VIEW MODE 1: EXACT APPROVED AUTOCAD LAYOUT PLAN (40m x 50m = 2000m²) */}
          {viewMode === 'site' && (
            <svg 
              viewBox="0 0 500 620" 
              className="w-full max-w-[460px] min-w-[340px] h-auto drop-shadow-2xl select-none"
              style={{ direction: 'rtl' }}
            >
              {/* Outer Boundary: 40m (X) x 50m (Y) */}
              <rect x="20" y="30" width="460" height="560" fill="#0c1813" stroke="#10b981" strokeWidth="2.5" rx="8" />
              
              {/* North Boundary Dimension */}
              <text x="250" y="20" fill="#10b981" fontSize="10" textAnchor="middle" fontWeight="bold">
                [جهة الشمال] الطريق السريع (عرض الواجهة الخلفية = 40.00 متر)
              </text>

              {/* North Parking & Car Slot Shading Zone: 15m x 15m = 225m² */}
              <g onClick={() => onSelectZone('parking')} className="cursor-pointer">
                <rect x="35" y="38" width="430" height="70" fill="#1f2937" stroke="#4b5563" strokeWidth="1" rx="4" />
                <text x="250" y="54" fill="#10b981" fontSize="9" textAnchor="middle" fontWeight="bold">
                  [شمال] موقف وتظليل السيارات - الباركينج (15م × 15م = 225 م²) + ممر أمان خضراء 2م
                </text>
                {/* 6 Car Slots */}
                <g transform="translate(45, 62)">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <g key={i} transform={`translate(${i * 68}, 0)`}>
                      <rect x="0" y="0" width="60" height="38" fill="#27272a" stroke="#f59e0b" strokeWidth="0.8" rx="3" />
                      <text x="30" y="23" fill="#e4e4e7" fontSize="8" textAnchor="middle">سيارة {i + 1}</text>
                    </g>
                  ))}
                </g>
              </g>

              {/* FIELD 1 (Beginners & Academy Turf - LEFT SIDE): 20m Width x 30m Length */}
              <g 
                className={`cursor-pointer transition-all duration-200 hover:opacity-90 ${selectedZoneId === 'field1' ? 'filter drop-shadow-[0_0_12px_#3b82f6]' : ''}`}
                onClick={() => onSelectZone('field1')}
              >
                <rect x="35" y="118" width="205" height="280" fill={selectedZoneId === 'field1' ? '#1e3a5f' : '#047857'} stroke="#10b981" strokeWidth="2" rx="6" />
                {/* Field markings */}
                <rect x="45" y="128" width="185" height="260" fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1" />
                <line x1="45" y1="258" x2="230" y2="258" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1" />
                <circle cx="137.5" cy="258" r="28" fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1" />
                {/* Goal Areas */}
                <rect x="95" y="128" width="85" height="35" fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1" />
                <rect x="95" y="353" width="85" height="35" fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1" />

                {/* Floodlight Poles */}
                <circle cx="40" cy="123" r="3.5" fill="#f59e0b" />
                <circle cx="235" cy="123" r="3.5" fill="#f59e0b" />
                <circle cx="40" cy="393" r="3.5" fill="#f59e0b" />
                <circle cx="235" cy="393" r="3.5" fill="#f59e0b" />

                <text x="137.5" y="240" fill="#ffffff" fontSize="10" textAnchor="middle" fontWeight="bold">الملعب (1) للمبتدئين</text>
                <text x="137.5" y="258" fill="#a7f3d0" fontSize="8" textAnchor="middle" fontWeight="bold">30م طول × 20م عرض</text>
                <text x="137.5" y="274" fill="#6ee7b7" fontSize="7.5" textAnchor="middle">600 م² • نجيل ناعم للبراعم</text>
              </g>

              {/* Central Safety & Ventilation Corridor (3.00m Wide) */}
              <rect x="242" y="118" width="16" height="280" fill="#13261e" stroke="#10b981" strokeWidth="0.8" strokeDasharray="3,2" />
              <text x="250" y="258" fill="#a7f3d0" fontSize="7.5" fontWeight="bold" textAnchor="middle" transform="rotate(-90 250 258)">ممر أمان 3م</text>

              {/* FIELD 2 (Pros FIFA Monofilament Turf - RIGHT SIDE): 20m Width x 30m Length */}
              <g 
                className={`cursor-pointer transition-all duration-200 hover:opacity-90 ${selectedZoneId === 'field2' ? 'filter drop-shadow-[0_0_12px_#3b82f6]' : ''}`}
                onClick={() => onSelectZone('field2')}
              >
                <rect x="260" y="118" width="205" height="280" fill={selectedZoneId === 'field2' ? '#1e3a5f' : '#065f46'} stroke="#10b981" strokeWidth="2" rx="6" />
                {/* Field markings */}
                <rect x="270" y="128" width="185" height="260" fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1" />
                <line x1="270" y1="258" x2="455" y2="258" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1" />
                <circle cx="362.5" cy="258" r="28" fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1" />
                {/* Goal Areas */}
                <rect x="320" y="128" width="85" height="35" fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1" />
                <rect x="320" y="353" width="85" height="35" fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1" />

                {/* Floodlight Poles */}
                <circle cx="265" cy="123" r="3.5" fill="#f59e0b" />
                <circle cx="460" cy="123" r="3.5" fill="#f59e0b" />
                <circle cx="265" cy="393" r="3.5" fill="#f59e0b" />
                <circle cx="460" cy="393" r="3.5" fill="#f59e0b" />

                <text x="362.5" y="240" fill="#ffffff" fontSize="10" textAnchor="middle" fontWeight="bold">الملعب (2) للمحترفين</text>
                <text x="362.5" y="258" fill="#a7f3d0" fontSize="8" textAnchor="middle" fontWeight="bold">30م طول × 20م عرض</text>
                <text x="362.5" y="274" fill="#fef08a" fontSize="7.5" textAnchor="middle">600 م² • FIFA Turf Monofilament</text>
              </g>

              {/* Spectator Walkway & Waiting Corridor in front of pitches */}
              <rect x="35" y="405" width="430" height="22" fill="#18181b" stroke="#3b82f6" strokeWidth="1" rx="3" />
              <text x="250" y="420" fill="#60a5fa" fontSize="8" textAnchor="middle" fontWeight="bold">
                منطقة الانتظار مكشوفة وممشى الجمهور والمشجعين (3.00م عمق = 120 م²)
              </text>

              {/* CURVED ADMINISTRATIVE BUILDING (SOUTH FACADE) */}
              <g 
                className={`cursor-pointer transition-all duration-200 hover:opacity-90 ${selectedZoneId === 'building_complex' || selectedZoneId === 'buildings' ? 'filter drop-shadow-[0_0_15px_#3b82f6]' : ''}`}
                onClick={() => onSelectZone('building_complex')}
              >
                {/* Curved Facade Background */}
                <path d="M 35 435 Q 250 422 465 435 L 465 540 L 35 540 Z" fill={selectedZoneId === 'building_complex' || selectedZoneId === 'buildings' ? '#1e3a5f' : '#1e1b4b'} stroke="#3b82f6" strokeWidth="2.5" />
                
                {/* Curved Glass Wall Highlight */}
                <path d="M 38 438 Q 250 425 462 438" fill="none" stroke="#38bdf8" strokeWidth="4" />
                <text x="250" y="455" fill="#38bdf8" fontSize="8.5" textAnchor="middle" fontWeight="bold">المبنى الإداري والخدمي المنحني (20م × 20م = 400م² مسطح أرضي × دورين = 800م² إجمالي)</text>

                {/* Building Divisions */}
                <line x1="165" y1="460" x2="165" y2="540" stroke="#475569" strokeWidth="1" />
                <line x1="335" y1="460" x2="335" y2="540" stroke="#475569" strokeWidth="1" />

                <text x="100" y="490" fill="#f43f5e" fontSize="8" textAnchor="middle" fontWeight="bold">مجمع الخدمات والملابس</text>
                <text x="100" y="510" fill="#fda4af" fontSize="7" textAnchor="middle">4 غرف ملابس + حمامات ودش</text>

                <text x="250" y="490" fill="#34d399" fontSize="8.5" textAnchor="middle" fontWeight="bold">بهو الاستقبال المزدوج (80م²)</text>
                <text x="250" y="510" fill="#a7f3d0" fontSize="7" textAnchor="middle">سقف مرتفع 4.5م + كونسيرج</text>

                <text x="400" y="490" fill="#60a5fa" fontSize="8" textAnchor="middle" fontWeight="bold">الكافيتريا البانورامية (140م²)</text>
                <text x="400" y="510" fill="#93c5fd" fontSize="7" textAnchor="middle">واجهة سيكوريت مطلة على الملاعب</text>

                <text x="250" y="533" fill="#fbbf24" fontSize="8" textAnchor="middle" fontWeight="bold">
                  واجهة جنوبية فاخرة | دور أول إداري + دور أرضي خدمي
                </text>
              </g>

              {/* SOUTH MAIN ENTRANCE STREET & GATE */}
              <g transform="translate(35, 548)">
                <rect x="0" y="0" width="430" height="32" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" rx="4" />
                <text x="215" y="20" fill="#10b981" fontSize="9" textAnchor="middle" fontWeight="bold">
                  [جنوب] شارع متولي الشعراوي - عرض 16م (المدخل الرئيسي والنافورة — الواجهة = 40.00 متر)
                </text>
              </g>

              {/* South Street Marker */}
              <text x="250" y="602" fill="#a7f3d0" fontSize="9" textAnchor="middle" fontWeight="bold">
                [اتجاه القبله - الواجهة الجنوبية الرئيسية]
              </text>
            </svg>
          )}

          {/* VIEW MODE 2: GROUND FLOOR PLAN CAD (400m²) */}
          {viewMode === 'ground' && (
            <svg 
              viewBox="0 0 500 500" 
              className="w-full max-w-[460px] min-w-[340px] h-auto drop-shadow-2xl select-none"
              style={{ direction: 'rtl' }}
            >
              {/* Outer Wall 40m x 10m Scaled */}
              <rect x="20" y="20" width="460" height="460" fill="#111827" stroke="#3b82f6" strokeWidth="3" rx="8" />
              <text x="250" y="45" fill="#60a5fa" fontSize="12" textAnchor="middle" fontWeight="bold">
                مسقط تفصيلي للدور الأرضي (400 م² - 40.00م طول × 10.00م عمق)
              </text>

              {/* Panorama Cafe (160 m²) - Center */}
              <rect x="120" y="65" width="220" height="210" fill="#1f2937" stroke="#38bdf8" strokeWidth="1.5" rx="4" />
              <path d="M 125 70 Q 230 62 335 70" fill="none" stroke="#38bdf8" strokeWidth="4" />
              <text x="230" y="140" fill="#38bdf8" fontSize="11" textAnchor="middle" fontWeight="bold">الكافيتريا البانورامية (160 م²)</text>
              <text x="230" y="160" fill="#9ca3af" fontSize="9" textAnchor="middle">16م × 10م • واجهة زجاجية سيكوريت مطلة على الملاعب</text>

              {/* Kitchen (24 m²) */}
              <rect x="350" y="65" width="115" height="100" fill="#374151" stroke="#9ca3af" strokeWidth="1" rx="4" />
              <text x="407" y="110" fill="#f3f4f6" fontSize="9" textAnchor="middle" fontWeight="bold">مطبخ الكافيتريا (24 م²)</text>
              <text x="407" y="125" fill="#9ca3af" fontSize="7.5" textAnchor="middle">4م × 6م</text>

              {/* Main Lobby Reception (48 m²) */}
              <rect x="35" y="65" width="75" height="210" fill="#1e293b" stroke="#34d399" strokeWidth="1.5" rx="4" />
              <text x="72" y="150" fill="#34d399" fontSize="10" textAnchor="middle" fontWeight="bold" transform="rotate(-90 72 150)">بهو الاستقبال الرئيسي (48 م²)</text>

              {/* Locker Rooms (40m x 5m area divided) - Bottom Section */}
              <rect x="35" y="290" width="430" height="170" fill="#27272a" stroke="#f43f5e" strokeWidth="1.5" rx="4" />
              <text x="250" y="310" fill="#f43f5e" fontSize="11" textAnchor="middle" fontWeight="bold">مجمع غرف الملابس والحمامات والمخازن</text>

              <rect x="45" y="325" width="95" height="60" fill="#3f3f46" rx="2" />
              <text x="92" y="355" fill="#ffffff" fontSize="8" textAnchor="middle">غرفة رجال 1 (20م²)</text>

              <rect x="150" y="325" width="95" height="60" fill="#3f3f46" rx="2" />
              <text x="197" y="355" fill="#ffffff" fontSize="8" textAnchor="middle">غرفة رجال 2 (20م²)</text>

              <rect x="255" y="325" width="95" height="60" fill="#3f3f46" rx="2" />
              <text x="302" y="355" fill="#ffffff" fontSize="8" textAnchor="middle">غرفة سيدات 1 (20م²)</text>

              <rect x="360" y="325" width="95" height="60" fill="#3f3f46" rx="2" />
              <text x="407" y="355" fill="#ffffff" fontSize="8" textAnchor="middle">غرفة سيدات 2 (20م²)</text>

              <rect x="45" y="395" width="200" height="50" fill="#52525b" rx="2" />
              <text x="145" y="425" fill="#ffffff" fontSize="8.5" textAnchor="middle">حمامات عمومية ودش (16 م²)</text>

              <rect x="255" y="395" width="200" height="50" fill="#52525b" rx="2" />
              <text x="355" y="425" fill="#ffffff" fontSize="8.5" textAnchor="middle">مخزن معدات رياضية (16 م²)</text>
            </svg>
          )}

          {/* VIEW MODE 3: FIRST FLOOR PLAN CAD (400m²) */}
          {viewMode === 'first' && (
            <svg 
              viewBox="0 0 500 500" 
              className="w-full max-w-[460px] min-w-[340px] h-auto drop-shadow-2xl select-none"
              style={{ direction: 'rtl' }}
            >
              <rect x="20" y="20" width="460" height="460" fill="#0f172a" stroke="#8b5cf6" strokeWidth="3" rx="8" />
              <text x="250" y="45" fill="#c084fc" fontSize="12" textAnchor="middle" fontWeight="bold">
                مسقط تفصيلي للدور الأول الإداري (400 م² - 40م × 10م)
              </text>

              {/* Boardroom (48 m²) */}
              <rect x="35" y="65" width="130" height="180" fill="#311b92" stroke="#a78bfa" strokeWidth="1.5" rx="4" />
              <text x="100" y="140" fill="#ddd6fe" fontSize="10" textAnchor="middle" fontWeight="bold">غرفة الاجتماعات الكبرى (48 م²)</text>
              <text x="100" y="160" fill="#c084fc" fontSize="8" textAnchor="middle">طاولة 12 شخصاً + شاشة تفاعلية</text>

              {/* VR Tactical Analysis Room (45 m²) */}
              <rect x="175" y="65" width="140" height="180" fill="#020617" stroke="#38bdf8" strokeWidth="1.5" rx="4" />
              <text x="245" y="140" fill="#38bdf8" fontSize="10" textAnchor="middle" fontWeight="bold">غرفة التحليل التكتيكي VR (45 م²)</text>
              <text x="245" y="160" fill="#94a3b8" fontSize="8" textAnchor="middle">شاشات لمس تفاعلية ونظارات محاكاة</text>

              {/* Manager Offices (50 m²) */}
              <rect x="325" y="65" width="140" height="180" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.2" rx="4" />
              <text x="395" y="140" fill="#a5b4fc" fontSize="10" textAnchor="middle" fontWeight="bold">مكتب المدير العام والمالية (50 م²)</text>

              {/* Offices Row - Bottom */}
              <rect x="35" y="265" width="430" height="190" fill="#1e293b" stroke="#94a3b8" strokeWidth="1" rx="4" />
              <text x="250" y="290" fill="#f1f5f9" fontSize="11" textAnchor="middle" fontWeight="bold">مكاتب الأجهزة الفنية والعلاقات والتسويق</text>

              <rect x="45" y="310" width="130" height="130" fill="#334155" rx="3" />
              <text x="110" y="370" fill="#ffffff" fontSize="9" textAnchor="middle">مكتب المدير الفني للبراعم</text>

              <rect x="185" y="310" width="130" height="130" fill="#334155" rx="3" />
              <text x="250" y="370" fill="#ffffff" fontSize="9" textAnchor="middle">شؤون اللاعبين والأكاديميات</text>

              <rect x="325" y="310" width="130" height="130" fill="#334155" rx="3" />
              <text x="390" y="370" fill="#ffffff" fontSize="9" textAnchor="middle">التسويق والرعاية الإعلامية</text>
            </svg>
          )}

          {/* VIEW MODE 4: ELEVATIONS & VERTICAL SECTIONS (Z-Axis) */}
          {viewMode === 'elevations' && (
            <svg 
              viewBox="0 0 500 500" 
              className="w-full max-w-[460px] min-w-[340px] h-auto drop-shadow-2xl select-none"
              style={{ direction: 'rtl' }}
            >
              <rect x="20" y="20" width="460" height="460" fill="#0f172a" stroke="#10b981" strokeWidth="2" rx="8" />
              <text x="250" y="45" fill="#a7f3d0" fontSize="12" textAnchor="middle" fontWeight="bold">
                القطاع الرأسي والارتفاعات الهندسية للمبنى الإداري (Elevation Z)
              </text>

              {/* Floating Roof Canopy Z = 8.5m */}
              <path d="M 40 90 Q 250 70 460 90 L 460 110 L 40 110 Z" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="250" y="103" fill="#ffffff" fontSize="9" textAnchor="middle" fontWeight="bold">المظلة العائمة للسقف (Z = +8.50 م)</text>

              {/* First Floor Level Z = 4.0m to 7.5m */}
              <rect x="50" y="120" width="400" height="130" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.5" />
              <text x="250" y="175" fill="#a5b4fc" fontSize="11" textAnchor="middle" fontWeight="bold">الدور الأول الإداري (ارتفاع صافي = 3.50 متر)</text>
              <text x="250" y="195" fill="#94a3b8" fontSize="9" textAnchor="middle">مكاتب مدراء، غرفة اجتماعات 48م²، غرفة تحليلات VR</text>

              {/* Concrete Slab Floor Divider */}
              <rect x="40" y="250" width="420" height="20" fill="#475569" stroke="#94a3b8" strokeWidth="1" />
              <text x="250" y="264" fill="#f8fafc" fontSize="8.5" textAnchor="middle" fontWeight="bold">بلاطة خرسانية مسلحة Flat Slab سمك 22سم (Z = +4.00 م)</text>

              {/* Ground Floor Level Z = 0.0m to 4.0m */}
              <rect x="50" y="270" width="400" height="150" fill="#111827" stroke="#38bdf8" strokeWidth="2" />
              <text x="250" y="330" fill="#38bdf8" fontSize="11" textAnchor="middle" fontWeight="bold">الدور الأرضي للخدمات (ارتفاع صافي = 4.00 متر)</text>
              <text x="250" y="350" fill="#9ca3af" fontSize="9" textAnchor="middle">استقبال، كافيتريا بانورامية 160م²، 4 غرف ملابس، حمامات</text>

              {/* Foundation Z = 0.0m */}
              <rect x="30" y="420" width="440" height="30" fill="#052e16" stroke="#10b981" strokeWidth="2" />
              <text x="250" y="440" fill="#4ade80" fontSize="10" textAnchor="middle" fontWeight="bold">اللبشة الخرسانية المسلحة والميدات (Z = 0.00 م)</text>
            </svg>
          )}

          {/* VIEW MODE 5: EXACT AUTOCAD COORDINATES & AREAS TABLE */}
          {viewMode === 'coordinates' && (
            <div className="w-full space-y-4 p-2 text-xs text-zinc-200" dir="rtl">
              
              {/* Coordinates Table */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-emerald-400 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />
                    جدول إحداثيات النقاط الرئيسية لمهندس أوتوكاد (Coordinates)
                  </h4>
                  <button
                    onClick={handleCopyCADScript}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-1 rounded-lg text-[11px] flex items-center gap-1 transition-all"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedScript ? 'تم نسخ سكريبت CAD!' : 'نسخ أوامر DWG'}</span>
                  </button>
                </div>

                <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950">
                  <table className="w-full text-right border-collapse">
                    <thead>
                      <tr className="bg-zinc-900 border-b border-zinc-800 text-zinc-400 font-bold text-[11px]">
                        <th className="p-2.5">النقطة</th>
                        <th className="p-2.5">إحداثي X (م)</th>
                        <th className="p-2.5">إحداثي Y (م)</th>
                        <th className="p-2.5">إحداثي Z (م)</th>
                        <th className="p-2.5">الوصف الهندسي</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900 text-[11px]">
                      {autocadCoordinates.map((item, idx) => (
                        <tr key={idx} className="hover:bg-zinc-900/50">
                          <td className="p-2.5 font-bold text-emerald-400 font-mono">{item.point}</td>
                          <td className="p-2.5 font-mono text-zinc-300">{item.x}</td>
                          <td className="p-2.5 font-mono text-zinc-300">{item.y}</td>
                          <td className="p-2.5 font-mono text-zinc-300">{item.z}</td>
                          <td className="p-2.5 text-zinc-400">{item.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Areas Breakdown Schedule Table */}
              <div className="space-y-2 pt-2">
                <h4 className="font-bold text-sm text-blue-400 flex items-center gap-1.5">
                  <Table className="w-4 h-4" />
                  جدول توزيع المساحات النهائي المعتمَد (Total = 2,000 م²)
                </h4>

                <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950">
                  <table className="w-full text-right border-collapse">
                    <thead>
                      <tr className="bg-zinc-900 border-b border-zinc-800 text-zinc-400 font-bold text-[11px]">
                        <th className="p-2">#</th>
                        <th className="p-2">العنصر</th>
                        <th className="p-2">المساحة (م²)</th>
                        <th className="p-2">النسبة</th>
                        <th className="p-2">الأبعاد الكلية</th>
                        <th className="p-2">ملاحظات المواصفات</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900 text-[10.5px]">
                      {areasSchedule.map((item) => (
                        <tr key={item.id} className="hover:bg-zinc-900/50">
                          <td className="p-2 font-bold text-zinc-500">{item.id}</td>
                          <td className="p-2 font-bold text-zinc-100">{item.name}</td>
                          <td className="p-2 font-mono text-emerald-400 font-bold">{item.area}</td>
                          <td className="p-2 font-mono text-blue-400 font-bold">{item.ratio}</td>
                          <td className="p-2 text-zinc-300 font-mono">{item.dims}</td>
                          <td className="p-2 text-zinc-400">{item.turf}</td>
                        </tr>
                      ))}
                      <tr className="bg-emerald-950/60 font-black text-emerald-200">
                        <td colSpan={2} className="p-2.5">الإجمالي الكلي لمساحة الأرض</td>
                        <td className="p-2.5 font-mono text-emerald-400 font-bold text-sm">2,000.00 م²</td>
                        <td className="p-2.5 font-mono text-blue-400 font-bold text-sm">100.00%</td>
                        <td colSpan={2} className="p-2.5">40.00م واجهة × 50.00م عمق (مستطيل منتظم)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Dynamic Tooltips under Map */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400 border-t border-zinc-800/80 pt-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            <span>المساحة الكلية: 2,000 م²</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" />
            <span>نسبة البناء الأرضي: 20% (400 م²)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500 inline-block" />
            <span>إجمالي مبني الدورين: 800 م²</span>
          </div>
        </div>
      </div>

      {/* Control & Customization Panel - Right 4 Columns */}
      <div className="lg:col-span-4 flex flex-col gap-5">
        
        {/* Active Selection & Specs Card */}
        <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-900 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 pb-3 border-b border-gray-100 dark:border-zinc-900 mb-4">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Settings2 className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-gray-900 dark:text-zinc-100">تخصيص الخامات والألوميتال</h3>
              <p className="text-[10px] text-gray-400">حساب فوري لتغير التكلفة الإنشائية والمعمارية</p>
            </div>
          </div>

          <div className="space-y-4">
            
            {/* Structural System Choice */}
            <div className="space-y-2 text-xs">
              <label className="font-bold text-gray-700 dark:text-zinc-300 block">نظام إنشاء المبنى الإداري والخدمي:</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setBuildingStructure('reinforced')}
                  className={`p-2 rounded-xl text-xs font-bold border text-center transition-all ${
                    buildingStructure === 'reinforced' 
                      ? 'bg-emerald-600 border-emerald-600 text-white' 
                      : 'bg-gray-50 dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-zinc-400'
                  }`}
                >
                  خرسانة مسلحة دائمة
                </button>
                <button
                  onClick={() => setBuildingStructure('portable')}
                  className={`p-2 rounded-xl text-xs font-bold border text-center transition-all ${
                    buildingStructure === 'portable' 
                      ? 'bg-emerald-600 border-emerald-600 text-white' 
                      : 'bg-gray-50 dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-zinc-400'
                  }`}
                >
                  بورتابل فاخر (كبائن)
                </button>
              </div>
            </div>

            {/* Aluminum Sector Selector */}
            <div className="space-y-2 text-xs">
              <label className="font-bold text-gray-700 dark:text-zinc-300 block">قطاع الألوميتال والزجاج المقترح:</label>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  onClick={() => setAluminumSector('jumbo')}
                  className={`p-1.5 rounded-lg text-[10.5px] font-bold border transition-all ${
                    aluminumSector === 'jumbo' 
                      ? 'bg-blue-600 border-blue-600 text-white' 
                      : 'bg-gray-50 dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-zinc-400'
                  }`}
                >
                  جامبو Jumbo (الأثقل)
                </button>
                <button
                  onClick={() => setAluminumSector('tango')}
                  className={`p-1.5 rounded-lg text-[10.5px] font-bold border transition-all ${
                    aluminumSector === 'tango' 
                      ? 'bg-blue-600 border-blue-600 text-white' 
                      : 'bg-gray-50 dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-zinc-400'
                  }`}
                >
                  تانجو Tango (إداري)
                </button>
                <button
                  onClick={() => setAluminumSector('ps')}
                  className={`p-1.5 rounded-lg text-[10.5px] font-bold border transition-all ${
                    aluminumSector === 'ps' 
                      ? 'bg-blue-600 border-blue-600 text-white' 
                      : 'bg-gray-50 dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-zinc-400'
                  }`}
                >
                  السعد PS (خدماتي)
                </button>
              </div>
            </div>

            {/* Field 1 & 2 Turf Quality Selection */}
            <div className="space-y-2 text-xs">
              <label className="font-bold text-gray-700 dark:text-zinc-300 block">نوع نجيلة الملعب (2) للمحترفين:</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setField2Turf('european')}
                  className={`p-2 rounded-xl text-xs font-bold border transition-all ${
                    field2Turf === 'european' 
                      ? 'bg-emerald-600 border-emerald-600 text-white' 
                      : 'bg-gray-50 dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-zinc-400'
                  }`}
                >
                  FIFA Monofilament (أوروبي)
                </button>
                <button
                  onClick={() => setField2Turf('turkish')}
                  className={`p-2 rounded-xl text-xs font-bold border transition-all ${
                    field2Turf === 'turkish' 
                      ? 'bg-emerald-600 border-emerald-600 text-white' 
                      : 'bg-gray-50 dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-zinc-400'
                  }`}
                >
                  تركية معتمدة 50مم
                </button>
              </div>
            </div>

            {/* Calculated Selected Zone Cost Display */}
            <div className="p-4 bg-zinc-900 text-zinc-100 rounded-xl border border-zinc-800 space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-400">التكلفة الإنشائية الإجمالية للمبنى (دورين 800م²):</span>
              </div>
              <p className="text-xl font-black text-emerald-400 text-left font-mono">
                {activeZoneCost > 0 ? activeZoneCost.toLocaleString() : '1,850,000'} <span className="text-xs font-bold font-sans">جنيه مصري</span>
              </p>
            </div>

          </div>
        </div>

        {/* DWG File Export Guide */}
        <div className="bg-gradient-to-br from-emerald-950 to-zinc-900 text-white rounded-2xl p-5 shadow-lg border border-emerald-800/40 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-emerald-800/60">
            <div className="flex items-center gap-2">
              <FileCode className="w-4.5 h-4.5 text-emerald-400" />
              <h4 className="font-bold text-xs text-zinc-100">خطوات التحويل إلى ملف أوتوكاد (.dwg)</h4>
            </div>
            <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono">AutoCAD 2026</span>
          </div>

          <ol className="text-[11px] text-zinc-300 space-y-1.5 list-decimal list-inside leading-relaxed">
            <li>افتح برنامج أوتوكاد وإنشاء ملف جديد وحدد الوحدات بالمتر (<code className="text-emerald-400 font-mono">UNITS = Meters</code>).</li>
            <li>ارسم الحدود الخارجية بأمر <code className="text-emerald-400 font-mono">RECTANGLE</code> بأبعاد 40.00م × 50.00م.</li>
            <li>قم بتنفيذ السكريبت المنسوخ أعلاه لرسم الملاعب والمبنى المنحني والمواقف تلقائياً.</li>
          </ol>

          <button
            onClick={handleCopyCADScript}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/20"
          >
            <Copy className="w-4 h-4" />
            <span>نسخ أكواد سكريبت AutoCAD بالكامل</span>
          </button>
        </div>

        {/* AutoLISP Title Block (كارت الوصف الهندسي) Card */}
        <div className="bg-gradient-to-br from-amber-950/80 via-zinc-900 to-zinc-950 text-white rounded-2xl p-5 shadow-xl border border-amber-500/40 space-y-4" id="title-block-card">
          <div className="flex items-center justify-between pb-2 border-b border-amber-500/30">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-black border border-amber-500/30">
                1:1
              </div>
              <div>
                <h4 className="font-extrabold text-xs sm:text-sm text-amber-300 font-sans">
                  كارت الوصف الهندسي (Title Block) - AutoLISP 1:1
                </h4>
                <p className="text-[10px] text-zinc-400">
                  رسم كارت الجدول المعماري المعتمد أسود/ذهبي تلقائياً داخل AutoCAD
                </p>
              </div>
            </div>
            <span className="text-[9px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-extrabold border border-amber-500/30">
              AutoLISP VLIDE
            </span>
          </div>

          {/* Title Block Live Preview */}
          <div className="bg-zinc-950 border border-amber-500/40 rounded-xl p-3 text-right space-y-2">
            <div className="flex items-center justify-between text-[10px] text-amber-400 font-bold border-b border-zinc-800 pb-1">
              <span>معاينة كارت الجدول المعتمد (Black & Gold)</span>
              <span className="font-mono text-zinc-400">390mm x 160mm @ 1:1</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-zinc-300">
              <div className="bg-zinc-900/90 p-2 rounded border border-amber-500/20">
                <p className="text-amber-400 font-bold">ALEXANDRIA SPORTS ACADEMY</p>
                <p className="text-zinc-400">PROJECT: MOHARAM BEY SPORTS COMPLEX</p>
                <p className="text-emerald-400">DWG: GENERAL MASTER PLAN 1:200</p>
              </div>
              <div className="bg-zinc-900/90 p-2 rounded border border-amber-500/20">
                <p className="text-amber-300 font-bold">SCALE: 1:1 @ A1 BOARD</p>
                <p className="text-zinc-400">DEVELOPER: HNW INVESTORS PORTFOLIO</p>
                <p className="text-blue-400">STATUS: APPROVED DWG - 2026</p>
              </div>
            </div>
          </div>

          {/* Usage Steps */}
          <div className="space-y-1.5 text-[11px] text-zinc-300 leading-relaxed bg-zinc-950/60 p-3 rounded-xl border border-zinc-800">
            <p className="font-bold text-amber-300 text-xs">📌 خطوات التشغيل الفوري داخل أوتوكاد:</p>
            <ol className="list-decimal list-inside space-y-1 text-zinc-300">
              <li>افتح برنامج <span className="text-amber-400 font-bold">AutoCAD</span>.</li>
              <li>اكتب الأمر <code className="bg-zinc-800 text-amber-400 px-1 rounded font-mono">VLIDE</code> واضغط Enter (أو <code className="bg-zinc-800 text-amber-400 px-1 rounded font-mono">APPLOAD</code>).</li>
              <li>انسخ كود AutoLISP بالأسفل وإلصقه بمحرر اللسب، ثم اضغط <code className="bg-zinc-800 text-amber-400 px-1 rounded font-mono">Ctrl + Alt + E</code>.</li>
              <li>داخل أوتوكاد اكتب الأمر <code className="bg-zinc-800 text-amber-300 font-bold px-1 rounded font-mono">TitleBlockASA</code> واضغط Enter.</li>
            </ol>
          </div>

          {/* Code Block & Copy Button */}
          <div className="space-y-2">
            <pre className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 text-[10px] text-amber-300/90 font-mono overflow-x-auto max-h-36 dir-ltr text-left selection:bg-amber-500/30">
              {titleBlockLispCode}
            </pre>

            <button
              onClick={handleCopyTitleBlockLisp}
              className={`w-full font-black py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg ${
                copiedTitleBlockScript 
                  ? 'bg-emerald-600 text-white shadow-emerald-600/30' 
                  : 'bg-amber-500 hover:bg-amber-400 text-zinc-950 shadow-amber-500/20'
              }`}
            >
              {copiedTitleBlockScript ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedTitleBlockScript ? 'تم نسخ كود AutoLISP بنجاح!' : 'نسخ كود كارت الوصف الهندسي (Copy TitleBlock LISP)'}</span>
            </button>
          </div>
        </div>

      </div>

      {/* Full 4-Stage Architectural Prompts & Presentation Board Specifications (12 Prompts) */}
      <div className="lg:col-span-12 bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h3 className="text-base font-bold text-zinc-100 font-sans">
                دليل الأوامر المعمارية ولوحات العرض المعتمدة (12 AutoCAD & Midjourney Prompts)
              </h3>
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              لوحات عرض سوداء فاخرة بخطوط ذهبية ولمسات Gensler / Foster + Partners للمشروع بالكامل مقسمة على 4 مراحل
            </p>
          </div>
          <span className="text-xs font-mono bg-amber-500/10 text-amber-400 border border-amber-500/30 px-3 py-1.5 rounded-xl font-bold self-start md:self-auto">
            Gensler Gold Line Style • --v 6.0
          </span>
        </div>

        {/* 4 Stages Loop */}
        <div className="space-y-8">
          {autocadStages.map((stage) => (
            <div key={stage.stageId} className="space-y-4">
              <div className="flex items-center gap-3 bg-zinc-900/80 p-3 rounded-2xl border border-zinc-800">
                <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 rounded-lg text-xs font-mono font-bold">
                  Stage {stage.stageId}
                </span>
                <h4 className="font-bold text-sm text-zinc-100">
                  {stage.title} <span className="text-zinc-400 text-xs font-normal">({stage.arabicTitle})</span>
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {stage.prompts.map((p, idx) => {
                  const globalIdx = stage.stageId * 10 + idx;
                  const isCopied = copiedPromptIdx === globalIdx;
                  return (
                    <div 
                      key={p.code} 
                      className="bg-zinc-900/60 border border-zinc-800/80 hover:border-amber-500/50 rounded-2xl p-4 flex flex-col justify-between space-y-3 transition-all duration-200 group"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="px-2 py-0.5 bg-amber-400/10 text-amber-400 font-mono font-bold text-xs rounded-md border border-amber-400/20">
                            Prompt {p.code}
                          </span>
                          <span className="text-[10px] text-zinc-400 font-mono bg-zinc-800 px-2 py-0.5 rounded">
                            AR: {p.aspectRatio}
                          </span>
                        </div>
                        <h5 className="font-bold text-xs text-zinc-200 group-hover:text-amber-300 transition-colors">
                          {p.name}
                        </h5>
                        <p className="text-[11px] text-zinc-400 leading-relaxed bg-zinc-950 p-2.5 rounded-xl border border-zinc-800 font-mono text-left text-xs selection:bg-amber-500/30">
                          {p.prompt}
                        </p>
                        <p className="text-[10.5px] text-zinc-400 pt-1">
                          💡 <span className="text-zinc-300 font-bold">التفاصيل الفنية:</span> {p.details}
                        </p>
                      </div>

                      <button
                        onClick={() => handleCopyPrompt(p.prompt, globalIdx)}
                        className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                          isCopied
                            ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                            : 'bg-zinc-800 hover:bg-amber-600 text-zinc-200 hover:text-white border border-zinc-700 hover:border-amber-500'
                        }`}
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{isCopied ? 'تم نسخ برومبت اللوحة بنجاح!' : 'نسخ نص البرومبت المعماري (Copy Prompt)'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

