export type Language = 'en' | 'ar';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface TreatmentItem {
  id: string;
  index: string;
  title: LocalizedText;
  category: LocalizedText;
  duration: LocalizedText;
  summary: LocalizedText;
  outcomes: LocalizedText[];
  featured?: boolean;
}

export type GalleryCategoryKey =
  | 'all'
  | 'veneers'
  | 'aligners'
  | 'whitening'
  | 'implant';

export interface GalleryCase {
  id: string;
  categoryKey: Exclude<GalleryCategoryKey, 'all'>;
  title: LocalizedText;
  category: LocalizedText;
  treatmentId: string;
  visits: LocalizedText;
  timeline: LocalizedText;
  clinician: LocalizedText;
  summary: LocalizedText;
  beforeNotes: LocalizedText;
  afterNotes: LocalizedText;
  kind: 'photo' | 'clinical-svg';
  beforeImage?: string;
  afterImage?: string;
  beforeAlt?: LocalizedText;
  afterAlt?: LocalizedText;
  svgVariant?: 'whitening' | 'implant';
}

export interface Specialist {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  credentials: LocalizedText;
  languages: LocalizedText;
  focus: LocalizedText;
}

export interface PatientOutcome {
  id: string;
  patientName: LocalizedText;
  neighborhood: LocalizedText;
  treatment: LocalizedText;
  beforeContext: LocalizedText;
  outcome: LocalizedText;
}

export interface TimeSlotItem {
  id: string;
  en: string;
  ar: string;
}

