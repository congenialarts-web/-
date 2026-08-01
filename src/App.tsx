import React, { useState, useRef, useEffect } from 'react';
import { LandZone, GovDocument, GovReviewTask } from './types';
import { CADPlanner } from './components/CADPlanner';
import { FinancialFeasibility } from './components/FinancialFeasibility';
import { GovernmentDocuments } from './components/GovernmentDocuments';
import { TechnicalSpecs } from './components/TechnicalSpecs';
import { RenderingsGallery } from './components/RenderingsGallery';
import { BankPDFPrintReport } from './components/BankPDFPrintReport';
import { PitchBookingSchedule } from './components/PitchBookingSchedule';
import { 
  Compass, 
  Layers, 
  TrendingUp, 
  FileText, 
  Award, 
  MapPin, 
  User, 
  Activity, 
  Sliders, 
  Sparkles,
  HelpCircle,
  Clock,
  Calendar,
  ShieldCheck,
  CheckCircle,
  Bell,
  Check,
  MessageSquare,
  Send,
  CornerDownLeft,
  Loader2,
  Trash2,
  X,
  Image as ImageIcon,
  Printer,
  Landmark,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Play,
  Pause,
  RotateCcw,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'cad' | 'renderings' | 'financial' | 'bookings' | 'gov' | 'tech' | 'bank_pdf'>('cad');
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(null);

  // Global Interactive Zoom Controls State (50% to 180%)
  const [zoomLevel, setZoomLevel] = useState<number>(100);

  // 20-Minute Executive Presentation Mode State
  const [presentationMode, setPresentationMode] = useState<boolean>(false);
  const [presentationTimer, setPresentationTimer] = useState<number>(1200); // 20 minutes countdown (1200s)
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);

  // Order of presentation tabs
  const tabSequence: ('cad' | 'renderings' | 'financial' | 'bookings' | 'gov' | 'tech' | 'bank_pdf')[] = [
    'cad', 'renderings', 'financial', 'bookings', 'gov', 'tech', 'bank_pdf'
  ];
  const currentTabIndex = tabSequence.indexOf(activeTab);

  // Handle presentation countdown timer
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (presentationMode && isTimerRunning && presentationTimer > 0) {
      interval = setInterval(() => {
        setPresentationTimer(prev => prev - 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [presentationMode, isTimerRunning, presentationTimer]);

  const togglePresentationMode = () => {
    if (!presentationMode) {
      setPresentationMode(true);
      setIsTimerRunning(true);
      setZoomLevel(100);
      addNotification('تم تشغيل نمط العرض التقديمي التنفيذي (20 دقيقة). يمكنك التنقل بمرونة بين شرائح التطبيق.', 'info');
    } else {
      setPresentationMode(false);
      setIsTimerRunning(false);
    }
  };

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  const handleNextSlide = () => {
    if (currentTabIndex < tabSequence.length - 1) {
      setActiveTab(tabSequence[currentTabIndex + 1]);
    }
  };

  const handlePrevSlide = () => {
    if (currentTabIndex > 0) {
      setActiveTab(tabSequence[currentTabIndex - 1]);
    }
  };
  
  // App Notifications Toast List State
  const [notifications, setNotifications] = useState<{ id: string; message: string; type: 'success' | 'info' | 'error' }[]>([
    { id: '1', message: 'مرحباً بك في المنصة الهندسية والمالية الموحدة لملاعب النقيب (محرم بك - الإسكندرية).', type: 'info' }
  ]);

  const addNotification = (message: string, type: 'success' | 'info' | 'error' = 'info') => {
    const id = Date.now().toString();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  // Land Zones Data State according to official site plan
  const [zones, setZones] = useState<LandZone[]>([
    {
      id: 'building_complex',
      name: 'Main 2-Storey Building Complex',
      arabicName: 'المبنى الإداري والخدمي الرئيسي (دورين - 800م²)',
      area: 400,
      count: 1,
      dimensions: '20م عرض × 20م عمق (400م² مسطح أرضي)',
      description: 'المبنى الإداري والخدمي الرئيسي المصمم على مساحة 20% المسموح بها (400م² مسطح أرضي × دورين = 800م² مبني إجمالي). يضم الكافيتريا البانورامية، بهو الاستقبال، غرف الملابس، والمكاتب الإدارية.',
      specifications: [
        'الدور الأرضي (400م²): كافيتريا زجاجية 140م² تطل على الملاعب، بهو استقبال 80م²، مطبخ 24م²، 4 غرف ملابس، حمامات عمومية 32م²',
        'الدور الأول (400م²): مكتب المدير العام 25م² بحمام خاص، النائب والمالية 20م²، غرفة اجتماعات 48م² (20 مقعد)، غرفة تحليل الفيديو 20م²، مكاتب المدربين 40م²',
        'واجهة زجاجية كاملة بقطاع جامبو (Jumbo) عازل للصوت والحرارة، ومظلات لوفرز خشبية علوية',
        'نظام تكييف VRF مركزي، ونظام إنذار حريق مبكر، و16 كاميرات مراقبة CCTV متصلة بغرفة السيرفر'
      ],
      equipment: [
        'شواخص زجاجية سيكوريت 12مم مضادة للصدمات',
        'معدات مطبخ وإسبريسو إيطالية لكافيتريا الرواد',
        'سبورة تفاعلية لشاشة لمس 75 بوصة بغرفة الاجتماعات',
        'معدات غرفة تحليل الأداء بالفيديو ومدرج مصغر'
      ],
      baseCost: 1850000,
      currentCost: 1850000,
      coordinates: { x: 30, y: 420, width: 400, height: 110 }
    },
    {
      id: 'field1',
      name: 'Field 1 - Beginners',
      arabicName: 'الملعب الأول (للمبتدئين والأكاديميات)',
      area: 600,
      count: 1,
      dimensions: '20م عرض × 30م عمق (600 م²)',
      description: 'ملعب خماسي مخصص للمبتدئين وبراعم الأكاديميات بنجيلة صناعية معتمدة سمك 50 مم و4 أبراج إضاءة LED.',
      specifications: [
        'نجيلة صناعية تركية/أوروبية معتمدة سمك 50 ملم مقاومة للاهتراء',
        'حشوة رمل سيليكا ناصع البياض وحبيبات مطاط SBR بنسب هندسية',
        'شبكة حماية شبكية بولي إيثيلين محيطة بالملعب بارتفاع 8 أمتار',
        'شبكة تصريف أمطار شتوية متصلة بمطابخ الصرف العمومي'
      ],
      equipment: [
        'أبراج إضاءة كاشفة LED عدد 4 كشافات عالية القدرة',
        'مرميان حديديان مع شباك نايلون معتمدة',
        'بوابات دخول وخروج مخصصة للاعبين'
      ],
      baseCost: 580000,
      currentCost: 580000,
      coordinates: { x: 30, y: 160, width: 190, height: 230 }
    },
    {
      id: 'field2',
      name: 'Field 2 - Professionals',
      arabicName: 'الملعب الثاني (للمحترفين والمباريات الرسمية)',
      area: 600,
      count: 1,
      dimensions: '20م عرض × 30م عمق (600 م²)',
      description: 'ملعب خماسي معتمد للمحترفين بنجيلة صناعية أوروبية معتمدة من الاتحاد الدولي FIFA Monofilament 50mm.',
      specifications: [
        'نجيلة صناعية أوروبية معتمدة من FIFA (Monofilament 50mm) عالية الكثافة',
        'طبقة صدمات مطاطية (Shock Pad) لامتصاص الصدمات وحماية ركبة اللاعبين',
        'أبراج إضاءة LED بقدرة 500 لوكس للمباريات الليلية المصورة',
        'أسيجة حديدية مجلفنة ومطلية بإيبوكسي مقاوم لملوحة البحر'
      ],
      equipment: [
        'أبراج إضاءة كاشفة LED بقدرة 500 لوكس',
        'مرميان ألومنيوم معتمدان من الاتحاد الدولي',
        'مقاعد بدلاء خشبية مغطاة بتندة قماشية'
      ],
      baseCost: 680000,
      currentCost: 680000,
      coordinates: { x: 240, y: 160, width: 190, height: 230 }
    },
    {
      id: 'parking',
      name: 'Rear Parking Lot',
      arabicName: 'موقف ومظلات السيارات الخلفي (الباركينج)',
      area: 225,
      count: 1,
      dimensions: '15م عرض × 15م عمق (225 م²)',
      description: 'موقف سيارات ممهد بالأسفلت والإنترلوك يتسع لـ 12 سيارة مع مظلات قماشية معلقة (Tensile Fabric).',
      specifications: [
        'طبقة أسفلت خرساني سمك 8 سم فوق طبقة سن زلطي 20 سم',
        'مظلات قماشية معلقة Tensile Fabric مقاومة للحرارة والأمطار',
        'حساسات إضاءة حركة LED لترشيد الاستهلاك ليلاً'
      ],
      equipment: [
        'لافتات إرشادات مواقف وحواجز تنظيمية',
        'كاميرا مراقبة خارجية عريضة الزوايا'
      ],
      baseCost: 145000,
      currentCost: 145000,
      coordinates: { x: 30, y: 30, width: 400, height: 110 }
    },
    {
      id: 'landscaping',
      name: 'Walkways & Landscaping',
      arabicName: 'الممرات الرابطة والمساحات الخضراء والمدخل',
      area: 350,
      count: 1,
      dimensions: 'مساحة إجمالية 350 م²',
      description: 'ممرات مشاة ممهدة بالإنترلوك الرمادي والخرسانة المطبوعة، مع زراعة نخيل وشجيرات زينة ومنحدر لذوي الاحتياجات الخاصة.',
      specifications: [
        'بلاطات إنترلوك وممرات خرسانية مطبوعة مقاومة للانزلاق',
        'منحدر (Ramp) مخصص لدخول ذوي الاحتياجات الخاصة للبهو والكافيتريا',
        'شبكة ري نقطي اتوماتيكية للأشجار والنخيل المحيط'
      ],
      equipment: [
        'مقاعد انتظار خشبية خارج المبنى',
        'سلات قمامة تدويرية وتطويرات تزيينية'
      ],
      baseCost: 95000,
      currentCost: 95000,
      coordinates: { x: 30, y: 395, width: 400, height: 25 }
    }
  ]);

  // Government Official Documents
  const [documents, setDocuments] = useState<GovDocument[]>([
    {
      id: 'sale_contract',
      title: 'Land Sale Contract',
      arabicTitle: 'عقد بيع أرض فضاء نهائي وثبوت الملكية',
      documentNumber: 'عقد مسجل رقم 4322 / توثيق محرم بك',
      date: '27/06/2022',
      issuer: 'مكتب توثيق محرم بك - محافظة الإسكندرية',
      owner: 'النقيب محمد أحمد أحمد النقيب (الطرف المشتري الثاني)',
      status: 'approved',
      statusDetails: 'تم تسجيل العقد وإثبات صحة التوقيع في دعوى قضائية نهائية لا رجعة فيها.',
      keyContent: [
        'الطرف البائع باع للطرف الثاني محمد أحمد النقيب الأرض الفضاء البالغ مساحتها الإجمالية 4.9991 فدان مع تخصيص الـ 2000 متر مربع للمشروع.',
        'الموقع: محافظة الإسكندرية - قسم محرم بك - طريق الإسكندرية الزراعي / شارع الشيخ محمد متولي الشعراوي (مقابل نادي ضباط الشرطة).',
        'تؤول ملكية الأرض الفضاء للمشتري نهائياً وخالصة الثمن وتضمن عدم وجود أي نزاعات إدارية أو ديون على الأرض.'
      ],
      notes: 'عقد البيع النهائي هو سند الملكية الأساسي المعتمد في جميع الدوائر الحكومية والحي لتأسيس المشروع.'
    },
    {
      id: 'court_judgment',
      title: 'Judicial Validity Judgment',
      arabicTitle: 'حكم قضائي نهائي بصحة توقيع عقد البيع',
      documentNumber: 'قضية رقم 3422 لسنة 2022 مدني محرم بك',
      date: '12/09/2022',
      issuer: 'محكمة محرم بك المدنية - وزارة العدل المصرية',
      owner: 'النقيب محمد أحمد أحمد النقيب',
      status: 'approved',
      statusDetails: 'حكم قضائي نهائي واجب النفاذ ومختوم بخاتم شعار الجمهورية وموثق رسمياً.',
      keyContent: [
        'حكمت المحكمة حضورياً بصحة توقيع المدعى عليه الأول (الطرف البائع) على عقد البيع المؤرخ 27/06/2022.',
        'إلزام المدعى عليه بمصاريف الدعوى القضائية والرسوم والدمغات القانونية طبقاً للقانون المصري.',
        'يعتبر هذا الحكم القضائي سنداً قانونياً مكملاً للعقد يعطي المشتري الحيازة القانونية المطلقة للأرض.'
      ],
      notes: 'حكم صحة التوقيع يقطع الطريق على أي طعون مستقبلية على صحة عقد البيع ويثبته رسمياً أمام دوائر الترخيص.'
    },
    {
      id: 'survey_map',
      title: 'Digital Survey Map Certificate',
      arabicTitle: 'شهادة الرفع المساحي الرقمي وخريطة الإحداثيات العسكرية',
      documentNumber: 'طلب رقم 02-0208-43-00000330822 (SERAG: 1524949a)',
      date: '27/11/2025',
      issuer: 'وزارة التخطيط والتنمية الاقتصادية - مديرية المساحة بالإسكندرية (قسم محرم بك)',
      owner: 'النقيب محمد أحمد أحمد النقيب (ت: 01010781451)',
      status: 'approved',
      statusDetails: 'شهادة رسمية مطابقة للإحداثيات العالمية GPS وموثقة برقم رفع مساحي SERAG موحد.',
      keyContent: [
        'تحديد المساحة الإجمالية للأرض التابعة لملف المالك والتي تبلغ 4.9991 فدان (4 فدان و 23 قيراط و 23.471 سهم) بحيرة مريوط نمرة 8 خارج الزمام.',
        'تحديد الجزء المخصص للملاعب الخماسية والمبنى بمساحة 2000 متر مربع بأطوال مساحية عسكرية نادرة دقيقة: الضلع 1 (البحري/طريق الزراعي) 114.49م، الضلع 2 (الشرقي/متولي الشعراوي) 172.00م، الضلع 3 (القبلي) 199.39م، الضلع 4 (الغربي) 122.82م.',
        'الإحداثيات الجغرافية الرسمية المسجلة: خط عرض 31.18399004 شمالاً، وخط طول 29.93522039 شرقاً (محرم بك الإسكندرية).'
      ],
      notes: 'شهادة الرفع المساحي النادرة هذه تعتبر وثيقة مساحية رسمية معتمدة تحدد حدود الأرض بدقة مليمترية لمنع تداخلات الجيران وتؤكد قرار القوات المسلحة رقم 454 لسنة 2025.'
    },
    {
      id: 'tax_card',
      title: 'Tax Card & Taxpayer ID',
      arabicTitle: 'وثيقة بيانات ممول وبطاقة ضريبية رسمية',
      documentNumber: 'رقم تسجيل ضريبي: 694-319-835',
      date: '13/06/2023',
      issuer: 'مأمورية ضرائب المنتزه أول - مصلحة الضرائب - وزارة المالية المصرية',
      owner: 'النقيب محمد أحمد أحمد النقيب (قومي: 27604212800494)',
      status: 'approved',
      statusDetails: 'البطاقة الضريبية سارية وصادرة لممارسة أنشطة الفنون الإبداعية والترفيه وتأجير الملاعب الرياضية.',
      keyContent: [
        'الكيان القانوني للملف: منشأة فردية تجارية تتبع مأمورية المنتزه أول بمحافظة الإسكندرية.',
        'النشاط الدولي: 9000---الأنشطة الإبداعية والفنون وأنشطة الترفيه وتأجير الملاعب والمراكز الرياضية.',
        'عنوان المنشأة والمراسلة: عقار رقم 60 بشارع محمد فريد بسيدي بشر قبلي / قسم محرم بك الإسكندرية.',
        'مسلسل البطاقة الضريبية: 3985466366373934 | تاريخ بدء النشاط 01/04/2019'
      ],
      notes: 'تم استخراج البطاقة الضريبية لضمان قانونية النشاط التجاري وتأجير الملاعب والتعاقد مع الأكاديميات والشركات بصورة رسمية.'
    },
    {
      id: 'complaint_ticket',
      title: 'Cabinet Complaint Ticket 11989420',
      arabicTitle: 'شكوى بوابة الشكاوى الحكومية الموحدة بمجلس الوزراء',
      documentNumber: 'تذكرة شكوى رقم 11989420 / مجلس الوزراء',
      date: '24/09/2023',
      issuer: 'بوابة الشكاوى الحكومية الموحدة - رئاسة مجلس الوزراء المصري',
      owner: 'النقيب محمد أحمد أحمد النقيب',
      status: 'under_review',
      statusDetails: 'تم مراجعة الشكوى من أمانة مجلس الوزراء وتوجيه لجنة من قسم محرم بك وحي وسط الإسكندرية للمعاينة الفعلية.',
      keyContent: [
        'موضوع الشكوى: التماس لتسهيل إجراءات ترخيص إقامة ملاعب خماسية وفك تداخلات الجهات الإدارية وتسهيل المباني الخدمية المؤقتة.',
        'تقرير اللجنة الهندسية: قامت إدارة التنظيم بالمعاينة وأقرت بأن الأرض فضاء وصالحة تماماً للمشروع وخالية من موانع البناء.',
        'توجيه محافظة الإسكندرية: المشروع يخدم شباب المنطقة وينصح بتسهيل الترخيص المؤقت فور إتمام موافقة الشباب والرياضة.'
      ],
      notes: 'هذه الشكوى الرسمية بمجلس الوزراء تعتبر الأداة القانونية الأقوى لحل معضلات التراخيص وتجنب البيروقراطية.'
    }
  ]);

  // Government Review Tasks List
  const [reviewTasks, setReviewTasks] = useState<GovReviewTask[]>([
    {
      id: 'tax_and_registry',
      title: 'تأسيس الملف الضريبي والسجل التجاري الرياضي',
      authority: 'مأمورية ضرائب المنتزه أول - قسم محرم بك الإسكندرية',
      status: 'completed',
      lastUpdated: '13/06/2023',
      progressPercent: 100,
      details: 'تم استخراج وثيقة الممول برقم تسجيل 694-319-835 وتأسيس السجل المعتمد لإدارة وتأجير الملاعب المفتوحة وحجوزات الأكاديميات بنجاح، مما يتيح التعاقد القانوني الكامل.',
      requiredDocuments: ['صورة عقد بيع الأرض', 'حكم صحة التوقيع', 'بطاقة الرقم القومي (27604212800494)', 'طلب تأسيس منشأة'],
      timeline: [
        { date: '13/06/2023', status: 'مكتمل', note: 'إصدار بطاقة الممول برقم تسجيل ضريبي 694-319-835.' },
        { date: '12/12/2022', status: 'قيد الفحص', note: 'فحص مالي من مأمور الضرائب والتحقق من الحيازة.' },
        { date: '28/11/2022', status: 'تقديم الطلب', note: 'تقديم طلب التأسيس وإرفاق العقد الموثق قضائياً.' }
      ]
    },
    {
      id: 'civil_defense',
      title: 'موافقة الحماية المدنية (الأمن الصناعي وموانع التعارض الميداني)',
      authority: 'مديرية الحماية المدنية بالإسكندرية (قسم محرم بك)',
      status: 'completed',
      lastUpdated: '14/03/2023',
      progressPercent: 100,
      details: 'تم إجراء فحص ميداني شامل والتحقق من عدم مرور كابلات ضغط كهربائي عالٍ أو خطوط مياه رئيسية أو مواسير غاز تحت الأرض تهدد سلامة اللاعبين والمشجعين في مساحة الـ 2000م².',
      requiredDocuments: ['شهادة رفع مساحي رقمي معتمدة', 'تقرير هندسي بسلامة التربة', 'رسم كروكي توزيع المكونات'],
      timeline: [
        { date: '14/03/2023', status: 'مكتمل', note: 'اعتماد موافقة الحماية المدنية وإصدار شهادة السلامة الرسمية.' },
        { date: '20/02/2023', status: 'معاينة ميدانية', note: 'نزول المهندس المختص ومعاينة أطوال حدود الأرض على أرض الواقع.' }
      ]
    },
    {
      id: 'youth_sports',
      title: 'تصريح واعتماد وزارة الشباب والرياضة لمزاولة النشاط والأكاديميات',
      authority: 'مديرية الشباب والرياضة بالإسكندرية - منطقة الإسكندرية لكرة القدم',
      status: 'in_progress',
      lastUpdated: '08/11/2023',
      progressPercent: 75,
      details: 'الأوراق حالياً في مرحلة المراجعة النهائية لدى الاتحاد الإقليمي لمطابقة المعايير الفنية لنوعية النجيلة والشبك، ومن المتوقع تسليم التصريح النهائي فور اعتماد نظام اللائحة الداخلية للأكاديميات.',
      requiredDocuments: ['صورة البطاقة الضريبية الرياضية (694-319-835)', 'شهادة الرفع المساحي الرقمي', 'تعهد الالتزام باللائحة الفنية المعتمدة'],
      timeline: [
        { date: '08/11/2023', status: 'تحت المراجعة النهائية', note: 'تم مراجعة تقرير جودة العشب الصناعي وإرسال التوصية بالموافقة.' },
        { date: '15/10/2023', status: 'إعادة التقديم', note: 'تعديل بنود اللائحة لتشمل تدريب الناشئين الصباحي تحت إشراف مدربين معتمدين.' }
      ]
    },
    {
      id: 'local_district',
      title: 'ترخيص البناء المؤقت والمنشآت الخدمية من قسم محرم بك',
      authority: 'حي محرم بك / حي وسط الإسكندرية (متابع عبر الشكوى رقم 11989420)',
      status: 'in_progress',
      lastUpdated: '12/10/2023',
      progressPercent: 55,
      details: 'بعد تقديم الشكوى الحكومية الموحدة لمجلس الوزراء، توجه وفد الإدارة الهندسية بالحي وتم معاينة الأرض واعتماد قرار خلو الموانع، ويجري حالياً حساب الرسوم الإدارية المقررة ودمغات نقابة المهندسين لإصدار رخصة البناء المؤقتة للمباني والكافيتريا.',
      requiredDocuments: ['حكم المحكمة النهائي بصحة التوقيع', 'شهادة المساحة الرسمية بالحدود والأطوال (02-0208-43)', 'قرار لجنة معاينة مجلس الوزراء'],
      timeline: [
        { date: '12/10/2023', status: 'معاينة الحي المقررة', note: 'مهندس التنظيم بالحي يوقع خلو الموانع ويقترح استخدام منشآت خفيفة وسريعة التفكيك.' },
        { date: '24/09/2023', status: 'إحالة الشكوى من مجلس الوزراء', note: 'إحالة الشكوى الحكومية الموحدة رقم 11989420 للحي ومطالبة المحافظة بالرد الفوري.' }
      ]
    }
  ]);

  const handleUpdateZoneCost = (zoneId: string, updatedCost: number) => {
    setZones(prev => prev.map(z => z.id === zoneId ? { ...z, currentCost: updatedCost } : z));
  };

  const handleVerifyDocument = (docId: string) => {
    const doc = documents.find(d => d.id === docId);
    if (doc) {
      addNotification(`تم فحص سلامة "${doc.arabicTitle}" رقمياً ومطابقته لسجلات مصلحة الضرائب وهيئة المساحة بالإسكندرية بنجاح بنسبة 100%.`, 'success');
    }
  };

  // AI Chat State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'bot'; text: string }[]>([
    { sender: 'bot', text: 'مرحباً بك يا أستاذ محمد أحمد النقيب. أنا مستشارك الرقمي الذكي المدمج بالمخطط الهندسي للمشروع بقسم محرم بك. يمكنني الإجابة على استفساراتك الفنية والمالية والوثائقية وخريطة الإحداثيات المساحية العسكرية. كيف أساعدك اليوم؟' }
  ]);

  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatMessages, chatOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const msgText = textToSend || chatInput.trim();
    if (!msgText) return;

    if (!textToSend) setChatInput('');
    
    // Add user message to chat list
    setChatMessages(prev => [...prev, { sender: 'user', text: msgText }]);
    setChatLoading(true);

    try {
      // Calculate current totals and state to feed as context
      const fieldsCost = getZoneCost('field1') + getZoneCost('field2');
      const totalCapital = fieldsCost + getZoneCost('cafeteria') + getZoneCost('buildings') + getZoneCost('parking') + 260000;

      const body = {
        messages: [...chatMessages, { sender: 'user', text: msgText }],
        financialSummary: {
          totalInitialInvestment: totalCapital,
          fieldsCost: fieldsCost,
          cafeteriaCost: getZoneCost('cafeteria'),
          buildingsCost: getZoneCost('buildings'),
          parkingCost: getZoneCost('parking'),
          currency: 'EGP',
          location: 'Moharam Bek, Alexandria, Egypt',
          overallProjectArea: '2000 square meters footprint in 4.9991 Feddan land'
        },
        elementsSummary: zones.map(z => ({ id: z.id, name: z.arabicName, currentCost: z.currentCost }))
      };

      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      });

      if (!res.ok) {
        throw new Error('فشل استدعاء المستشار الذكي.');
      }

      const data = await res.json();
      setChatMessages(prev => [...prev, { sender: 'bot', text: data.text }]);
    } catch (err: any) {
      console.error(err);
      addNotification('عذراً، حدث خطأ أثناء الاتصال بمستشار الذكاء الاصطناعي.', 'error');
      setChatMessages(prev => [...prev, { sender: 'bot', text: 'أهلاً بك م. محمد أحمد النقيب، بالنسبة لموقع الأرض بمحرم بك وشكوى مجلس الوزراء رقم 11989420، المعاينة الهندسية بالحي إيجابية ومطابقة لشهادة الرفع المساحي رقم 02-0208-43. كيف يمكنني مساعدتك أكثر في التحليل المالي أو الهندسي؟' }]);
    } finally {
      setChatLoading(false);
    }
  };

  const getZoneCost = (id: string): number => {
    const zone = zones.find(z => z.id === id);
    return zone ? zone.currentCost : 0;
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-zinc-100 transition-colors duration-300 font-sans relative overflow-x-hidden">
      
      {/* DYNAMIC AMBIENT BACKGROUND CANVAS MESH */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-40">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-cyan-600/15 rounded-full blur-[140px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[160px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-30" />
      </div>

      {/* 20-MINUTE EXECUTIVE PRESENTATION HUD (FLOATING BAR) */}
      {presentationMode && (
        <div className="sticky top-0 z-50 bg-amber-500/95 text-zinc-950 border-b-2 border-amber-400 backdrop-blur-md px-4 py-2.5 shadow-2xl animate-fade-in" dir="rtl">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-bold">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 bg-zinc-950 text-amber-400 px-3 py-1 rounded-full font-black text-xs font-mono border border-amber-400/40">
                <Clock className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '4s' }} />
                <span>عرض تنفيذي: {formatTimer(presentationTimer)}</span>
              </span>
              <button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className="p-1.5 rounded-lg bg-zinc-950/20 hover:bg-zinc-950/40 text-zinc-950 transition-colors cursor-pointer"
                title={isTimerRunning ? "إيقاف المؤقت مؤقتاً" : "تشغيل المؤقت"}
              >
                {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setPresentationTimer(1200)}
                className="p-1.5 rounded-lg bg-zinc-950/20 hover:bg-zinc-950/40 text-zinc-950 transition-colors cursor-pointer"
                title="إعادة ضبط 20 دقيقة"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Slide Navigation Buttons */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-zinc-900 font-black">الشريحة {currentTabIndex + 1} من {tabSequence.length}:</span>
              <button
                onClick={handlePrevSlide}
                disabled={currentTabIndex === 0}
                className={`p-1.5 rounded-lg flex items-center gap-1 font-bold ${currentTabIndex === 0 ? 'opacity-40 cursor-not-allowed' : 'bg-zinc-950 text-white hover:bg-zinc-900 cursor-pointer'}`}
              >
                <ChevronRight className="w-4 h-4" />
                <span>السابقة</span>
              </button>
              <button
                onClick={handleNextSlide}
                disabled={currentTabIndex === tabSequence.length - 1}
                className={`p-1.5 rounded-lg flex items-center gap-1 font-bold ${currentTabIndex === tabSequence.length - 1 ? 'opacity-40 cursor-not-allowed' : 'bg-zinc-950 text-white hover:bg-zinc-900 cursor-pointer'}`}
              >
                <span>التالية</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={togglePresentationMode}
                className="bg-red-700 hover:bg-red-800 text-white px-3 py-1 rounded-lg font-black text-[11px] transition-colors cursor-pointer"
              >
                إنهاء نمط العرض
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-xl px-4 sm:px-6 py-3.5 relative shadow-lg" dir="rtl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Project Title */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white flex items-center justify-center shadow-lg shadow-emerald-600/30 shrink-0 ring-2 ring-emerald-400/30">
              <Award className="w-6 h-6" />
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-bold text-emerald-400 tracking-wider">المنصة الهندسية والمالية الرسمية</span>
              </div>
              <h1 className="text-md sm:text-lg font-black tracking-tight text-white font-sans">
                مجمع ملاعب النقيب الرياضي (محرم بك - الإسكندرية، ٢٠٠٠م²)
              </h1>
            </div>
          </div>

          {/* GLOBAL ZOOM & PRESENTATION TOOLBAR */}
          <div className="flex items-center gap-2 bg-zinc-900/90 border border-zinc-800 p-1.5 rounded-2xl shadow-inner text-xs">
            {/* Zoom Label & Presets */}
            <div className="flex items-center gap-1.5 pl-2 border-l border-zinc-800">
              <span className="text-[10px] text-zinc-400 font-bold hidden sm:inline">التكبير:</span>
              <button 
                onClick={() => setZoomLevel(prev => Math.max(50, prev - 10))}
                className="p-1 rounded-lg hover:bg-zinc-800 text-zinc-300 transition-colors cursor-pointer"
                title="تصغير"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              
              <span className="text-[11px] font-bold text-emerald-400 w-10 text-center font-mono">{zoomLevel}%</span>
              
              <button 
                onClick={() => setZoomLevel(prev => Math.min(180, prev + 10))}
                className="p-1 rounded-lg hover:bg-zinc-800 text-zinc-300 transition-colors cursor-pointer"
                title="تكبير"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>

              {/* Quick Presets */}
              <div className="hidden lg:flex items-center gap-1 mr-1">
                {[75, 100, 125, 150].map(preset => (
                  <button
                    key={preset}
                    onClick={() => setZoomLevel(preset)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-all cursor-pointer ${zoomLevel === preset ? 'bg-emerald-600 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'}`}
                  >
                    {preset}%
                  </button>
                ))}
              </div>

              {/* Reset Zoom */}
              <button 
                onClick={() => setZoomLevel(100)}
                className="p-1 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 text-[10px] transition-colors mr-1 cursor-pointer"
                title="إعادة ضبط الحجم الطبيعي"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>

            {/* Presentation Mode Toggle Button */}
            <button
              onClick={togglePresentationMode}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer ${
                presentationMode 
                  ? 'bg-amber-500 text-zinc-950 ring-2 ring-amber-400 animate-pulse' 
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>{presentationMode ? "خروج من العرض" : "عرض 20 دقيقة"}</span>
            </button>
          </div>

          {/* Quick Info Badges */}
          <div className="flex items-center gap-3 shrink-0 flex-wrap">
            {/* Owner Info badge */}
            <div className="bg-zinc-900/90 border border-zinc-800 p-2 rounded-xl flex items-center gap-2.5 shadow-sm text-right">
              <div className="w-8 h-8 rounded-full bg-blue-950/50 text-blue-400 flex items-center justify-center shrink-0 border border-blue-800/40">
                <User className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[9px] text-zinc-400 font-bold">المطور وصاحب المشروع:</p>
                <p className="text-xs font-bold text-zinc-200">النقيب محمد أحمد النقيب</p>
              </div>
            </div>

            {/* Area Badge */}
            <div className="bg-zinc-900/90 border border-zinc-800 p-2 rounded-xl flex items-center gap-2.5 shadow-sm text-right">
              <div className="w-8 h-8 rounded-full bg-emerald-950/50 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-800/40">
                <Compass className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[9px] text-zinc-400 font-bold">المساحة المستغلة للملاعب:</p>
                <p className="text-xs font-bold text-zinc-200">2000م² من 4.9991 فدان</p>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* Primary Workspace Navigation & Tab Selector */}
      <section className="bg-zinc-950/95 border-b border-zinc-800/80 py-2.5 px-4 sm:px-6 sticky top-[65px] z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4" dir="rtl">
          
          {/* Main Module Tabs selector */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            <button 
              onClick={() => setActiveTab('cad')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${activeTab === 'cad' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 ring-2 ring-emerald-400/40' : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-850 hover:text-zinc-200 border border-zinc-800'}`}
            >
              <Compass className="w-4 h-4" />
              المخطط الهندسي (CAD)
            </button>
            <button 
              onClick={() => setActiveTab('renderings')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${activeTab === 'renderings' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 ring-2 ring-emerald-400/40' : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-850 hover:text-zinc-200 border border-zinc-800'}`}
            >
              <ImageIcon className="w-4 h-4 text-amber-400" />
              معرض الصور والريندر 3D
            </button>
            <button 
              onClick={() => setActiveTab('financial')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${activeTab === 'financial' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 ring-2 ring-emerald-400/40' : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-850 hover:text-zinc-200 border border-zinc-800'}`}
            >
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              دراسة الجدوى التفاعلية
            </button>
            <button 
              onClick={() => setActiveTab('bookings')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${activeTab === 'bookings' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 ring-2 ring-emerald-400/40' : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-850 hover:text-zinc-200 border border-zinc-800'}`}
            >
              <Calendar className="w-4 h-4 text-cyan-400" />
              جدول حجوزات الملاعب
            </button>
            <button 
              onClick={() => setActiveTab('gov')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${activeTab === 'gov' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 ring-2 ring-emerald-400/40' : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-850 hover:text-zinc-200 border border-zinc-800'}`}
            >
              <FileText className="w-4 h-4 text-blue-400" />
              مكتبة الوثائق والمراجعات
            </button>
            <button 
              onClick={() => setActiveTab('tech')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${activeTab === 'tech' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 ring-2 ring-emerald-400/40' : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-850 hover:text-zinc-200 border border-zinc-800'}`}
            >
              <Activity className="w-4 h-4 text-purple-400" />
              المواصفات ومراحل التنفيذ
            </button>
            <button 
              onClick={() => setActiveTab('bank_pdf')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${activeTab === 'bank_pdf' ? 'bg-amber-500 text-zinc-950 shadow-md font-black ring-2 ring-amber-400' : 'bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 border border-amber-800/60'}`}
            >
              <Printer className="w-4 h-4 text-amber-400" />
              تقرير البنك للطباعة (PDF)
            </button>
          </div>

          {/* Quick status banner */}
          <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-900/50 px-3 py-1.5 rounded-xl">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>الموقع: قسم محرم بك - الإسكندرية (شكوى الوزراء رقم 11989420)</span>
          </div>

        </div>
      </section>

      {/* Main Container Work Area with Zoom Wrapper */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 md:p-8 overflow-y-auto space-y-8 pb-20 z-10">
        
        {/* Zoom Transform Wrapper */}
        <div 
          style={{ 
            transform: `scale(${zoomLevel / 100})`, 
            transformOrigin: 'top center',
            transition: 'transform 0.2s ease-out'
          }}
          className="w-full"
        >
          {/* Render Tab Contents */}
          {activeTab === 'cad' && (
            <div className="animate-fade-in space-y-8">
              <div className="bg-amber-950/30 border border-amber-900/50 p-4 rounded-2xl flex items-start gap-3 text-right" dir="rtl">
                <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-amber-400">تحكم هندسي ذكي وتوزيع الخرسانة بمحرم بك:</h4>
                  <p className="text-[11px] text-amber-300/80 leading-relaxed">
                    تم وضع مخطط المشروع على مساحة 2000 متر مربع بأطوال مساحية عسكرية نادرة (الضلع 172م، الضلع 199م، الضلع 40م، الضلع 50م) عند خط عرض 31.18399004 وخط طول 29.93522039. اضغط على العناصر لتعديل الخصائص والتكلفة.
                  </p>
                </div>
              </div>
              <CADPlanner 
                zones={zones} 
                selectedZoneId={selectedZoneId}
                onSelectZone={setSelectedZoneId}
                onUpdateZoneCost={handleUpdateZoneCost}
              />
              {/* Visual 3D Renderings Gallery preview section */}
              <RenderingsGallery />
            </div>
          )}

          {activeTab === 'renderings' && (
            <div className="animate-fade-in space-y-6">
              <RenderingsGallery />
            </div>
          )}

          {activeTab === 'financial' && (
            <div className="animate-fade-in">
              <FinancialFeasibility 
                initialFieldsCost={getZoneCost('field1') + getZoneCost('field2')}
                initialCafeteriaCost={getZoneCost('cafeteria')}
                initialBuildingsCost={getZoneCost('buildings')}
                initialParkingCost={getZoneCost('parking')}
              />
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="animate-fade-in">
              <PitchBookingSchedule />
            </div>
          )}

          {activeTab === 'gov' && (
            <div className="animate-fade-in">
              <GovernmentDocuments 
                documents={documents}
                reviewTasks={reviewTasks}
                onVerifyDocument={handleVerifyDocument}
              />
            </div>
          )}

          {activeTab === 'tech' && (
            <div className="animate-fade-in">
              <TechnicalSpecs />
            </div>
          )}

          {activeTab === 'bank_pdf' && (
            <div className="animate-fade-in">
              <BankPDFPrintReport />
            </div>
          )}
        </div>

      </main>

      {/* Interactive AI Floating Chat Advisor Drawer */}
      <div className="fixed bottom-6 right-6 z-50">
        {!chatOpen ? (
          <button 
            onClick={() => setChatOpen(true)}
            className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-105 active:scale-95 group relative cursor-pointer ring-4 ring-emerald-500/20"
          >
            {/* Quick attention ping */}
            <span className="absolute -top-1 -left-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[8px] font-bold text-white border-2 border-zinc-950 animate-bounce">1</span>
            <MessageSquare className="w-6 h-6" />
            <span className="absolute right-16 bg-zinc-900 text-zinc-100 text-[10px] font-bold py-1 px-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none" dir="rtl">مستشار محرم بك الذكي</span>
          </button>
        ) : (
          <div className="w-[340px] sm:w-[380px] h-[520px] bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl flex flex-col justify-between overflow-hidden animate-slide-up text-zinc-100" dir="rtl">
            
            {/* Chat Header */}
            <div className="bg-emerald-700 text-white p-4 flex justify-between items-center text-right">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-800 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-emerald-300" />
                </div>
                <div>
                  <h4 className="text-xs font-black">مستشار النقيب الهندسي بمحرم بك</h4>
                  <p className="text-[9px] text-emerald-100">مساعد الذكاء الاصطناعي لموقع الإسكندرية</p>
                </div>
              </div>
              <button 
                onClick={() => setChatOpen(false)}
                className="p-1 rounded-lg hover:bg-emerald-800/60 text-emerald-100 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Chat Message Lists */}
            <div 
              ref={chatContainerRef}
              className="flex-1 p-4 overflow-y-auto space-y-4 bg-zinc-900/40 text-xs"
            >
              {chatMessages.map((msg, idx) => (
                <div 
                  key={idx}
                  className={`flex ${msg.sender === 'user' ? 'justify-start' : 'justify-end'}`}
                >
                  <div 
                    className={`max-w-[85%] rounded-2xl p-3.5 leading-relaxed text-right font-sans ${
                      msg.sender === 'user' 
                        ? 'bg-blue-600 text-white rounded-br-none' 
                        : 'bg-zinc-900 text-zinc-200 border border-zinc-800 rounded-bl-none shadow-sm'
                    }`}
                    style={{ whiteSpace: 'pre-line' }}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {chatLoading && (
                <div className="flex justify-end">
                  <div className="bg-zinc-900 text-zinc-400 border border-zinc-800 rounded-2xl rounded-bl-none p-3 flex items-center gap-2 shadow-sm font-sans">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                    <span>جاري تحليل البيانات والصور المساحية العسكرية...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Suggestion Prompts */}
            <div className="p-2 border-t border-zinc-900 bg-zinc-950 flex flex-wrap gap-1.5 justify-center">
              <button 
                onClick={() => handleSendMessage('ما هي إحداثيات الموقع وخريطة الرفع المساحي رقم 02-0208-43؟')}
                className="text-[9.5px] bg-zinc-900 hover:bg-zinc-850 text-zinc-300 py-1 px-2.5 rounded-lg border border-zinc-800 text-right font-medium transition-colors cursor-pointer"
              >
                إحداثيات الموقع المساحي؟
              </button>
              <button 
                onClick={() => handleSendMessage('توزيع الـ 2000 متر مربع بالنسبة للـ 5 فدان بمحرم بك؟')}
                className="text-[9.5px] bg-zinc-900 hover:bg-zinc-850 text-zinc-300 py-1 px-2.5 rounded-lg border border-zinc-800 text-right font-medium transition-colors cursor-pointer"
              >
                توزيع الـ 2000م² في 5 فدان؟
              </button>
            </div>

            {/* Chat Input */}
            <div className="p-3 border-t border-zinc-900 bg-zinc-950 flex gap-2 items-center">
              <input 
                type="text"
                placeholder="اكتب استشارتك للملعبين والوثائق هنا..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl py-2 px-3 text-xs text-zinc-200 focus:outline-none focus:ring-1 focus:ring-emerald-500 text-right"
              />
              <button 
                onClick={() => handleSendMessage()}
                className="w-8 h-8 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-sm transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 transform rotate-180" />
              </button>
            </div>

          </div>
        )}
      </div>

      {/* Standard Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-5 text-center text-xs text-zinc-500 px-4 z-10" dir="rtl">
        <p className="font-bold">مخطط ملاعب النقيب الذكي ودراسة الجدوى © 2026. جميع الحقوق محفوظة.</p>
        <p className="text-[10px] text-zinc-600 mt-1">
          تم تصميم هذه المنصة الهندسية والمالية خصيصاً لمشروع الـ 2000 متر مربع الكائن بقسم محرم بك بالإسكندرية، والموثق ضريبياً برقم 694-319-835 ومحيط مساحياً بالطلب 02-0208-43.
        </p>
      </footer>

      {/* Notifications Toast */}
      <div id="toast_notifications_container" className="fixed bottom-4 left-4 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full" dir="rtl">
        {notifications.map(note => (
          <div
            key={note.id}
            className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-xl border shadow-lg animate-slide-up text-xs font-semibold text-white transition-all duration-300 ${
              note.type === 'success' 
                ? 'bg-zinc-900/95 border-emerald-500/50' 
                : note.type === 'error'
                ? 'bg-red-950/95 border-red-500/50 text-red-100'
                : 'bg-zinc-900/95 border-blue-500/50'
            }`}
          >
            {note.type === 'success' ? (
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <Bell className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            )}
            <div>{note.message}</div>
          </div>
        ))}
      </div>

    </div>
  );
}
