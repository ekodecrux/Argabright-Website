import React from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  FileCheck2,
  GraduationCap,
  Laptop,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { PageRoute, PastelTone } from '../types';
import { ResilientImage } from '../components/ResilientImage';
import { CORE_VALUES, WHY_CHOOSE_ITEMS } from '../data/erpData';
import aboutCampusTeamImg from '../assets/images/about_indian_campus_team_1796206992115.jpg';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const VALUE_SURFACE: Record<PastelTone, string> = {
  lavender: 'border-violet-300/70 bg-transparent',
  mint: 'border-teal-300/70 bg-transparent',
  coral: 'border-rose-300/70 bg-transparent',
};

const VALUE_ICON_TONE: Record<PastelTone, string> = {
  lavender: 'border-violet-300/70 text-violet-950',
  mint: 'border-teal-300/70 text-teal-950',
  coral: 'border-rose-300/70 text-rose-950',
};

const VALUE_ICONS = [
  <Laptop className="h-5 w-5" />,
  <FileCheck2 className="h-5 w-5" />,
  <ShieldCheck className="h-5 w-5" />,
  <Smartphone className="h-5 w-5" />,
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* 1. Company Overview Hero */}
      <section className="border-b border-slate-300/40 bg-transparent py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-violet-950">
                About argabright
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-5xl">
                Built by educators, academic administrators, and campus engineers
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-900 sm:text-lg">
                ArgaBright Future Vision builds unified campus software tailored to the realities
                of schools, colleges, and multi-branch educational trusts.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-900">
                From RTE admissions and UPI fee reconciliation to NEP 2020 Holistic Progress
                Cards, UDISE+ submissions, and faculty attendance &amp; salary records, argabright
                replaces fragmented tools with one calm academic ledger.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-6 border-t border-slate-300/60 pt-6">
                <div>
                  <div className="mb-1.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-violet-300/70 text-violet-950">
                    <Building2 className="h-4 w-4" />
                  </div>
                  <p className="font-mono text-2xl font-semibold text-slate-950 tabular-nums">
                    340+
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-900">Partner Campuses</p>
                </div>
                <div>
                  <div className="mb-1.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-teal-300/70 text-teal-950">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <p className="font-mono text-2xl font-semibold text-slate-950 tabular-nums">
                    4.8L+
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-900">Active Students</p>
                </div>
                <div>
                  <div className="mb-1.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-300/70 text-rose-950">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <p className="font-mono text-2xl font-semibold text-slate-950 tabular-nums">
                    99.95%
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-900">Academic &amp; Fee Uptime</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-2xl border border-violet-300/70 bg-transparent p-2">
                <ResilientImage
                  src={aboutCampusTeamImg}
                  alt="Educators, school administrators, and argabright software specialists collaborating on campus ERP workflows"
                  fallbackTitle="argabright Campus Implementation Team"
                  fallbackTone="mint"
                  className="h-full min-h-[300px] w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Mission & Vision */}
      <section className="bg-transparent py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-violet-300/70 bg-transparent p-8 sm:p-10">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/70 text-violet-950">
                <Compass className="h-5 w-5" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-slate-950">
                Our Mission
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-900">
                To free principals, teachers, and bursars from repetitive administrative
                paperwork—giving every school and college modern, NEP 2020-aligned digital
                infrastructure that works smoothly from day one.
              </p>
            </div>

            <div className="rounded-2xl border border-teal-300/70 bg-transparent p-8 sm:p-10">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-teal-300/70 text-teal-950">
                <Eye className="h-5 w-5" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-slate-950">
                Our Vision
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-900">
                A connected education ecosystem where every institution—from K-12
                CBSE academies to autonomous degree colleges—operates with transparent finances,
                safe campus transport, and insightful student learning records.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Values */}
      <section className="border-y border-violet-200/50 bg-transparent py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-rose-950">
              Guiding Principles
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl">
              Values that shape argabright across partner campuses
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val.number}
                className={`rounded-2xl border p-7 ${VALUE_SURFACE[val.tone]}`}
              >
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${VALUE_ICON_TONE[val.tone]}`}
                >
                  {VALUE_ICONS[idx]}
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-slate-950">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-900">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose argabright */}
      <section className="bg-transparent py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-teal-950">
                Why Institutions Switch
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl">
                How argabright compares to legacy school software
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:brightness-110 cursor-pointer"
            >
              <span>Explore Education Suites</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-300/60 bg-transparent">
            <div className="hidden grid-cols-12 border-b border-slate-300/50 bg-transparent px-6 py-4 text-xs font-semibold text-slate-900 md:grid">
              <div className="col-span-3">Capability</div>
              <div className="col-span-5 text-slate-950">argabright Education ERP</div>
              <div className="col-span-4 text-slate-800">Traditional School Software</div>
            </div>
            <div className="divide-y divide-slate-300/50">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="grid grid-cols-1 gap-4 px-6 py-6 md:grid-cols-12 md:items-start md:gap-6"
                >
                  <div className="md:col-span-3">
                    <h3 className="font-display text-base font-bold text-slate-950">
                      {item.title}
                    </h3>
                  </div>
                  <div className="flex items-start gap-2.5 md:col-span-5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-900" />
                    <p className="text-sm leading-relaxed font-medium text-slate-950">
                      {item.argabright}
                    </p>
                  </div>
                  <div className="md:col-span-4">
                    <p className="text-sm leading-relaxed text-slate-900">
                      {item.legacy}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
