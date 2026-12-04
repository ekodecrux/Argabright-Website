import {
  CaseStudy,
  ClientLogo,
  ServiceSuite,
  Testimonial,
} from '../types';

export const HERO_METRICS = [
  {
    value: '340+',
    label: 'CBSE, ICSE, State Board schools & autonomous degree colleges',
    tone: 'lavender' as const,
  },
  {
    value: '₹480 Cr+',
    label: 'Annual tuition, hostel & transport fees reconciled via UPI & NEFT',
    tone: 'mint' as const,
  },
  {
    value: '99.95%',
    label: 'UDISE+, APAAR ID, CBSE LOC & NAAC compliance readiness',
    tone: 'coral' as const,
  },
  {
    value: '14 days',
    label: 'Guided migration from legacy registers & spreadsheets to argabright',
    tone: 'lavender' as const,
  },
];

export const MODULE_PREVIEWS = [
  {
    id: 'fees',
    label: 'Fee Collection & Finance Ledger',
    tone: 'lavender' as const,
    headline: 'Automated UPI, NEFT & counter fee receipts with instant ledger sync',
    description:
      'Collect term fees, transport slabs, and hostel dues with instant verified fee PDF receipts, sibling concessions, and automated WhatsApp fee reminders.',
    rows: [
      { item: 'Term 2 Tuition Collection (Classes I–XII)', period: 'UPI / NetBanking', figure: '₹42,85,000', delta: '96.4% collected' },
      { item: 'Bus Route & Hostel Mess Ledger', period: 'Auto-reconciled', figure: '₹11,40,500', delta: '0 pending UTRs' },
      { item: 'RTE Quota & Merit Scholarship Ledger', period: 'State Audit', figure: '₹6,20,000', delta: 'Verified' },
    ],
  },
  {
    id: 'academics',
    label: 'NEP 2020 & Exam Cell',
    tone: 'mint' as const,
    headline: 'CBSE, ICSE, State Board & University gradebooks in one workspace',
    description:
      'Generate Holistic Progress Cards (HPC), hall tickets, internal assessment moderation sheets, and UDISE+ / APAAR student records without manual Excel macros.',
    rows: [
      { item: 'Class X & XII Pre-Board Marksheet Batch', period: 'CBSE Pattern', figure: '640 students', delta: 'Published' },
      { item: 'NEP 2020 Holistic Progress Cards', period: 'Term 1 Review', figure: '1,840 records', delta: '100% signed' },
      { item: 'UDISE+ & APAAR ID Bulk Sync', period: 'Ministry Portal', figure: '2,480 profiles', delta: 'Validated' },
    ],
  },
  {
    id: 'campus',
    label: 'Biometric HR, Payroll & Bus GPS',
    tone: 'coral' as const,
    headline: 'Unify faculty payroll, biometric attendance, and fleet safety',
    description:
      'Sync RFID/biometric punches for teaching and non-teaching staff directly into campus attendance, leave balances, and monthly faculty salary runs while giving parents live school bus tracking.',
    rows: [
      { item: 'Faculty & Staff Monthly Salary Run', period: 'Campus Payroll', figure: '₹38,12,400', delta: '142 staff paid' },
      { item: 'Morning Student RFID Gate Attendance', period: 'SMS / App Alert', figure: '2,396 / 2,480', delta: '96.6% present' },
      { item: 'GPS School Fleet Route Compliance', period: '28 Buses Active', figure: '28 / 28 on route', delta: 'All checkpoints' },
    ],
  },
];