export const CLINIC_INFO = {
  name: {
    en: 'Smile Gallery Dental Center',
    ar: 'مركز سمايل جاليري لطب الأسنان',
  },
  street: {
    en: 'Arabian Gulf Street, Block 10',
    ar: 'شارع الخليج العربي، قطعة 10',
  },
  area: {
    en: 'Salmiya, Kuwait',
    ar: 'السالمية، الكويت',
  },
  fullAddress: {
    en: 'Arabian Gulf Street, Block 10, Salmiya, Kuwait',
    ar: 'شارع الخليج العربي، قطعة 10، السالمية، الكويت',
  },
  phoneDisplay: '2226 8255',
  phoneIntl: '+965 2226 8255',
  phoneHref: 'tel:+96522268255',
  mapsHref: 'https://maps.google.com/?q=Arabian+Gulf+Street+Salmiya+Kuwait',
  heroImage: '/src/assets/images/hero_salmiya_clinic_1797448587204.jpg',
  suiteImage: '/src/assets/images/clinic_digital_suite_1797448589381.jpg',
  hours: [
    {
      day: { en: 'Saturday – Wednesday', ar: 'السبت – الأربعاء' },
      time: { en: '09:00 AM – 09:00 PM', ar: '09:00 صباحاً – 09:00 مساءً' },
    },
    {
      day: { en: 'Thursday', ar: 'الخميس' },
      time: { en: '09:00 AM – 07:00 PM', ar: '09:00 صباحاً – 07:00 مساءً' },
    },
    {
      day: { en: 'Friday', ar: 'الجمعة' },
      time: {
        en: 'Closed (Urgent Call: 2226 8255)',
        ar: 'مغلق (للحالات الطارئة: 2226 8255)',
      },
    },
  ],
};

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'veneers',
    index: '01',
    title: {
      en: 'Porcelain Veneers & Smile Design',
      ar: 'عدسات البورسلين وتصميم الابتسامة',
    },
    category: {
      en: 'Cosmetic Prosthodontics',
      ar: 'تجميل الأسنان والتركيبات',
    },
    duration: {
      en: '2–3 Visits',
      ar: '2 – 3 زيارات',
    },
    summary: {
      en: 'Ultra-thin lithium disilicate veneers digitally mapped to facial proportions, closing spacing and restoring natural incisal translucency without aggressive tooth reduction.',
      ar: 'عدسات خزفية فائقة الرقة مصممة رقمياً وفقاً لتناسق ملامح الوجه، لإغلاق الفراغات واستعادة شفافية المينا الطبيعية بأقل تحضير ممكن للأسنان.',
    },
    outcomes: [
      {
        en: '3D digital trial smile preview before bonding',
        ar: 'معاينة رقمية ثلاثية الأبعاد للابتسامة قبل التركيب',
      },
      {
        en: 'Custom layered shade matching (BL3–B1)',
        ar: 'تدرج لوني طبيعي مخصص من درجات (BL3–B1)',
      },
    ],
    featured: true,
  },
  {
    id: 'aligners',
    index: '02',
    title: {
      en: 'Clear Aligner Orthodontics',
      ar: 'تقويم الأسنان الشفاف',
    },
    category: {
      en: 'Digital Orthodontics',
      ar: 'تقويم الأسنان الرقمي',
    },
    duration: {
      en: '4–10 Months',
      ar: '4 – 10 أشهر',
    },
    summary: {
      en: 'Removable optical-grade aligners planned from intraoral 3D scans to resolve anterior crowding, rotations, and deep bites comfortably.',
      ar: 'قوالب تقويم شفافة قابلة للإزالة تُصمم بناءً على مسح ثلاثي الأبعاد لتعديل التزاحم والانحرافات وتطابق الفكين براحة تامة.',
    },
    outcomes: [
      {
        en: 'Impression-free digital scanning',
        ar: 'مسح رقمي فوري دون قوالب تقليدية',
      },
      {
        en: 'Bi-monthly coastal clinic progress checks',
        ar: 'متابعة دورية منتظمة في عيادة السالمية',
      },
    ],
  },
  {
    id: 'implants',
    index: '03',
    title: {
      en: 'Zirconia Implants & Crowns',
      ar: 'زراعة الأسنان وتيجان الزركونيوم',
    },
    category: {
      en: 'Restorative Surgery',
      ar: 'جراحة وزراعة الأسنان',
    },
    duration: {
      en: 'Guided Placement',
      ar: 'زراعة موجهة ثلاثية الأبعاد',
    },
    summary: {
      en: 'CBCT-guided titanium and metal-free ceramic implants paired with custom-milled monolithic zirconia restorations for seamless gum emergence.',
      ar: 'زراعات موجهة بالأشعة المقطعية ثلاثية الأبعاد مع تيجان زركونيوم دقيقة الصنع تمنح ثباتاً عالياً ومظهراً متناسقاً مع اللثة.',
    },
    outcomes: [
      {
        en: '3D bone volume diagnostics on-site',
        ar: 'تشخيص ثلاثي الأبعاد لكثافة العظم بالعيادة',
      },
      {
        en: 'Single-visit digital crown milling',
        ar: 'تصميم وتصنيع رقمي دقيق للتيجان',
      },
    ],
  },
  {
    id: 'whitening',
    index: '04',
    title: {
      en: 'Laser Whitening & Preventive Hygiene',
      ar: 'تبييض الأسنان بالليزر والعناية الوقائية',
    },
    category: {
      en: 'Enamel Care',
      ar: 'العناية بالمينا واللثة',
    },
    duration: {
      en: '60 Minutes',
      ar: '60 دقيقة',
    },
    summary: {
      en: 'Desensitizing hydroxyapatite conditioning combined with controlled clinical photo-activation to lift deep extrinsic staining safely.',
      ar: 'تبييض سريري بالليزر مدعم بمركبات تقوية المينا وتقليل الحساسية لإزالة التصبغات العميقة بأمان خلال جلسة واحدة.',
    },
    outcomes: [
      {
        en: 'Up to 6 VITA shades brighter in one session',
        ar: 'تفتيح يصل إلى 6 درجات في جلسة واحدة',
      },
      {
        en: 'Airflow guided biofilm prophylaxis',
        ar: 'تنظيف عميق بتقنية AirFlow اللطيفة',
      },
    ],
  },
];

export const GALLERY_CATEGORIES: Array<{
  key: GalleryCategoryKey;
  label: LocalizedText;
}> = [
  { key: 'all', label: { en: 'All Cases', ar: 'جميع الحالات' } },
  { key: 'veneers', label: { en: 'Porcelain Veneers', ar: 'عدسات البورسلين' } },
  { key: 'aligners', label: { en: 'Clear Aligners', ar: 'التقويم الشفاف' } },
  { key: 'whitening', label: { en: 'Whitening & Shade', ar: 'التبييض وتدرج اللون' } },
  { key: 'implant', label: { en: 'Implant Restoration', ar: 'زراعة الأسنان' } },
];

