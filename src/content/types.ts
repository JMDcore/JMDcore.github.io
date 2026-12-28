export interface ProfileContent {
  name: string;
  role: string;
  headline: string;
  summary: string;
  currentStatus: string;
  university: string;
  focus: string[];
}

interface ProjectDetails {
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
    frameLabel: string;
    signals: string[];
  };
  stack: string[];
}

export type Project = ProjectDetails & (
  | { repositoryUrl: string; demoUrl?: string; caseStudyUrl?: never }
  | { repositoryUrl?: never; demoUrl: string; caseStudyUrl: string }
);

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

export interface CvProjectHighlight {
  id: string;
  name: string;
  label: string;
  summary: string;
  stack: string[];
  url: string;
  featured: boolean;
}

export interface CvSkillGroup {
  title: string;
  items: string[];
}

export interface CvContent {
  name: string;
  title: string;
  location: string;
  summary: string;
  contact: ContactLinks;
  projects: CvProjectHighlight[];
  skillGroups: CvSkillGroup[];
  education: {
    title: string;
    institution: string;
    status: string;
  };
  credential: {
    title: string;
    issuer: string;
    url: string;
  };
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
  cv: CvContent;
}
