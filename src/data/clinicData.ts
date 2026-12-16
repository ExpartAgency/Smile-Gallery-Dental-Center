export interface TreatmentItem {
  id: string;
  index: string;
  title: string;
  category: string;
  duration: string;
  summary: string;
  outcomes: string[];
  featured?: boolean;
}

export interface GalleryCase {
  id: string;
  title: string;
  category: 'Porcelain Veneers' | 'Clear Aligners' | 'Whitening & Shade' | 'Implant Restoration';
  treatmentId: string;
  visits: string;
  timeline: string;
  clinician: string;
  summary: string;
  beforeNotes: string;
  afterNotes: string;
  kind: 'photo' | 'clinical-svg';
  beforeImage?: string;
  afterImage?: string;
  beforeAlt?: string;
  afterAlt?: string;
  svgVariant?: 'whitening' | 'implant';
}

export interface Specialist {
  id: string;
  name: string;
  role: string;
  credentials: string;
  languages: string;
  focus: string;
}

export interface PatientOutcome {
  id: string;
  patientName: string;
  neighborhood: string;
  treatment: string;
  beforeContext: string;
  outcome: string;
}

export const CLINIC_INFO = {
  name: 'Smile Gallery Dental Center',
  street: 'Arabian Gulf Street, Block 10',
  area: 'Salmiya, Kuwait',
  fullAddress: 'Arabian Gulf Street, Block 10, Salmiya, Kuwait',
  phoneDisplay: '2226 8255',
  phoneIntl: '+965 2226 8255',
  phoneHref: 'tel:+96522268255',
  mapsHref: 'https://maps.google.com/?q=Arabian+Gulf+Street+Salmiya+Kuwait',
  heroImage: '/src/assets/images/hero_salmiya_clinic_1797448587204.jpg',
  suiteImage: '/src/assets/images/clinic_digital_suite_1797448589381.jpg',
  hours: [
    { day: 'Saturday – Wednesday', time: '09:00 AM – 09:00 PM' },
    { day: 'Thursday', time: '09:00 AM – 07:00 PM' },
    { day: 'Friday', time: 'Closed (Urgent Call: 2226 8255)' },
  ],
};

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'veneers',
    index: '01',
    title: 'Porcelain Veneers & Smile Design',
    category: 'Cosmetic Prosthodontics',
    duration: '2–3 Visits',
    summary:
      'Ultra-thin lithium disilicate veneers digitally mapped to facial proportions, closing spacing and restoring natural incisal translucency without aggressive tooth reduction.',
    outcomes: ['3D digital trial smile preview before bonding', 'Custom layered shade matching (BL3–B1)'],
    featured: true,
  },
  {
    id: 'aligners',
    index: '02',
    title: 'Clear Aligner Orthodontics',
    category: 'Digital Orthodontics',
    duration: '4–10 Months',
    summary:
      'Removable optical-grade aligners planned from intraoral 3D scans to resolve anterior crowding, rotations, and deep bites comfortably.',
    outcomes: ['Impression-free digital scanning', 'Bi-monthly coastal clinic progress checks'],
  },
  {
    id: 'implants',
    index: '03',
    title: 'Zirconia Implants & Crowns',
    category: 'Restorative Surgery',
    duration: 'Guided Placement',
    summary:
      'CBCT-guided titanium and metal-free ceramic implants paired with custom-milled monolithic zirconia restorations for seamless gum emergence.',
    outcomes: ['3D bone volume diagnostics on-site', 'Single-visit digital crown milling'],
  },
  {
    id: 'whitening',
    index: '04',
    title: 'Laser Whitening & Preventive Hygiene',
    category: 'Enamel Care',
    duration: '60 Minutes',
    summary:
      'Desensitizing hydroxyapatite conditioning combined with controlled clinical photo-activation to lift deep extrinsic staining safely.',
    outcomes: ['Up to 6 VITA shades brighter in one session', 'Airflow guided biofilm prophylaxis'],
  },
];