export const GALLERY_CASES: GalleryCase[] = [
  {
    id: 'case-veneers-01',
    categoryKey: 'veneers',
    title: {
      en: 'Upper Arch Ultra-Thin Porcelain Veneers',
      ar: 'عدسات بورسلين فائقة الرقة للفك العلوي',
    },
    category: {
      en: 'Porcelain Veneers',
      ar: 'عدسات البورسلين',
    },
    treatmentId: 'veneers',
    visits: { en: '2 Clinical Visits', ar: 'زيارتان سريريتان' },
    timeline: { en: '10 Days', ar: '10 أيام' },
    clinician: { en: 'Dr. Tareq Al-Mansour', ar: 'د. طارق المنصور' },
    summary: {
      en: 'Closed central midline diastema and restored worn incisal edges across 8 upper teeth using hand-layered E.max porcelain veneers in natural translucent B1.',
      ar: 'إغلاق الفراغ الأمامي وترميم الحواف المتآكلة لـ 8 أسنان علوية باستخدام عدسات إيماكس خزفية بطبقات يدوية بدرجة لون B1 الطبيعية.',
    },
    beforeNotes: {
      en: 'Midline spacing, intrinsic yellowing, and chipped central incisal edges.',
      ar: 'فراغ وسطي بين القواطع مع اصفرار وتآكل غير متساوٍ في حواف الأسنان.',
    },
    afterNotes: {
      en: 'Symmetrical smile arc, natural micro-texture, and balanced gingival framing.',
      ar: 'تناسق كامل لقوس الابتسامة وملمس طبيعي للمينا مع انسجام اللثة.',
    },
    kind: 'photo',
    beforeImage: '/src/assets/images/case_veneers_before_1797448586976.jpg',
    afterImage: '/src/assets/images/case_veneers_after_1797448588441.jpg',
    beforeAlt: {
      en: 'Before porcelain veneers showing central diastema, worn incisal edges, and warm tooth shade',
      ar: 'قبل تركيب عدسات البورسلين ويظهر الفراغ الأمامي وتآكل الحواف',
    },
    afterAlt: {
      en: 'After porcelain veneers showing closed spacing, natural enamel translucency, and balanced symmetry',
      ar: 'بعد تركيب عدسات البورسلين مع إغلاق الفراغ وتناسق طبيعي للون والابتسامة',
    },
  },
  {
    id: 'case-aligners-02',
    categoryKey: 'aligners',
    title: {
      en: 'Clear Aligner Crowding & Arch Harmonization',
      ar: 'تعديل تزاحم الأسنان بالتقويم الشفاف',
    },
    category: {
      en: 'Clear Aligners',
      ar: 'التقويم الشفاف',
    },
    treatmentId: 'aligners',
    visits: { en: '18 Aligners', ar: '18 قالباً شفافاً' },
    timeline: { en: '6 Months', ar: '6 أشهر' },
    clinician: { en: 'Dr. Farah Al-Sabah', ar: 'د. فرح الصباح' },
    summary: {
      en: 'Resolved lower anterior crowding and rotated lateral incisors with sequential clear aligners followed by conservative enamel micro-polishing and whitening.',
      ar: 'معالجة تزاحم الأسنان السفلية وانحراف القواطع الجانبية عبر قوالب التقويم الشفاف المتسلسلة، متبوعة بتنعيم المينا والتبييض الخفيف.',
    },
    beforeNotes: {
      en: 'Lower incisor overlap, uneven arch contour, and mild midline shift.',
      ar: 'تراكب القواطع السفلية وعدم انتظام القوس السني مع انحراف بسيط.',
    },
    afterNotes: {
      en: 'Aligned upper and lower arches with stable occlusal contact and bright uniform shade.',
      ar: 'استقامة متناغمة للفكين العلوي والسفلي مع إطباق مستقر ولون متجانس.',
    },
    kind: 'photo',
    beforeImage: '/src/assets/images/case_aligners_before_1797448589417.jpg',
    afterImage: '/src/assets/images/case_aligners_after_1797448588201.jpg',
    beforeAlt: {
      en: 'Before clear aligner treatment showing lower incisor crowding and uneven alignment',
      ar: 'قبل العلاج بالتقويم الشفاف ويظهر تزاحم القواطع السفلية',
    },
    afterAlt: {
      en: 'After clear aligner treatment showing straight upper and lower dental arches',
      ar: 'بعد العلاج بالتقويم الشفاف مع استقامة كاملة للأسنان العلوية والسفلية',
    },
  },
  {
    id: 'case-whitening-03',
    categoryKey: 'whitening',
    title: {
      en: 'Diode Laser Whitening & Desensitizing Protocol',
      ar: 'تبييض الأسنان بالليزر وبروتوكول حماية المينا',
    },
    category: {
      en: 'Whitening & Shade',
      ar: 'التبييض وتدرج اللون',
    },
    treatmentId: 'whitening',
    visits: { en: '1 Session', ar: 'جلسة واحدة' },
    timeline: { en: '60 Minutes', ar: '60 دقيقة' },
    clinician: { en: 'Dr. Nasser Al-Mutairi', ar: 'د. ناصر المطيري' },
    summary: {
      en: 'Lifted coffee and tea pigmentation from VITA Classical shade A3.5 to luminous B1 in a single Arabian Gulf St appointment with zero post-operative sensitivity.',
      ar: 'إزالة تصبغات القهوة والشاي من درجة VITA A3.5 إلى درجة B1 المشرقة في زيارة واحدة بعيادة شارع الخليج العربي دون حساسية لاحقة.',
    },
    beforeNotes: {
      en: 'Baseline VITA A3.5 cervical discoloration and dull enamel luster.',
      ar: 'تصبغات بدرجة A3.5 وضعف في بريق المينا قبل الجلسة.',
    },
    afterNotes: {
      en: 'Verified VITA B1 uniform shade shift with nano-hydroxyapatite enamel seal.',
      ar: 'وصول اللون إلى درجة B1 المتجانسة مع طبقة حماية للمينا.',
    },
    kind: 'clinical-svg',
    svgVariant: 'whitening',
  },
  {
    id: 'case-implant-04',
    categoryKey: 'implant',
    title: {
      en: 'CBCT-Guided Single Molar Ceramic Implant',
      ar: 'زراعة ضرس واحد موجهة بالأشعة المقطعية',
    },
    category: {
      en: 'Implant Restoration',
      ar: 'زراعة الأسنان',
    },
    treatmentId: 'implants',
    visits: { en: 'Guided Surgery + Crown', ar: 'جراحة موجهة + تاج زركونيوم' },
    timeline: { en: '12 Weeks', ar: '12 أسبوعاً' },
    clinician: { en: 'Dr. Tareq Al-Mansour', ar: 'د. طارق المنصور' },
    summary: {
      en: 'Replaced a fractured posterior tooth using a 3D-printed surgical guide and custom zirconia abutment crown matching surrounding cusp anatomy.',
      ar: 'تعويض ضرس مفقود باستخدام دليل جراحي ثلاثي الأبعاد وتاج زركونيوم مصمم رقمياً ليطابق شكل الأسنان المجاورة.',
    },
    beforeNotes: {
      en: 'Missing mandibular first molar with early ridge resorption.',
      ar: 'فقدان الضرس السفلي الأول مع الحاجة للحفاظ على مستوى العظم.',
    },
    afterNotes: {
      en: 'Full chewing load restoration with natural gingival emergence profile.',
      ar: 'استعادة كاملة لوظيفة المضغ ومظهر طبيعي للثة المحيطة بالتاج.',
    },
    kind: 'clinical-svg',
    svgVariant: 'implant',
  },
];

