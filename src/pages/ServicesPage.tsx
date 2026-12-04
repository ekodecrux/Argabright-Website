import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Clock,
  Database,
  Fingerprint,
  Layers,
  MonitorCheck,
  QrCode,
  ScanBarcode,
  ShieldCheck,
  Smartphone,
  UserCheck,
  Zap,
} from 'lucide-react';
import { PageRoute, PastelTone } from '../types';
import { SERVICE_SUITES } from '../data/erpData';

interface ServicesPageProps {
  onNavigate: (page: PageRoute) => void;
}

type ServiceCategoryFilter = 'all' | 'admin' | 'academics' | 'campus';

const CARD_TONES: Record<PastelTone, string> = {
  lavender: 'border-violet-300/70 bg-transparent',
  mint: 'border-teal-300/70 bg-transparent',
  coral: 'border-rose-300/70 bg-transparent',
};

const ICON_TONES: Record<PastelTone, string> = {
  lavender: 'border border-violet-400/70 bg-transparent text-violet-950',
  mint: 'border border-teal-400/70 bg-transparent text-teal-950',
  coral: 'border border-rose-400/70 bg-transparent text-rose-950',
};

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  'admissions-sis': <UserCheck className="h-5 w-5" />,
  'hr-payroll': <Fingerprint className="h-5 w-5" />,
  'fee-accounting': <QrCode className="h-5 w-5" />,
  'library-transport-hostel': <ScanBarcode className="h-5 w-5" />,
  'parent-crm': <Smartphone className="h-5 w-5" />,
  'exams-analytics': <MonitorCheck className="h-5 w-5" />,
};

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<ServiceCategoryFilter>('all');
  const [studentStrength, setStudentStrength] = useState<number>(1500);
  const [campusCount, setCampusCount] = useState<number>(2);

  const filteredSuites = useMemo(() => {
    if (filter === 'all') return SERVICE_SUITES;
    return SERVICE_SUITES.filter((s) => s.category === filter);
  }, [filter]);

  const onboardingDays = useMemo(() => {
    const base = 10;
    const sizeExtra = studentStrength >= 3000 ? 4 : studentStrength >= 1500 ? 2 : 0;
    const campusExtra = Math.min(8, (campusCount - 1) * 2);
    return base + sizeExtra + campusExtra;
  }, [studentStrength, campusCount]);

  const adminHoursSavedMonthly = useMemo(() => {
    return Math.round(studentStrength * 0.09 + campusCount * 42);
  }, [studentStrength, campusCount]);

  return (
    <div>
      {/* 1. Services Header & Filter Bar */}
      <section className="border-b border-slate-300/40 bg-transparent py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-violet-950">
              Complete Education ERP Suites
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-5xl">
              Every academic, financial, HR, and campus workflow in one platform
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-900 sm:text-lg">
              Purpose-built for K-12 schools (CBSE, ICSE, State Boards, IB),
              autonomous colleges, and multi-branch educational trusts.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div className="mt-9 inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-300/70 bg-transparent p-1.5">
            {(
              [
                { id: 'all', label: 'All 6 Suites' },
                { id: 'admin', label: 'Admissions & Fees' },
                { id: 'academics', label: 'HR & Parent CRM' },
                { id: 'campus', label: 'Exams, Library & GPS' },
              ] as const
            ).map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] text-white shadow-xs'
                      : 'text-slate-950 hover:text-violet-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. 6 Core Education ERP Suites */}
      <section className="bg-transparent py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {filteredSuites.map((suite) => (
              <article
                key={suite.id}
                className={`flex flex-col justify-between rounded-2xl border p-7 sm:p-8 ${CARD_TONES[suite.tone]}`}
              >
                <div>
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${ICON_TONES[suite.tone]}`}
                  >
                    {SERVICE_ICONS[suite.id]}
                  </div>

                  <h2 className="mt-5 font-display text-2xl font-bold text-slate-950">
                    {suite.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-900">
                    {suite.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-300/50 pt-5">
                    {suite.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm font-medium text-slate-950"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-slate-950" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between gap-4 border-t border-slate-300/50 pt-5">
                  <div>
                    <span className="font-mono text-xl font-semibold text-slate-950 tabular-nums">
                      {suite.outcomeMetric}
                    </span>
                    <span className="ml-2 text-xs font-medium text-slate-900">
                      {suite.outcomeContext}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-950 whitespace-nowrap hover:underline cursor-pointer"
                  >
                    <span>Request Demo</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Board Compliance Matrix + Campus Rollout Estimator */}
      <section className="border-t border-slate-300/40 bg-transparent py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            {/* Left Compliance & Board Standards Matrix */}
            <div className="lg:col-span-6">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-300/60 bg-transparent p-7 sm:p-9">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-violet-950">
                    Board &amp; Academic Readiness
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                    Built-in formats for education boards &amp; academic regulators
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-900">
                    No third-party formatting macros needed—export compliant data packs
                    directly from student, exam, and fee ledgers.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {[
                      {
                        title: 'UDISE+ & APAAR ID',
                        desc: 'Pre-validated student profile exports & Aadhaar-linked APAAR tracking.',
                        tone: 'lavender' as const,
                        icon: <Database className="h-4 w-4" />,
                      },
                      {
                        title: 'NEP 2020 & CBSE LOC',
                        desc: 'Holistic Progress Cards (HPC), Class IX/XI registration & LOC sheets.',
                        tone: 'mint' as const,
                        icon: <Award className="h-4 w-4" />,
                      },
                      {
                        title: 'Fee Audits & Scholarships',
                        desc: 'Automated daily student fee ledgers, RTE waivers & school trust audit packs.',
                        tone: 'coral' as const,
                        icon: <ShieldCheck className="h-4 w-4" />,
                      },
                      {
                        title: 'NAAC & UGC ABC',
                        desc: 'Choice-Based Credit System (CBCS) transcripts & SSR evidence archives.',
                        tone: 'lavender' as const,
                        icon: <Layers className="h-4 w-4" />,
                      },
                    ].map((card) => (
                      <div
                        key={card.title}
                        className={`rounded-xl border p-4 ${CARD_TONES[card.tone]}`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${ICON_TONES[card.tone]}`}
                          >
                            {card.icon}
                          </span>
                          <h3 className="font-display text-sm font-bold text-slate-950">
                            {card.title}
                          </h3>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-slate-900">
                          {card.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-300/50 pt-4 text-xs font-medium text-slate-900">
                  Supported integrations: Razorpay, Cashfree, HDFC/ICICI Collect,
                  eSSL Biometrics &amp; WhatsApp Business API.
                </div>
              </div>
            </div>

            {/* Right Interactive Campus Rollout Estimator */}
            <div className="lg:col-span-6">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-300/60 bg-transparent p-7 sm:p-9">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-teal-950">
                    Campus Onboarding Estimator
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                    Estimate your go-live timeline
                  </h2>
                  <p className="mt-2 text-sm text-slate-900">
                    Adjust your student strength and campus count to preview guided
                    migration duration and monthly staff hours saved.
                  </p>

                  <div className="mt-7 space-y-6">
                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <label
                          htmlFor="student-slider"
                          className="font-semibold text-slate-950"
                        >
                          Total Student Strength
                        </label>
                        <span className="font-mono font-semibold text-slate-950 tabular-nums">
                          {studentStrength.toLocaleString('en-IN')} students
                        </span>
                      </div>
                      <input
                        id="student-slider"
                        type="range"
                        min={250}
                        max={5000}
                        step={250}
                        value={studentStrength}
                        onChange={(e) => setStudentStrength(Number(e.target.value))}
                        className="mt-2.5 h-2 w-full cursor-pointer accent-slate-900"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-slate-950">
                          Number of School / College Campuses
                        </span>
                        <span className="font-mono font-semibold text-slate-950 tabular-nums">
                          {campusCount} {campusCount === 1 ? 'campus' : 'campuses'}
                        </span>
                      </div>
                      <div className="mt-2.5 grid grid-cols-5 gap-2">
                        {[1, 2, 4, 7, 12].map((count) => (
                          <button
                            key={count}
                            type="button"
                            onClick={() => setCampusCount(count)}
                            className={`min-h-[40px] rounded-xl border text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                              campusCount === count
                                ? 'border-slate-950 bg-slate-950 text-white'
                                : 'border-slate-400/70 bg-transparent text-slate-950 hover:border-slate-600'
                            }`}
                          >
                            {count}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-300/50 pt-6">
                  <div className="rounded-xl border border-violet-300/70 bg-transparent p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-medium text-slate-900">Guided Go-Live</p>
                      <Clock className="h-4 w-4 text-violet-950" />
                    </div>
                    <p className="mt-1 font-mono text-2xl font-semibold text-slate-950 tabular-nums">
                      {onboardingDays} days
                    </p>
                  </div>
                  <div className="rounded-xl border border-teal-300/70 bg-transparent p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-medium text-slate-900">Staff Hours Saved</p>
                      <Zap className="h-4 w-4 text-teal-950" />
                    </div>
                    <p className="mt-1 font-mono text-2xl font-semibold text-slate-950 tabular-nums">
                      {adminHoursSavedMonthly} hrs/mo
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-110 cursor-pointer"
                >
                  <span>Request Campus Proposal &amp; Pricing</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
