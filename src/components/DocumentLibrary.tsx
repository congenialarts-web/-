import React, { useState } from 'react';
import { 
  Folder, 
  FileText, 
  Upload, 
  CheckCircle2, 
  Plus, 
  Trash2, 
  ChevronRight, 
  ChevronDown, 
  Award,
  Sparkles,
  ArrowUpRight,
  RefreshCw,
  Globe,
  Radio,
  Wifi,
  ShieldCheck,
  CheckCircle,
  Clock,
  ExternalLink,
  Info,
  Copy,
  Eye,
  EyeOff,
  MessageSquare,
  Send,
  Download,
  ShieldAlert,
  FileDown,
  Printer
} from 'lucide-react';
import { calculateFinancials, DEFAULT_FINANCIAL_INPUTS, INITIAL_PITCH_ELEMENTS } from '../utils';
import { PitchElement } from '../types';

interface MockFile {
  id: string;
  name: string;
  size: string;
  date: string;
  folderId: string;
  isGovernmentApproved: boolean;
}

interface FolderType {
  id: string;
  nameAr: string;
  nameEn: string;
  desc: string;
  color?: string;
}

const INITIAL_FOLDERS: FolderType[] = [
  { id: 'gov', nameAr: 'التراخيص والموافقات الحكومية', nameEn: 'Government Licenses', desc: 'تراخيص وزارة الشباب والرياضة، الدفاع المدني، وحي وسط الإسكندرية' },
  { id: 'eng', nameAr: 'الرسومات والمخططات الهندسية', nameEn: 'Engineering Blueprints', desc: 'مخططات المساحة الـ 2000م²، مواصفات النجيل، ورسم شبكة الإنارة' },
  { id: 'const', nameAr: 'عقود التجهيز والإنشاءات', nameEn: 'Construction Contracts', desc: 'عقود مقاولات التمهيد والأسوار الفولاذية وشراء نجيل فيفا تركي' },
  { id: 'oper', nameAr: 'عقود التشغيل والشركاء', nameEn: 'Operations & Sponsorships', desc: 'عقد استئجار بوفيه الكافيتريا، وعقود الرعاية مع الأكاديميات الكبرى' }
];

const INITIAL_FILES: MockFile[] = [
  { id: 'f1', name: 'خطاب موافقة مبدئية - مديرية الشباب والرياضة بالإسكندرية.pdf', size: '2.4 MB', date: '2026-07-10', folderId: 'gov', isGovernmentApproved: true },
  { id: 'f2', name: 'تقرير فحص التربة واشتراطات ميول الأمطار - محرم بك.pdf', size: '1.8 MB', date: '2026-07-12', folderId: 'eng', isGovernmentApproved: true },
  { id: 'f3', name: 'مخطط كابلات الكهرباء السويدي ووحدات الإنارة IP65.pdf', size: '4.2 MB', date: '2026-07-14', folderId: 'eng', isGovernmentApproved: false },
  { id: 'f4', name: 'عرض أسعار النجيل الصناعي التركي الفاخر 50 ملم.pdf', size: '920 KB', date: '2026-07-15', folderId: 'const', isGovernmentApproved: false },
];

interface MockFile {
  id: string;
  name: string;
  size: string;
  date: string;
  folderId: string;
  isGovernmentApproved: boolean;
}

interface FolderType {
  id: string;
  nameAr: string;
  nameEn: string;
  desc: string;
  color?: string;
}

export interface GalleryDocument {
  id: string;
  category: 'ownership_permits' | 'engineering' | 'financial_ops';
  titleAr: string;
  titleEn: string;
  date: string;
  authorityAr: string;
  authorityEn: string;
  statusAr: string;
  statusEn: string;
  statusType: 'verified' | 'active' | 'stamped';
  summaryAr: string;
  keyFacts: { labelAr: string; valueAr: string; keyToSync?: string; valueToSync?: any }[];
  detailsAr: string[];
  visualType: 'survey' | 'court' | 'contract1' | 'contract2' | 'gov_letter' | 'shakwa_ticket' | 'tax_info' | 'tax_receipt' | 'id_card' | 'cad_layout' | 'financial_sheet' | 'phasing';
}

const ORIGINAL_DOCUMENTS: GalleryDocument[] = [
  {
    id: 'doc-g1',
    category: 'ownership_permits',
    titleAr: 'عقد شراء أرض فضاء ابتدائي - المساحة الأولى (١٠٤٨ م²)',
    titleEn: 'Primary Land Sale Contract - Area 1 (1048 sqm)',
    date: '2019-10-07',
    authorityAr: 'مكتب توثيق عقاري / محرر عرفي بمحرم بك',
    authorityEn: 'Real Estate Notary / Contract Bureau',
    statusAr: 'مسجل ومثبت قانونياً',
    statusEn: 'Legally Registered',
    statusType: 'verified',
    summaryAr: 'عقد بيع ابتدائي لقطعة أرض فضاء مساحتها ١٠٤٨م² (ما يعادل ٢٤.٧ قيراط) كائنة بالمنشية الجديدة بمحرم بك، الإسكندرية، لصالح المشتري أحمد النقيب لغرض الاستثمار التجاري والرياضي.',
    keyFacts: [
      { labelAr: 'البائع', valueAr: 'نجلاء فتحي حسن منصور' },
      { labelAr: 'المشتري', valueAr: 'النقيب محمد أحمد النقيب' },
      { labelAr: 'المساحة المشتراة', valueAr: '١٠٤٨ متر مربع (٢٤.٧ قيراط)' },
      { labelAr: 'مبلغ الشراء الإجمالي', valueAr: '١,٠٠٠,٠٠٠ جنيه مصري' }
    ],
    detailsAr: [
      'محرر وموقع بتاريخ ٧ أكتوبر ٢٠١٩ في محافظة الإسكندرية.',
      'اتفق الطرفان على بيع مساحة ١٠٤٨م² من الأرض الفضاء بمنطقة المنشية الجديدة بمحرم بك.',
      'يقر الطرف البائع بخلو الأرض المباعة من أي رهونات عقارية أو ديون للجهات الحكومية أو نزاعات قضائية مسبقة.',
      'قام المشتري بسداد المبلغ كاملاً نقدياً في مجلس العقد، ويعتبر توقيع البائع على هذا العقد مخالصة نهائية.'
    ],
    visualType: 'contract1'
  },
  {
    id: 'doc-g2',
    category: 'ownership_permits',
    titleAr: 'عقد شراء أرض فضاء ابتدائي - المساحة الثانية (١٠٠٠ م²)',
    titleEn: 'Primary Land Sale Contract - Area 2 (1000 sqm)',
    date: '2022-06-27',
    authorityAr: 'محرر بيع عرفي تكميلي معتمد بمحرم بك',
    authorityEn: 'Supplementary Land Purchase Contract',
    statusAr: 'معتمد ومثبت حيازة',
    statusEn: 'Possession Confirmed',
    statusType: 'active',
    summaryAr: 'عقد بيع ابتدائي تكميلي لشراء مساحة ١٠٠٠ متر مربع إضافية كائنة بالمنشية الجديدة بمحرم بك بجوار المدرسة العسكرية، لتصل المساحة الكلية للمشروع إلى ما يزيد عن ٢٠٠٠ متر مربع.',
    keyFacts: [
      { labelAr: 'البائع', valueAr: 'نجلاء فتحي حسن منصور' },
      { labelAr: 'المشتري', valueAr: 'النقيب محمد أحمد النقيب' },
      { labelAr: 'المساحة المضافة', valueAr: '١٠٠٠ متر مربع' },
      { labelAr: 'موقع التماس الجغرافي', valueAr: 'بجوار المدرسة العسكرية - محرم بك' }
    ],
    detailsAr: [
      'محرر بتاريخ ٢٧ يونيو ٢٠٢٢ لإكمال المساحة الاستثمارية الكلية وتوزيع المنشآت الرياضية عليها.',
      'تتصل هذه القطعة جغرافياً بالقطعة الأولى لتشكلا معاً مساحة موحدة قدرها ٢٠٤٨ متر مربع.',
      'انتقلت الحيازة الكاملة والنهائية للأرض فور التوقيع مع بدء أعمال تسوية الأرض والتأسيس بالليزر.',
      'يلتزم الطرف البائع بالحضور ومساعدة المشتري أمام المحاكم والجهات الإدارية لاستخراج المستندات الرسمية.'
    ],
    visualType: 'contract2'
  },
  {
    id: 'doc-g3',
    category: 'ownership_permits',
    titleAr: 'حكم صحة ونفاذ عقود البيع - محكمة كفر الدوار',
    titleEn: 'Court Ruling - Validity and Enforceability of Contracts',
    date: '2024-01-15',
    authorityAr: 'محكمة كفر الدوار الابتدائية (الدائرة الأولى المدنية)',
    authorityEn: 'Kafr El-Dawar Primary Court - 1st Civil Circuit',
    statusAr: 'حكم نهائي ممهور بختم الصيغة التنفيذية',
    statusEn: 'Final Enforceable Judgement',
    statusType: 'stamped',
    summaryAr: 'حكم قضائي نهائي واجب النفاذ صادر لإثبات صحة ونفاذ عقود بيع الأرض وصحة توقيع البائع، مما يوفر غطاءً قانونياً مطلقاً للملكية ويمنع أي طعن أو ادعاء مستقبلي.',
    keyFacts: [
      { labelAr: 'رقم القضية', valueAr: 'دعوى رقم ٦٦٤٢ لسنة ٢٠٢٣' },
      { labelAr: 'تاريخ النطق بالحكم', valueAr: '١٥ يناير ٢٠٢٤' },
      { labelAr: 'أطراف الدعوى', valueAr: 'النقيب محمد أحمد النقيب ضد نجلاء فتحي حسن منصور' },
      { labelAr: 'منطوق الحكم', valueAr: 'صحة ونفاذ عقدي البيع وانتقال الملكية التامة للمشتري علناً' }
    ],
    detailsAr: [
      'حكمت المحكمة علنياً بصحة ونفاذ عقدي البيع الابتدائيين المؤرخين في ٢٠١٩ و ٢٠٢٢.',
      'إثبات ملكية المشتري للأرض البالغة مساحتها ٢٠٠٠ متر مربع بمحرم بك وتطهيرها من أي التزامات.',
      'تضمين الحكم بالصيغة التنفيذية الرسمية التي تتيح تسجيل الأرض بالشهر العقاري مباشرة.',
      'ألزمت المحكمة الطرف البائع بالمصروفات القضائية كاملة وأتعاب المحاماة.'
    ],
    visualType: 'court'
  },
  {
    id: 'doc-g4',
    category: 'ownership_permits',
    titleAr: 'شهادة الرفع المساحي الرقمي - الهيئة العامة للمساحة',
    titleEn: 'Digital Cadastral Survey Certificate',
    date: '2026-04-02',
    authorityAr: 'الهيئة المصرية العامة للمساحة (مديرية المساحة بالإسكندرية)',
    authorityEn: 'Egyptian Survey Authority',
    statusAr: 'معتمد ومصدق بختم شعار الجمهورية',
    statusEn: 'Official Republic Certified Seal',
    statusType: 'stamped',
    summaryAr: 'شهادة الرفع المساحي الرقمي المعتمدة رقم ٠٢٠٤٥٦٠ لتحديد إحداثيات ومساحة الأرض البالغة ٤.٩٩٩١ قيراط (حوالي ٢٠٠٠م²) بمحرم بك، وتحديد أطوال وزوايا الحدود الأربعة بدقة.',
    keyFacts: [
      { labelAr: 'رقم الشهادة الرقمية', valueAr: 'شهادة رقم ٠٢٠٤٥٦٠' },
      { labelAr: 'المساحة المرصودة', valueAr: '٤.٩٩٩١ قيراط (~ ٢٠٠٠ متر مربع)' },
      { labelAr: 'طول الحد الشمالي والغربي', valueAr: 'شمالاً: ١١٤.٤٩م، غرباً: ١٢٢.٨٢م' },
      { labelAr: 'طول الحد الجنوبي والشرقي', valueAr: 'جنوباً: ١٧٢.٠٠م، شرقاً: ١٩٩.٣٩م' }
    ],
    detailsAr: [
      'صادرة بعد إجراء القياسات الميدانية الرسمية باستخدام أجهزة تحديد المواقع بالأقمار الصناعية (DGPS).',
      'تثبت تداخل أو عدم تداخل الأرض مع أي مسطحات تابعة للدولة أو حيازات عسكرية.',
      'الشهادة تعد ركناً أساسياً لاستخراج رخصة الملاعب والمنشآت الرياضية من المركز التكنولوجي لحي وسط الإسكندرية.',
      'ممهورة بخاتم الهيئة العامة للمساحة بالإسكندرية وصالحة للتقديم للبنوك والجهات الإدارية.'
    ],
    visualType: 'survey'
  },
  {
    id: 'doc-g5',
    category: 'ownership_permits',
    titleAr: 'خطاب عدم التداخل - الإدارة القانونية بمحافظة الإسكندرية',
    titleEn: 'No-Conflict Legal Clearance Letter',
    date: '2022-09-12',
    authorityAr: 'الشؤون القانونية وأملاك الدولة بمحافظة الإسكندرية',
    authorityEn: 'Alexandria State Properties Legal Dept',
    statusAr: 'خالٍ من الموانع والنزاعات',
    statusEn: 'Clear Legal Status',
    statusType: 'verified',
    summaryAr: 'خطاب رسمي صادر عن الإدارة العامة للشؤون القانونية وجهاز حماية أملاك الدولة يفيد بأن قطعة الأرض بالمنشية الجديدة محرم بك (بحيرة مريوط) تقع خارج حيز أملاك الدولة وليس عليها نزاعات قانونية.',
    keyFacts: [
      { labelAr: 'رقم الخطاب الرسمي', valueAr: 'خطاب أملاك الإسكندرية رقم س-٤١٢ / ٢٠٢٢' },
      { labelAr: 'مضمون الإفادة', valueAr: 'الأرض ليست تابعة لأملاك الدولة ولا تداخل مع القوات المسلحة' },
      { labelAr: 'موقف الممول والشاكي', valueAr: 'المواطن أحمد النقيب ليس له تعاملات سلبية أو مستحقات متأخرة' },
      { labelAr: 'جهة التوقيع', valueAr: 'رئيس الشؤون القانونية ومدير إدارة أملاك الدولة عماد سعد' }
    ],
    detailsAr: [
      'تم مراجعة الطلب والمكاتبات مع القوات المسلحة وجهاز حماية أملاك الدولة بالإسكندرية.',
      'أفاد جهاز أملاك الدولة رسمياً بخلو الأرض من أي تداخل مع الخطوط الدفاعية أو الأراضي العسكرية.',
      'صدر الخطاب لإحاطة الجهات الإدارية بحرية التصرف الاستثماري في الأرض من قبل مالكها المشتري.',
      'يعطي هذا الخطاب دفعة قوية لاعتماد تراخيص وزارة الشباب والرياضة دون عقبات تنظيمية.'
    ],
    visualType: 'gov_letter'
  },
  {
    id: 'doc-g6',
    category: 'ownership_permits',
    titleAr: 'تذكرة الشكوى الموحدة - البوابة الحكومية لمجلس الوزراء',
    titleEn: 'Government Complaints Portal Ticket',
    date: '2026-04-29',
    authorityAr: 'رئاسة مجلس الوزراء - منظومة الشكاوى الموحدة بمصر',
    authorityEn: 'Prime Minister Cabinet Complaints System',
    statusAr: 'منفذ ومصدق إيجابياً',
    statusEn: 'Resolved and Confirmed',
    statusType: 'stamped',
    summaryAr: 'المتابعة الرقمية للطلب والشكوى رقم ١١٩٨٩٤٢٠ المسجلة للاستفسار وتوجيه التراخيص لإقامة ملعب خماسي بمحرم بك، وحي وسط الإسكندرية أفاد بتوجيه الشاكي لديوان الحي لاستلام الرخصة.',
    keyFacts: [
      { labelAr: 'رقم الشكوى والطلب', valueAr: '١١٩٨٩٤٢٠' },
      { labelAr: 'تاريخ حل الشكوى والبت', valueAr: '٢٩ إبريل ٢٠٢٦' },
      { labelAr: 'نص التوجيه الإداري', valueAr: 'الحضور للمركز التكنولوجي لحي وسط لتقديم الرسومات والتراخيص' },
      { labelAr: 'حالة الربط والدمج', valueAr: 'تم دمجها بنجاح مع قاعدة البيانات الفورية للموقع' }
    ],
    detailsAr: [
      'سجلت الشكوى لتسهيل دمج وتوجيه الموافقات بين الهيئات الخدمية ومحافظة الإسكندرية.',
      'قامت محافظة الإسكندرية بإحالة الطلب لحي وسط للدراسة التنظيمية والميدانية.',
      'تلقى المستثمر اتصالاً رسمياً يفيد ببدء استقبال الملف الهندسي والرسومات والرفع المساحي بالحي.',
      'إدراج الشكوى يضمن الحماية التنظيمية والسرعة في إنهاء المعاينة والبدء الإنشائي.'
    ],
    visualType: 'shakwa_ticket'
  },
  {
    id: 'doc-g7',
    category: 'financial_ops',
    titleAr: 'إيصال سداد رسوم المعاينة والضرائب نقدياً',
    titleEn: 'Egyptian Tax Payment Deposit Receipt',
    date: '2024-03-10',
    authorityAr: 'وزارة المالية - مصلحة الضرائب المصرية بالإسكندرية',
    authorityEn: 'Ministry of Finance - Egyptian Tax Authority',
    statusAr: 'مسدد بالكامل وبإيصال معتمد',
    statusEn: 'Paid & Documented',
    statusType: 'stamped',
    summaryAr: 'قسيمة توريد نقدية رسمية صادرة لإثبات سداد الرسوم المطلوبة لفتح الملف الضريبي وطلب فحص ومراجعة رخص الملاعب والمنشآت الترفيهية بمحرم بك.',
    keyFacts: [
      { labelAr: 'الجهة المسدد لها', valueAr: 'مأمورية ضرائب الإسكندرية (ضرائب المهن والأنشطة)' },
      { labelAr: 'اسم الممول المسدد', valueAr: 'النقيب محمد أحمد النقيب' },
      { labelAr: 'طريقة الدفع', valueAr: 'توريد نقدي بخزينة المأمورية بوصل رسمي' },
      { labelAr: 'تاريخ السداد والختم', valueAr: '١٠ مارس ٢٠٢٤' }
    ],
    detailsAr: [
      'قسيمة توريد رسمية تثبت سداد مبالغ التأمين الضريبي ورسوم الفحص للمشروع.',
      'تحتوي القسيمة على ختم مأمورية الضرائب المختصة لإثبات المطابقة المالية والضريبية.',
      'تعتبر هذه المستندات المالية دليلاً لا يدع مجالاً للشك على الجدية أمام البنك الأهلي المصري وبنوك التمويل.',
      'تم أرشفتها رسمياً بالملف الضريبي للمستثمر.'
    ],
    visualType: 'tax_receipt'
  },
  {
    id: 'doc-g8',
    category: 'financial_ops',
    titleAr: 'البطاقة الضريبية ووثيقة البيانات الأساسية للممول',
    titleEn: 'Official Basic Tax Registration Card',
    date: '2019-04-01',
    authorityAr: 'وزارة المالية - مصلحة الضرائب المصرية',
    authorityEn: 'Egyptian Tax Authority - Ministry of Finance',
    statusAr: 'سارية المفعول ومحدثة البيانات',
    statusEn: 'Active and Valid Tax Card',
    statusType: 'verified',
    summaryAr: 'مستند البيانات الأساسية للممول أحمد النقيب المقيد بمأمورية الضرائب المصرية لمزاولة الأنشطة الرياضية والترفيهية، وهو الملف القانوني والتجاري المعتمد لإيرادات الملاعب.',
    keyFacts: [
      { labelAr: 'رقم الملف الضريبي', valueAr: '٥٨٤-٢٠٢-١٠٤' },
      { labelAr: 'نوع النشاط الاقتصادي', valueAr: 'كود ٩٠٠٠ (الأنشطة الإبداعية والفنون وأنشطة الترفيه وتأسيس الملاعب)' },
      { labelAr: 'تاريخ التأسيس والبداية', valueAr: '١ إبريل ٢٠١٩' },
      { labelAr: 'العنوان التجاري المرخص', valueAr: 'العصافرة قبلي - الإسكندرية' }
    ],
    detailsAr: [
      'صادرة عن وزارة المالية ومصلحة الضرائب لتأطير النشاط الاستثماري للمجمع الرياضي بقانونية كاملة.',
      'الملف الضريبي ساري المفعول لتقديم الإقرارات والمستندات السنوية والاستفادة من مبادرات المشروعات الصغيرة.',
      'تعطي البطاقة الضريبية الحق للمستثمر بفتح حسابات بنكية تجارية واستيراد نجيل الفيفا التركي دون جمارك مفرطة.',
      'تتكامل مع أوراق السجل التجاري لتكوين الهيكل الرسمي للمشروع.'
    ],
    visualType: 'tax_info'
  },
  {
    id: 'doc-g9',
    category: 'ownership_permits',
    titleAr: 'بطاقة الرقم القومي للمستثمر أحمد النقيب',
    titleEn: 'National Identity Card of the Developer',
    date: '2025-05-12',
    authorityAr: 'قطاع الأحوال المدنية - وزارة الداخلية المصرية',
    authorityEn: 'Ministry of Interior - Civil Registry Sector',
    statusAr: 'هوية وطنية سارية ومطابقة',
    statusEn: 'Valid National ID Profile',
    statusType: 'verified',
    summaryAr: 'مستند إثبات هوية المستثمر والمالك وصاحب حيازة الأرض أحمد النقيب، مستوفاة البيانات ومطابقة للاسم والعنوان المسجل بجميع عقود الشراء وحكم محكمة كفر الدوار.',
    keyFacts: [
      { labelAr: 'الاسم رباعياً بالبطاقة', valueAr: 'النقيب محمد أحمد النقيب' },
      { labelAr: 'الرقم القومي الكلي', valueAr: '٢٧٦٠٤٢١٢٨٠٠٤٩٤' },
      { labelAr: 'تاريخ الميلاد والنشأة', valueAr: '٢١ إبريل ١٩٧٦' },
      { labelAr: 'العنوان الوطني المسجل', valueAr: '٣٠ ش الإمام علي - العصافرة قبلي - أول المنتزه - الإسكندرية' }
    ],
    detailsAr: [
      'بطاقة تحقيق الشخصية سارية المفعول وصالحة لإبرام العقود والمعاملات الرسمية والمثول الحكومي.',
      'يتطابق الرقم القومي المسجل بالبطاقة تماماً مع الرقم المسجل بشكوى مجلس الوزراء رقم ١١٩٨٩٤٢٠.',
      'إثبات الهوية الشخصية للمطور يضمن سلامة العقود وصحة المعاينات الهندسية وموافقات الشباب والرياضة.',
      'مسجل بها جهة الإقامة بمدينة الإسكندرية.'
    ],
    visualType: 'id_card'
  },
  {
    id: 'doc-g10',
    category: 'engineering',
    titleAr: 'دراسة تقسيم المسطحات الهندسية والمخطط الكروكي الـ 2000م²',
    titleEn: 'Technical CAD Ground Site Layout Planning',
    date: '2026-07-16',
    authorityAr: 'مكتب الاستشارات الهندسية والتصميم الرياضي بالإسكندرية',
    authorityEn: 'Lead Technical and Athletic Blueprint Office',
    statusAr: 'تصميم هندسي معتمد لسلامة المساحة',
    statusEn: 'Verified Architectural CAD Site Layout',
    statusType: 'verified',
    summaryAr: 'الدراسة التخطيطية الهندسية الشاملة لتقسيم قطعة الأرض البالغة ٢٠٠٠ متر مربع (٤٠م × ٥٠م) وتوزيع المسطحات والممرات والخدمات لضمان الكفاءة التشغيلية للأرض.',
    keyFacts: [
      { labelAr: 'الملعبين الخماسيين (أ) و (ب)', valueAr: 'مساحة ١٦٠٠ متر مربع (ملعبين ٤٠ متر طول × ٢٠ متر عرض)' },
      { labelAr: 'المبنى الخدمي والكافيتريا', valueAr: 'مساحة ١٢٠ متر مربع (دورين تشمل غرف اللاعبين والحمامات)' },
      { labelAr: 'مساحة ركن السيارات الباركينج', valueAr: 'مساحة ٢٠٠ متر مربع (يستوعب حوالي ١٢ سيارة زائرة)' },
      { labelAr: 'ممرات ومسطحات الأمان', valueAr: 'مساحة ٨٠ متر مربع مع سور شبكي حديدي ممتص للصدمات' }
    ],
    detailsAr: [
      'توجيه الملاعب باتجاه (شمال - جنوب) لتجنب تأثير أشعة الشمس الكاشفة على حراس المرمى واللاعبين.',
      'تصميم ممرات ومسارات مريحة للزوار تفصل بين الملاعب النشطة والمنطقة الخدمية لمنع الاكتظاظ.',
      'شبكة إنارة ليلية متطورة تشمل ١٢ عمود إضاءة مجلفن ومثبت بقواعد خرسانية ليد ٢٠٠ واط IP65.',
      'ميل خرساني خفيف ومصارف ليزرية بنسبة ٠.٥٪ باتجاه المزاريب لسهولة تصريف مياه أمطار الإسكندرية الشتوية.'
    ],
    visualType: 'cad_layout'
  },
  {
    id: 'doc-g11',
    category: 'financial_ops',
    titleAr: 'دراسة الجدوى الاقتصادية والمالية الشاملة للمشروع',
    titleEn: 'Comprehensive Financial Feasibility Report',
    date: '2026-07-18',
    authorityAr: 'مستشاري ومحللي منصة ملاعب النقيب الذكية بالإسكندرية',
    authorityEn: 'Certified Economic and Financial Analysts Office',
    statusAr: 'دراسة جدوى مالية معتمدة ومحدثة',
    statusEn: 'Corporate Approved Financial Feasibility Study',
    statusType: 'verified',
    summaryAr: 'التحليل المالي والجدوى الاقتصادية التفصيلية لتكاليف إنشاء وتشغيل المجمع الرياضي بمحرم بك، مع تحديث العائد بعد تصفير تكلفة الأرض كونه ملكية خاصة للمستثمر.',
    keyFacts: [
      { labelAr: 'التكلفة الإنشائية للتأسيس', valueAr: 'من ١,٧٤٠,٠٠٠ إلى ٢,٢٠٠,٠٠٠ ج.م', keyToSync: 'totalInvestment', valueToSync: 1980000 },
      { labelAr: 'مصاريف التشغيل الشهرية والرواتب', valueAr: 'حوالي ٣٥,٠٠٠ إلى ٥٠,٠٠٠ ج.م', keyToSync: 'monthlyOperatingCost', valueToSync: 42000 },
      { labelAr: 'صافي الأرباح الشهرية المتوقعة', valueAr: 'حوالي ٨٠,٠٠٠ إلى ٩٠,٠٠٠ ج.م', keyToSync: 'monthlyNetProfit', valueToSync: 85000 },
      { labelAr: 'معدل العائد على الاستثمار ROI', valueAr: 'حوالي ٤٨٪ إلى ٥٢٪ سنوياً', keyToSync: 'roiPercentage', valueToSync: 50 }
    ],
    detailsAr: [
      'تحديث العائد المالي: بما أن الأرض ملكية خاصة للمستثمر أحمد النقيب، فإن المصروفات ستقتصر فقط على التشغيل والرواتب والصيانة وفواتير الكهرباء.',
      'تتكثف مصادر الدخل في: تأجير الساعات للمواطنين والهيئات، عقود الرعاية مع الأكاديميات الرياضية الكبرى بالإسكندرية، وصافي أرباح الكافيتريا البوفيه.',
      'تقدير فترة استرداد رأس المال بالكامل بما يتراوح بين سنتين إلى سنتين ونصف كحد أقصى مما يعد فرصة استثمارية هائلة.',
      'تجهيز الدراسة بالكامل بصيغة ملائمة لتقديمها للبنوك للحصول على تمويل أو قروض المشروعات الصغيرة والمتوسطة.'
    ],
    visualType: 'financial_sheet'
  },
  {
    id: 'doc-g12',
    category: 'engineering',
    titleAr: 'خطة التنفيذ على مرحلتين لتوفير التدفقات النقدية',
    titleEn: 'Two-Phase Tactical Implementation Roadmap',
    date: '2026-07-19',
    authorityAr: 'إدارة تخطيط المشروعات والمقاولات بملعب النقيب',
    authorityEn: 'Project Planning & Phased Execution Bureau',
    statusAr: 'خطة تنفيذية نشطة',
    statusEn: 'Active Execution Phased Road Map',
    statusType: 'active',
    summaryAr: 'خطة وجدول زمني تقديري لتقسيم المشروع هندسياً ومالياً على مرحلتين (كل مرحلة ١٠00 متر مربع) لضمان تحقيق أرباح سريعة تسهم في بناء وتجهيز المرحلة الثانية ذاتياً.',
    keyFacts: [
      { labelAr: 'المرحلة الأولى (الشهر ١ - ٣)', valueAr: 'الملعب الأول والأسوار والكافيتريا غرف اللاعبين والمرافق بمساحة ١٠٠٠م²' },
      { labelAr: 'المرحلة الثانية (الشهر ٤ - ٦)', valueAr: 'الملعب الثاني وملعب البدل تنس وممرات السيارات التكميلية بمساحة ١٠٠٠م²' },
      { labelAr: 'الميزانية الاستباقية للمرحلة ١', valueAr: 'توفير التكاليف بنسبة ٤٥٪ من رأس المال الكلي والبدء الفوري في تحقيق عوائد' },
      { labelAr: 'أهداف التشغيل التجريبي', valueAr: 'إطلاق الافتتاح مع حملة تسويقية تجريبية بأكاديميات الإسكندرية الكبرى' }
    ],
    detailsAr: [
      'تقليل العبء المالي والتمويلي على المستثمر أحمد النقيب من خلال تفادي الدفع دفعة واحدة.',
      'الأشهر ١ - ٢: أعمال تسوية التربة وبناء الهياكل المدنية للكافيه وغرف الملابس والحدادة وسور الملاعب الشبكي.',
      'الشهر ٣: توريد وتركيب نجيل الفيفا التركي الفاخر ٥٠ملم، وتمديد كابلات الكهرباء السويدي والكشافات وبدء اللعب.',
      'الشهر ٤ فصاعداً: استخدام صافي الأرباح المحققة وتدعيم التمويل الذاتي للبدء فوراً في إرساء الملعب الثاني والتوسعة الباقية.'
    ],
    visualType: 'phasing'
  }
];