export const SPECIALISTS: Specialist[] = [
  {
    id: 'dr-mansour',
    name: { en: 'Dr. Tareq Al-Mansour', ar: 'د. طارق المنصور' },
    role: {
      en: 'Lead Prosthodontist & Smile Design',
      ar: 'استشاري التركيبات وتجميل الابتسامة',
    },
    credentials: {
      en: 'BDS, MSc Prosthodontics · 14 Years Experience',
      ar: 'ماجستير التركيبات السنية · خبرة 14 عاماً',
    },
    languages: { en: 'Arabic · English', ar: 'العربية · الإنجليزية' },
    focus: {
      en: 'Porcelain veneers, full-mouth rehabilitation, and zirconia implant restorations.',
      ar: 'عدسات البورسلين، إعادة تأهيل الفم الكامل، وترميمات وزراعات الزركونيوم.',
    },
  },
  {
    id: 'dr-sabah',
    name: { en: 'Dr. Farah Al-Sabah', ar: 'د. فرح الصباح' },
    role: {
      en: 'Specialist Orthodontist',
      ar: 'أخصائية تقويم الأسنان',
    },
    credentials: {
      en: 'BDS, DClinDent Orthodontics · 11 Years Experience',
      ar: 'دكتوراه سريرية في تقويم الأسنان · خبرة 11 عاماً',
    },
    languages: { en: 'Arabic · English', ar: 'العربية · الإنجليزية' },
    focus: {
      en: 'Clear aligner biomechanics, adult arch expansion, and digital smile alignment.',
      ar: 'تقويم الأسنان الشفاف، توسيع الفك للبالغين، وتخطيط الابتسامة الرقمي.',
    },
  },
  {
    id: 'dr-mutairi',
    name: { en: 'Dr. Nasser Al-Mutairi', ar: 'د. ناصر المطيري' },
    role: {
      en: 'Restorative & Laser Aesthetics',
      ar: 'أخصائي الحشوات التجميلية والليزر',
    },
    credentials: {
      en: 'BDS, Aesthetic & Laser Fellowship · 9 Years Experience',
      ar: 'زمالة التجميل السني والليزر · خبرة 9 أعوام',
    },
    languages: { en: 'Arabic · English', ar: 'العربية · الإنجليزية' },
    focus: {
      en: 'Minimally invasive composite bonding, diode laser whitening, and gingival contouring.',
      ar: 'الترميمات التجميلية المحافظة، التبييض بالليزر، وتجميل اللثة.',
    },
  },
];

