import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Check,
  Cpu,
  GraduationCap,
  Laptop,
  Layers,
  MonitorCheck,
  X,
} from 'lucide-react';
import { CaseStudy, InstitutionCategory, PageRoute, PastelTone } from '../types';
import { ResilientImage } from '../components/ResilientImage';
import { CASE_STUDIES, CLIENT_LOGOS, TESTIMONIALS } from '../data/erpData';
import principalPortraitImg from '../assets/images/indian_principal_portrait_1796369055427.jpg';

interface ClientsPageProps {
  onNavigate: (page: PageRoute) => void;
}

const INSTITUTION_TYPES: ('All Institutions' | InstitutionCategory)[] = [
  'All Institutions',
  'CBSE & ICSE K-12 Schools',
  'Higher Education & Colleges',
  'Multi-Campus School Trusts',
  'Coaching & Skill Institutes',
];

const TONE_CARD: Record<PastelTone, string> = {
  lavender: 'border-violet-300/70 bg-transparent',
  mint: 'border-teal-300/70 bg-transparent',
  coral: 'border-rose-300/70 bg-transparent',
};

const ICON_BADGE_TONE: Record<PastelTone, string> = {
  lavender: 'border-violet-400/70 text-violet-950',
  mint: 'border-teal-400/70 text-teal-950',
  coral: 'border-rose-400/70 text-rose-950',
};

const CLIENT_ICONS = [
  <GraduationCap className="h-4 w-4" />,
  <Cpu className="h-4 w-4" />,
  <BookOpen className="h-4 w-4" />,
  <Award className="h-4 w-4" />,
  <Laptop className="h-4 w-4" />,
  <Building2 className="h-4 w-4" />,
  <Layers className="h-4 w-4" />,
  <MonitorCheck className="h-4 w-4" />,
];

