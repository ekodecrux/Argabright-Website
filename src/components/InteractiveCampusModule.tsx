import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bus,
  Check,
  Fingerprint,
  GraduationCap,
  QrCode,
  Smartphone,
  UserCheck,
} from 'lucide-react';
import { PageRoute, PastelTone } from '../types';

interface InteractiveCampusModuleProps {
  onNavigate: (page: PageRoute) => void;
}

interface CampusModuleItem {
  id: string;
  index: string;
  shortTitle: string;
  title: string;
  tone: PastelTone;
  subtitle: string;
  description: string;
  highlights: string[];
  primaryStatValue: string;
  primaryStatLabel: string;
  secondaryStatValue: string;
  secondaryStatLabel: string;
  records: {
    name: string;
    detail: string;
    metric: string;
    status: string;
  }[];
}

const CAMPUS_MODULES: CampusModuleItem[] = [
  {
    id: 'fees',
    index: '01',
    shortTitle: 'UPI Fees & Ledger',
    title: 'UPI Fee Collection, Concessions & Automated Finance Ledger',
    tone: 'lavender',
    subtitle: 'Automated bursar desk · Zero-MDR UPI & NEFT',
    description:
      'Collect tuition, transport, and hostel fees online or at the school counter with instant verified fee receipts, sibling discounts, and built-in trust ledger posting.',
    highlights: [
      'Instant UPI QR & NetBanking reconciliation',
      'Automated WhatsApp due alerts to parents',
      'RTE 25% & merit scholarship ledger tracking',
    ],
    primaryStatValue: '₹42,85,000',
    primaryStatLabel: 'Term 2 fees reconciled this month',
    secondaryStatValue: '96.4%',
    secondaryStatLabel: 'On-time realization within 15 days',
    records: [
      {
        name: 'Term 2 Tuition (Classes I–XII)',
        detail: 'UPI & Razorpay Auto-Match',
        metric: '₹31,20,000',
        status: 'Cleared',
      },
      {
        name: 'Transport Route & Hostel Mess',
        detail: '28 Routes · 410 Hostellers',
        metric: '₹8,45,000',
        status: 'Ledger Reconciled',
      },
      {
        name: 'Sibling & Merit Concessions',
        detail: 'Principal Approved',
        metric: '₹3,20,000',
        status: 'Audited',
      },
    ],
  },
  {
    id: 'academics',
    index: '02',
    shortTitle: 'NEP 2020 & Exams',
    title: 'NEP 2020 Holistic Progress Cards & CBSE/ICSE Exam Cell',
    tone: 'mint',
    subtitle: 'Scholastic + co-scholastic grading · UDISE+ ready',
    description:
      'Generate CBSE, ICSE, State Board, and college CBCS marksheets alongside NEP 2020 Holistic Progress Cards, seating charts, and hall tickets in minutes.',
    highlights: [
      'CBSE Periodic, Term & Board LOC templates',
      'Automated room seating & invigilation rosters',
      'APAAR ID & Academic Bank of Credits (ABC) sync',
    ],
    primaryStatValue: '2 hrs',
    primaryStatLabel: 'To compile 1,800+ Holistic Progress Cards',
    secondaryStatValue: '100%',
    secondaryStatLabel: 'UDISE+ & APAAR profile validation',
    records: [
      {
        name: 'Class X & XII Pre-Board Batch',
        detail: 'CBSE Moderation Applied',
        metric: '640 students',
        status: 'Published',
      },
      {
        name: 'NEP 2020 Holistic Progress Cards',
        detail: 'Foundational to Secondary',
        metric: '1,840 cards',
        status: 'Parent Signed',
      },
      {
        name: 'Board LOC & UDISE+ Return Pack',
        detail: 'Academic Year 2026–27',
        metric: '2,480 records',
        status: 'Export Ready',
      },
    ],
  },
  {
    id: 'admissions',
    index: '03',
    shortTitle: 'Admissions & SIS',
    title: 'Online Admissions, RTE Allotment & Digital Student Dossiers',
    tone: 'coral',
    subtitle: 'Enquiry to enrollment · Paperless certificates',
    description:
      'Capture online admission enquiries, schedule campus visits, publish merit & RTE quota lists, and issue Transfer & Bonafide certificates with QR verification.',
    highlights: [
      'Online registration form with Aadhaar/birth doc upload',
      'Automated merit list & waitlist notifications',
      'One-click TC, Bonafide & Migration certificates',
    ],
    primaryStatValue: '3.8x',
    primaryStatLabel: 'Faster enquiry-to-admission conversion',
    secondaryStatValue: '1,140',
    secondaryStatLabel: 'New academic session enquiries tracked',
    records: [
      {
        name: 'Nursery to Class IX Enquiries',
        detail: 'Counsellor Follow-up Active',
        metric: '842 leads',
        status: '68% Visited',
      },
      {
        name: 'RTE 25% Quota Seat Verification',
        detail: 'District Portal Verified',
        metric: '94 seats',
        status: 'Allotted',
      },
      {
        name: 'Digital TC & Bonafide Requests',
        detail: 'QR-Verified PDF Issue',
        metric: '38 requests',
        status: 'Issued Today',
      },
    ],
  },
  {
    id: 'hr',
    index: '04',
    shortTitle: 'Faculty HR & Salary',
    title: 'Biometric Attendance, Substitute Timetable & Faculty Salary',
    tone: 'lavender',
    subtitle: 'Teaching & non-teaching staff · Timetable & leave sync',
    description:
      'Connect biometric/RFID staff punches directly to automated morning substitute teacher assignment, leave balances, and monthly campus salary slips.',
    highlights: [
      'Auto-assign substitute teachers by free period',
      'Monthly teaching workload & faculty salary slip exports',
      'Service book & appraisal records for all faculty',
    ],
    primaryStatValue: '9 hrs',
    primaryStatLabel: 'Saved each month during faculty payroll closing',
    secondaryStatValue: '146',
    secondaryStatLabel: 'Teaching & support staff synced via biometric',
    records: [
      {
        name: 'Morning Biometric Punch Sync',
        detail: 'eSSL & Geo-fenced App',
        metric: '142 / 146',
        status: '4 on Leave',
      },
      {
        name: 'Period 1–8 Substitute Allocation',
        detail: 'Auto-notified via App',
        metric: '12 periods',
        status: 'Assigned',
      },
      {
        name: 'Monthly Faculty & Staff Salary Run',
        detail: 'Teaching · Admin · Transport',
        metric: '₹38,12,400',
        status: 'Disbursed',
      },
    ],
  },
  {
    id: 'campus',
    index: '05',
    shortTitle: 'Library & Bus GPS',
    title: 'RFID Library, Transport GPS Fleet & Hostel Management',
    tone: 'mint',
    subtitle: 'Connected campus safety · Store & mess inventory',
    description:
      'Give parents live school bus location alerts while librarians track ISBN circulation and wardens manage hostel rooms, visitor gate passes, and uniform/book stores.',
    highlights: [
      'Live bus GPS route tracking & pickup SMS alerts',
      'Barcode/RFID library book issue & fine ledger',
      'Hostel room allocation, gate pass & mess stock',
    ],
    primaryStatValue: '28 Buses',
    primaryStatLabel: 'Tracked live with parent stop-arrival alerts',
    secondaryStatValue: '18,400',
    secondaryStatLabel: 'Library volumes cataloged with ISBN barcodes',
    records: [
      {
        name: 'Morning Route Fleet Compliance',
        detail: 'Routes 01–28 · Live Stop Alerts',
        metric: '28 / 28 buses',
        status: 'On Schedule',
      },
      {
        name: 'Central Library Circulation',
        detail: 'Issued & Returned Today',
        metric: '318 books',
        status: '0 Overdue',
      },
      {
        name: 'Hostel & Uniform Store Inventory',
        detail: 'Reorder Alerts Active',
        metric: '410 beds',
        status: '98% Stocked',
      },
    ],
  },
  {
    id: 'parent',
    index: '06',
    shortTitle: 'Parent WhatsApp',
    title: 'Multilingual Parent Portal, WhatsApp Alerts & PTM Booking',
    tone: 'coral',
    subtitle: 'Zero communication gaps · English & regional languages',
    description:
      'Keep families connected with instant WhatsApp attendance alerts, daily homework broadcasts, digital PTM appointment slots, and one-tap UPI fee payment links.',
    highlights: [
      'Official WhatsApp & SMS absence & bus alerts',
      'Digital PTM slot booking with class teachers',
      'Parent helpdesk & verified circular acknowledgments',
    ],
    primaryStatValue: '98.8%',
    primaryStatLabel: 'Parent circular & alert read rate within 2 hours',
    secondaryStatValue: '4.9 / 5',
    secondaryStatLabel: 'Parent satisfaction on fee & bus updates',
    records: [
      {
        name: 'Morning Attendance WhatsApp Dispatch',
        detail: 'Delivered to Guardians',
        metric: '2,480 alerts',
        status: '99.4% Read',
      },
      {
        name: 'Term 2 PTM Slot Reservations',
        detail: 'Classes I–XII Teachers',
        metric: '1,620 slots',
        status: 'Booked',
      },
      {
        name: 'Holiday & Exam Circulars',
        detail: 'English · Hindi · Kannada',
        metric: '3 languages',
        status: 'Published',
      },
    ],
  },
];