export const GALLERY_CASES: GalleryCase[] = [
  {
    id: 'case-veneers-01',
    title: 'Upper Arch Ultra-Thin Porcelain Veneers',
    category: 'Porcelain Veneers',
    treatmentId: 'veneers',
    visits: '2 Clinical Visits',
    timeline: '10 Days',
    clinician: 'Dr. Tareq Al-Mansour',
    summary:
      'Closed central midline diastema and restored worn incisal edges across 8 upper teeth using hand-layered E.max porcelain veneers in natural translucent B1.',
    beforeNotes: 'Midline spacing, intrinsic yellowing, and chipped central incisal edges.',
    afterNotes: 'Symmetrical smile arc, natural micro-texture, and balanced gingival framing.',
    kind: 'photo',
    beforeImage: '/src/assets/images/case_veneers_before_1797448586976.jpg',
    afterImage: '/src/assets/images/case_veneers_after_1797448588441.jpg',
    beforeAlt: 'Before porcelain veneers showing central diastema, worn incisal edges, and warm tooth shade',
    afterAlt: 'After porcelain veneers showing closed spacing, natural enamel translucency, and balanced symmetry',
  },
  {
    id: 'case-aligners-02',
    title: 'Clear Aligner Crowding & Arch Harmonization',
    category: 'Clear Aligners',
    treatmentId: 'aligners',
    visits: '18 Aligners',
    timeline: '6 Months',
    clinician: 'Dr. Farah Al-Sabah',
    summary:
      'Resolved lower anterior crowding and rotated lateral incisors with sequential clear aligners followed by conservative enamel micro-polishing and whitening.',
    beforeNotes: 'Lower incisor overlap, uneven arch contour, and mild midline shift.',
    afterNotes: 'Aligned upper and lower arches with stable occlusal contact and bright uniform shade.',
    kind: 'photo',
    beforeImage: '/src/assets/images/case_aligners_before_1797448589417.jpg',
    afterImage: '/src/assets/images/case_aligners_after_1797448588201.jpg',
    beforeAlt: 'Before clear aligner treatment showing lower incisor crowding and uneven alignment',
    afterAlt: 'After clear aligner treatment showing straight upper and lower dental arches',
  },
  {
    id: 'case-whitening-03',
    title: 'Diode Laser Whitening & Desensitizing Protocol',
    category: 'Whitening & Shade',
    treatmentId: 'whitening',
    visits: '1 Session',
    timeline: '60 Minutes',
    clinician: 'Dr. Nasser Al-Mutairi',
    summary:
      'Lifted coffee and tea pigmentation from VITA Classical shade A3.5 to luminous B1 in a single Arabian Gulf St appointment with zero post-operative sensitivity.',
    beforeNotes: 'Baseline VITA A3.5 cervical discoloration and dull enamel luster.',
    afterNotes: 'Verified VITA B1 uniform shade shift with nano-hydroxyapatite enamel seal.',
    kind: 'clinical-svg',
    svgVariant: 'whitening',
  },
  {
    id: 'case-implant-04',
    title: 'CBCT-Guided Single Molar Ceramic Implant',
    category: 'Implant Restoration',
    treatmentId: 'implants',
    visits: 'Guided Surgery + Crown',
    timeline: '12 Weeks',
    clinician: 'Dr. Tareq Al-Mansour',
    summary:
      'Replaced a fractured posterior tooth using a 3D-printed surgical guide and custom zirconia abutment crown matching surrounding cusp anatomy.',
    beforeNotes: 'Missing mandibular first molar with early ridge resorption.',
    afterNotes: 'Full chewing load restoration with natural gingival emergence profile.',
    kind: 'clinical-svg',
    svgVariant: 'implant',
  },
];

export const SPECIALISTS: Specialist[] = [
  {
    id: 'dr-mansour',
    name: 'Dr. Tareq Al-Mansour',
    role: 'Lead Prosthodontist & Smile Design',
    credentials: 'BDS, MSc Prosthodontics · 14 Years Experience',
    languages: 'Arabic · English',
    focus: 'Porcelain veneers, full-mouth rehabilitation, and zirconia implant restorations.',
  },
  {
    id: 'dr-sabah',
    name: 'Dr. Farah Al-Sabah',
    role: 'Specialist Orthodontist',
    credentials: 'BDS, DClinDent Orthodontics · 11 Years Experience',
    languages: 'Arabic · English',
    focus: 'Clear aligner biomechanics, adult arch expansion, and digital smile alignment.',
  },
  {
    id: 'dr-mutairi',
    name: 'Dr. Nasser Al-Mutairi',
    role: 'Restorative & Laser Aesthetics',
    credentials: 'BDS, Aesthetic & Laser Fellowship · 9 Years Experience',
    languages: 'Arabic · English',
    focus: 'Minimally invasive composite bonding, diode laser whitening, and gingival contouring.',
  },
];

export const PATIENT_OUTCOMES: PatientOutcome[] = [
  {
    id: 'po-1',
    patientName: 'Dalal Al-Kandari',
    neighborhood: 'Salmiya, Block 9',
    treatment: '8 Porcelain Veneers',
    beforeContext: 'Avoided smiling in photos for six years due to chipped front teeth and spacing.',
    outcome: 'Completed trial smile and final bonding in two visits; achieved a natural B1 shade that colleagues thought was untouched enamel.',
  },
  {
    id: 'po-2',
    patientName: 'Yousef Al-Rasheed',
    neighborhood: 'Hawalli',
    treatment: 'Clear Aligners · 6 Months',
    beforeContext: 'Lower incisor crowding made flossing difficult and caused uneven wear.',
    outcome: 'Finished 18 aligner trays ahead of schedule with morning appointments on Arabian Gulf Street before work.',
  },
];

export const TIME_SLOTS = [
  '09:30 AM',
  '11:00 AM',
  '12:30 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
  '07:00 PM',
  '08:00 PM',
];
