import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  Phone,
} from 'lucide-react';

interface FormState {
  fullName: string;
  email: string;
  institution: string;
  institutionType: string;
  studentStrength: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  institution?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  institution: '',
  institutionType: 'CBSE / ICSE K-12 School',
  studentStrength: '1,000–2,500 students',
  message: '',
};

const buildSupportMailto = (data: FormState): string => {
  const subject = `Campus ERP Demo Request — ${data.institution}`;
  const body = [
    `Full Name & Role: ${data.fullName}`,
    `Official Email: ${data.email}`,
    `School / College / Trust Name: ${data.institution}`,
    `Institution Category: ${data.institutionType}`,
    `Student Strength: ${data.studentStrength}`,
    '',
    'Priority Modules or Questions:',
    data.message,
  ].join('\n');

  return `mailto:support@argabright.co.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name and designation.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your official email address.';
    } else if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.institution.trim()) {
      nextErrors.institution = 'Please enter your school, college, or trust name.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief note about your requirements.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setSubmitError(null);
    if (Object.keys(validationErrors).length !== 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('https://formsubmit.co/ajax/support@argabright.co.in', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.fullName,
          email: form.email,
          institution: form.institution,
          institutionType: form.institutionType,
          studentStrength: form.studentStrength,
          message: form.message,
          _subject: `Campus ERP Demo Request — ${form.institution}`,
          _replyto: form.email,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const result = (await response.json()) as { success?: string | boolean; message?: string };
      if (!response.ok || result.success === false || result.success === 'false') {
        throw new Error(result.message || 'Unable to submit demo request.');
      }

      setSubmittedData(form);
    } catch {
      setSubmitError(
        'Automatic delivery could not be completed right now. Please try again or send directly via your email client.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitError(null);
    setSubmittedData(null);
  };

  return (
    <div>
      {/* 1. Header */}
      <section className="border-b border-slate-300/40 bg-transparent py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-rose-950">
              Contact argabright
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-5xl">
              Speak with our ERP implementation team.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-900 sm:text-lg">
              Schedule a tailored walkthrough for your school, college, or trust—or reach our
              team directly.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Contact Form + Direct Contact Channels */}
      <section className="bg-transparent py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Form Column */}
            <div className="lg:col-span-7">
              {submittedData ? (
                <div className="rounded-2xl border border-teal-300/70 bg-transparent p-8 sm:p-10">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-teal-300/70 text-teal-950">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-bold text-slate-950">
                    Demo request submitted
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-900">
                    Namaste <span className="font-semibold">{submittedData.fullName}</span>. Your
                    request for{' '}
                    <span className="font-semibold">{submittedData.institutionType}</span> has been
                    submitted to{' '}
                    <a
                      href="mailto:support@argabright.co.in"
                      className="font-semibold text-slate-950 underline"
                    >
                      support@argabright.co.in
                    </a>
                    . Our education specialist will reply to{' '}
                    <span className="font-semibold">{submittedData.email}</span> within one working
                    day.
                  </p>

                  <div className="mt-6 rounded-xl border border-teal-300/70 bg-transparent p-4 text-xs text-slate-900">
                    <p>
                      <span className="font-semibold text-slate-950">Institution:</span>{' '}
                      {submittedData.institution} ({submittedData.studentStrength})
                    </p>
                    <p className="mt-1.5">
                      <span className="font-semibold text-slate-950">Requirements:</span>{' '}
                      {submittedData.message}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[42px] items-center rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-all hover:brightness-110 cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-slate-300/60 bg-transparent p-7 sm:p-9"
                >
                  <h2 className="font-display text-2xl font-bold text-slate-950">
                    Book a campus walkthrough
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-900">
                    Share your board affiliation and student count for a tailored live demo.
                  </p>

                  <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold text-slate-950"
                      >
                        Full Name &amp; Role *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, fullName: e.target.value }))
                        }
                        placeholder="Dr. Kavita Sharma, Principal"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-transparent px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-700 focus:border-violet-700 focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs font-medium text-rose-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-slate-950"
                      >
                        Official Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="principal@schoolname.edu.in"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-transparent px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-700 focus:border-violet-700 focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-rose-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="institution"
                        className="block text-xs font-semibold text-slate-950"
                      >
                        School / College / Trust Name *
                      </label>
                      <input
                        id="institution"
                        type="text"
                        value={form.institution}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, institution: e.target.value }))
                        }
                        placeholder="Vidyapeeth Public School"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-transparent px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-700 focus:border-violet-700 focus:outline-none"
                      />
                      {errors.institution && (
                        <p className="mt-1.5 text-xs font-medium text-rose-700">
                          {errors.institution}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="institutionType"
                        className="block text-xs font-semibold text-slate-950"
                      >
                        Institution Category
                      </label>
                      <select
                        id="institutionType"
                        value={form.institutionType}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, institutionType: e.target.value }))
                        }
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-transparent px-3.5 py-2.5 text-sm text-slate-950 focus:border-violet-700 focus:outline-none"
                      >
                        <option>CBSE / ICSE K-12 School</option>
                        <option>State Board / Matriculation School</option>
                        <option>Multi-Campus Educational Trust</option>
                        <option>Engineering / Degree College / University</option>
                        <option>Junior College (+2) / Coaching Institute</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="studentStrength"
                      className="block text-xs font-semibold text-slate-950"
                    >
                      Student Strength
                    </label>
                    <select
                      id="studentStrength"
                      value={form.studentStrength}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, studentStrength: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-transparent px-3.5 py-2.5 text-sm text-slate-950 focus:border-violet-700 focus:outline-none"
                    >
                      <option>Under 500 students</option>
                      <option>500–1,000 students</option>
                      <option>1,000–2,500 students</option>
                      <option>2,500–5,000 students</option>
                      <option>5,000+ students (Multi-Campus)</option>
                    </select>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold text-slate-950"
                    >
                      Priority Modules or Questions *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Tell us about your fee collection setup (UPI/NEFT), board exam pattern, transport routes, or target academic session..."
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-transparent px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-700 focus:border-violet-700 focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-rose-700">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div className="mt-5 rounded-xl border border-rose-300/80 bg-transparent p-4 text-xs font-medium text-rose-800">
                      <p>{submitError}</p>
                      <a
                        href={buildSupportMailto(form)}
                        className="mt-2 inline-flex items-center gap-1.5 font-semibold text-slate-950 underline"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Send via email app to support@argabright.co.in</span>
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-110 disabled:opacity-70 sm:w-auto cursor-pointer"
                  >
                    {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Demo Request'}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Right Contact Info Cards */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-violet-300/70 bg-transparent p-7">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-300/70 text-violet-950">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-950">
                      Email Desk
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-slate-900">
                      Support :{' '}
                      <a
                        href="mailto:support@argabright.co.in"
                        className="font-semibold text-slate-950 hover:underline"
                      >
                        support@argabright.co.in
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-teal-300/70 bg-transparent p-7">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-300/70 text-teal-950">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-950">
                      Helpline Number
                    </h3>
                    <p className="mt-1.5 font-mono text-sm font-semibold text-slate-950 tabular-nums">
                      +9193 9812 3221
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-rose-300/70 bg-transparent p-7">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-300/70 text-rose-950">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-950">
                      Support Hours
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold text-slate-950">
                      Mon–Sat · 09:00–19:00 IST
                    </p>
                    <p className="mt-2 text-xs font-medium text-slate-900">
                      Online &amp; On-Campus Onboarding Support
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