const MODULE_ICONS: Record<string, React.ReactNode> = {
  fees: <QrCode className="h-4 w-4" />,
  academics: <GraduationCap className="h-4 w-4" />,
  admissions: <UserCheck className="h-4 w-4" />,
  hr: <Fingerprint className="h-4 w-4" />,
  campus: <Bus className="h-4 w-4" />,
  parent: <Smartphone className="h-4 w-4" />,
};

const TONE_CLASSES: Record<
  PastelTone,
  {
    tabActive: string;
    panelTint: string;
    iconBox: string;
    statBox: string;
    accentText: string;
  }
> = {
  lavender: {
    tabActive: 'border-violet-600 bg-transparent text-slate-950 ring-1 ring-violet-600/45',
    panelTint: 'border-violet-400/70 bg-transparent',
    iconBox: 'border border-violet-400/70 text-violet-950',
    statBox: 'border-violet-400/70 bg-transparent',
    accentText: 'text-violet-950',
  },
  mint: {
    tabActive: 'border-teal-600 bg-transparent text-slate-950 ring-1 ring-teal-600/45',
    panelTint: 'border-teal-400/70 bg-transparent',
    iconBox: 'border border-teal-400/70 text-teal-950',
    statBox: 'border-teal-400/70 bg-transparent',
    accentText: 'text-teal-950',
  },
  coral: {
    tabActive: 'border-rose-600 bg-transparent text-slate-950 ring-1 ring-rose-600/45',
    panelTint: 'border-rose-400/70 bg-transparent',
    iconBox: 'border border-rose-400/70 text-rose-950',
    statBox: 'border-rose-400/70 bg-transparent',
    accentText: 'text-rose-950',
  },
};

