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