export const PATIENT_OUTCOMES: PatientOutcome[] = [
  {
    id: 'po-1',
    patientName: { en: 'Dalal Al-Kandari', ar: 'دلال الكندري' },
    neighborhood: { en: 'Salmiya, Block 9', ar: 'السالمية، قطعة 9' },
    treatment: { en: '8 Porcelain Veneers', ar: '8 عدسات بورسلين' },
    beforeContext: {
      en: 'Avoided smiling in photos for six years due to chipped front teeth and spacing.',
      ar: 'تجنبت الابتسام في الصور لست سنوات بسبب تآكل الأسنان الأمامية والفراغات.',
    },
    outcome: {
      en: 'Completed trial smile and final bonding in two visits; achieved a natural B1 shade that colleagues thought was untouched enamel.',
      ar: 'أتمت التجربة الرقمية والتركيب النهائي خلال زيارتين بنتيجة طبيعية بدرجة B1 بدت وكأنها أسنان طبيعية تماماً.',
    },
  },
  {
    id: 'po-2',
    patientName: { en: 'Yousef Al-Rasheed', ar: 'يوسف الرشيد' },
    neighborhood: { en: 'Hawalli', ar: 'حولي' },
    treatment: { en: 'Clear Aligners · 6 Months', ar: 'تقويم شفاف · 6 أشهر' },
    beforeContext: {
      en: 'Lower incisor crowding made flossing difficult and caused uneven wear.',
      ar: 'كان تزاحم الأسنان السفلية يصعّب التنظيف ويسبب تآكلاً غير متساوٍ.',
    },
    outcome: {
      en: 'Finished 18 aligner trays ahead of schedule with morning appointments on Arabian Gulf Street before work.',
      ar: 'أنهى 18 قالباً قبل الموعد المتوقع عبر زيارات صباحية سريعة في عيادة شارع الخليج العربي قبل العمل.',
    },
  },
];

export const TIME_SLOTS: TimeSlotItem[] = [
  { id: '09:30 AM', en: '09:30 AM', ar: '09:30 صباحاً' },
  { id: '11:00 AM', en: '11:00 AM', ar: '11:00 صباحاً' },
  { id: '12:30 PM', en: '12:30 PM', ar: '12:30 ظهراً' },
  { id: '02:30 PM', en: '02:30 PM', ar: '02:30 عصراً' },
  { id: '04:00 PM', en: '04:00 PM', ar: '04:00 عصراً' },
  { id: '05:30 PM', en: '05:30 PM', ar: '05:30 مساءً' },
  { id: '07:00 PM', en: '07:00 PM', ar: '07:00 مساءً' },
  { id: '08:00 PM', en: '08:00 PM', ar: '08:00 مساءً' },
];

export const CHECKUP_TREATMENT = {
  id: 'checkup',
  title: {
    en: 'Comprehensive Exam & 3D Scan',
    ar: 'فحص شامل ومسح ثلاثي الأبعاد',
  },
};

