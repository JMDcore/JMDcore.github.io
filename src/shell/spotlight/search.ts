import { APP_REGISTRY } from '../../apps/registry';
import type { PortfolioContent } from '../../content/types';
import type { PortfolioRoute } from '../../routing/portfolio-route';

export interface SearchDocument {
  id: string;
  kind: 'app' | 'project' | 'credential' | 'skill' | 'action';
  label: string;
  description: string;
  keywords: string[];
  route: PortfolioRoute;
}

const PRIMARY_ACTIONS: SearchDocument[] = [
  {
    id: 'action-profile',
    kind: 'action',
    label: 'Abrir Perfil',
    description: 'Trayectoria, especialidades y enlaces profesionales.',
    keywords: ['inicio', 'sobre mi', 'experiencia'],
    route: { kind: 'app', appId: 'profile' },
  },
  {
    id: 'action-projects',
    kind: 'action',
    label: 'Explorar Proyectos',
    description: 'Productos y herramientas construidos de extremo a extremo.',
    keywords: ['portfolio', 'trabajo', 'software'],
    route: { kind: 'app', appId: 'projects' },
  },
  {
    id: 'action-academy',
    kind: 'action',
    label: 'Ver Academy',
    description: 'Formación y credenciales verificables.',
    keywords: ['cursos', 'estudios', 'certificados'],
    route: { kind: 'app', appId: 'academy' },
  },
  {
    id: 'action-contact',
    kind: 'action',
    label: 'Contactar',
    description: 'Correo y perfiles profesionales.',
    keywords: ['email', 'linkedin', 'github'],
    route: { kind: 'app', appId: 'contact' },
  },
];

function normalize(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es')
    .trim();
}

export function buildSearchIndex(content: PortfolioContent): SearchDocument[] {
  const apps = Object.values(APP_REGISTRY).map<SearchDocument>((app) => ({
    id: `app-${app.id}`,
    kind: 'app',
    label: app.label,
    description: `Abrir ${app.label} en JMDCore OS.`,
    keywords: [app.id, app.icon],
    route: { kind: 'app', appId: app.id },
  }));
  const projects = content.projects.map<SearchDocument>((project) => ({
    id: `project-${project.id}`,
    kind: 'project',
    label: project.name,
    description: project.summary,
    keywords: [project.category, project.status, project.problem, ...project.identity.signals, ...project.stack],
    route: { kind: 'project', projectId: project.id },
  }));
  const credentials = content.credentials.map<SearchDocument>((credential) => ({
    id: `credential-${credential.id}`,
    kind: 'credential',
    label: credential.title,
    description: `${credential.issuer} · ${credential.status}`,
    keywords: [credential.area, credential.issuer, credential.status],
    route: { kind: 'app', appId: 'academy' },
  }));
  const skills = content.capabilities.map<SearchDocument>((capability) => ({
    id: `skill-${capability.id}`,
    kind: 'skill',
    label: capability.title,
    description: capability.description,
    keywords: capability.technologies,
    route: { kind: 'app', appId: 'profile' },
  }));

  return [...PRIMARY_ACTIONS, ...projects, ...credentials, ...skills, ...apps];
}

function documentScore(document: SearchDocument, query: string) {
  const label = normalize(document.label);
  const description = normalize(document.description);
  const keywords = document.keywords.map(normalize);

  if (label === query) return 100;
  if (label.startsWith(query)) return 80;
  if (label.includes(query)) return 60;
  if (keywords.some((keyword) => keyword === query)) return 50;
  if (keywords.some((keyword) => keyword.includes(query))) return 40;
  if (description.includes(query)) return 30;
  return 0;
}

export function searchPortfolio(query: string, index: SearchDocument[]) {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) {
    return index.filter(({ kind }) => kind === 'action').slice(0, 4);
  }

  return index
    .map((document, position) => ({
      document,
      position,
      score: documentScore(document, normalizedQuery),
    }))
    .filter(({ score }) => score > 0)
    .sort((left, right) => right.score - left.score || left.position - right.position)
    .slice(0, 8)
    .map(({ document }) => document);
}
