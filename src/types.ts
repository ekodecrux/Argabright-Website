export type PageRoute = 'home' | 'about' | 'services' | 'clients' | 'contact';

export type PastelTone = 'lavender' | 'mint' | 'coral';

export interface ServiceSuite {
  id: string;
  number: string;
  title: string;
  category: 'admin' | 'academics' | 'campus';
  tone: PastelTone;
  summary: string;
  capabilities: string[];
  outcomeMetric: string;
  outcomeContext: string;
}

export interface ClientLogo {
  id: string;
  name: string;
  segmentDetail: string;
  boardOrType: string;
  tone: PastelTone;
}

export type InstitutionCategory =
  | 'CBSE & ICSE K-12 Schools'
  | 'Higher Education & Colleges'
  | 'Multi-Campus School Trusts'
  | 'Coaching & Skill Institutes';

export interface CaseStudy {
  id: string;
  institution: string;
  segmentLabel: string;
  category: InstitutionCategory;
  headline: string;
  beforeState: string;
  solutionSummary: string;
  metricValue: string;
  metricLabel: string;
  tone: PastelTone;
  modulesUsed: string[];
  timelineDays: number;
  executiveQuote: string;
  executiveName: string;
  executiveRole: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
  outcome: string;
  tone: PastelTone;
}