export const UI_COPY = {
  nav: {
    treatments: { en: 'Treatments', ar: 'العلاجات' },
    gallery: { en: 'Before & After', ar: 'قبل وبعد' },
    specialists: { en: 'Specialists', ar: 'الأطباء' },
    location: { en: 'Salmiya Clinic', ar: 'عيادة السالمية' },
    bookBtn: { en: 'Book Appointment', ar: 'احجز موعداً' },
    openMenu: { en: 'Open navigation menu', ar: 'فتح القائمة' },
    closeMenu: { en: 'Close navigation menu', ar: 'إغلاق القائمة' },
  },
  hero: {
    locationLine: {
      en: 'Arabian Gulf Street · Salmiya, Kuwait',
      ar: 'شارع الخليج العربي · السالمية، الكويت',
    },
    headline: {
      en: 'Precision Cosmetic & Restorative Dentistry',
      ar: 'طب الأسنان التجميلي والترميمي بدقة متناهية',
    },
    subheadline: {
      en: 'Digital smile design, ultra-thin porcelain veneers, and clear aligner therapy in a serene waterfront clinic overlooking the Arabian Gulf in Salmiya.',
      ar: 'تصميم الابتسامة الرقمي، عدسات البورسلين فائقة الرقة، والتقويم الشفاف في عيادة هادئة بإطلالة مباشرة على الخليج العربي في السالمية.',
    },
    ctaPrimary: { en: 'Book Appointment', ar: 'احجز موعدك الآن' },
    ctaSecondary: { en: 'View Before & Afters', ar: 'شاهد نتائج قبل وبعد' },
    heroAlt: {
      en: 'Smile Gallery Dental Center reception lounge overlooking the Arabian Gulf sea in Salmiya, Kuwait',
      ar: 'صالة الاستقبال في مركز سمايل جاليري لطب الأسنان بإطلالة على الخليج العربي في السالمية',
    },
    strip: {
      locLabel: { en: 'Salmiya Location', ar: 'موقع العيادة' },
      locValue: { en: 'Arabian Gulf Street', ar: 'شارع الخليج العربي، السالمية' },
      phoneLabel: { en: 'Direct Clinic Line', ar: 'الهاتف المباشر' },
      hoursLabel: { en: 'Clinic Hours', ar: 'ساعات العمل' },
      hoursValue: { en: 'Sat–Thu · 9 AM – 9 PM', ar: 'السبت – الخميس · 9 ص – 9 م' },
      techLabel: { en: 'Digital Workflow', ar: 'التقنية الرقمية' },
      techValue: { en: '3D Intraoral Smile Scans', ar: 'مسح ثلاثي الأبعاد فوري' },
    },
  },
  treatments: {
    kicker: { en: 'Clinical Specialties', ar: 'التخصصات الطبية' },
    heading: {
      en: 'Focused Treatments Built Around Enamel Preservation',
      ar: 'علاجات متخصصة ترتكز على حماية مينا الأسنان',
    },
    intro: {
      en: 'Every treatment plan starts with radiation-light 3D intraoral imaging so you preview tooth proportions and shade outcomes before clinical work begins.',
      ar: 'تبدأ كل خطة علاجية بتصوير رقمي ثلاثي الأبعاد للفم لمعاينة تناسق الأسنان ودرجة اللون قبل بدء أي إجراء.',
    },
    inspectGallery: { en: 'Inspect veneer case gallery', ar: 'تصفح معرض عدسات البورسلين' },
    bookSmileDesign: { en: 'Book Smile Design', ar: 'احجز تصميم الابتسامة' },
    techKicker: { en: 'On-Site Technology', ar: 'تقنيات العيادة' },
    techTitle: {
      en: 'Digital 3D Intraoral Scanning',
      ar: 'المسح الضوئي ثلاثي الأبعاد',
    },
    techDesc: {
      en: 'Zero silicone putty impressions. Optical scans capture micron-level bite geometry in under three minutes.',
      ar: 'وداعاً لطبعات السيليكون التقليدية؛ يلتقط الماسح الضوئي تفاصيل الإطباق بدقة عالية في أقل من ثلاث دقائق.',
    },
    suiteAlt: {
      en: 'Modern dental treatment suite with 3D intraoral scanning system at Smile Gallery Dental Center',
      ar: 'غرفة علاج حديثة مجهزة بنظام المسح الضوئي ثلاثي الأبعاد في مركز سمايل جاليري',
    },
    bookShort: { en: 'Book', ar: 'احجز' },
  },
  gallery: {
    kicker: { en: 'Clinical Results Archive', ar: 'أرشيف النتائج السريرية' },
    heading: {
      en: 'Before-and-After Smile Galleries',
      ar: 'معرض صور قبل وبعد العلاج',
    },
    intro: {
      en: 'Drag the clinical comparison handle across each case to inspect real enamel texture, gum symmetry, and bite alignment achieved at our Salmiya center.',
      ar: 'اسحب مؤشر المقارنة عبر كل حالة لمشاهدة تفاصيل المينا وتناسق اللثة واستقامة الأسنان المنجزة في مركزنا بالسالمية.',
    },
    outcomeLabel: { en: 'Outcome:', ar: 'النتيجة:' },
    bookConsultation: { en: 'Book Consultation', ar: 'احجز استشارة' },
    beforeLabel: { en: 'Before', ar: 'قبل' },
    afterLabel: { en: 'After', ar: 'بعد' },
    splitView: { en: 'Split View', ar: 'عرض مقسم' },
    inspect: { en: 'Inspect', ar: 'تكبير' },
    dragHint: { en: 'Drag slider', ar: 'اسحب المؤشر' },
    initialPresentation: { en: 'Initial Presentation', ar: 'الحالة قبل العلاج' },
    postResult: { en: 'Post-Treatment Result', ar: 'النتيجة بعد العلاج' },
    close: { en: 'Close', ar: 'إغلاق' },
    bookSimilar: { en: 'Book Similar Treatment', ar: 'احجز علاجاً مشابهاً' },
  },
  specialists: {
    kicker: { en: 'Clinical Team', ar: 'الفريق الطبي' },
    heading: {
      en: 'Salmiya Specialists Leading Every Case',
      ar: 'أطباء متخصصون يشرفون على كل حالة',
    },
    languagesPrefix: { en: 'Languages:', ar: 'اللغات:' },
    requestVisit: { en: 'Request Visit', ar: 'اطلب موعداً' },
    outcomesKicker: { en: 'Patient Outcomes', ar: 'تجارب المرضى' },
    outcomesHeading: {
      en: 'Verified Salmiya & Kuwait Patient Stories',
      ar: 'نتائج موثقة لمرضانا في السالمية والكويت',
    },
    outcomesIntro: {
      en: 'Every clinical outcome is documented from initial scan through final occlusal follow-up at our Arabian Gulf Street practice.',
      ar: 'نوثق كل حالة سريرياً من الفحص الأولي وحتى المتابعة النهائية في عيادتنا بشارع الخليج العربي.',
    },
    beforeWord: { en: 'Before:', ar: 'قبل العلاج:' },
    verifiedPatient: { en: 'Salmiya Clinic Patient', ar: 'مراجع عيادة السالمية' },
  },
  booking: {
    kicker: { en: 'Online Scheduling', ar: 'الحجز الإلكتروني' },
    heading: { en: 'Book Your Salmiya Visit', ar: 'احجز زيارتك في السالمية' },
    introPrefix: {
      en: 'Reserve a consultation at Arabian Gulf Street online in under a minute, or call our front desk directly on',
      ar: 'احجز استشارتك في شارع الخليج العربي إلكترونياً خلال دقيقة، أو اتصل بالاستقبال مباشرة على',
    },
    confirmedKicker: { en: 'Request Confirmed · Reference', ar: 'تم تأكيد الطلب · الرقم المرجعي' },
    confirmedTitle: { en: 'Appointment Scheduled', ar: 'تم تسجيل موعدك بنجاح' },
    confirmedSms1: {
      en: 'Our Salmiya reception team will send an SMS confirmation to',
      ar: 'سيرسل فريق الاستقبال في السالمية رسالة تأكيد نصية إلى الرقم',
    },
    confirmedSms2: { en: 'prior to your visit.', ar: 'قبل موعد زيارتك.' },
    treatmentLabel: { en: 'Treatment', ar: 'العلاج' },
    specialistLabel: { en: 'Specialist', ar: 'الطبيب المختص' },
    dateTimeLabel: { en: 'Date & Time', ar: 'التاريخ والوقت' },
    patientLabel: { en: 'Patient', ar: 'اسم المراجع' },
    reschedulePrompt: {
      en: 'Need to reschedule? Call',
      ar: 'لتعديل الموعد، اتصل على',
    },
    bookAnother: { en: 'Book Another Visit', ar: 'حجز موعد آخر' },
    formTreatment: { en: 'Treatment Service', ar: 'نوع الخدمة العلاجية' },
    formSpecialist: { en: 'Preferred Specialist', ar: 'الطبيب المفضل' },
    anySpecialist: { en: 'First Available Specialist', ar: 'أقرب طبيب متاح' },
    formDate: { en: 'Preferred Date (Sat–Thu)', ar: 'التاريخ المفضل (السبت – الخميس)' },
    formTime: { en: 'Preferred Time Slot', ar: 'الوقت المناسب' },
    formName: { en: 'Patient Full Name', ar: 'الاسم الكامل للمراجع' },
    formNamePlaceholder: { en: 'e.g., Bader Al-Ahmad', ar: 'مثال: بدر الأحمد' },
    formPhone: { en: 'Kuwait Mobile / Phone', ar: 'رقم الجوال أو الهاتف (الكويت)' },
    formPhonePlaceholder: { en: 'e.g., 9900 1234', ar: 'مثال: 9900 1234' },
    formEmail: { en: 'Email Address (Optional)', ar: 'البريد الإلكتروني (اختياري)' },
    formNotes: { en: 'Clinical Notes (Optional)', ar: 'ملاحظات طبية (اختياري)' },
    formNotesPlaceholder: {
      en: 'Sensitivity, veneer shade goal, or check-up',
      ar: 'حساسية الأسنان، لون العدسات المطلوب، أو فحص دوري',
    },
    noPrepay: {
      en: 'No prepayment required. Urgent dental pain? Call',
      ar: 'لا يتطلب دفعاً مسبقاً. لحالات الألم الطارئ اتصل على',
    },
    submitBtn: { en: 'Confirm Appointment Request', ar: 'تأكيد طلب الموعد' },
    savedTitle: { en: 'Your Scheduled Requests', ar: 'مواعيدك المحفوظة' },
    savedDevice: { en: 'Saved on this device', ar: 'محفوظة على هذا الجهاز' },
    cancel: { en: 'Cancel', ar: 'إلغاء' },
    errors: {
      name: {
        en: 'Please enter the patient’s full name.',
        ar: 'يرجى إدخال الاسم الكامل للمراجع.',
      },
      phone: {
        en: 'Enter a valid 8-digit Kuwait mobile or landline number (e.g., 9XXX XXXX).',
        ar: 'أدخل رقم هاتف كويتي صحيح مكون من 8 أرقام (مثال: 9XXX XXXX).',
      },
      email: {
        en: 'Please enter a valid email address or leave it blank.',
        ar: 'يرجى إدخال بريد إلكتروني صحيح أو تركه فارغاً.',
      },
      dateRequired: {
        en: 'Select a preferred appointment date.',
        ar: 'يرجى اختيار تاريخ الموعد.',
      },
      datePast: {
        en: 'Please choose today or an upcoming date.',
        ar: 'يرجى اختيار تاريخ اليوم أو تاريخ قادم.',
      },
      dateFriday: {
        en: 'Our Salmiya clinic is closed on Fridays. Please choose Saturday–Thursday or call 2226 8255.',
        ar: 'العيادة مغلقة يوم الجمعة. يرجى اختيار يوم من السبت إلى الخميس أو الاتصال على 2226 8255.',
      },
      allSlotsTaken: {
        en: 'All online slots for this date are reserved. Please select another date or call 2226 8255.',
        ar: 'جميع المواعيد الإلكترونية لهذا اليوم محجوزة. يرجى اختيار يوم آخر أو الاتصال على 2226 8255.',
      },
      slotTaken: {
        en: 'This slot is already reserved. Please select another time.',
        ar: 'هذا الموعد محجوز بالفعل، يرجى اختيار وقت آخر.',
      },
    },
    location: {
      kicker: { en: 'Clinic Location', ar: 'موقع العيادة' },
      title: { en: 'Arabian Gulf Street, Salmiya', ar: 'شارع الخليج العربي، السالمية' },
      desc: {
        en: 'Direct waterfront access along Arabian Gulf Street in Salmiya with dedicated patient valet and basement parking.',
        ar: 'وصول مباشر على امتداد شارع الخليج العربي في السالمية مع مواقف سيارات خاصة وخدمة صف السيارات للمراجعين.',
      },
      floorNote: {
        en: 'Sea-view reception suite · Ground & First Floor',
        ar: 'استقبال بإطلالة بحرية · الطابق الأرضي والأول',
      },
      intlLabel: { en: 'International:', ar: 'الاتصال الدولي:' },
      copy: { en: 'Copy', ar: 'نسخ' },
      copied: { en: 'Copied', ar: 'تم النسخ' },
      hoursHeading: { en: 'Clinic Hours', ar: 'أوقات الدوام' },
      callBtn: { en: 'Call 2226 8255', ar: 'اتصل 2226 8255' },
      directionsBtn: { en: 'Get Directions', ar: 'الاتجاهات عبر الخريطة' },
    },
  },
};