export const InteractiveCampusModule: React.FC<InteractiveCampusModuleProps> = ({
  onNavigate,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const active = CAMPUS_MODULES[activeIndex];
  const styles = TONE_CLASSES[active.tone];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? CAMPUS_MODULES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === CAMPUS_MODULES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-transparent py-8 lg:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl border border-slate-300/60 bg-transparent p-6 sm:p-10 lg:p-12">
          <div className="relative z-10">
            {/* Section Header + Step Controls */}
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className={`text-xs font-semibold tracking-wide ${styles.accentText}`}>
                  Interactive Education ERP Explorer
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl">
                  Six integrated campus modules in one calm workspace
                </h2>
              </div>

              <div className="flex items-center gap-2 self-start lg:self-auto">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous ERP module"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-400/70 bg-transparent text-slate-950 transition-colors hover:border-slate-600 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <span className="px-2 font-mono text-xs font-semibold text-slate-950 tabular-nums">
                  {active.index} / 0{CAMPUS_MODULES.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next ERP module"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-400/70 bg-transparent text-slate-950 transition-colors hover:border-slate-600 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* 6-Module Pastel Switcher Bar */}
            <div
              role="tablist"
              aria-label="argabright ERP modules"
              className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
            >
              {CAMPUS_MODULES.map((mod, idx) => {
                const isSelected = idx === activeIndex;
                const modStyle = TONE_CLASSES[mod.tone];
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex min-h-[52px] items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-left transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? modStyle.tabActive
                        : 'border-slate-300/70 bg-transparent text-slate-900 hover:border-slate-500 hover:text-slate-950'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${modStyle.iconBox}`}
                    >
                      {MODULE_ICONS[mod.id]}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] font-medium text-slate-800">
                        {mod.index}
                      </span>
                      <span className="block truncate font-display text-xs font-semibold text-slate-950">
                        {mod.shortTitle}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Main Interactive Split Stage */}
            <div
              className={`mt-7 grid grid-cols-1 gap-8 rounded-2xl border bg-transparent p-6 sm:p-8 lg:grid-cols-12 ${styles.panelTint}`}
            >
              {/* Left Module Narrative & Key Metrics */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="text-xs font-semibold text-slate-900">
                    Module {active.index} · {active.subtitle}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-slate-950">
                    {active.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-900">
                    {active.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {active.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm font-medium text-slate-950"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-slate-950" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Dual Stat Cards */}
                <div className="mt-7 grid grid-cols-2 gap-3.5">
                  <div className={`rounded-xl border p-4 ${styles.statBox}`}>
                    <p className="font-mono text-xl font-semibold text-slate-950 tabular-nums sm:text-2xl">
                      {active.primaryStatValue}
                    </p>
                    <p className="mt-1 text-xs leading-snug font-medium text-slate-900">
                      {active.primaryStatLabel}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-300/70 bg-transparent p-4">
                    <p className="font-mono text-xl font-semibold text-slate-950 tabular-nums sm:text-2xl">
                      {active.secondaryStatValue}
                    </p>
                    <p className="mt-1 text-xs leading-snug font-medium text-slate-900">
                      {active.secondaryStatLabel}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Live Sample Indian Campus Ledger */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div className="overflow-hidden rounded-2xl border border-slate-300/70 bg-transparent">
                  <div className="flex items-center justify-between border-b border-slate-300/50 bg-transparent px-5 py-3.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-950">
                      <BookOpen className="h-4 w-4 text-slate-950" />
                      <span>Live Campus Ledger · {active.shortTitle}</span>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-slate-900">
                      AY 2026–27
                    </span>
                  </div>

                  <div className="divide-y divide-slate-200/70">
                    {active.records.map((rec) => (
                      <div
                        key={rec.name}
                        className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-950">
                            {rec.name}
                          </p>
                          <p className="mt-0.5 text-xs font-medium text-slate-800">{rec.detail}</p>
                        </div>
                        <div className="text-left sm:text-right">
                          <p className="font-mono text-sm font-semibold text-slate-950 tabular-nums">
                            {rec.metric}
                          </p>
                          <p className={`text-xs font-semibold ${styles.accentText}`}>
                            {rec.status}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-medium text-slate-900">
                    CBSE · ICSE · State Boards · UGC Colleges
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('services')}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-400/70 bg-transparent px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:border-slate-600 cursor-pointer"
                    >
                      <span>View Module Specs</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:brightness-110 cursor-pointer"
                    >
                      <span>Schedule Live Demo</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
