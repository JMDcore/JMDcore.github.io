export interface ProfileContent {
  name: string;
  role: string;
  headline: string;
  summary: string;
  quote: string;
  currentStatus: string;
  university: string;
  focus: string[];
}

export interface Project {
  id: string;
  name: string;
  category: string;
  status: string;
  summary: string;
  problem: string;
  solution: string;
  engineering: string;
  evidence: string[];
  image: string;
  imageAlt: string;
  identity: {
    label: string;
    description: string;
    frameLabel: string;
    signals: string[];
  };
  stack: string[];
  repositoryUrl: string;
}

export interface Credential {
  id: string;
  title: string;
  issuer: string;
  area: string;
  status: string;
  description: string;
  completedAt: string;
  image: string;
  imageAlt: string;
  verificationUrl: string;
}

export interface TimelineEntry {
  id: string;
  date: string;
  sortOrder: number;
  title: string;
  description: string;
  evidence: string;
  kind: 'education' | 'project' | 'credential';
  projectId?: string;
  verificationUrl?: string;
}

export interface ContactLinks {
  email: string;
  github: string;
  linkedin: string;
}

export interface OptionalCv {
  available: boolean;
  downloadUrl?: string;
}

export interface Capability {
  id: string;
  title: string;
  description: string;
  technologies: string[];
}

export interface PortfolioContent {
  locale: 'es';
  profile: ProfileContent;
  projects: Project[];
  credentials: Credential[];
  timeline: TimelineEntry[];
  capabilities: Capability[];
  contact: ContactLinks;
  cv: OptionalCv;
}