export const CORE_VALUES = [
  {
    number: '01.',
    title: 'Built for Modern Pedagogy & Boards',
    tone: 'lavender' as const,
    description:
      'Designed specifically around CBSE, ICSE, State Boards, IB, and UGC semester norms—supporting NEP 2020 Holistic Progress Cards, APAAR IDs, and UDISE+ reporting natively.',
  },
  {
    number: '02.',
    title: 'Zero-Paperwork Campus Administration',
    tone: 'mint' as const,
    description:
      'Eliminate physical fee challan books, manual attendance registers, and endless Excel reconciliations for principals, bursars, and class teachers.',
  },
  {
    number: '03.',
    title: 'Academic & Trust-Audit Precision',
    tone: 'coral' as const,
    description:
      'Every fee concession, faculty leave entry, and scholarship award records an immutable audit trail ready for society audits, CBSE affiliation renewals, and NAAC visits.',
  },
  {
    number: '04.',
    title: 'Parent-First Transparency',
    tone: 'lavender' as const,
    description:
      'Give parents calm, reliable access to UPI fee payments, attendance alerts, report cards, bus ETAs, and PTM bookings in English and regional languages.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Native UPI, BBPS & Auto-Reconciliation',
    argabright: 'Instant zero-MDR UPI & NEFT reconciliation with automated fee receipt and trust ledger posting.',
    legacy: 'Manual bank statement matching and duplicate data entry across disconnected school accounting spreadsheets.',
  },
  {
    title: 'NEP 2020, APAAR & UDISE+ Ready',
    argabright: 'Built-in Holistic Progress Cards, ABC credit bank mapping, and compliant UDISE+ XML/CSV exports.',
    legacy: 'Rigid percentage-only report cards requiring external designers and manual ministry portal uploads.',
  },
  {
    title: '14-Day Guided Campus Rollout',
    argabright: 'Dedicated onboarding engineers migrate student rosters and fee ledgers in two weeks.',
    legacy: 'Months of stalled setup leaving teachers and accountants stuck on paper mid-session.',
  },
  {
    title: 'Multi-Branch Trust Governance',
    argabright: 'Trustees monitor consolidated fee collections, admissions, and staff ratios across all campuses live.',
    legacy: 'Isolated desktop databases at each branch emailed to the trust office once a month.',
  },
];

export const SERVICE_SUITES: ServiceSuite[] = [
  {
    id: 'admissions-sis',
    number: '01.',
    title: 'Admissions & Student Information (SIS)',
    category: 'admin',
    tone: 'lavender',
    summary:
      'Manage online admission enquiries, entrance tests, merit lists, RTE seat allotments, APAAR ID mapping, and digital student dossiers.',
    capabilities: [
      'Customizable online enquiry, registration, and document verification portal',
      'RTE 25% quota tracking, sibling priority, and automated merit waitlists',
      'One-click Transfer Certificate (TC), Bonafide, and Character Certificates',
      'UDISE+ and APAAR / Academic Bank of Credits (ABC) ready data fields',
    ],
    outcomeMetric: '3.8x',
    outcomeContext: 'Faster admission cycle from enquiry to enrollment',
  },
  {
    id: 'hr-payroll',
    number: '02.',
    title: 'Faculty HR, Timetable & Campus Salary',
    category: 'academics',
    tone: 'coral',
    summary:
      'Automate teacher timetables, biometric attendance, substitution planning, and monthly campus salary slips for teaching and non-teaching staff.',
    capabilities: [
      'Biometric & Geo-fenced staff attendance synced directly with leave balances',
      'Automated morning substitution timetable allocation when faculty are on leave',
      'Automated teaching workload tracking, increment logs & monthly salary slips',
      'Faculty service book, qualification records, and annual appraisal workflows',
    ],
    outcomeMetric: '9 hrs',
    outcomeContext: 'Saved per monthly faculty attendance & salary cycle',
  },
  {
    id: 'fee-accounting',
    number: '03.',
    title: 'Fee Management & Campus Ledger',
    category: 'admin',
    tone: 'lavender',
    summary:
      'Streamline term fees, transport slabs, and hostel billing with UPI/Razorpay auto-reconciliation, sibling discounts, and built-in school trust ledgers.',
    capabilities: [
      'UPI QR, NetBanking, Debit/Credit cards, cheque, and school counter receipts',
      'Configurable fine slabs, installment schedules, and trust scholarships',
      'Automated WhatsApp & SMS fee due reminders with instant payment links',
      'Built-in double-entry fee ledgers with concession & society audit exports',
    ],
    outcomeMetric: '96.4%',
    outcomeContext: 'On-time term fee realization within 15 days of due date',
  },
  {
    id: 'library-transport-hostel',
    number: '04.',
    title: 'Library, Transport GPS & Hostel Store',
    category: 'campus',
    tone: 'mint',
    summary:
      'Track library books via barcode/RFID, monitor school bus routes with live parent GPS alerts, and manage hostel rooms, mess menus, and uniform stores.',
    capabilities: [
      'OPAC library catalog, ISBN barcode issue/return, and automated overdue fines',
      'Live GPS bus tracking with pickup/drop notifications and driver compliance logs',
      'Hostel room allocation, warden gate-pass approvals, and mess inventory',
      'Science lab consumables, stationery, and book/uniform store stock tracking',
    ],
    outcomeMetric: '100%',
    outcomeContext: 'Real-time visibility across campus buses, hostels & library',
  },
  {
    id: 'parent-crm',
    number: '05.',
    title: 'Parent Portal, WhatsApp & Admissions CRM',
    category: 'academics',
    tone: 'coral',
    summary:
      'Strengthen school-parent trust with multilingual circulars, digital PTM slot booking, daily homework updates, and admission counsellor follow-ups.',
    capabilities: [
      'Dedicated Parent & Student portal for attendance, circulars, and receipts',
      'Official WhatsApp & SMS alerts for absences, fee receipts, and exam dates',
      'Counsellor pipeline tracking campus visits, callbacks, and seat conversions',
      'Online PTM appointment scheduler and parent feedback/helpdesk ticketing',
    ],
    outcomeMetric: '+41%',
    outcomeContext: 'Higher enquiry-to-admission conversion for school branches',
  },
  {
    id: 'exams-analytics',
    number: '06.',
    title: 'NEP 2020 Exams, Report Cards & NAAC BI',
    category: 'campus',
    tone: 'mint',
    summary:
      'Configure CBSE, ICSE, State Board, and semester CBCS exams with seating plans, moderation rules, Holistic Progress Cards, and Trustee analytics.',
    capabilities: [
      'Custom exam patterns: CBSE Term/Periodic, ICSE, State Board & UGC CBCS',
      'Automated hall tickets, invigilation rosters, and room seating charts',
      'NEP 2020 Holistic Progress Cards (HPC) combining scholastic & co-scholastic skills',
      'Trustee & Principal dashboards tracking fee cashflow, pass rates & retention',
    ],
    outcomeMetric: '80%',
    outcomeContext: 'Reduction in teacher hours spent compiling annual report cards',
  },
];