export const ClientsPage: React.FC<ClientsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] =
    useState<'All Institutions' | InstitutionCategory>('All Institutions');
  const [activeBrief, setActiveBrief] = useState<CaseStudy | null>(null);

  const filteredStories = useMemo(() => {
    if (selectedCategory === 'All Institutions') return CASE_STUDIES;
    return CASE_STUDIES.filter((cs) => cs.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      {/* 1. Header & Educational Institution Logo Grid */}
      <section className="border-b border-slate-300/40 bg-transparent py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-teal-950">
              Trusted Across Partner Campuses
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-5xl">
              Schools, colleges, and trusts powered by argabright
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-900 sm:text-lg">
              More than 340 educational institutions run admissions, UPI fees,
              NEP 2020 exams, and campus safety on argabright.
            </p>
          </div>

          {/* Client Logos Grid */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CLIENT_LOGOS.map((client, idx) => (
              <div
                key={client.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-300/60 bg-transparent p-5"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-transparent ${ICON_BADGE_TONE[client.tone]}`}
                  >
                    {CLIENT_ICONS[idx % CLIENT_ICONS.length]}
                  </span>
                  <span className="font-display text-sm font-bold text-slate-950">
                    {client.name}
                  </span>
                </div>
                <p className="mt-3 text-xs font-medium text-slate-900">
                  {client.boardOrType} · {client.segmentDetail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Featured Principal Testimonial */}
      <section className="bg-transparent py-8 lg:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 overflow-hidden rounded-2xl border border-violet-300/70 bg-transparent lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ResilientImage
                src={principalPortraitImg}
                alt="CBSE school principal standing in her campus office"
                fallbackTitle="Principal · Vidyapeeth Public School"
                fallbackTone="lavender"
                className="h-full min-h-[280px] w-full object-cover object-top"
              />
            </div>

            <div className="flex flex-col justify-center p-8 lg:col-span-7 lg:p-12">
              <p className="text-xs font-semibold text-violet-950">
                Principal Spotlight · CBSE K-12
              </p>
              <blockquote className="mt-4 font-display text-xl font-semibold leading-snug text-slate-950 sm:text-2xl">
                “Before argabright, our bursars spent ten days every term matching UTR
                numbers manually and teachers needed two weeks for CBSE report cards. Today
                97% of fees clear via UPI automatically and report cards publish in two hours.”
              </blockquote>
              <div className="mt-6 border-t border-violet-300/60 pt-5">
                <p className="font-display text-sm font-bold text-slate-950">
                  Dr. Meenakshi Deshmukh
                </p>
                <p className="text-xs font-medium text-slate-900">
                  Principal &amp; Academic Director · Vidyapeeth Public School
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Institution Categories & Success Stories */}
      <section className="border-y border-violet-200/50 bg-transparent py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-rose-950">
              Campus Success Stories
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl">
              Proven results across K-12, colleges, and trust campuses
            </h2>
          </div>

          {/* Interactive Institution Type Filter */}
          <div className="mt-8 flex flex-wrap gap-2">
            {INSTITUTION_TYPES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] rounded-xl border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isSelected
                      ? 'border-violet-700 bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] text-white shadow-xs'
                      : 'border-slate-400/70 bg-transparent text-slate-950 hover:border-slate-600'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {filteredStories.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {filteredStories.map((story) => (
                <article
                  key={story.id}
                  className={`flex flex-col justify-between rounded-2xl border p-7 ${TONE_CARD[story.tone]}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-900">
                      <span className="font-bold text-slate-950">
                        {story.institution}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{story.segmentLabel}</span>
                    </div>

                    <p className="mt-5 font-mono text-3xl font-semibold text-slate-950 tabular-nums">
                      {story.metricValue}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-900">
                      {story.metricLabel}
                    </p>

                    <h3 className="mt-5 font-display text-lg font-bold leading-snug text-slate-950">
                      {story.headline}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-900">
                      {story.solutionSummary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-300/50 pt-5">
                    <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                      {story.timelineDays}-day rollout
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveBrief(story)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-950 hover:underline cursor-pointer"
                    >
                      <span>Read Implementation Brief</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-slate-300/60 bg-transparent p-10 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300/70 text-slate-950">
                <Building2 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-950">
                {selectedCategory} Case Pack Available
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-900">
                We support JEE/NEET coaching centres, skill academies, and vocational
                institutes with batch attendance, OMR/online test analytics,
                and automated batch fee installments.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-slate-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                <span>Request Institute Walkthrough</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. Leadership Testimonials */}
      <section className="bg-transparent py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-violet-950">
              Educator &amp; Trustee Voices
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Trusted by school principals, trustees, and registrars
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-300/60 bg-transparent p-7"
              >
                <div>
                  <p className="text-xs font-semibold text-teal-950">{item.outcome}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-900">
                    “{item.quote}”
                  </p>
                </div>
                <div className="mt-6 border-t border-slate-300/50 pt-4">
                  <p className="font-display text-sm font-bold text-slate-950">
                    {item.name}
                  </p>
                  <p className="text-xs font-medium text-slate-900">
                    {item.role} · {item.organization}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Brief Modal */}
      {activeBrief && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-modal-title"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-7 shadow-xl sm:p-9">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-semibold text-violet-950">
                  {activeBrief.institution} · {activeBrief.segmentLabel}
                </p>
                <h3
                  id="brief-modal-title"
                  className="mt-1 font-display text-xl font-bold text-slate-950"
                >
                  {activeBrief.headline}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveBrief(null)}
                aria-label="Close implementation brief"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-300 text-slate-900 hover:bg-slate-50 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm leading-relaxed text-slate-900">
              <div>
                <h4 className="font-display text-xs font-bold tracking-wide text-slate-950">
                  Before argabright
                </h4>
                <p className="mt-1.5 text-slate-900">{activeBrief.beforeState}</p>
              </div>

              <div>
                <h4 className="font-display text-xs font-bold tracking-wide text-slate-950">
                  Campus Rollout ({activeBrief.timelineDays} Days)
                </h4>
                <p className="mt-1.5 text-slate-900">{activeBrief.solutionSummary}</p>
                <ul className="mt-3 space-y-1.5">
                  {activeBrief.modulesUsed.map((m) => (
                    <li key={m} className="flex items-center gap-2 text-slate-950">
                      <Check className="h-4 w-4 text-teal-950" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-teal-200/80 bg-teal-50/55 p-4">
                <p className="italic text-slate-950">
                  “{activeBrief.executiveQuote}”
                </p>
                <p className="mt-2 text-xs font-semibold text-slate-950">
                  {activeBrief.executiveName} — {activeBrief.executiveRole}
                </p>
              </div>
            </div>

            <div className="mt-7 flex items-center justify-end gap-3 border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={() => setActiveBrief(null)}
                className="min-h-[40px] rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveBrief(null);
                  onNavigate('contact');
                }}
                className="min-h-[40px] rounded-xl bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                Book Similar Campus Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