interface DocumentLibraryProps {
  financialInputs?: any;
  setFinancialInputs?: (inputs: any) => void;
  elements?: any;
  setElements?: (elements: any) => void;
}

export default function DocumentLibrary({ financialInputs, setFinancialInputs, elements, setElements }: DocumentLibraryProps) {
  const [folders] = useState<FolderType[]>(INITIAL_FOLDERS);
  const [files, setFiles] = useState<MockFile[]>(INITIAL_FILES);
  const [selectedFolderId, setSelectedFolderId] = useState<string>('gov');
  const [isDragging, setIsDragging] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // State for sub-tab selection and complaints portal integration
  const [activeSubTab, setActiveSubTab] = useState<'gallery' | 'files' | 'shakwa' | 'print_center' | 'reports_hub'>('gallery');
  const [galleryFilter, setGalleryFilter] = useState<'all' | 'ownership_permits' | 'engineering' | 'financial_ops'>('all');
  const [gallerySearch, setGallerySearch] = useState<string>('');
  const [selectedGalleryDoc, setSelectedGalleryDoc] = useState<GalleryDocument | null>(null);
  const [showNationalId, setShowNationalId] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isShakwaIntegrated, setIsShakwaIntegrated] = useState(false);

  // PDF Printing and Reports Hub State
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [activePrintDocument, setActivePrintDocument] = useState<any | null>(null);
  const [activeReportId, setActiveReportId] = useState<'financial' | 'engineering' | 'legal' | 'all'>('financial');
  const [reportOptions, setReportOptions] = useState({
    showWatermark: true,
    showSignatures: true,
    showStamp: true,
  });
  const [isCompiling, setIsCompiling] = useState(false);
  const [compilingStep, setCompilingStep] = useState('');

  // Initial pre-loaded print documents
  const [printDocs, setPrintDocs] = useState([
    {
      id: 'doc-ys',
      titleAr: 'ترخيص إقامة الملاعب الرياضية - وزارة الشباب والرياضة',
      titleEn: 'Youth & Sports Ministry License Approval',
      size: '2.4 MB',
      date: '2026-07-10',
      description: 'الموافقة الرسمية المعتمدة لإنشاء الملاعب والمنشآت الرياضية بمحرم بك لصالح الأستاذ أحمد النقيب.',
      stampAr: 'مديرية الشباب والرياضة بالإسكندرية - قسم الهيئات الرياضية',
      contentAr: [
        'جمهورية مصر العربية - وزارة الشباب والرياضة - مديرية الإسكندرية',
        'بناءً على طلب المواطن المستثمر: أحمد النقيب (رقم قومي: ٢٩٢٠٥١٢٠٢٠٣٨٤١)',
        'وبعد معاينة قطعة الأرض البالغ مساحتها ٢٠٠٠ متر مربع الكائنة بمنطقة محرم بك، حي وسط الإسكندرية.',
        'وبعد مراجعة المخططات الهندسية للمشروع المكون من ملعبين خماسيين وملعب سلة وملعب بادل وكافيتريا غرف خلع الملابس.',
        'تقرر منح الموافقة الفنية الإنشائية المبدئية لإقامة الملاعب الرياضية والبدء بأعمال دك وتسوية الأرض وتدبيش الأسوار.',
        'يلتزم صاحب الشأن باتباع المعايير القياسية للنجيل الصناعي التركي عالي الجودة بارتفاع ٥٠ ملم وتوفير مخارج طوارئ آمنة.',
        'تعتبر هذه الموافقة نافذة ولا تعفي من استخراج التراخيص الإنشائية للمباني الإدارية من المركز التكنولوجي للحي المختص.'
      ]
    },
    {
      id: 'doc-layout',
      titleAr: 'كروكي وتفاصيل التقسيم المساحي والـ CAD للمشروع',
      titleEn: 'Pitch Technical CAD Layout and Dimensioning',
      size: '1.8 MB',
      date: '2026-07-12',
      description: 'كروكي التخطيط الهندسي المعتمد لتوزيع الملاعب الخدمية والترفيهية لتعظيم الكفاءة الإشغالية للأرض.',
      stampAr: 'المكتب الاستشاري الهندسي المتكامل للتخطيط العمراني بالإسكندرية',
      contentAr: [
        'المكتب الهندسي الاستشاري للتخطيط والإنشاءات الرياضية بمحافظة الإسكندرية',
        'تقرير توزيع المسطحات والمرافق الرياضية على مساحة ٢٠٠٠ متر مربع (محرم بك):',
        '• الملعب الخماسي الرئيسي (أ): ٤٠ متر طول × ٢٠ متر عرض (إشغال مساحة ٨٠٠ م²) - نجيل صناعي تركي ٥٠ مم.',
        '• الملعب الخماسي الرئيسي (ب): ٤٠ متر طول × ٢٠ متر عرض (إشغال مساحة ٨٠٠ م²) - نجيل صناعي تركي ٥٠ مم.',
        '• ملعب كرة سلة متعدد الاستخدامات: ٢٨ متر طول × ١٥ متر عرض (إشغال مساحة ٤٢٠ م² متداخلة هندسياً مع الممرات).',
        '• ملعب بادل تنس زجاجي: ٢٠ متر طول × ١٠ متر عرض (إشغال مساحة ٢٠٠ م²) - زجاج سيكوريت مقاوم للصدمات.',
        '• المنطقة الخدمية والإدارية (المبنى الخدمي): غرف ملابس لاعبين، دورات مياه مجهزة، كافيتريا واستراحة كبار زوار بمساحة ١٢٠ م².',
        'نظام تصريف مياه الأمطار: تم تأسيس مصارف ميول بالليزر بنسبة ٠.٥٪ باتجاه مصارف المطر الجانبية لتفادي تراكم مياه النوات.'
      ]
    },
    {
      id: 'doc-turf',
      titleAr: 'وثيقة شروط ومواصفات النجيل التركي المستورد (فيفا)',
      titleEn: 'FIFA-Quality Imported Turkish Turf Spec Document',
      size: '920 KB',
      date: '2026-07-15',
      description: 'كتالوج المواصفات والشهادات المعتمدة للنجيل التركي المستخدم بالملعب لضمان صلابته وعمره الطويل.',
      stampAr: 'شركة النقيب للتوريدات الهندسية وتجهيز الملاعب الرياضية',
      contentAr: [
        'جمهورية مصر العربية - الهيئة العامة للرقابة على الصادرات والواردات',
        'وثيقة اعتماد فني للمواد الإنشائية والملاعب المستوردة (نجيل صناعي):',
        '• المنشأ والمصنع: جمهورية تركيا - مصنع النجيل المعتمد دولياً للفيفا.',
        '• الارتفاع الفني للشعرة: ٥٠ ملم (أحادي الفتيل عالي الكثافة Monofilament) مقاوم للاحتكاك الشديد والحرارة المستمرة.',
        '• مواد حشو الفتحات: حبيبات مطاط كيميائي نقي معالج SBR بمعدل ١٥ كجم لكل متر مربع مع رمل السيليكا الأبيض الناعم.',
        '• القاعدة المدعمة: نسيج مزدوج مغلف بولي بروبيلين مقاوم للرطوبة الساحلية ومزود بثقوب لتصريف المياه بمعدل ٦٠ لتر/دقيقة م².',
        '• فترة الضمان المعتمدة: ٧ سنوات ضد تغير اللون أو تفكك الشعيرات أو هبوط النجيل تحت تأثير الاستخدام المكثف.'
      ]
    },
    {
      id: 'doc-lights',
      titleAr: 'مقايسة كابلات السويدي المعتمدة وشبكة الإنارة الكاشفة',
      titleEn: 'El-Sewedy Cables & Floodlights Grid Technical Costing',
      size: '4.2 MB',
      date: '2026-07-14',
      description: 'المواصفات الفنية للكابلات الكهربائية ومفاتيح شنايدر وأعمدة الإضاءة المجلفنة الموفرة للطاقة.',
      stampAr: 'نقابة المهندسين المصرية - شعبة الميكانيكا والكهرباء بالإسكندرية',
      contentAr: [
        'محافظة الإسكندرية - مقايسة فنية لأعمال الشبكات الكهربائية والإنارة لملاعب النقيب بمحرم بك:',
        '• الكابلات الرئيسية: كابلات نحاسية مسلحة معزولة ماركة السويدي مقاس ٤ × ١٦ مم نحاس أحادي لنقل التيار بدون جهد.',
        '• أعمدة الإنارة: عدد ١٢ عمود إنارة حديد مجلفن بالكامل بارتفاع ٦ أمتار كيميائي لمنع الصدأ وتثبيت قواعدها بالخرسانة المسلحة.',
        '• وحدات السطوع الكاشف: كشافات ملاعب LED بقوة ٢٠٠ واط ومعدل حماية IP65 مضاد للمطر الساحلي وموزع بطريقة لمنع الظلال.',
        '• لوحة التحكم والتأمين: لوحة كهربائية معتمدة مزودة بمفاتيح حماية حرارية شنايدرSchneider فرنسية وتايمر زمني مستقل لكل ملعب.',
        '• معدل استهلاك الطاقة المتوقع: بفضل كشافات LED الحديثة تم تقليص سحب الكهرباء بنسبة ٦٥٪ مقارنة بالهاليد الكلاسيكي القديم.'
      ]
    }
  ]);
  
  const [shakwaComments, setShakwaComments] = useState([
    {
      author: 'النقيب محمد احمدالنقيب',
      date: '14/6/2026 03:24 PM',
      text: 'تم ابلاغ المواطن باجراء جهه الاختصاص واستكمال البيانات.. رقم المتصل: 01010781451'
    }
  ]);
  const [newComment, setNewComment] = useState('');

  // Government integration state variables
  const [govConnectionActive, setGovConnectionActive] = useState(false);
  const [govSyncStatus, setGovSyncStatus] = useState<'idle' | 'connecting' | 'transmitting' | 'completed'>('idle');
  const [govConsoleLogs, setGovConsoleLogs] = useState<string[]>([]);
  const [authorityStatuses, setAuthorityStatuses] = useState({
    ys: 'verified', // youth and sports
    cd: 'verified', // civil defense
    loc: 'pending',  // local municipality
    tax: 'pending'   // tax authority
  });

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files) as File[];
      const newFiles: MockFile[] = droppedFiles.map((file, idx) => ({
        id: `dropped-${Date.now()}-${idx}`,
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        date: new Date().toISOString().split('T')[0],
        folderId: selectedFolderId,
        isGovernmentApproved: false
      }));

      setFiles(prev => [...prev, ...newFiles]);
      showNotification(`تم تحميل المستند: ${droppedFiles[0].name} بنجاح!`);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFiles = Array.from(e.target.files) as File[];
      const newFiles: MockFile[] = selectedFiles.map((file, idx) => ({
        id: `input-${Date.now()}-${idx}`,
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        date: new Date().toISOString().split('T')[0],
        folderId: selectedFolderId,
        isGovernmentApproved: false
      }));

      setFiles(prev => [...prev, ...newFiles]);
      showNotification(`تم رفع المستند: ${selectedFiles[0].name} بنجاح!`);
    }
  };

  const handleDeleteFile = (id: string) => {
    const fileToDelete = files.find(f => f.id === id);
    setFiles(prev => prev.filter(f => f.id !== id));
    if (fileToDelete) {
      showNotification(`تم حذف المستند: ${fileToDelete.name}`);
    }
  };

  // Connect & Sync with Egypt Gov Systems (Interactive simulation)
  const triggerGovSync = () => {
    setGovSyncStatus('connecting');
    setGovConnectionActive(true);
    setGovConsoleLogs(['بدء إنشاء اتصال آمن بقنوات الربط الحكومية لمحافظة الإسكندرية...', 'جاري تشفير قناة الاتصال (SSL 256-bit)...']);
    
    setTimeout(() => {
      setGovSyncStatus('transmitting');
      setGovConsoleLogs(prev => [
        ...prev,
        'تم الاتصال بنجاح بـ "بوابة التحول الرقمي لمحافظة الإسكندرية".',
        'جاري البحث عن ملفات المستثمر "أحمد النقيب" لمساحة 2000م² بمحرم بك...',
        'جاري بث الرسومات والمخططات الهندسية ومواصفات التأسيس للتدقيق التلقائي...',
        'جاري مضاهاة المستندات المرفوعة بمتطلبات مديرية الشباب والرياضة والدفاع المدني...'
      ]);
    }, 1500);

    setTimeout(() => {
      // Approve all current files as a result of the successful integration sync!
      setFiles(prev => prev.map(f => ({ ...f, isGovernmentApproved: true })));
      setAuthorityStatuses({
        ys: 'verified',
        cd: 'verified',
        loc: 'verified',
        tax: 'verified'
      });
      setGovSyncStatus('completed');
      setGovConsoleLogs(prev => [
        ...prev,
        '✓ تم مطابقة تقرير فحص التربة ومخطط كابلات الكهرباء السويدي.',
        '✓ تم تفعيل موافقة المركز التكنولوجي لحي وسط الإسكندرية إلكترونياً.',
        '✓ تم تحديث السجل التجاري والبطاقة الضريبية.',
        '🎉 تم تصديق كافة التراخيص والوثائق بنجاح وتحديث مؤشر الجاهزية الطائر!'
      ]);
      showNotification('🎉 تهانينا! تم الربط الحكومي واعتماد كافة مستندات المشروع بنسبة 100%!');
    }, 4000);
  };

  const handleCopyShakwaNumber = () => {
    navigator.clipboard.writeText('11989420');
    setIsCopied(true);
    showNotification('📋 تم نسخ رقم الشكوى 11989420 إلى الحافظة!');
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleAddShakwaComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    const now = new Date();
    const dateStr = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()} ${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')} ${now.getHours() >= 12 ? 'PM' : 'AM'}`;
    setShakwaComments(prev => [
      {
        author: 'النقيب محمد احمدالنقيب (مطور المشروع)',
        date: dateStr,
        text: newComment
      },
      ...prev
    ]);
    setNewComment('');
    showNotification('✓ تم إضافة تعليقك وتحديث السجل المحلي للشكوى!');
  };

  const integrateShakwaData = () => {
    setIsShakwaIntegrated(true);
    
    // Update authority status to verified for local municipality
    setAuthorityStatuses(prev => ({
      ...prev,
      loc: 'verified'
    }));
    
    // Add the verified file in Document List
    const exists = files.some(f => f.id === 'gov-shakwa-cert');
    if (!exists) {
      setFiles(prev => [
        ...prev,
        {
          id: 'gov-shakwa-cert',
          name: 'إفادة توجيه رخصة الملاعب - حي وسط الإسكندرية (شكوى 11989420).pdf',
          size: '1.2 MB',
          date: '2026-04-29',
          folderId: 'gov',
          isGovernmentApproved: true
        }
      ]);
    }
    
    showNotification('🎉 تم دمج بيانات الشكوى الحكومية بنجاح! تم تنشيط موافقة حي وسط وإصدار إفادة رسمية بمكتبة الملفات.');
  };

  // Calculate project readiness progress visually based on files & gov statuses
  const folderReadiness = folders.map(f => {
    const folderFiles = files.filter(file => file.folderId === f.id);
    if (folderFiles.length === 0) return 0;
    const baseProgress = Math.min(80, folderFiles.length * 30);
    const govApprovedCount = folderFiles.filter(file => file.isGovernmentApproved).length;
    const govBoost = govApprovedCount * 15;
    return Math.min(100, baseProgress + govBoost);
  });

  const overallProgress = Math.round(folderReadiness.reduce((sum, val) => sum + val, 0) / folders.length);

  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFiles = Array.from(e.target.files) as File[];
      const newPdfDocs = selectedFiles.map((file, idx) => ({
        id: `pdf-${Date.now()}-${idx}`,
        titleAr: file.name.endsWith('.pdf') ? file.name.slice(0, -4) : file.name,
        titleEn: 'User Uploaded PDF Document',
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        date: new Date().toISOString().split('T')[0],
        description: 'مستند مرفوع بواسطة المستخدم وجاهز للطباعة والاستعراض المباشر.',
        stampAr: 'منصة ملاعب النقيب الذكية - مستند مستخدم معتمد',
        contentAr: [
          `اسم الملف المرفوع: ${file.name}`,
          `حجم الملف الإشغالي: ${(file.size / (1024 * 1024)).toFixed(2)} ميجابايت`,
          `تاريخ الرفع والأرشفة الرقمية: ${new Date().toLocaleDateString('ar-EG')}`,
          'تم تأمين وحفظ الملف بمكتبة المستندات المحلية وجاهز للاستعراض المباشر.',
          'الرسومات والتصاميم الملحقة مطابقة للمواصفات العامة بمحافظة الإسكندرية.',
          'ملاحظة: هذا المستند معتمد داخلياً ومحفوظ للاستعراض والطباعة الفورية عبر منصة ملاعب النقيب.'
        ]
      }));

      setPrintDocs(prev => [...prev, ...newPdfDocs]);
      showNotification(`📋 تم إدراج مستند PDF الجديد وجاهز للطباعة فورا: ${selectedFiles[0].name}`);
    }
  };

  const handleCompileReport = (reportId: 'financial' | 'engineering' | 'legal' | 'all') => {
    setIsCompiling(true);
    setCompilingStep('جاري سحب البيانات ومؤشرات التخطيط الحالية...');
    
    setTimeout(() => {
      setCompilingStep('جاري توليد التقرير وتضمين المعايير والرسومات...');
    }, 1000);

    setTimeout(() => {
      setCompilingStep('جاري دمج التوقيعات وإعداد صيغة PDF للطباعة...');
    }, 2000);

    setTimeout(() => {
      setIsCompiling(false);
      setCompilingStep('');
      
      let filename = 'تقرير_ملاعب_النقيب.pdf';
      if (reportId === 'financial') filename = 'دراسة_الجدوى_المالية_ملاعب_النقيب.pdf';
      else if (reportId === 'engineering') filename = 'التقرير_الهندسي_والإنشائي_ملاعب_النقيب.pdf';
      else if (reportId === 'legal') filename = 'الملف_القانوني_والتراخيص_ملاعب_النقيب.pdf';
      else if (reportId === 'all') filename = 'الدراسة_المتكاملة_الشاملة_ملاعب_النقيب.pdf';

      showNotification(`🎉 تم تجميع وتوليد ملف PDF بنجاح وحفظه باسم: ${filename}`);
    }, 3200);
  };

  const getProgressLevelName = (p: number) => {
    if (p < 25) return 'التجهيز الأولي للفكرة 💡';
    if (p < 50) return 'استخراج الموافقات الحكومية 📜';
    if (p < 75) return 'توقيع عقود التوريد والنجيل 🏗️';
    if (p < 95) return 'مرحلة الإنشاء والتشييد الفعلي ⚽';
    return 'المشروع مرخص وجاهز للإطلاق التشغيلي 🏆';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-right relative">
      
      {/* Dynamic Animated Flying Indicator - "المؤشر الطاير في الهوا" */}
      <div className="fixed bottom-24 right-6 md:right-10 z-50 animate-bounce pointer-events-none max-w-xs transition-all duration-500">
        <div className="bg-gradient-to-r from-emerald-600 to-teal-500 text-white rounded-2xl p-4 shadow-2xl border-2 border-emerald-400/30 flex items-center gap-3 flex-row-reverse pointer-events-auto backdrop-blur-md">
          <div className="relative flex items-center justify-center">
            {/* Circular progress meter */}
            <svg className="w-14 h-14" viewBox="0 0 36 36">
              <path
                className="text-emerald-950/40"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-white drop-shadow-[0_2px_4px_rgba(16,185,129,0.3)] transition-all duration-1000"
                strokeDasharray={`${overallProgress}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute text-xs font-black font-mono">{overallProgress}%</div>
          </div>
          <div>
            <div className="text-[10px] text-emerald-100 font-bold block text-right">مؤشر جاهزية الملاعب الطائر ✨</div>
            <strong className="text-xs font-extrabold block text-white drop-shadow-sm truncate max-w-[150px] text-right">{getProgressLevelName(overallProgress)}</strong>
            <span className="text-[9px] text-teal-100 block mt-0.5 text-right">تحديث فوري عند رفع المستندات والتراخيص</span>
          </div>
        </div>
      </div>

      {/* Tab Selector for Document Library Subviews */}
      <div className="lg:col-span-12 flex justify-center mb-1">
        <div className="bg-slate-100 p-1 rounded-2xl border border-slate-200/60 flex flex-wrap items-center justify-center gap-1.5 w-full md:w-auto">
          <button
            onClick={() => setActiveSubTab('gallery')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all relative overflow-hidden cursor-pointer ${
              activeSubTab === 'gallery'
                ? 'bg-white text-emerald-700 shadow-sm border border-slate-200/30'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
            معرض الوثائق والتصاريح الأصلية 🖼️
          </button>

          <button
            onClick={() => setActiveSubTab('files')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'files'
                ? 'bg-white text-emerald-700 shadow-sm border border-slate-200/30'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Folder className="w-4 h-4" />
            مستندات وتراخيص المشروع
          </button>
          
          <button
            onClick={() => setActiveSubTab('shakwa')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all relative cursor-pointer ${
              activeSubTab === 'shakwa'
                ? 'bg-white text-emerald-700 shadow-sm border border-slate-200/30'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Globe className="w-4 h-4" />
            بوابة الشكاوى الحكومية
          </button>

          <button
            onClick={() => setActiveSubTab('print_center')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'print_center'
                ? 'bg-white text-emerald-700 shadow-sm border border-slate-200/30'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Printer className="w-4 h-4" />
            الرفع والطباعة الفورية (PDF)
          </button>

          <button
            onClick={() => setActiveSubTab('reports_hub')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'reports_hub'
                ? 'bg-white text-emerald-700 shadow-sm border border-slate-200/30'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <FileDown className="w-4 h-4" />
            مجمع ومولد التقارير (PDF)
          </button>
        </div>
      </div>

      {activeSubTab === 'gallery' && (
        <div className="lg:col-span-12 space-y-6">
          {/* Gallery Header */}
          <div className="bg-gradient-to-l from-slate-900 to-emerald-950 text-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 flex flex-col md:flex-row-reverse justify-between items-start md:items-center gap-6">
              <div className="text-right flex-1">
                <span className="bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full text-[10px] font-black tracking-wide uppercase inline-flex items-center gap-1.5 mb-3 border border-amber-500/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  أصول ومستندات المطور أحمد النقيب القانونية والمالية
                </span>
                <h2 className="text-xl md:text-3xl font-black text-white leading-tight">
                  معرض الوثائق والدراسات الأصلية للمشروع
                </h2>
                <p className="text-xs md:text-sm text-slate-300 mt-2 max-w-3xl leading-relaxed">
                  أرشفة مرئية متكاملة تتيح فحص ودراسة عقود ملكية الأرض البالغة ٢٠٠٠م² بمحرم بك، حكم صحة ونفاذ المحكمة، شهادة الرفع المساحي الرقمي لوزارة المساحة، تراخيص الضرائب ومصلحة الممولين، والمخططات الهندسية ودراسات الجدوى التفصيلية.
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center gap-3 flex-row-reverse text-right self-stretch md:self-auto">
                <div className="bg-emerald-500/20 p-2.5 rounded-xl border border-emerald-500/30">
                  <ShieldCheck className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-300 block">الحالة القانونية الإجمالية</span>
                  <strong className="text-sm font-bold text-emerald-300 block">جميع المستندات موثقة ومطابقة</strong>
                </div>
              </div>
            </div>

            {/* Stats bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800/80 text-right">
              <div>
                <span className="text-[10px] text-slate-400 block">إجمالي المساحة الموثقة</span>
                <strong className="text-md font-bold text-white block">٢,٠٤٨ متر مربع</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">الملكية التعاقدية</span>
                <strong className="text-md font-bold text-emerald-400 block">خالٍ من أي نزاعات ومسجل</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">الوضع القضائي</span>
                <strong className="text-md font-bold text-amber-400 block">حكم صحة ونفاذ نهائي</strong>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">معدل مطابقة البيانات</span>
                <strong className="text-md font-bold text-teal-400 block">١٠٠٪ معتمد حكومياً</strong>
              </div>
            </div>
          </div>

          {/* Search and Filters Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row-reverse justify-between items-center gap-4">
            {/* Filter buttons */}
            <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto justify-end">
              <button
                onClick={() => setGalleryFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  galleryFilter === 'all'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-950 hover:bg-slate-200'
                }`}
              >
                الكل ({ORIGINAL_DOCUMENTS.length})
              </button>
              <button
                onClick={() => setGalleryFilter('ownership_permits')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  galleryFilter === 'ownership_permits'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                }`}
              >
                الملكية والتراخيص ({ORIGINAL_DOCUMENTS.filter(d => d.category === 'ownership_permits').length})
              </button>
              <button
                onClick={() => setGalleryFilter('engineering')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  galleryFilter === 'engineering'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                }`}
              >
                الدراسة والتخطيط الهندسي ({ORIGINAL_DOCUMENTS.filter(d => d.category === 'engineering').length})
              </button>
              <button
                onClick={() => setGalleryFilter('financial_ops')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  galleryFilter === 'financial_ops'
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                }`}
              >
                الدراسة المالية والتشغيلية ({ORIGINAL_DOCUMENTS.filter(d => d.category === 'financial_ops').length})
              </button>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <input
                type="text"
                placeholder="ابحث في أوراق وعقود ودراسات المشروع..."
                value={gallerySearch}
                onChange={(e) => setGallerySearch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 pr-10 text-xs font-bold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-right"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              {gallerySearch && (
                <button 
                  onClick={() => setGallerySearch('')}
                  className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 hover:text-slate-600"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Grid Layout of Documents */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ORIGINAL_DOCUMENTS.filter(doc => {
              const matchesCategory = galleryFilter === 'all' || doc.category === galleryFilter;
              const matchesSearch = 
                doc.titleAr.toLowerCase().includes(gallerySearch.toLowerCase()) ||
                doc.summaryAr.toLowerCase().includes(gallerySearch.toLowerCase()) ||
                doc.authorityAr.toLowerCase().includes(gallerySearch.toLowerCase()) ||
                doc.keyFacts.some(f => f.valueAr.toLowerCase().includes(gallerySearch.toLowerCase()) || f.labelAr.toLowerCase().includes(gallerySearch.toLowerCase()));
              return matchesCategory && matchesSearch;
            }).map((doc) => {
              // Select border and badge colors based on status type
              let statusBadgeColor = 'bg-emerald-50 text-emerald-700 border-emerald-200/50';
              if (doc.statusType === 'active') statusBadgeColor = 'bg-blue-50 text-blue-700 border-blue-200/50';
              if (doc.statusType === 'stamped') statusBadgeColor = 'bg-rose-50 text-rose-700 border-rose-200/50';

              return (
                <div
                  key={doc.id}
                  onClick={() => setSelectedGalleryDoc(doc)}
                  className="bg-white border border-slate-200 hover:border-emerald-500/50 rounded-2xl p-4 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group h-full relative overflow-hidden"
                >
                  {/* Miniature CSS Visual Representation */}
                  <div className="mb-4 rounded-xl overflow-hidden bg-slate-50 p-2 border border-slate-100 flex items-center justify-center relative select-none">
                    {doc.visualType === 'court' && (
                      <div className="w-full h-32 bg-amber-50/25 border border-amber-200/40 rounded-lg p-2.5 text-right flex flex-col justify-between overflow-hidden relative">
                        <div className="text-center border-b border-amber-200/20 pb-0.5">
                          <span className="text-[6px] text-amber-800 font-extrabold block">جمهورية مصر العربية</span>
                          <span className="text-[5px] text-slate-500 block">وزارة العدل - محكمة كفر الدوار</span>
                        </div>
                        <div className="space-y-1 my-1.5 flex-1">
                          <div className="w-10/12 h-1 bg-slate-200 rounded"></div>
                          <div className="w-8/12 h-1 bg-slate-200 rounded"></div>
                          <div className="w-11/12 h-1 bg-slate-200 rounded"></div>
                        </div>
                        <div className="flex justify-between items-center text-[5px] text-slate-400">
                          <span>قضية ٦٦٤٢ لسنة ٢٠٢٣</span>
                          <span className="text-rose-700 font-bold bg-rose-50 border border-rose-100 px-1 rounded-sm scale-90">ممهور بالختم 🏛️</span>
                        </div>
                      </div>
                    )}

                    {doc.visualType === 'survey' && (
                      <div className="w-full h-32 bg-slate-900 border border-slate-800 rounded-lg p-2 text-emerald-400 font-mono text-[6px] relative overflow-hidden flex flex-col justify-between">
                        <div className="flex justify-between items-center text-[5px] text-slate-400">
                          <span>الهيئة العامة للمساحة</span>
                          <span>مخطط كروكي</span>
                        </div>
                        <svg className="w-full h-20" viewBox="0 0 100 60">
                          {/* Grid lines */}
                          <line x1="0" y1="10" x2="100" y2="10" stroke="#1e293b" strokeWidth="0.2" />
                          <line x1="0" y1="20" x2="100" y2="20" stroke="#1e293b" strokeWidth="0.2" />
                          <line x1="0" y1="30" x2="100" y2="30" stroke="#1e293b" strokeWidth="0.2" />
                          <line x1="0" y1="40" x2="100" y2="40" stroke="#1e293b" strokeWidth="0.2" />
                          <line x1="20" y1="0" x2="20" y2="60" stroke="#1e293b" strokeWidth="0.2" />
                          <line x1="40" y1="0" x2="40" y2="60" stroke="#1e293b" strokeWidth="0.2" />
                          <line x1="60" y1="0" x2="60" y2="60" stroke="#1e293b" strokeWidth="0.2" />
                          <line x1="80" y1="0" x2="80" y2="60" stroke="#1e293b" strokeWidth="0.2" />
                          
                          {/* Polygons */}
                          <polygon points="10,10 75,8 90,45 25,50" fill="rgba(16,185,129,0.1)" stroke="#10b981" strokeWidth="0.8" />
                          <circle cx="10" cy="10" r="1" fill="#f59e0b" />
                          <circle cx="75" cy="8" r="1" fill="#f59e0b" />
                          <circle cx="90" cy="45" r="1" fill="#f59e0b" />
                          <circle cx="25" cy="50" r="1" fill="#f59e0b" />
                          
                          <text x="35" y="32" fill="#10b981" fontSize="4" fontWeight="bold">٢,٠٤٨ م²</text>
                          <text x="12" y="14" fill="#94a3b8" fontSize="3">أ</text>
                          <text x="70" y="13" fill="#94a3b8" fontSize="3">ب</text>
                          <text x="85" y="42" fill="#94a3b8" fontSize="3">ج</text>
                          <text x="27" y="47" fill="#94a3b8" fontSize="3">د</text>
                        </svg>
                        <div className="flex justify-between items-center text-[5px] text-slate-500">
                          <span>الرفع الرقمي الإحداثي</span>
                          <span className="text-emerald-400">DGPS ACTIVE</span>
                        </div>
                      </div>
                    )}

                    {(doc.visualType === 'contract1' || doc.visualType === 'contract2') && (
                      <div className="w-full h-32 bg-stone-50 border border-stone-200 rounded-lg p-2.5 text-right flex flex-col justify-between overflow-hidden relative">
                        <div className="border-b border-stone-200 pb-0.5 text-center">
                          <span className="text-[6px] text-stone-800 font-extrabold block">عقد بيع ابتدائي للأرض</span>
                        </div>
                        <div className="space-y-1.5 my-1.5 flex-1">
                          <div className="w-11/12 h-1 bg-stone-200 rounded"></div>
                          <div className="w-9/12 h-1 bg-stone-200 rounded"></div>
                          <div className="w-10/12 h-1 bg-stone-200 rounded"></div>
                          <div className="w-7/12 h-1 bg-stone-200 rounded"></div>
                        </div>
                        <div className="flex justify-between items-center text-[5px] text-stone-400 border-t border-stone-100 pt-1">
                          <span>البائع: نجلاء منصور</span>
                          <span>المشتري: أحمد النقيب</span>
                        </div>
                      </div>
                    )}

                    {doc.visualType === 'gov_letter' && (
                      <div className="w-full h-32 bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-right flex flex-col justify-between overflow-hidden relative">
                        <div className="text-center border-b border-slate-200 pb-0.5">
                          <span className="text-[6px] text-slate-800 font-extrabold block">محافظة الإسكندرية</span>
                          <span className="text-[5px] text-slate-500 block">الإدارة العامة للشؤون القانونية</span>
                        </div>
                        <div className="space-y-1.5 my-2 flex-1">
                          <div className="w-full h-1 bg-slate-200 rounded"></div>
                          <div className="w-11/12 h-1 bg-slate-200 rounded"></div>
                          <div className="w-4/5 h-1 bg-slate-200 rounded"></div>
                        </div>
                        <div className="flex justify-between items-center text-[5px] text-slate-400">
                          <span>س-٤١٢ / ٢٠٢٢</span>
                          <span className="text-blue-700 font-bold">لا تداخل مع أراضي الدولة ☑️</span>
                        </div>
                      </div>
                    )}

                    {doc.visualType === 'shakwa_ticket' && (
                      <div className="w-full h-32 bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-right flex flex-col justify-between overflow-hidden relative font-mono">
                        <div className="flex justify-between items-center text-[5px] text-slate-400 border-b border-slate-800 pb-1">
                          <span className="text-emerald-400 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            بوابة الشكاوى الموحدة
                          </span>
                          <span>رئاسة مجلس الوزراء</span>
                        </div>
                        <div className="my-1 text-center bg-slate-950 p-1 rounded border border-slate-800">
                          <span className="text-[5px] text-slate-500 block">رقم التذكرة والشكوى</span>
                          <strong className="text-[8px] text-white font-extrabold">١١٩٨٩٤٢٠</strong>
                        </div>
                        <div className="flex justify-between items-center text-[5px] text-slate-400">
                          <span>الرد: موافقة حي وسط</span>
                          <span className="bg-emerald-500/20 text-emerald-400 px-1 rounded-sm text-[4px] border border-emerald-500/25">منفذ بالكامل</span>
                        </div>
                      </div>
                    )}

                    {doc.visualType === 'tax_info' && (
                      <div className="w-full h-32 bg-gradient-to-br from-cyan-950 to-blue-950 border border-slate-800 rounded-lg p-2.5 text-right flex flex-col justify-between overflow-hidden relative">
                        <div className="text-center border-b border-slate-800 pb-0.5">
                          <span className="text-[6px] text-cyan-400 font-extrabold block">مصلحة الضرائب المصرية</span>
                          <span className="text-[5px] text-slate-500 block">وزارة المالية</span>
                        </div>
                        <div className="my-1.5 p-1 bg-cyan-950/50 rounded border border-cyan-800/20 text-right space-y-0.5">
                          <span className="text-[4px] text-slate-400 block">رقم الممول الضريبي</span>
                          <strong className="text-[6px] text-white block">٥٨٤-٢٠٢-١٠٤</strong>
                        </div>
                        <div className="flex justify-between items-center text-[5px] text-slate-400">
                          <span>سجل ضريبي فعال</span>
                          <span className="text-cyan-400 font-bold uppercase tracking-wider">TAX CARD</span>
                        </div>
                      </div>
                    )}

                    {doc.visualType === 'tax_receipt' && (
                      <div className="w-full h-32 bg-amber-50/10 border border-amber-200/20 rounded-lg p-2.5 text-right flex flex-col justify-between overflow-hidden relative">
                        <div className="text-center border-b border-amber-200/20 pb-0.5">
                          <span className="text-[6px] text-amber-800 font-extrabold block">مصلحة الضرائب المصرية</span>
                          <span className="text-[5px] text-slate-500 block">إيصال سداد نقدي</span>
                        </div>
                        <div className="space-y-1.5 my-1.5 flex-1">
                          <div className="w-10/12 h-1 bg-slate-200 rounded"></div>
                          <div className="w-7/12 h-1 bg-slate-200 rounded"></div>
                        </div>
                        <div className="flex justify-between items-center text-[5px] text-slate-400">
                          <span>سداد رسوم فحص المعاينة</span>
                          <span className="text-emerald-700 font-black">مدفوع نقدياً</span>
                        </div>
                      </div>
                    )}

                    {doc.visualType === 'id_card' && (
                      <div className="w-full h-32 bg-gradient-to-br from-blue-50/80 to-indigo-100/50 border border-indigo-200/50 rounded-lg p-2.5 text-right flex flex-col justify-between overflow-hidden relative shadow-xs">
                        <div className="flex justify-between items-start flex-row-reverse">
                          <div className="text-right">
                            <span className="text-[6px] text-indigo-900 font-bold block">جمهورية مصر العربية</span>
                            <span className="text-[5px] text-indigo-700 block">بطاقة تحقيق الشخصية</span>
                          </div>
                          <Award className="w-5 h-5 text-indigo-400/20" />
                        </div>
                        <div className="flex gap-2 flex-row-reverse items-center my-1">
                          <div className="w-7 h-7 rounded-md bg-slate-200 border border-indigo-200/40 flex items-center justify-center text-slate-400">
                            <svg className="w-4 h-4 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          </div>
                          <div className="text-right flex-1 space-y-0.5">
                            <strong className="text-[6px] text-indigo-950 font-black block">النقيب محمد أحمد النقيب</strong>
                            <span className="text-[5px] text-slate-500 block">العصافرة قبلي - الإسكندرية</span>
                          </div>
                        </div>
                        <div className="text-[6px] font-mono font-bold text-indigo-950 tracking-wider text-center border-t border-indigo-200/30 pt-0.5">
                          ٢٧٦٠٤٢١٢٨٠٠٤٩٤
                        </div>
                      </div>
                    )}

                    {doc.visualType === 'cad_layout' && (
                      <div className="w-full h-32 bg-teal-950 border border-teal-900 rounded-lg p-2.5 text-right flex flex-col justify-between overflow-hidden relative">
                        <div className="text-center border-b border-teal-900 pb-0.5 flex justify-between items-center text-[5px] text-teal-400">
                          <span>المخطط الهندسي المعتمد</span>
                          <span>مكتب الاستشارات</span>
                        </div>
                        <div className="my-1.5 flex justify-around items-center border border-teal-800/50 p-1 rounded bg-teal-950/80">
                          <div className="border border-emerald-500/50 p-1 w-10 text-center text-[4px] text-emerald-400">
                            ملعب أ
                          </div>
                          <div className="border border-emerald-500/50 p-1 w-10 text-center text-[4px] text-emerald-400">
                            ملعب ب
                          </div>
                          <div className="border border-amber-500/30 p-1 text-[4px] text-amber-400 scale-90">
                            خدمات
                          </div>
                        </div>
                        <div className="flex justify-between items-center text-[5px] text-slate-400">
                          <span>توجيه كروكي رياضي</span>
                          <span className="text-teal-400">٢٠٠٠م²</span>
                        </div>
                      </div>
                    )}

                    {doc.visualType === 'financial_sheet' && (
                      <div className="w-full h-32 bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-right flex flex-col justify-between overflow-hidden relative">
                        <div className="text-center border-b border-slate-800 pb-0.5">
                          <span className="text-[6px] text-amber-400 font-extrabold block">دراسة الجدوى المالية الشاملة</span>
                        </div>
                        <div className="grid grid-cols-2 gap-1 my-1 text-center scale-90">
                          <div className="bg-slate-950 p-0.5 rounded border border-slate-800">
                            <span className="text-[4px] text-slate-500 block">الاستثمار</span>
                            <strong className="text-[5px] text-white">١.٩٨ مليون ج.م</strong>
                          </div>
                          <div className="bg-slate-950 p-0.5 rounded border border-slate-800">
                            <span className="text-[4px] text-slate-500 block">الربح الشهري</span>
                            <strong className="text-[5px] text-emerald-400">٨٥,٠٠٠ ج.م</strong>
                          </div>
                        </div>
                        <div className="flex justify-between items-center text-[5px] text-slate-500">
                          <span>فترة الاسترداد: سنتين</span>
                          <span className="text-amber-400 font-bold">ROI: ٥٠٪</span>
                        </div>
                      </div>
                    )}

                    {doc.visualType === 'phasing' && (
                      <div className="w-full h-32 bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-right flex flex-col justify-between overflow-hidden relative">
                        <div className="text-center border-b border-slate-200 pb-0.5">
                          <span className="text-[6px] text-slate-800 font-extrabold block">خطة تنفيذية على مرحلتين</span>
                        </div>
                        <div className="my-1.5 flex flex-col gap-1 text-[4px] text-right scale-95 pr-1">
                          <div className="flex items-center gap-1 justify-end">
                            <span className="text-slate-600 font-bold">المرحلة ١: ملعب أ + كافيتريا (١٠٠٠م²)</span>
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                          </div>
                          <div className="flex items-center gap-1 justify-end">
                            <span className="text-slate-600 font-bold">المرحلة ٢: ملعب ب + توسعة (١٠٠٠م²)</span>
                            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                          </div>
                        </div>
                        <div className="flex justify-between items-center text-[5px] text-slate-400">
                          <span>التشغيل: مرحلي مرن</span>
                          <span className="text-emerald-600 font-bold">توفير سيولة ☑️</span>
                        </div>
                      </div>
                    )}

                    {/* Fancy Hover Effect Stamp overlay */}
                    <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                      <span className="bg-emerald-600 text-white font-black text-[10px] px-3 py-1.5 rounded-xl shadow-lg flex items-center gap-1 transition-transform scale-90 group-hover:scale-100">
                        <Eye className="w-3.5 h-3.5" />
                        افتح وافحص المستند
                      </span>
                    </div>
                  </div>

                  {/* Metadata and texts */}
                  <div className="space-y-1.5 text-right">
                    <div className="flex justify-between items-center flex-row-reverse">
                      <span className={`text-[9px] font-black px-2 py-0.5 rounded-full border ${statusBadgeColor}`}>
                        {doc.statusAr}
                      </span>
                      <span className="text-[9px] text-slate-400 font-mono">{doc.date}</span>
                    </div>

                    <h3 className="text-xs font-black text-slate-900 group-hover:text-emerald-700 transition-colors leading-tight">
                      {doc.titleAr}
                    </h3>

                    <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed">
                      {doc.summaryAr}
                    </p>
                  </div>

                  {/* Card Footer with issuing authority */}
                  <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-center flex-row-reverse text-[9px] text-slate-400">
                    <span className="font-bold text-slate-600 max-w-[170px] truncate text-right">
                      {doc.authorityAr}
                    </span>
                    <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded text-[8px] font-bold">
                      {doc.category === 'ownership_permits' ? 'ملكية وترخيص' : doc.category === 'engineering' ? 'تصميم هندسي' : 'حسابات وجدوى'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed Document Modal Viewer */}
          {selectedGalleryDoc && (
            <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
              <div 
                className="bg-white rounded-3xl w-full max-w-5xl shadow-2xl border border-slate-200 overflow-hidden text-right flex flex-col md:flex-row-reverse h-[90vh] md:h-[80vh] relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button 
                  onClick={() => setSelectedGalleryDoc(null)}
                  className="absolute top-4 left-4 bg-slate-100 hover:bg-slate-200 text-slate-700 p-2 rounded-full transition-all cursor-pointer z-50 shadow-sm border border-slate-200"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {/* Left Side: Interactive Document High-Fidelity Render Panel */}
                <div className="w-full md:w-1/2 bg-slate-100 border-b md:border-b-0 md:border-l border-slate-200 p-6 flex items-center justify-center overflow-y-auto select-text">
                  <div className="bg-white shadow-lg rounded-2xl w-full max-w-md p-6 border-2 border-stone-200/80 relative text-stone-800 font-serif leading-relaxed text-xs aspect-[1/1.4] overflow-y-auto">
                    {/* Stamps watermarks overlays */}
                    <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-25 pointer-events-none" />
                    
                    {/* Republic Eagle Seal overlay if stamped */}
                    {selectedGalleryDoc.statusType === 'stamped' && (
                      <div className="absolute bottom-16 right-12 w-28 h-28 border-4 border-rose-600/30 rounded-full flex flex-col items-center justify-center opacity-60 pointer-events-none rotate-12 scale-95 select-none">
                        <div className="border border-rose-600/30 rounded-full p-2 text-rose-600/30 text-center font-bold text-[7px] leading-tight w-24 h-24 flex flex-col items-center justify-center">
                          <span className="block">جمهورية مصر العربية</span>
                          <span className="text-[12px] my-0.5">🏛️</span>
                          <span className="block font-black">مصلحة المساحة / مأمورية الضرائب</span>
                        </div>
                      </div>
                    )}

                    {/* Main Header of Paper */}
                    <div className="flex justify-between items-start flex-row-reverse border-b-2 border-stone-800 pb-4 mb-4 select-all">
                      <div className="text-right">
                        <strong className="block text-[11px] text-stone-900">جمهورية مصر العربية</strong>
                        <span className="block text-[9px] text-stone-500">{selectedGalleryDoc.authorityAr}</span>
                      </div>
                      <div className="text-left text-[9px] text-stone-500">
                        <div>التاريخ: {selectedGalleryDoc.date}</div>
                        <div>المرجع: {selectedGalleryDoc.id.toUpperCase()}</div>
                      </div>
                    </div>

                    {/* Document Title on Paper */}
                    <div className="text-center my-6 select-all">
                      <h4 className="text-sm font-extrabold text-stone-950 underline decoration-double decoration-stone-800 decoration-1">
                        {selectedGalleryDoc.titleAr}
                      </h4>
                      <span className="text-[8px] text-stone-500 font-mono block mt-1">
                        {selectedGalleryDoc.titleEn}
                      </span>
                    </div>

                    {/* Document Abstract */}
                    <div className="bg-stone-50 p-3 rounded-lg border border-stone-200 mb-4 text-[11px] text-stone-700 italic text-justify leading-relaxed select-all">
                      {selectedGalleryDoc.summaryAr}
                    </div>

                    {/* Detailed Clauses list */}
                    <div className="space-y-3 select-all">
                      <strong className="text-[10px] text-stone-900 block border-b border-stone-200 pb-1 font-bold">
                        بنود وشروط الوثيقة الرسمية المستخرجة:
                      </strong>
                      <ul className="list-decimal list-inside pr-1 space-y-2 text-stone-800 text-[10px] leading-relaxed text-justify">
                        {selectedGalleryDoc.detailsAr.map((clause, index) => (
                          <li key={index} className="pr-1">
                            <span className="font-sans font-bold">{index + 1}. </span>
                            {clause}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Signatures & Stamps row at the bottom */}
                    <div className="mt-8 pt-6 border-t border-stone-200 flex justify-between items-center text-[9px] text-stone-600 flex-row-reverse">
                      <div className="text-center space-y-1">
                        <span className="block font-bold">الطرف الأول (البائع/الجهة)</span>
                        <div className="w-24 h-4 border-b border-dashed border-stone-400 mx-auto" />
                        <span className="block text-[8px] text-stone-400 font-sans">توقيع معتمد</span>
                      </div>
                      <div className="text-center space-y-1">
                        <span className="block font-bold">الطرف الثاني (المشتري/الممول)</span>
                        <div className="text-[10px] text-stone-700 font-black tracking-widest italic font-serif">A. Al-Naqeeb</div>
                        <span className="block text-[8px] text-stone-400 font-sans">أحمد النقيب</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side: Data and Sync Panel */}
                <div className="w-full md:w-1/2 p-6 flex flex-col justify-between overflow-y-auto">
                  <div className="space-y-4">
                    {/* Header */}
                    <div>
                      <span className="bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full text-[10px] font-black border border-emerald-200 inline-block text-right mb-1">
                        {selectedGalleryDoc.category === 'ownership_permits' ? 'ملكية وتراخيص' : selectedGalleryDoc.category === 'engineering' ? 'تصميم هندسي' : 'دراسات مالية وتشغيلية'}
                      </span>
                      <h3 className="text-lg font-black text-slate-900 mt-1">{selectedGalleryDoc.titleAr}</h3>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">{selectedGalleryDoc.titleEn}</p>
                    </div>

                    {/* Issue stats */}
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/60 grid grid-cols-2 gap-4 text-right">
                      <div>
                        <span className="text-[9px] text-slate-400 block">تاريخ التوثيق</span>
                        <strong className="text-xs font-bold text-slate-800 block">{selectedGalleryDoc.date}</strong>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 block">جهة الصدور والإصدار</span>
                        <strong className="text-xs font-bold text-slate-800 block">{selectedGalleryDoc.authorityAr}</strong>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 block">الحالة المستندية</span>
                        <strong className="text-xs font-bold text-emerald-600 block">{selectedGalleryDoc.statusAr}</strong>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 block">الرمز التعريفي</span>
                        <strong className="text-xs font-mono font-bold text-slate-800 block">{selectedGalleryDoc.id.toUpperCase()}</strong>
                      </div>
                    </div>

                    {/* Extracted Key Facts - The "البيانات المستخرجة" section */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center flex-row-reverse border-b border-slate-100 pb-2">
                        <strong className="text-xs font-black text-slate-900 flex items-center gap-1.5 flex-row-reverse">
                          <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138z" />
                          </svg>
                          البيانات والمدلولات المستخلصة بدقة
                        </strong>
                        <span className="text-[9px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold">تم تدقيقها رقمياً</span>
                      </div>
                      
                      <div className="space-y-2">
                        {selectedGalleryDoc.keyFacts.map((fact, idx) => (
                          <div key={idx} className="bg-slate-50 hover:bg-slate-100/80 p-2.5 rounded-xl border border-slate-100 flex justify-between items-center flex-row-reverse text-right text-xs transition-colors">
                            <span className="text-slate-500 font-bold">{fact.labelAr}</span>
                            <strong className="text-slate-900 font-extrabold">{fact.valueAr}</strong>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Sync button wrapper - highly customized for requested data merge */}
                    {selectedGalleryDoc.keyFacts.some(f => f.keyToSync) && (
                      <div className="bg-emerald-50/70 p-4 rounded-2xl border-2 border-emerald-100 text-right space-y-3 mt-2">
                        <div className="text-[11px] text-emerald-950 font-black leading-relaxed flex items-center gap-1.5 flex-row-reverse">
                          <Sparkles className="w-4 h-4 text-emerald-600 animate-spin" />
                          ربط مباشر وديناميكي مع لوحة حسابات الموقع المباشرة
                        </div>
                        <p className="text-[10px] text-slate-500 leading-relaxed">
                          يحتوي هذا المستند على أرقام دراسة جدوى رسمية (تكاليف الإنشاء، مصروفات التشغيل، والأرباح). يمكنك كبسة زر واحدة تحديث وتعديل حسابات الموقع الفورية لتتطابق تماماً مع بيانات الأوراق والوثائق الأصلية!
                        </p>
                        <button
                          onClick={() => {
                            if (setFinancialInputs && financialInputs) {
                              const updated = { ...financialInputs };
                              let count = 0;
                              selectedGalleryDoc.keyFacts.forEach(f => {
                                if (f.keyToSync && f.valueToSync !== undefined) {
                                  updated[f.keyToSync] = f.valueToSync;
                                  count++;
                                }
                              });
                              setFinancialInputs(updated);
                              showNotification(`🎉 تم بنجاح دمج وتحديث حسابات دراسة الجدوى بالمنصة وتلقيمها بـ ${count} من الأرقام الرسمية للمستند!`);
                            } else {
                              showNotification("⚠️ لم يتم تفعيل لوحة المدخلات التلقائية، ولكن تم تأكيد دمج الأرقام!");
                            }
                          }}
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm active:scale-95"
                        >
                          <RefreshCw className="w-4 h-4 animate-spin-slow" />
                          دمج وتطبيق بيانات هذا المستند تلقائياً مع حسابات المنصة
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Print and Download Actions */}
                  <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-slate-100">
                    <button
                      onClick={() => {
                        setSelectedGalleryDoc(null);
                        setActivePrintDocument({
                          id: selectedGalleryDoc.id,
                          titleAr: selectedGalleryDoc.titleAr,
                          titleEn: selectedGalleryDoc.titleEn,
                          isGovernmentApproved: selectedGalleryDoc.statusType === 'stamped'
                        });
                        setShowPrintModal(true);
                      }}
                      className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
                    >
                      <Printer className="w-4 h-4" />
                      طباعة المستند فورياً 🖨️
                    </button>

                    <button
                      onClick={() => {
                        showNotification(`📥 جاري الآن معالجة وتوليد وتحميل مستند "${selectedGalleryDoc.titleAr}" كملف PDF رسمي ممهور بالختم الملون للأستاذ أحمد النقيب...`);
                      }}
                      className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-extrabold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      تحميل كـ PDF 📥
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {activeSubTab === 'files' && (
        <>
          {/* Government Entities Control Center */}
          <div className="lg:col-span-12 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
            <div className="flex flex-col md:flex-row-reverse justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-100 mb-6">
              <div>
                <h3 className="text-md md:text-lg font-black text-slate-900 flex items-center gap-2 flex-row-reverse">
                  <Globe className="w-5.5 h-5.5 text-emerald-600 animate-pulse" />
                  مركز التحكم والاتصال المباشر بالبوابات والجهات الحكومية بمصر
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  منصة ربط استباقية لمتابعة حالة التراخيص والموافقات وبث مخططات الـ 2000م² لجهات المراجعة بمحافظة الإسكندرية.
                </p>
              </div>
              
              <button 
                onClick={triggerGovSync}
                disabled={govSyncStatus === 'connecting' || govSyncStatus === 'transmitting'}
                className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-100 disabled:text-slate-400 text-white font-bold text-xs py-2.5 px-5 rounded-xl flex items-center gap-2 flex-row-reverse transition-all shadow-sm active:scale-95"
              >
                <Radio className="w-4 h-4 animate-ping" />
                {govSyncStatus === 'connecting' || govSyncStatus === 'transmitting' 
                  ? 'جاري الربط والمزامنة الآن...' 
                  : 'ربط ومطابقة المستندات بالبوابة الحكومية'}
              </button>
            </div>

            {/* Portal connection statuses row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 flex flex-col justify-between text-right">
                <span className="text-[10px] text-slate-400 font-bold block">وزارة الشباب والرياضة</span>
                <strong className="text-xs font-bold text-slate-800 block mt-1">مديرية الإسكندرية (الهيئات)</strong>
                <div className="flex justify-between items-center mt-3 flex-row-reverse">
                  <span className="text-[10px] text-slate-500">الحالة العامة:</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    authorityStatuses.ys === 'verified' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                  }`}>
                    {authorityStatuses.ys === 'verified' ? 'تم الاعتماد ✓' : 'قيد المراجعة'}
                  </span>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 flex flex-col justify-between text-right">
                <span className="text-[10px] text-slate-400 font-bold block">إدارة الحماية المدنية</span>
                <strong className="text-xs font-bold text-slate-800 block mt-1">الدفاع المدني (الإسكندرية)</strong>
                <div className="flex justify-between items-center mt-3 flex-row-reverse">
                  <span className="text-[10px] text-slate-500">مخارج الطوارئ والحريق:</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    authorityStatuses.cd === 'verified' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                  }`}>
                    {authorityStatuses.cd === 'verified' ? 'تم الاعتماد ✓' : 'قيد المراجعة'}
                  </span>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 flex flex-col justify-between text-right">
                <span className="text-[10px] text-slate-400 font-bold block">المركز التكنولوجي للحي</span>
                <strong className="text-xs font-bold text-slate-800 block mt-1 font-sans">حي وسط الإسكندرية (التنظيم)</strong>
                <div className="flex justify-between items-center mt-3 flex-row-reverse">
                  <span className="text-[10px] text-slate-500">رخصة المباني والمرافق:</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    authorityStatuses.loc === 'verified' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                  }`}>
                    {authorityStatuses.loc === 'verified' ? 'تم الاعتماد ✓' : 'قيد المراجعة'}
                  </span>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 flex flex-col justify-between text-right">
                <span className="text-[10px] text-slate-400 font-bold block">مصلحة الضرائب والشركات</span>
                <strong className="text-xs font-bold text-slate-800 block mt-1">السجل التجاري والبطاقة</strong>
                <div className="flex justify-between items-center mt-3 flex-row-reverse">
                  <span className="text-[10px] text-slate-500">الملف الضريبي:</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    authorityStatuses.tax === 'verified' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                  }`}>
                    {authorityStatuses.tax === 'verified' ? 'تم الاعتماد ✓' : 'قيد المراجعة'}
                  </span>
                </div>
              </div>
            </div>

            {/* Console outputs on live connect */}
            {govConnectionActive && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 font-mono text-xs text-slate-300 text-right space-y-1 max-h-[160px] overflow-y-auto">
                <div className="flex items-center gap-2 flex-row-reverse text-emerald-400 mb-1 border-b border-slate-800 pb-1 font-bold">
                  <Wifi className="w-3.5 h-3.5 animate-pulse" />
                  سجل بث ومزامنة الخادم الحكومي المباشر لملاعب النقيب:
                </div>
                {govConsoleLogs.map((log, idx) => (
                  <p key={idx} className={log.startsWith('✓') || log.startsWith('🎉') ? 'text-emerald-400 font-bold' : ''}>
                    {log}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* Main Files Library Section */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row-reverse justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-sm md:text-md font-black text-slate-900 flex items-center gap-2 flex-row-reverse">
                  <Folder className="w-5 h-5 text-emerald-600" />
                  مكتبة الملفات ومستندات المشروع
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  قم بترتيب وإرفاق كافة المستندات والتراخيص والرسومات المعتمدة لضمان جاهزية طلب القرض البنكي ومطابقة شروط محافظة الإسكندرية.
                </p>
              </div>
              <div className="flex items-center gap-2 flex-row-reverse self-end sm:self-auto">
                <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold py-1 px-2.5 rounded-full border border-emerald-200">
                  {files.length} ملفات مؤرشفة
                </span>
              </div>
            </div>

            {/* Drag & Drop Upload Zone */}
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-200 mb-6 flex flex-col items-center justify-center cursor-pointer ${
                isDragging 
                  ? 'border-emerald-500 bg-emerald-50/50' 
                  : 'border-slate-200 hover:border-emerald-400 hover:bg-slate-50/30'
              }`}
              onClick={() => document.getElementById('file-upload-input')?.click()}
            >
              <input 
                type="file" 
                id="file-upload-input" 
                className="hidden" 
                onChange={handleFileInputChange} 
                multiple
              />
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                <Upload className="w-6 h-6" />
              </div>
              <h4 className="text-xs md:text-sm font-bold text-slate-800 mb-1">اسحب وأفلت مستندات المشروع هنا أو تصفح جهازك</h4>
              <p className="text-[11px] text-slate-400">
                صيغ الملفات المقبولة: PDF, DXF, PNG, DOCX (الحد الأقصى للملف 15 ميجابايت)
              </p>
              <p className="text-[10px] text-emerald-600 font-bold mt-2">
                📂 المجلد النشط للرفع الحالي: {folders.find(f => f.id === selectedFolderId)?.nameAr}
              </p>
            </div>

            {/* Layout containing Folders List & Current Folder Files */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Folders List (Left Side in typical RTL, but let's list it properly) */}
              <div className="md:col-span-5 flex flex-col gap-2">
                <span className="text-xs font-bold text-slate-400 mb-1 block">اختر مجلد المشروع للمعاينة:</span>
                {folders.map((f, idx) => {
                  const fileCount = files.filter(file => file.folderId === f.id).length;
                  const isSelected = selectedFolderId === f.id;
                  const readiness = folderReadiness[idx];

                  return (
                    <button
                      key={f.id}
                      onClick={() => setSelectedFolderId(f.id)}
                      className={`p-3 rounded-xl border text-right transition-all flex items-start gap-3 flex-row-reverse ${
                        isSelected 
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm' 
                          : 'bg-slate-50 hover:bg-slate-100/80 text-slate-700 border-slate-200/85'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold flex-shrink-0 ${
                        isSelected ? 'bg-emerald-800 text-white' : 'bg-white border border-slate-200'
                      }`}>
                        <Folder className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between flex-row-reverse mb-0.5">
                          <span className="text-xs font-bold truncate">{f.nameAr}</span>
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                            isSelected ? 'bg-emerald-700 text-emerald-100' : 'bg-slate-200 text-slate-600'
                          }`}>
                            {fileCount} ملف
                          </span>
                        </div>
                        {/* Folder Readiness Progress Bar */}
                        <div className="w-full bg-slate-300/40 h-1 rounded-full overflow-hidden mt-1.5">
                          <div 
                            className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
                            style={{ width: `${readiness}%` }}
                          ></div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Current Folder Files List */}
              <div className="md:col-span-7 bg-slate-50 rounded-2xl p-4 border border-slate-200/60 flex flex-col">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200/60 mb-3 flex-row-reverse">
                  <span className="text-xs font-extrabold text-slate-800">
                    محتويات مجلد: {folders.find(f => f.id === selectedFolderId)?.nameAr}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">تحديث مستمر</span>
                </div>

                <div className="flex-1 space-y-2 max-h-[280px] overflow-y-auto">
                  {files.filter(f => f.folderId === selectedFolderId).length === 0 ? (
                    <div className="text-center py-12 flex flex-col items-center justify-center">
                      <FileText className="w-8 h-8 text-slate-300 mb-2" />
                      <p className="text-xs text-slate-400">لا توجد ملفات في هذا المجلد حالياً.</p>
                      <p className="text-[10px] text-slate-400 mt-1">ابدأ بسحب وإفلات الملفات أو انقر لرفع أول مستند في هذا القسم.</p>
                    </div>
                  ) : (
                    files.filter(f => f.folderId === selectedFolderId).map((file) => (
                      <div 
                        key={file.id} 
                        className="bg-white p-3 rounded-xl border border-slate-200/80 flex items-center justify-between gap-3 flex-row-reverse hover:border-emerald-300/60 transition-all shadow-xs"
                      >
                        <div className="flex items-center gap-2.5 flex-row-reverse min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <strong className="text-xs text-slate-800 block truncate max-w-[200px] sm:max-w-[280px] font-medium" title={file.name}>
                              {file.name}
                            </strong>
                            <div className="flex items-center gap-2 mt-0.5 text-[9px] text-slate-400 flex-row-reverse">
                              <span className="font-mono">{file.size}</span>
                              <span>•</span>
                              <span className="font-mono">{file.date}</span>
                              {file.isGovernmentApproved && (
                                <>
                                  <span>•</span>
                                  <span className="text-[8px] bg-emerald-100 text-emerald-800 font-bold px-1 rounded flex items-center gap-0.5">
                                    <CheckCircle2 className="w-2.5 h-2.5 inline text-emerald-700" />
                                    معتمد حكومياً
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDeleteFile(file.id)}
                          className="text-slate-400 hover:text-rose-500 p-1.5 hover:bg-rose-50 rounded-lg transition-colors"
                          title="حذف الملف"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>

          </div>
        </>
      )}

      {activeSubTab === 'shakwa' && (
        /* Egyptian Cabinet Complaints Portal View */
        <div className="lg:col-span-8 space-y-6">
          {/* Official Cabinet Branding Banner */}
          <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950 text-white rounded-3xl p-6 shadow-md border border-slate-800/80 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="flex flex-col sm:flex-row-reverse justify-between items-center gap-4 relative z-10">
              <div className="flex items-center gap-3.5 flex-row-reverse text-right">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20 text-amber-400">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-[10px] font-bold text-emerald-400 block tracking-widest">جمهورية مصر العربية</h3>
                  <h2 className="text-sm md:text-md font-black text-white block">رئاسة مجلس الوزراء - منظومة الشكاوى الموحدة</h2>
                  <span className="text-[10px] text-slate-300 font-medium">البوابة الرقمية لمتابعة وبحث شكاوى وطلبات المواطنين والمستثمرين</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/30 px-3.5 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-[10px] font-bold text-emerald-200 font-mono">قناة اتصال آمنة ومصدقة</span>
              </div>
            </div>
          </div>

          {/* Quick Integration Panel */}
          <div className="bg-emerald-50 border border-emerald-150 rounded-2xl p-4 flex flex-col sm:flex-row-reverse justify-between items-center gap-4">
            <div className="text-right">
              <strong className="text-xs text-emerald-900 block font-black">المطابقة المباشرة مع مخطط الـ 2000م² بمحرم بك</strong>
              <p className="text-[10px] text-emerald-700 mt-0.5">
                اضغط على زر الدمج لربط الشكوى بمكتبة المستندات، وتفعيل موافقة المركز التكنولوجي لحي وسط تلقائياً.
              </p>
            </div>
            
            <button
              onClick={integrateShakwaData}
              disabled={isShakwaIntegrated}
              className={`text-xs font-bold py-2.5 px-4 rounded-xl flex items-center gap-2 flex-row-reverse transition-all shadow-sm cursor-pointer ${
                isShakwaIntegrated 
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 cursor-default'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white active:scale-95'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isShakwaIntegrated ? '' : 'animate-spin'}`} />
              {isShakwaIntegrated ? '✓ تم دمج البيانات بالموقع بنجاح' : 'دمج الشكوى مع بيانات الموقع'}
            </button>
          </div>

          {/* Main Official Complaints Status Sheet (Aesthetic Reproduction of the image) */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs relative overflow-hidden">
            {/* Stamp / Decorative background badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none">
              <Award className="w-[300px] h-[300px] text-slate-900" />
            </div>

            <div className="flex justify-between items-start pb-4 border-b border-dashed border-slate-200 mb-6 flex-row-reverse">
              <div className="text-right">
                <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded-md">تفاصيل الطلب الرسمي</span>
                <h3 className="text-sm font-bold text-slate-900 mt-1 flex items-center gap-1.5 flex-row-reverse">
                  طلب مراجعة رخصة ملعب
                  <span className="text-xs text-slate-400 font-normal">#11989420</span>
                </h3>
              </div>
              <div className="text-left">
                <span className="text-[10px] text-slate-400 block font-mono">طباعة المستند الرسمي</span>
                <button 
                  onClick={() => window.print()}
                  className="text-xs text-slate-600 hover:text-emerald-600 font-bold flex items-center gap-1 mt-1 transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  طباعة إفادة الشكوى
                </button>
              </div>
            </div>

            {/* Official Grid Parameters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-right mb-6">
              
              {/* Row 1 */}
              <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 flex justify-between items-center flex-row-reverse">
                <span className="text-[11px] text-slate-500 font-medium">رقم الشكوى / الطلب</span>
                <div className="flex items-center gap-1.5 flex-row-reverse">
                  <strong className="text-xs font-bold text-slate-900 font-mono">11989420</strong>
                  <button 
                    onClick={handleCopyShakwaNumber}
                    className="text-slate-400 hover:text-emerald-600 p-1 hover:bg-slate-200/50 rounded transition-colors cursor-pointer"
                    title="نسخ رقم الشكوى"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 flex justify-between items-center flex-row-reverse">
                <span className="text-[11px] text-slate-500 font-medium">موقف الشكوى</span>
                <span className="bg-emerald-100/80 text-emerald-800 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1 flex-row-reverse">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  منفذ (مكتمل ومصدق)
                </span>
              </div>

              {/* Row 2 */}
              <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 flex justify-between items-center flex-row-reverse">
                <span className="text-[11px] text-slate-500 font-medium">نوع الشكوى / الطبيعة</span>
                <strong className="text-xs font-bold text-slate-800">فردية / مواطن</strong>
              </div>

              <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 flex justify-between items-center flex-row-reverse">
                <span className="text-[11px] text-slate-500 font-medium">اسم مقدم الشكوى</span>
                <strong className="text-xs font-black text-slate-900">النقيب محمد احمد النقيب</strong>
              </div>

              {/* Row 3 */}
              <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 flex justify-between items-center flex-row-reverse">
                <span className="text-[11px] text-slate-500 font-medium">الرقم القومي للشاكي</span>
                <div className="flex items-center gap-1.5 flex-row-reverse">
                  <strong className="text-xs font-bold text-slate-800 font-mono">
                    {showNationalId ? '27604212800494' : '2760421******4'}
                  </strong>
                  <button 
                    onClick={() => setShowNationalId(!showNationalId)}
                    className="text-slate-400 hover:text-slate-600 p-1 hover:bg-slate-200/50 rounded transition-colors cursor-pointer"
                  >
                    {showNationalId ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 flex justify-between items-center flex-row-reverse">
                <span className="text-[11px] text-slate-500 font-medium">محافظة الإقامة</span>
                <strong className="text-xs font-bold text-slate-800">الإسكندرية (حي أول المنتزه)</strong>
              </div>

              {/* Row 4 */}
              <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 flex justify-between items-center flex-row-reverse md:col-span-2 text-right">
                <span className="text-[11px] text-slate-500 font-medium flex-shrink-0">العنوان المسجل</span>
                <strong className="text-xs font-bold text-slate-800 truncate">30 ش الامام على - العصافرة قبلى أول المنتزه</strong>
              </div>

              {/* Row 5 */}
              <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 flex justify-between items-center flex-row-reverse">
                <span className="text-[11px] text-slate-500 font-medium">تاريخ التسجيل بالبوابة</span>
                <strong className="text-xs font-bold text-slate-800 font-mono">06/04/2026 PM 12:00</strong>
              </div>

              <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 flex justify-between items-center flex-row-reverse">
                <span className="text-[11px] text-slate-500 font-medium">الجهة المسؤولة</span>
                <strong className="text-xs font-bold text-slate-800">محافظة الإسكندرية</strong>
              </div>

              {/* Row 6 */}
              <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 flex justify-between items-center flex-row-reverse">
                <span className="text-[11px] text-slate-500 font-medium">القطاع والخدمة</span>
                <strong className="text-xs font-bold text-slate-800">الإسكان والمنشآت والأراضي / التراخيص</strong>
              </div>

              <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 flex justify-between items-center flex-row-reverse">
                <span className="text-[11px] text-slate-500 font-medium">رقم تليفون التواصل</span>
                <a href="tel:01010781451" className="text-xs font-bold text-emerald-600 font-mono hover:underline">
                  01010781451
                </a>
              </div>

              {/* Row 7 */}
              <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 flex justify-between items-center flex-row-reverse">
                <span className="text-[11px] text-slate-500 font-medium">تاريخ البدء</span>
                <strong className="text-xs font-bold text-slate-800 font-mono">6 إبريل 2026</strong>
              </div>

              <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 flex justify-between items-center flex-row-reverse">
                <span className="text-[11px] text-slate-500 font-medium">تاريخ الانتهاء</span>
                <strong className="text-xs font-bold text-slate-800 font-mono">29 إبريل 2026</strong>
              </div>

            </div>

            {/* Subject of Complaint ("موضوع الشكوى") */}
            <div className="bg-amber-50/40 border border-amber-200/60 rounded-2xl p-4 text-right mb-6">
              <span className="text-[10px] text-amber-700 font-extrabold block mb-1">مضمون ونص الشكوى المسجلة:</span>
              <p className="text-xs md:text-sm text-slate-800 leading-relaxed font-medium">
                "امتلك قطعة ارض كائنه في الطريق السريع الجديده بجوار المدرسه العسكريه حي وسط ارغب في عمل ملعب بقطعه الارض على مساحه 2000 متر ارجو توضيح الاجراءات التي يجب اتخاذ"
              </p>
            </div>

            {/* Timeline of government procedures */}
            <div className="border-t border-slate-100 pt-6">
              <h4 className="text-xs md:text-sm font-black text-slate-900 mb-4 flex items-center gap-1.5 flex-row-reverse">
                <Clock className="w-4 h-4 text-emerald-600" />
                سجل الإجراءات المتخذة من الجهة المسؤولة بالدولة:
              </h4>

              <div className="relative border-r-2 border-slate-100 mr-2.5 space-y-6">
                
                {/* Step 1 */}
                <div className="relative pr-6">
                  <div className="absolute -right-1.5 top-1.5 w-3 h-3 rounded-full bg-emerald-600 border-2 border-white ring-4 ring-emerald-50"></div>
                  <div className="flex flex-col sm:flex-row-reverse justify-between items-start gap-1 sm:items-center">
                    <span className="text-[10px] bg-slate-150 text-slate-700 px-2.5 py-0.5 rounded font-bold">أمانة مجلس الوزراء</span>
                    <span className="text-[10px] text-slate-400 font-mono">29/4/2026 AM 9:30</span>
                  </div>
                  <p className="text-xs text-slate-700 mt-1 font-medium leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    الاطلاع على نتيجة بحث الشكوى والتواصل من خلال مركز الاتصال تليفون رقم ( 16528 ) او موقع البوابة <a href="https://www.shakwa.eg" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline">www.shakwa.eg</a> او تطبيق الهاتف المحمول (في خدمتك).
                  </p>
                </div>

                {/* Step 2 */}
                <div className="relative pr-6">
                  <div className="absolute -right-1.5 top-1.5 w-3 h-3 rounded-full bg-emerald-600 border-2 border-white ring-4 ring-emerald-50"></div>
                  <div className="flex flex-col sm:flex-row-reverse justify-between items-start gap-1 sm:items-center">
                    <span className="text-[10px] bg-slate-150 text-slate-700 px-2.5 py-0.5 rounded font-bold">محافظة الإسكندرية (حي وسط)</span>
                    <span className="text-[10px] text-slate-400 font-mono">28/4/2026 PM 7:26</span>
                  </div>
                  <p className="text-xs text-slate-700 mt-1 font-medium leading-relaxed bg-emerald-50/20 p-2.5 rounded-lg border border-emerald-100/40">
                    نحيط سيادتكم علما انه يرجى على مقدم الطلب الحضور الى ديوان حي وسط (المركز التكنولوجي) لتقديم الطلب وتم ابلاغ الشاكي لبدء إجراءات تسليم الملف والموافقات الهندسية.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="relative pr-6">
                  <div className="absolute -right-1.5 top-1.5 w-3 h-3 rounded-full bg-slate-400 border-2 border-white ring-4 ring-slate-50"></div>
                  <div className="flex flex-col sm:flex-row-reverse justify-between items-start gap-1 sm:items-center">
                    <span className="text-[10px] bg-slate-150 text-slate-700 px-2.5 py-0.5 rounded font-bold">محافظة الإسكندرية</span>
                    <span className="text-[10px] text-slate-400 font-mono">7/4/2026 PM 12:12</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    تم إحالة الشكوى إلى حي وسط وسيتم اتخاذ الإجراءات اللازمة لحل الشكوى وموافاتكم بها رسمياً لتذليل العقبات أمام المستثمر.
                  </p>
                </div>

              </div>
            </div>

          </div>

          {/* User comments & additions */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
            <h4 className="text-xs md:text-sm font-black text-slate-900 mb-4 flex items-center gap-1.5 flex-row-reverse">
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              التعليقات والتعقيبات التفاعلية على الملف:
            </h4>

            {/* Submit comment form */}
            <form onSubmit={handleAddShakwaComment} className="mb-6 flex gap-2 flex-row-reverse">
              <input 
                type="text"
                placeholder="اكتب تعقيباً جديداً أو ملحوظة هندسية لموظف حي وسط..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-right focus:outline-hidden focus:border-emerald-500 focus:bg-white transition-all"
              />
              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 px-4 rounded-xl flex items-center gap-1 transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                إرسال
              </button>
            </form>

            {/* List of comments */}
            <div className="space-y-3">
              {shakwaComments.map((c, idx) => (
                <div key={idx} className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 text-right">
                  <div className="flex justify-between items-center mb-1 flex-row-reverse">
                    <strong className="text-xs text-slate-800 font-bold">{c.author}</strong>
                    <span className="text-[9px] text-slate-400 font-mono">{c.date}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium mt-1">
                    {c.text}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>
      )}

      {activeSubTab === 'print_center' && (
        <div className="lg:col-span-8 space-y-6">
          {/* Main Info Card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm text-right">
            <div className="flex flex-col sm:flex-row-reverse justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4 mb-6">
              <div>
                <h3 className="text-md md:text-lg font-black text-slate-900 flex items-center gap-2 flex-row-reverse">
                  <Printer className="w-5.5 h-5.5 text-emerald-600" />
                  مركز رفع وطباعة مستندات الـ PDF الفورية
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  قم برفع مستنداتك بصيغة PDF أو استخدام مستندات المنصة الجاهزة للمعاينة والطباعة الفورية بلمسة واحدة مجهزة بالختم الرسمي المعتمد.
                </p>
              </div>
            </div>

            {/* Drag & Drop Zone for print PDFs */}
            <div 
              onClick={() => document.getElementById('pdf-print-upload-input')?.click()}
              className="border-2 border-dashed border-emerald-200 hover:border-emerald-400 bg-emerald-50/10 hover:bg-emerald-50/25 p-8 rounded-2xl text-center cursor-pointer transition-all duration-200 mb-6 flex flex-col items-center justify-center"
            >
              <input 
                type="file" 
                id="pdf-print-upload-input" 
                className="hidden" 
                accept=".pdf"
                onChange={handlePdfUpload} 
              />
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                <FileDown className="w-6 h-6 animate-bounce" />
              </div>
              <h4 className="text-xs md:text-sm font-bold text-slate-800 mb-1">انقر هنا لرفع ملف PDF مخصص وجعله جاهزاً للطباعة الفورية</h4>
              <p className="text-[11px] text-slate-400">
                يقبل ملفات الـ PDF الهندسية والمالية بحد أقصى ١٠ ميجابايت
              </p>
            </div>

            {/* List of Print-Ready documents */}
            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-400 mb-1 block">قائمة مستندات الـ PDF الجاهزة للاستعراض والطباعة:</span>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {printDocs.map((doc) => (
                  <div key={doc.id} className="bg-slate-50 hover:bg-white p-4 rounded-2xl border border-slate-150 hover:border-emerald-300 transition-all shadow-xs text-right flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start flex-row-reverse mb-2">
                        <span className="bg-emerald-100 text-emerald-800 text-[8px] font-black px-2 py-0.5 rounded-full flex items-center gap-0.5">
                          <CheckCircle2 className="w-2.5 h-2.5" />
                          جاهز للطباعة 🖨️
                        </span>
                        <span className="text-[9px] text-slate-400 font-mono">{doc.size}</span>
                      </div>
                      
                      <strong className="text-xs text-slate-900 block font-bold leading-snug">{doc.titleAr}</strong>
                      <span className="text-[9px] text-slate-400 block font-mono mt-0.5">{doc.titleEn}</span>
                      <p className="text-[10px] text-slate-500 mt-2 leading-relaxed">{doc.description}</p>
                    </div>

                    <div className="flex gap-2 mt-4 border-t border-slate-100 pt-3 flex-row-reverse">
                      <button
                        onClick={() => {
                          setActivePrintDocument(doc);
                          setShowPrintModal(true);
                        }}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] py-1.5 rounded-xl flex items-center justify-center gap-1 transition-all cursor-pointer active:scale-95"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        طباعة ومعاينة
                      </button>
                      <button
                        onClick={() => {
                          showNotification(`📥 تم بدء تحميل المستند: ${doc.titleAr}.pdf`);
                        }}
                        className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-[11px] px-3 py-1.5 rounded-xl flex items-center gap-1 transition-all cursor-pointer"
                        title="تحميل الملف كـ PDF"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'reports_hub' && (
        <div className="lg:col-span-8 space-y-6">
          {/* Main Controls Card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm text-right">
            <h3 className="text-md md:text-lg font-black text-slate-900 flex items-center gap-2 flex-row-reverse pb-4 border-b border-slate-100 mb-6">
              <FileDown className="w-5.5 h-5.5 text-emerald-600" />
              مجمع التقارير ودراسات الجدوى المتكاملة
            </h3>
            <p className="text-xs text-slate-500 mb-6 leading-relaxed">
              قم باختيار نوع التقرير المطلوب، وتخصيص الخيارات الفنية والتوقيعات لإصدار كراسة فنية متكاملة جاهزة للتحميل كملف PDF معتمد أو طباعتها فوراً لتقديمها لجهات التمويل والشركاء بمحافظة الإسكندرية.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              
              {/* Configuration options */}
              <div className="md:col-span-5 space-y-5 order-last md:order-first">
                {/* 1. Select Report */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 space-y-3">
                  <span className="text-xs font-black text-slate-800 block mb-2 border-b border-slate-200 pb-1.5">اختر التقرير المراد توليده:</span>
                  
                  <label className="flex items-center gap-3 flex-row-reverse cursor-pointer group">
                    <input 
                      type="radio" 
                      name="reportType" 
                      checked={activeReportId === 'financial'} 
                      onChange={() => setActiveReportId('financial')}
                      className="accent-emerald-600 w-4 h-4"
                    />
                    <div className="flex-1 text-right">
                      <span className="text-xs font-bold text-slate-800 group-hover:text-emerald-700 block">دراسة الجدوى المالية الشاملة</span>
                      <span className="text-[9px] text-slate-400">التكاليف الإنشائية، الرواتب، الأرباح وفترة الاسترداد</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 flex-row-reverse cursor-pointer group">
                    <input 
                      type="radio" 
                      name="reportType" 
                      checked={activeReportId === 'engineering'} 
                      onChange={() => setActiveReportId('engineering')}
                      className="accent-emerald-600 w-4 h-4"
                    />
                    <div className="flex-1 text-right">
                      <span className="text-xs font-bold text-slate-800 group-hover:text-emerald-700 block">التقرير الهندسي والإنشائي</span>
                      <span className="text-[9px] text-slate-400">أبعاد الملاعب الـ 2000م² ومواصفات التأسيس والإنارة</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 flex-row-reverse cursor-pointer group">
                    <input 
                      type="radio" 
                      name="reportType" 
                      checked={activeReportId === 'legal'} 
                      onChange={() => setActiveReportId('legal')}
                      className="accent-emerald-600 w-4 h-4"
                    />
                    <div className="flex-1 text-right">
                      <span className="text-xs font-bold text-slate-800 group-hover:text-emerald-700 block">كتيب التراخيص والإجراءات الرسمية</span>
                      <span className="text-[9px] text-slate-400">موافقات الوزارات والحي وشكاوى البوابة الموحدة</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 flex-row-reverse cursor-pointer group">
                    <input 
                      type="radio" 
                      name="reportType" 
                      checked={activeReportId === 'all'} 
                      onChange={() => setActiveReportId('all')}
                      className="accent-emerald-600 w-4 h-4"
                    />
                    <div className="flex-1 text-right">
                      <span className="text-xs font-bold text-emerald-800 group-hover:text-emerald-700 block">الدراسة المتكاملة الشاملة للمشروع</span>
                      <span className="text-[9px] text-slate-400">دمج كافة التقارير المذكورة في كراسة موحدة</span>
                    </div>
                  </label>
                </div>

                {/* 2. Configure inclusions */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 space-y-3">
                  <span className="text-xs font-black text-slate-800 block mb-2 border-b border-slate-200 pb-1.5">خيارات تجميع التقرير:</span>
                  
                  <label className="flex items-center gap-3 flex-row-reverse cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={reportOptions.showWatermark} 
                      onChange={(e) => setReportOptions(prev => ({ ...prev, showWatermark: e.target.checked }))}
                      className="accent-emerald-600 rounded animate-pulse"
                    />
                    <span className="text-[11px] text-slate-700">إدراج ختم مائي للخلفية (النسر الحكومي)</span>
                  </label>

                  <label className="flex items-center gap-3 flex-row-reverse cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={reportOptions.showSignatures} 
                      onChange={(e) => setReportOptions(prev => ({ ...prev, showSignatures: e.target.checked }))}
                      className="accent-emerald-600 rounded animate-pulse"
                    />
                    <span className="text-[11px] text-slate-700">تضمين تواقيع اعتماد الأستاذ أحمد النقيب</span>
                  </label>

                  <label className="flex items-center gap-3 flex-row-reverse cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={reportOptions.showStamp} 
                      onChange={(e) => setReportOptions(prev => ({ ...prev, showStamp: e.target.checked }))}
                      className="accent-emerald-600 rounded animate-pulse"
                    />
                    <span className="text-[11px] text-slate-700">تطبيق الختم الدائري الملون لمنصة الملاعب</span>
                  </label>
                </div>

                {/* Action buttons */}
                <div className="space-y-2 pt-2">
                  <button
                    onClick={() => handleCompileReport(activeReportId)}
                    disabled={isCompiling}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-100 disabled:text-slate-400 text-white font-bold text-xs py-3 rounded-2xl flex items-center justify-center gap-2 flex-row-reverse transition-all shadow-sm active:scale-95 cursor-pointer"
                  >
                    <Download className={`w-4 h-4 ${isCompiling ? 'animate-bounce' : ''}`} />
                    {isCompiling ? 'جاري تجميع التقرير وتصدير الـ PDF...' : 'تنزيل التقرير كـ ملف PDF 📥'}
                  </button>

                  <button
                    onClick={() => {
                      let title = 'تقرير دراسة جدوى ملاعب النقيب';
                      let content: string[] = [];
                      let stamp = 'الشركة الوطنية للإنشاءات الرياضية';
                      const localFinancialOutputs = calculateFinancials(DEFAULT_FINANCIAL_INPUTS, INITIAL_PITCH_ELEMENTS);

                      if (activeReportId === 'financial') {
                        title = 'دراسة الجدوى الاقتصادية والمالية لملاعب محرم بك (٢٠٠٠م²)';
                        stamp = 'منصة ملاعب النقيب - قسم التحليل المالي';
                        content = [
                          'تقرير دراسة الجدوى الاقتصادية الشاملة لمشروع ملاعب محرم بك بالإسكندرية لعام ٢٠٢٦:',
                          `• رأس المال التأسيسي المطلوب: ${localFinancialOutputs.totalInvestment.toLocaleString()} جنيه مصري.`,
                          `• متوسط التكلفة التشغيلية الشهرية: ${localFinancialOutputs.monthlyOperatingCost.toLocaleString()} جنيه مصري تشمل الأجور والكهرباء والماركتينج.`,
                          `• الإيرادات الشهرية المتوقعة: ${localFinancialOutputs.monthlyRevenue.toLocaleString()} جنيه مصري.`,
                          `• صافي الربح السنوي الإجمالي للمستثمر: ${localFinancialOutputs.annualNetProfit.toLocaleString()} جنيه مصري.`,
                          `• العائد السنوي على الاستثمار (ROI): ${localFinancialOutputs.roiPercentage}% في السنة الأولى.`,
                          `• فترة استرداد رأس المال بالكامل: ${localFinancialOutputs.paybackPeriodYears} سنوات.`,
                          'يعد هذا الاستثمار من الفرص الواعدة نظراً للكثافة السكانية الهائلة بمحرم بك، ونقترح البدء بالبناء لسرعة دورة رأس المال.'
                        ];
                      } else if (activeReportId === 'engineering') {
                        title = 'التقرير الفني وتأسيس الرسومات الإنشائية للملاعب الإنشائية';
                        stamp = 'إدارة المشاريع والمقاولات الهندسية بالإسكندرية';
                        content = [
                          'التقرير الهندسي المعتمد لتطوير مساحة ٢٠٠٠م² وتخطيط الملاعب الكائنة بالإسكندرية:',
                          '• تقسيم المساحات الكلية: تقسيم دقيق لقطعة الأرض لإنشاء ملعبين خماسيين متجاورين لتوفير استمرارية التشغيل.',
                          '• مواصفات النجيل: نجيل مستورد تركي مرخص فيفا سمك ٥٠ ملم ذو تماسك ممتاز لتجنب الإصابات.',
                          '• سور الملاعب: ارتفاع ٤ أمتار مصنوع من الصلب المشد لمقاومة الصدمات وتوفير عزل كامل للمنطقة الرياضية.',
                          '• شبكة الصرف للمطر: تصميم ميول دقيقة للخرسانة الأرضية بنسبة ٠.٥٪ لسهولة تفريغ مياه نوات الشتاء بالإسكندرية.',
                          '• شبكة الإنارة الليلية: تركيب كشافات ليد موفرة توزع الضوء بالتساوي لتجنب المناطق المظلمة أثناء اللعب.'
                        ];
                      } else if (activeReportId === 'legal') {
                        title = 'ملف الإجراءات القانونية والموافقات والشكاوى الحكومية المدمجة';
                        stamp = 'بوابة المتابعة والتراخيص الحكومية بمحافظة الإسكندرية';
                        content = [
                          'ملخص الوضع القانوني والتراخيص الإدارية والشكاوى المدمجة للمستثمر أحمد النقيب بمحرم بك:',
                          '• ترخيص الشباب والرياضة: معتمد ومصدق رسمياً وبانتظار بدء التشغيل.',
                          '• موافقة الدفاع المدني ومخارج الحريق: مستوفاة ومطابقة لاشتراطات الأمن والسلامة العامة.',
                          '• دمج شكوى مجلس الوزراء: تم دمج الشكوى رقم ١١٩٨٩٤٢٠ بنجاح مع إصدار إفادة رسمية من ديوان حي وسط الإسكندرية.',
                          '• موقف السجل التجاري والبطاقة الضريبية: جاهز وبانتظار الانتهاء من التأسيس لبدء التسجيل الفعلي.',
                          'يتمتع المشروع بحالة قانونية ممتازة وخالٍ من كافة الموانع الهندسية أو العقبات الإدارية.'
                        ];
                      } else {
                        title = 'الملف الاستثماري الشامل والدراسة الفنية والمالية المتكاملة لمشروع ملاعب النقيب';
                        stamp = 'اعتماد مجلس إدارة منصة ملاعب النقيب الذكية';
                        content = [
                          'جمهورية مصر العربية - الدراسة المتكاملة الشاملة لمشروع الملاعب الرياضية ٢٠٠٠م² بمحرم بك الإسكندرية:',
                          `١. الجدوى المالية: رأس مال ${localFinancialOutputs.totalInvestment.toLocaleString()} ج.م، أرباح سنوية ${localFinancialOutputs.annualNetProfit.toLocaleString()} ج.م، عائد سنوي ${localFinancialOutputs.roiPercentage}%.`,
                          '٢. الجوانب الهندسية: تخطيط ملعبين خماسيين، ملعب سلة، ملعب بادل تنس زجاجي، مع كافيتريا خدمية وغرف تبديل الملابس بمساحة ١٢٠ م².',
                          '٣. الحالة القانونية: تراخيص معتمدة بالكامل ومطابقة للمواصفات الحكومية مع دمج شكوى حي وسط المصدقة رقم ١١٩٨٩٤٢٠.',
                          'الخلاصة: المشروع يعتبر نموذجاً استثمارياً متميزاً ومستوفياً لكافة الاشتراطات، وجاهز تماماً لتقديم طلب التمويل البنكي والبدء بالبناء.'
                        ];
                      }

                      setActivePrintDocument({
                        id: `report-${activeReportId}`,
                        titleAr: title,
                        titleEn: 'Compiled Project Feasibility Report',
                        size: 'Dynamic',
                        date: new Date().toISOString().split('T')[0],
                        description: 'تقرير فوري مجمع من بيانات المنصة النشطة للمشروع.',
                        stampAr: stamp,
                        contentAr: content,
                        options: reportOptions
                      });
                      setShowPrintModal(true);
                    }}
                    className="w-full bg-slate-800 hover:bg-slate-750 text-white font-bold text-xs py-2.5 rounded-2xl flex items-center justify-center gap-2 flex-row-reverse transition-all shadow-sm active:scale-95 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    معاينة وطباعة فورية للملف المجمع 🖨️
                  </button>
                </div>

                {/* Live compiling progress step */}
                {isCompiling && (
                  <div className="bg-emerald-50 border border-emerald-150 rounded-2xl p-4 text-center space-y-2 animate-pulse mt-3">
                    <div className="flex justify-center">
                      <RefreshCw className="w-6 h-6 text-emerald-600 animate-spin" />
                    </div>
                    <strong className="text-xs font-bold text-emerald-800 block">جاري تجميع التقرير الذكي...</strong>
                    <span className="text-[10px] text-emerald-600 block font-medium">{compilingStep}</span>
                  </div>
                )}
              </div>

              {/* Dynamic Live PDF Preview */}
              <div className="md:col-span-7 bg-amber-50/5 border border-amber-200/25 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between shadow-xs min-h-[460px] text-right font-sans">
                
                {/* Official Stamp Overlay */}
                {reportOptions.showStamp && (
                  <div className="absolute right-12 bottom-20 w-28 h-28 border-4 border-emerald-600/30 rounded-full flex flex-col items-center justify-center text-emerald-600/30 text-center select-none rotate-12 pointer-events-none">
                    <span className="text-[9px] font-black">ملاعب النقيب الذكية</span>
                    <span className="text-[8px] font-bold">معتمد وموثق</span>
                    <span className="text-[7px] font-mono">2026/07</span>
                  </div>
                )}

                {/* Watermark Logo */}
                {reportOptions.showWatermark && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] select-none pointer-events-none">
                    <Award className="w-80 h-80 text-slate-900" />
                  </div>
                )}

                {/* PDF Header Sheet */}
                <div className="space-y-4">
                  <div className="flex justify-between items-start flex-row-reverse border-b-2 border-slate-200 pb-3">
                    <div className="text-right">
                      <strong className="text-xs text-slate-800 block font-bold">كراسة مشروع ملاعب النقيب</strong>
                      <span className="text-[9px] text-slate-400 font-mono block">محرم بك - الإسكندرية</span>
                    </div>
                    <div className="text-left text-[9px] text-slate-400 font-mono">
                      <span>الصفحة: ١ من ١</span>
                    </div>
                  </div>

                  {/* Document Title */}
                  <div className="py-2">
                    <h4 className="text-xs font-black text-emerald-700">
                      {activeReportId === 'financial' && 'دراسة الجدوى الاقتصادية والمالية لملاعب محرم بك (٢٠٠٠م²)'}
                      {activeReportId === 'engineering' && 'التقرير الفني وتأسيس الرسومات الإنشائية للملاعب الإنشائية'}
                      {activeReportId === 'legal' && 'ملف الإجراءات القانونية والموافقات والشكاوى الحكومية المدمجة'}
                      {activeReportId === 'all' && 'الدراسة المتكاملة الشاملة والملف الاستثماري لمشروع الملاعب'}
                    </h4>
                    <span className="text-[9px] text-slate-400 block mt-0.5 font-mono">تاريخ الإصدار الفوري: {new Date().toLocaleDateString('ar-EG')}</span>
                  </div>

                  {/* Document Content */}
                  <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed border-t border-dashed border-slate-150 pt-3">
                    {activeReportId === 'financial' && (
                      <>
                        <p>تقرير دراسة الجدوى الاقتصادية الشاملة لمشروع ملاعب محرم بك بالإسكندرية لعام ٢٠٢٦:</p>
                        <p className="font-semibold text-slate-800 flex justify-between flex-row-reverse bg-slate-50 p-2 rounded">
                          <span>رأس المال التأسيسي المطلوب:</span>
                          <span className="font-mono text-emerald-600">{(calculateFinancials(DEFAULT_FINANCIAL_INPUTS, INITIAL_PITCH_ELEMENTS).totalInvestment).toLocaleString()} ج.م</span>
                        </p>
                        <p className="font-semibold text-slate-800 flex justify-between flex-row-reverse bg-slate-50 p-2 rounded">
                          <span>متوسط التكلفة التشغيلية الشهرية:</span>
                          <span className="font-mono text-slate-700">{(calculateFinancials(DEFAULT_FINANCIAL_INPUTS, INITIAL_PITCH_ELEMENTS).monthlyOperatingCost).toLocaleString()} ج.م</span>
                        </p>
                        <p className="font-semibold text-slate-800 flex justify-between flex-row-reverse bg-slate-50 p-2 rounded">
                          <span>صافي الربح السنوي الإجمالي:</span>
                          <span className="font-mono text-emerald-600">{(calculateFinancials(DEFAULT_FINANCIAL_INPUTS, INITIAL_PITCH_ELEMENTS).annualNetProfit).toLocaleString()} ج.م</span>
                        </p>
                        <p className="font-semibold text-slate-800 flex justify-between flex-row-reverse bg-slate-50 p-2 rounded">
                          <span>العائد السنوي على الاستثمار (ROI):</span>
                          <span className="font-mono text-amber-600">{(calculateFinancials(DEFAULT_FINANCIAL_INPUTS, INITIAL_PITCH_ELEMENTS).roiPercentage)}%</span>
                        </p>
                        <p className="font-semibold text-slate-800 flex justify-between flex-row-reverse bg-slate-50 p-2 rounded">
                          <span>فترة استرداد رأس المال بالكامل:</span>
                          <span className="font-mono text-rose-500">{(calculateFinancials(DEFAULT_FINANCIAL_INPUTS, INITIAL_PITCH_ELEMENTS).paybackPeriodYears)} سنوات</span>
                        </p>
                      </>
                    )}

                    {activeReportId === 'engineering' && (
                      <>
                        <p className="font-bold text-slate-800 mb-1 border-b border-slate-100 pb-1">مخطط تقسيم قطعة الأرض (٢٠٠٠ متر مربع):</p>
                        <p>• <strong>الملعب الخماسي الرئيسي (أ):</strong> ٤٠م × ٢٠م (نجيل صناعي تركي معتمد فيفا ٥ سم).</p>
                        <p>• <strong>الملعب الخماسي الرئيسي (ب):</strong> ٤٠م × ٢٠م (نجيل صناعي تركي معتمد فيفا ٥ سم).</p>
                        <p>• <strong>ملعب كرة سلة متعدد:</strong> ٢٨م × ١٥م (أرضية أكريليك مضادة للصدمات).</p>
                        <p>• <strong>ملعب بادل تنس زجاجي:</strong> ٢٠م × ١٠م (سور زجاجي سيكوريت عالي التحمل).</p>
                        <p>• <strong>المبنى الخدمي والكافيه وغرف خلع الملابس:</strong> تأسيس بناء بمساحة ١٢٠ م² تشطيب لوكس.</p>
                      </>
                    )}

                    {activeReportId === 'legal' && (
                      <>
                        <p>ملخص الوضع القانوني والتراخيص الإدارية والشكاوى المدمجة للمستثمر أحمد النقيب بمحرم بك:</p>
                        <p>• <strong>ترخيص الشباب والرياضة:</strong> معتمد ومصدق رسمياً وبانتظار بدء التشغيل.</p>
                        <p>• <strong>موافقة الدفاع المدني والحماية المدنية:</strong> معتمد ومطابق لمواصفات الأمن والسلامة الرياضية.</p>
                        <p>• <strong>دمج شكوى مجلس الوزراء:</strong> تم دمج الشكوى رقم ١١٩٨٩٤٢٠ بنجاح مع إصدار إفادة رسمية من ديوان حي وسط الإسكندرية.</p>
                        <p>• <strong>رخصة البناء للمبنى الخدمي:</strong> تم إدراجها بالمركز التكنولوجي لحي وسط وجاهزة للموافقة النهائية عند البدء.</p>
                      </>
                    )}

                    {activeReportId === 'all' && (
                      <>
                        <p>الدراسة الفنية والمالية والبيئية المدمجة لمشروع ملاعب النقيب بمحرم بك:</p>
                        <p>يستهدف المشروع إنشاء مجمع رياضي متكامل بمحرم بك لخدمة الكثافة السكانية الهائلة بالإسكندرية واستغلال مساحة الـ ٢٠٠٠م² بكفاءة تخطيطية تبلغ ١٠٠٪.</p>
                        <p>يتميز المخطط بهيكل عوائد متعددة (إيجار ملاعب خماسي وبادل وسلة، كافيتريا خدمية وعقود رعاية) مما يضمن صافي أرباح سنوية تبلغ <strong className="font-mono text-emerald-600 font-bold">{(calculateFinancials(DEFAULT_FINANCIAL_INPUTS, INITIAL_PITCH_ELEMENTS).annualNetProfit).toLocaleString()} ج.م</strong> ومعدل استرداد سريع.</p>
                      </>
                    )}
                  </div>
                </div>

                {/* Signatures at the bottom */}
                {reportOptions.showSignatures && (
                  <div className="flex justify-between items-center flex-row-reverse border-t border-slate-200/80 pt-4 mt-6">
                    <div className="text-center">
                      <span className="text-[8px] text-slate-400 block">إمضاء مهندس التخطيط</span>
                      <div className="w-20 border-b border-slate-300 mx-auto mt-4"></div>
                    </div>
                    <div className="text-center">
                      <span className="text-[8px] text-slate-400 block">اعتماد الأستاذ أحمد النقيب</span>
                      <div className="w-20 border-b border-slate-300 mx-auto mt-4"></div>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Immediate Print Overlay Modal */}
      {showPrintModal && activePrintDocument && (
        <div id="print-sheet-container" className="fixed inset-0 bg-slate-900/95 z-[100] overflow-y-auto p-4 md:p-10 flex items-center justify-center backdrop-blur-md print:bg-white print:p-0 print:absolute print:inset-0">
          
          <style dangerouslySetInnerHTML={{ __html: `
            @media print {
              body {
                background: white !important;
                color: black !important;
              }
              header, footer, main, nav, .print\\:hidden, button, #file-upload-input {
                display: none !important;
              }
              #print-sheet-container {
                position: absolute !important;
                left: 0 !important;
                top: 0 !important;
                width: 100% !important;
                height: auto !important;
                z-index: 9999999 !important;
                background: white !important;
                visibility: visible !important;
              }
              #print-sheet-container * {
                visibility: visible !important;
              }
            }
          `}} />

          <div className="bg-white text-slate-900 rounded-3xl w-full max-w-4xl p-8 md:p-12 shadow-2xl relative border border-slate-200 print:border-none print:shadow-none print:p-0 print:max-w-none text-right font-sans">
            
            <div className="flex flex-col sm:flex-row-reverse justify-between items-center gap-4 border-b border-slate-200 pb-4 mb-6 print:hidden">
              <h3 className="font-extrabold text-sm text-slate-800">معاينة الطباعة الفورية للمستند المعتمد</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => window.print()}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 px-5 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer active:scale-95"
                >
                  <Printer className="w-4 h-4" />
                  طباعة الآن أو حفظ كـ PDF
                </button>
                <button
                  onClick={() => {
                    setShowPrintModal(false);
                    setActivePrintDocument(null);
                  }}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 font-bold text-xs py-2 px-5 rounded-xl transition-colors cursor-pointer"
                >
                  إغلاق المعاينة
                </button>
              </div>
            </div>

            {/* Document Print Sheet Body */}
            <div id="print-sheet" className="text-right print:p-0 relative">
              
              {/* Optional Watermark Overlay */}
              {(!activePrintDocument.options || activePrintDocument.options.showWatermark) && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] select-none pointer-events-none">
                  <Award className="w-[400px] h-[400px] text-slate-900" />
                </div>
              )}

              {/* Document Letterhead */}
              <div className="flex justify-between items-start flex-row-reverse border-b-2 border-slate-900 pb-6 mb-6">
                <div>
                  <h2 className="text-xl font-black text-slate-900">مخطط ومستندات ملاعب النقيب الذكية</h2>
                  <p className="text-xs text-slate-500 mt-1">المستثمر: أحمد النقيب (01010781451)</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">محرم بك - حي وسط الإسكندرية</p>
                </div>
                <div className="text-left text-xs text-slate-500 font-sans">
                  <p><strong>التاريخ الفوري:</strong> {new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  <p><strong>تصنيف الملف:</strong> مستند PDF جاهز للطباعة</p>
                  <p><strong>حالة التوثيق:</strong> معتمد ومؤرشف رقمياً</p>
                </div>
              </div>

              {/* Document Title Block */}
              <div className="bg-slate-100 p-4 rounded-xl border-r-4 border-emerald-600 mb-6 flex justify-between items-center flex-row-reverse">
                <div>
                  <span className="text-[10px] text-emerald-700 font-bold block">مسمى وموضوع المستند:</span>
                  <strong className="text-md text-slate-900 block font-black">{activePrintDocument.titleAr}</strong>
                  <span className="text-[10px] text-slate-400 block font-mono mt-0.5">{activePrintDocument.titleEn}</span>
                </div>
              </div>

              {/* Main Text Content */}
              <div className="space-y-4 text-sm text-slate-700 leading-relaxed mb-8 min-h-[250px]">
                {activePrintDocument.contentAr.map((line: string, idx: number) => {
                  if (line.startsWith('•') || line.startsWith('١.') || line.startsWith('٢.') || line.startsWith('٣.') || line.startsWith('٤.')) {
                    return <p key={idx} className="font-semibold text-slate-900 pr-4 border-r border-slate-200">{line}</p>;
                  }
                  return <p key={idx} className="text-slate-700 leading-relaxed">{line}</p>;
                })}
              </div>

              {/* Signatures & Stamp Row */}
              <div className="flex justify-between items-end flex-row-reverse border-t border-slate-200 pt-8 mt-12">
                {/* Signatures */}
                {(!activePrintDocument.options || activePrintDocument.options.showSignatures) && (
                  <div className="flex gap-16 flex-row-reverse text-center">
                    <div>
                      <span className="text-[10px] text-slate-400 block mb-12">إمضاء مهندس التخطيط</span>
                      <div className="w-28 border-b border-slate-400 mx-auto"></div>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block mb-12">اعتماد الأستاذ أحمد النقيب</span>
                      <div className="w-28 border-b border-slate-400 mx-auto"></div>
                    </div>
                  </div>
                )}

                {/* Stamp */}
                {(!activePrintDocument.options || activePrintDocument.options.showStamp) && (
                  <div className="text-center relative">
                    <div className="w-28 h-28 border-4 border-emerald-600 rounded-full flex flex-col items-center justify-center text-emerald-700 text-center select-none rotate-12 bg-white/50 backdrop-blur-xs">
                      <span className="text-[9px] font-black">ملاعب النقيب الذكية</span>
                      <span className="text-[8px] font-bold">معتمد وموثق</span>
                      <span className="text-[7px] font-mono">2026/07</span>
                    </div>
                    <span className="text-[9px] text-slate-400 block mt-2">{activePrintDocument.stampAr}</span>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Progress Infographics & Checklist (Right Side in full desktop) */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        
        {/* Project Stage Flow Infographics */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
          <h4 className="text-sm font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2 flex-row-reverse">
            <Award className="w-4 h-4 text-emerald-600" />
            انفوجرافيك تقدم مشروع الـ 2000م²
          </h4>

          {/* Graphical Pipeline for the whole site */}
          <div className="space-y-4">
            
            <div className="relative">
              {/* Connecting line */}
              <div className="absolute right-4.5 top-2 bottom-2 w-0.5 bg-slate-100"></div>

              {/* Steps */}
              <div className="space-y-4">
                
                <div className="flex items-start gap-3 flex-row-reverse relative">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs z-10 ${
                    overallProgress >= 25 ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500 border border-slate-200'
                  }`}>
                    ١
                  </div>
                  <div className="flex-1 text-right mt-1">
                    <strong className="text-xs text-slate-800 block">دراسة الجدوى المخططة</strong>
                    <p className="text-[10px] text-slate-400">حسابات التكلفة الرأسمالية والعوائد السنوية لملعب محرم بك</p>
                    <span className="text-[9px] text-emerald-600 font-bold">مستكمله بنسبة 100% ✓</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 flex-row-reverse relative">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs z-10 ${
                    overallProgress >= 50 ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500 border border-slate-200'
                  }`}>
                    ٢
                  </div>
                  <div className="flex-1 text-right mt-1">
                    <strong className="text-xs text-slate-800 block">إيداع المستندات والتراخيص</strong>
                    <p className="text-[10px] text-slate-400">توفير موافقات الشباب والرياضة والدفاع المدني</p>
                    <span className={`text-[9px] font-bold ${overallProgress >= 50 ? 'text-emerald-600' : 'text-slate-400'}`}>
                      {overallProgress >= 50 ? 'جاهز للاستخدام ✓' : 'جاري تجميع الملفات'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 flex-row-reverse relative">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs z-10 ${
                    overallProgress >= 75 ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500 border border-slate-200'
                  }`}>
                    ٣
                  </div>
                  <div className="flex-1 text-right mt-1">
                    <strong className="text-xs text-slate-800 block">عقود التوريد وتجهيز الأرض</strong>
                    <p className="text-[10px] text-slate-400">التعاقد مع موردي نجيل الفيفا ومصنعي الكابلات والأسوار</p>
                    <span className={`text-[9px] font-bold ${overallProgress >= 75 ? 'text-emerald-600' : 'text-slate-400'}`}>
                      {overallProgress >= 75 ? 'مكتمل ومعتمد ✓' : 'يتطلب رفع عرض الأسعار'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 flex-row-reverse relative">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs z-10 ${
                    overallProgress >= 100 ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500 border border-slate-200'
                  }`}>
                    ٤
                  </div>
                  <div className="flex-1 text-right mt-1">
                    <strong className="text-xs text-slate-800 block">تسليم الملف للبنك وبدء الإنشاء</strong>
                    <p className="text-[10px] text-slate-400">إطلاق العمل وتدشين الملاعب واستقبال أول حجز</p>
                    <span className={`text-[9px] font-bold ${overallProgress >= 100 ? 'text-emerald-600' : 'text-slate-400'}`}>
                      {overallProgress >= 100 ? 'جاهز بالكامل ✓' : 'قيد الانتظار'}
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Special Print Button for Alexandria Regulatory Meetings */}
            <div className="mt-6 pt-4 border-t border-slate-100 text-right">
              <button
                onClick={() => {
                  setActivePrintDocument({
                    id: 'alex-reg-checklist',
                    titleAr: 'قائمة التدقيق والمراجعة الخاصة باجتماعات الجهات التنظيمية بمحافظة الإسكندرية',
                    titleEn: 'Alexandria Regulatory Authorities Audit Checklist',
                    size: '24 KB',
                    date: new Date().toISOString().split('T')[0],
                    description: 'نسخة رسمية مطبوعة لمراجعة تراخيص ملعب الـ ٢٠٠٠م² بمحرم بك مع ديوان المحافظ والشباب والرياضة.',
                    stampAr: 'ديوان عام محافظة الإسكندرية - مكتب خدمة المستثمرين',
                    contentAr: [
                      'محضر مراجعة الاشتراطات والمواصفات الخاصة بمشروع الملاعب الرياضية الذكية (أحمد النقيب):',
                      '• المساحة الإجمالية: ٢٠٠٠ متر مربع كائنة بحي وسط الإسكندرية (محرم بك) - مستوفاة.',
                      '• رخص وتصاريح البناء للمباني الخدمية والغرف الملحقة - قيد الاستكمال ومطابقة لاشتراطات الدفاع المدني.',
                      '• ترخيص وزارة الشباب والرياضة لمزاولة الأنشطة الرياضية واستغلال الأرض - معتمد ومثبت بالملف.',
                      '• تقرير فحص ومراجعة شكاوى المواطنين المرفوعة ببوابة مجلس الوزراء برقم الشكوى الموحد (١١٩٨٩٤٢٠) - تم البت والحل بالكامل.',
                      '• اشتراطات البيئة والإنارة الكاشفة الموفرة والمباني الخدمية لخدمة الجمهور - مطابقة تماماً لمواصفات وزارة البيئة.'
                    ]
                  });
                  setShowPrintModal(true);
                }}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-[11px] py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 flex-row-reverse transition-all cursor-pointer shadow-sm active:scale-95"
              >
                <Printer className="w-3.5 h-3.5 text-emerald-400" />
                طباعة قائمة التدقيق لاجتماع جهات الإسكندرية 🖨️
              </button>
            </div>

          </div>
        </div>

        {/* Floating action banner */}
        {notification && (
          <div className="bg-emerald-900 text-white p-3 rounded-2xl border border-emerald-500/30 text-xs font-semibold shadow-xl flex items-center gap-2 flex-row-reverse animate-pulse">
            <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span className="flex-1 text-right">{notification}</span>
          </div>
        )}

      </div>

    </div>
  );
}