export const CLIENT_LOGOS: ClientLogo[] = [
  { id: 'vidyapeeth', name: 'Vidyapeeth Public School', segmentDetail: '2,400+ Students', boardOrType: 'CBSE K-12', tone: 'lavender' },
  { id: 'nalanda', name: 'Nalanda Institute of Tech', segmentDetail: '3,800+ Students', boardOrType: 'Autonomous College', tone: 'mint' },
  { id: 'shantiniketan', name: 'Shanti Niketan Academy', segmentDetail: '1,900+ Students', boardOrType: 'ICSE & ISC', tone: 'coral' },
  { id: 'aarav', name: 'Aarav Global School', segmentDetail: '2,100+ Students', boardOrType: 'CBSE & IB', tone: 'lavender' },
  { id: 'deccan', name: 'Deccan Junior College', segmentDetail: '3,100+ Students', boardOrType: 'State Board + JEE/NEET', tone: 'mint' },
  { id: 'saraswati', name: 'Saraswati Vidya Trust', segmentDetail: '9,400+ Students', boardOrType: '7-School Trust', tone: 'coral' },
  { id: 'indus', name: 'Indus Heritage School', segmentDetail: '1,650+ Students', boardOrType: 'CBSE K-12', tone: 'mint' },
  { id: 'kaveri', name: 'Kaveri College of Commerce', segmentDetail: '2,950+ Students', boardOrType: 'UGC Degree College', tone: 'lavender' },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'vidyapeeth-public-school',
    institution: 'Vidyapeeth Public School',
    segmentLabel: 'CBSE K-12 Campus',
    category: 'CBSE & ICSE K-12 Schools',
    headline: 'Reconciled ₹18.4 Cr annual fees via UPI and cut report card prep from 12 days to 2 hours',
    beforeState:
      'Accountants manually matched 3,200 bank NEFT references against Excel sheets while class teachers spent two full weeks compiling CBSE marksheets.',
    solutionSummary:
      'Deployed argabright UPI/NACH Fee Ledger with automated receipting, Biometric Attendance, and NEP 2020 Holistic Progress Cards in 12 days.',
    metricValue: '97.2%',
    metricLabel: 'On-time term fee realization via UPI',
    tone: 'lavender',
    modulesUsed: ['Fee Management & Finance Ledger', 'NEP 2020 Exam Cell', 'Parent WhatsApp Portal'],
    timelineDays: 12,
    executiveQuote:
      'Our accounts desk no longer spends evenings reconciling UTR numbers, and parents receive verified receipts and CBSE report cards straight on their phones.',
    executiveName: 'Dr. Meenakshi Deshmukh',
    executiveRole: 'Principal & Academic Director, Vidyapeeth Public School',
  },
  {
    id: 'saraswati-trust',
    institution: 'Saraswati Vidya Mandir Trust',
    segmentLabel: '7-School Educational Trust',
    category: 'Multi-Campus School Trusts',
    headline: 'Unified 7 regional campuses, 9,400 students, and 48 GPS buses under one Trustee console',
    beforeState:
      'Each campus maintained separate local desktop software, forcing trust leadership to wait until month-end for consolidated attendance and fee reports.',
    solutionSummary:
      'Rolled out argabright Multi-Branch Trust ERP, RFID Gate Attendance, GPS Bus Tracking, and centralized Faculty Salary Payroll across all 7 schools.',
    metricValue: '7 Campuses',
    metricLabel: 'Consolidated on one live Trustee ledger',
    tone: 'mint',
    modulesUsed: ['Multi-Campus Trust BI', 'Transport GPS & RFID', 'Faculty HR & Campus Payroll'],
    timelineDays: 18,
    executiveQuote:
      'From our central trustee console we can inspect morning attendance, bus routes, and daily fee deposits across all seven schools in seconds.',
    executiveName: 'Rajeshwar Kulkarni',
    executiveRole: 'Managing Trustee, Saraswati Vidya Mandir Trust',
  },
  {
    id: 'nalanda-institute',
    institution: 'Nalanda Institute of Technology',
    segmentLabel: 'Autonomous Degree College',
    category: 'Higher Education & Colleges',
    headline: 'Automated semester CBCS grading, hostel mess billing, and NAAC accreditation data packs',
    beforeState:
      'Examination cell, hostel wardens, and scholarship desks maintained disconnected files, creating delays during university audits and NAAC SSR filing.',
    solutionSummary:
      'Implemented argabright Higher-Ed ERP covering Choice-Based Credit System (CBCS) transcripts, ABC IDs, Hostel/Mess inventory, and Scholarship ledgers.',
    metricValue: '100%',
    metricLabel: 'Audit-ready NAAC & ABC credit records',
    tone: 'coral',
    modulesUsed: ['Admissions & ABC ID SIS', 'CBCS Exam & Transcripts', 'Hostel & Library RFID'],
    timelineDays: 16,
    executiveQuote:
      'Compiling five-year student progression and faculty workload data for NAAC took days instead of months because every record already lived cleanly in argabright.',
    executiveName: 'Prof. Arvind Gokhale',
    executiveRole: 'Registrar, Nalanda Institute of Technology',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Before argabright, our bursar team spent the first ten days of every term matching bank UTR numbers manually. Now 97% of parents pay via UPI and every entry posts cleanly to our fee ledger.',
    name: 'Dr. Meenakshi Deshmukh',
    role: 'Principal & Academic Director',
    organization: 'Vidyapeeth Public School',
    outcome: '₹18.4 Cr annual fees auto-reconciled',
    tone: 'lavender',
  },
  {
    id: 't2',
    quote:
      'Managing seven school campuses used to require weekly couriered registers. argabright gave our Trustees live visibility into admissions, bus GPS, and faculty attendance from day one.',
    name: 'Rajeshwar Kulkarni',
    role: 'Managing Trustee',
    organization: 'Saraswati Vidya Mandir Trust',
    outcome: '7 schools unified in 18 days',
    tone: 'mint',
  },
  {
    id: 't3',
    quote:
      'From morning substitute teacher allocation to CBSE LOC exports and NEP 2020 Holistic Progress Cards, argabright saved our teachers over 20 hours every single term.',
    name: 'Ananya Chatterjee',
    role: 'Vice Principal (Academics)',
    organization: 'Shanti Niketan Academy',
    outcome: '80% faster exam result compilation',
    tone: 'coral',
  },
];
