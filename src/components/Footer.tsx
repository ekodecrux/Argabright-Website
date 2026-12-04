import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { PageRoute } from '../types';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (page: PageRoute) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="relative border-t border-slate-300/50 bg-transparent">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={handleNav('home')}
              className="inline-flex items-center"
            >
              <BrandLogo size="lg" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-900">
              Complete Education ERP uniting admissions, UPI fee management,
              NEP 2020 report cards, faculty attendance &amp; salary records, library,
              transport GPS, and UDISE+ compliance.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-900">
              <span>NEP 2020 Ready</span>
              <span aria-hidden="true">·</span>
              <span>CBSE · ICSE · State Boards · UGC</span>
              <span aria-hidden="true">·</span>
              <span>Encrypted Data Residency</span>
            </div>
          </div>

          {/* Pages Navigation */}
          <div className="md:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-wide text-slate-950">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-slate-900">
              <li>
                <a
                  href="#home"
                  onClick={handleNav('home')}
                  className="transition-colors hover:text-slate-950"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={handleNav('about')}
                  className="transition-colors hover:text-slate-950"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={handleNav('services')}
                  className="transition-colors hover:text-slate-950"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#clients"
                  onClick={handleNav('clients')}
                  className="transition-colors hover:text-slate-950"
                >
                  Clients
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={handleNav('contact')}
                  className="transition-colors hover:text-slate-950"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Suites Column */}
          <div className="md:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-wide text-slate-950">
              Education Suites
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-slate-900">
              <li>
                <a
                  href="#services"
                  onClick={handleNav('services')}
                  className="transition-colors hover:text-slate-950"
                >
                  Admissions &amp; UDISE+
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={handleNav('services')}
                  className="transition-colors hover:text-slate-950"
                >
                  UPI Fees &amp; Scholarship Ledger
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={handleNav('services')}
                  className="transition-colors hover:text-slate-950"
                >
                  Faculty Timetable &amp; HR
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={handleNav('services')}
                  className="transition-colors hover:text-slate-950"
                >
                  Library, Hostel &amp; GPS
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={handleNav('services')}
                  className="transition-colors hover:text-slate-950"
                >
                  NEP 2020 Report Cards
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-wide text-slate-950">
              Contact
            </h3>
            <div className="mt-4 space-y-2.5 text-sm font-medium text-slate-900">
              <p>
                <a
                  href="mailto:contact@argabright.co.in"
                  className="inline-flex items-center gap-2 font-semibold text-slate-950 hover:underline"
                >
                  <Mail className="h-4 w-4 shrink-0 text-slate-950" />
                  <span>contact@argabright.co.in</span>
                </a>
              </p>
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold tabular-nums text-slate-950">
                <Phone className="h-4 w-4 shrink-0 text-slate-950" />
                <span>+9193 9812 3221</span>
              </p>

              <div className="pt-3">
                <p className="font-display text-xs font-bold tracking-wide text-slate-950">
                  Social Media
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                  <a
                    href="https://www.linkedin.com/company/argabright"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="argabright on LinkedIn"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-400/70 bg-transparent text-slate-950 transition-colors hover:border-slate-950"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.instagram.com/argabright"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="argabright on Instagram"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-400/70 bg-transparent text-slate-950 transition-colors hover:border-slate-950"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </a>
                  <a
                    href="https://www.youtube.com/@argabright"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="argabright on YouTube"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-400/70 bg-transparent text-slate-950 transition-colors hover:border-slate-950"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.facebook.com/argabright"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="argabright on Facebook"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-400/70 bg-transparent text-slate-950 transition-colors hover:border-slate-950"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                    </svg>
                  </a>
                  <a
                    href="https://x.com/argabright"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="argabright on X"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-400/70 bg-transparent text-slate-950 transition-colors hover:border-slate-950"
                  >
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-300/60 pt-6 text-xs font-medium text-slate-900 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ArgaBright Future Vision Pvt.Ltd. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a
              href="#contact"
              onClick={handleNav('contact')}
              className="transition-colors hover:text-slate-950"
            >
              Student Data Privacy
            </a>
            <a
              href="#contact"
              onClick={handleNav('contact')}
              className="transition-colors hover:text-slate-950"
            >
              Campus Support SLA
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
