import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Bus,
  Check,
  Fingerprint,
  IndianRupee,
  Layers,
  MonitorCheck,
  QrCode,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { PageRoute, PastelTone } from '../types';
import { BrandLogo } from '../components/BrandLogo';
import { InteractiveCampusModule } from '../components/InteractiveCampusModule';
import { HERO_METRICS, TESTIMONIALS } from '../data/erpData';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
}

const TONE_ICON_BG: Record<PastelTone, string> = {
  lavender: 'border border-violet-400/70 bg-transparent text-violet-950',
  mint: 'border border-teal-400/70 bg-transparent text-teal-950',
  coral: 'border border-rose-400/70 bg-transparent text-rose-950',
};

const HERO_METRIC_ICONS = [
  <Building2 className="h-4 w-4" />,
  <QrCode className="h-4 w-4" />,
  <ShieldCheck className="h-4 w-4" />,
  <Zap className="h-4 w-4" />,
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const featuredTestimonial = TESTIMONIALS[0];

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="border-b border-slate-300/40 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Proposition Column */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-900">
                  <span>Education ERP</span>
                  <span aria-hidden="true" className="text-slate-700">›</span>
                  <span>CBSE · ICSE</span>
                  <span aria-hidden="true" className="text-slate-700">›</span>
                  <span>State Boards</span>
                  <span aria-hidden="true" className="text-slate-700">›</span>
                  <span>Higher Ed</span>
                </div>

                <h1 className="font-display text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
                  Complete Education ERP for schools, colleges, and trusts
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-900 sm:text-lg">
                  argabright unifies student admissions, UPI &amp; NEFT fee accounting,
                  NEP 2020 Holistic Progress Cards, biometric faculty attendance &amp; salary
                  records, library, and GPS transport inside one calm campus platform.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 cursor-pointer"
                  >
                    <span>Book a Campus Demo</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-400/80 bg-transparent px-6 py-3 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:border-slate-600 cursor-pointer"
                  >
                    <Layers className="h-4 w-4" />
                    <span>Explore All 6 Suites</span>
                  </button>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-300/60 pt-5 text-xs font-semibold text-slate-900">
                <span>CBSE / ICSE / State Board</span>
                <span aria-hidden="true" className="text-slate-800">|</span>
                <span>NEP 2020 &amp; Holistic Progress</span>
                <span aria-hidden="true" className="text-slate-800">|</span>
                <span>UDISE+ Compliant</span>
              </div>
            </div>

            {/* Right Dominant Campus Showcase Card */}
            <div className="lg:col-span-6">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-300/60 bg-transparent p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
                  <BrandLogo size="header" />
                  <span className="text-xs font-semibold text-slate-900">
                    Unified Campus Management · AY 2026–27
                  </span>
                </div>

                {/* Live Campus Snapshot 2x2 Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Lavender Card */}
                  <div className="rounded-2xl border border-violet-300/70 bg-transparent p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-900">
                        Fees &amp; Fee Collection
                      </span>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-violet-400/80 text-violet-950">
                        <IndianRupee className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-950 tabular-nums">
                      ₹42,85,000
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-slate-900">
                      96.4% reconciled via UPI &amp; NetBanking
                    </p>
                  </div>

                  {/* Mint Green Card */}
                  <div className="rounded-2xl border border-emerald-300/70 bg-transparent p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-900">
                        Working Days Attendance
                      </span>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-950 tabular-nums">
                      2,396 / 2,480
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-slate-900">
                      96.6% present · Parent WhatsApp alerts sent
                    </p>
                  </div>

                  {/* Soft Peach-Coral Card */}
                  <div className="rounded-2xl border border-rose-300/70 bg-transparent p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-900">
                        Faculty &amp; Staff Room
                      </span>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-rose-400/80 text-rose-900">
                        <Fingerprint className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-950 tabular-nums">
                      142 / 146
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-slate-900">
                      4 substitutes auto-assigned for Period 1
                    </p>
                  </div>

                  {/* Soft Periwinkle-Blue Card */}
                  <div className="rounded-2xl border border-indigo-300/70 bg-transparent p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-900">
                        School Fleet &amp; Library
                      </span>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-indigo-400/80 text-indigo-950">
                        <BookOpen className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-950 tabular-nums">
                      28 Buses Live
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-slate-900">
                      GPS checkpoints verified · 18,400 ISBN books
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2 text-xs font-medium text-slate-900">
                  <span>CBSE · ICSE · NEP 2020 · NCF · NCERT</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="inline-flex items-center gap-1 font-semibold text-slate-950 hover:underline cursor-pointer"
                  >
                    <span>Inspect full workflows</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Quantitative Strip */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_METRICS.map((metric, idx) => {
              const cardPalette =
                idx === 1
                  ? 'border-emerald-300/70 bg-transparent'
                  : idx === 2
                    ? 'border-rose-300/70 bg-transparent'
                    : 'border-violet-300/70 bg-transparent';
              return (
                <div
                  key={metric.label}
                  className={`rounded-2xl border p-6 transition-transform duration-150 hover:-translate-y-0.5 ${cardPalette}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-display text-3xl font-bold tracking-tight text-slate-950 tabular-nums">
                      {metric.value}
                    </p>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${TONE_ICON_BG[metric.tone]}`}
                    >
                      {HERO_METRIC_ICONS[idx]}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-snug font-medium text-slate-900">
                    {metric.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Attractive Interactive Module Showcase (Attached Pastel Circles & Arcs Design) */}
      <InteractiveCampusModule onNavigate={onNavigate} />

      {/* 3. Key Features Asymmetric Bento Grid */}
      <section className="border-y border-slate-300/40 bg-transparent py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-teal-950">
              Complete Academic &amp; Administrative Suite
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl">
              Tailored for Principals, Bursars, Teachers, and Parents
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-6">
            {/* Marquee Wide Card 1 (Lavender) */}
            <div className="rounded-2xl border border-violet-300/70 bg-transparent p-7 md:col-span-4">
              <div className="flex items-start justify-between gap-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${TONE_ICON_BG.lavender}`}
                >
                  <IndianRupee className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-semibold text-slate-900">
                  01 · Fees &amp; Trust Ledger
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-slate-950">
                Zero-Friction Fee Collection &amp; Campus Ledger
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-900">
                Accept UPI, NetBanking, cheque, and counter payments with automated
                sibling/scholarship concessions, late-fee rules, and real-time trust ledgers.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {[
                  'Instant verified fee PDF receipts',
                  'Automated WhatsApp due reminders',
                  'RTE 25% & scholarship ledgers',
                  'Multi-campus Trustee fee collection view',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs font-semibold text-slate-950"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-violet-900" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 2 (Mint Teal) */}
            <div className="rounded-2xl border border-teal-300/70 bg-transparent p-7 md:col-span-2">
              <div className="flex items-start justify-between gap-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${TONE_ICON_BG.mint}`}
                >
                  <MonitorCheck className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-semibold text-slate-900">
                  02 · NEP 2020 Exams
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-slate-950">
                CBSE, ICSE &amp; CBCS Report Cards
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-900">
                Publish Holistic Progress Cards, hall tickets, APAAR IDs, and UDISE+ bulk
                returns in clicks instead of weeks.
              </p>
            </div>

            {/* Card 3 (Soft Coral) */}
            <div className="rounded-2xl border border-rose-300/70 bg-transparent p-7 md:col-span-2">
              <div className="flex items-start justify-between gap-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${TONE_ICON_BG.coral}`}
                >
                  <Fingerprint className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-semibold text-slate-900">
                  03 · Faculty HR &amp; Salary
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-slate-950">
                Biometric, Timetable &amp; Faculty Salary
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-900">
                Automate substitute period assignments, staff leave balances, teaching
                workloads, and monthly faculty salary slips.
              </p>
            </div>

            {/* Marquee Wide Card 4 */}
            <div className="rounded-2xl border border-slate-300/60 bg-transparent p-7 md:col-span-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-400/70 text-slate-950">
                  <Bus className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-semibold text-slate-900">
                  04 · Library, Hostel &amp; Transport GPS
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-slate-950">
                Connected Campus Safety, RFID Library &amp; Hostel Operations
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-900">
                Keep parents informed with live school bus GPS tracking and morning RFID gate
                alerts while managing library ISBN circulation, lab stores, and hostel mess billing.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-slate-300/50 pt-4 text-xs font-medium text-slate-900">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-950">
                  <ShieldCheck className="h-4 w-4 text-teal-900" />
                  Encrypted cloud hosting with automated daily backups
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="font-semibold text-slate-950 hover:underline cursor-pointer"
                >
                  View all 6 suites →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Adjacent Proof / Principal Testimonial */}
      <section className="bg-transparent py-8 lg:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-300/60 bg-transparent p-8 lg:grid-cols-12 lg:p-10">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold text-rose-950">
                Institution Spotlight · {featuredTestimonial.organization}
              </p>
              <blockquote className="mt-3 font-display text-xl font-semibold leading-snug text-slate-950 sm:text-2xl">
                “{featuredTestimonial.quote}”
              </blockquote>
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-slate-900">
                <span className="font-bold text-slate-950">
                  {featuredTestimonial.name}
                </span>
                <span aria-hidden="true">·</span>
                <span>{featuredTestimonial.role}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-teal-950">
                  {featuredTestimonial.outcome}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
              <button
                type="button"
                onClick={() => onNavigate('clients')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-400/80 bg-transparent px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:border-slate-600 cursor-pointer"
              >
                <span>Read Campus Case Studies</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bottom Conversion Call-to-Action */}
      <section className="bg-transparent pb-10 lg:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-300/60 bg-transparent px-6 py-10 text-center sm:px-12 lg:py-12">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl">
              Bring argabright ERP to your school, college, or educational trust
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base font-medium text-slate-900">
              Schedule a 30-minute walkthrough tailored to your board affiliation, fee
              structure, and student strength—with guided migration in 14 days.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-110 cursor-pointer"
              >
                <span>Book a Campus Demo</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-400/80 bg-transparent px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:border-slate-600 cursor-pointer"
              >
                <span>About argabright</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
