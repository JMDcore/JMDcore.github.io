export type AppId =
  | 'profile'
  | 'projects'
  | 'academy'
  | 'terminal'
  | 'monitor'
  | 'finder'
  | 'timeline'
  | 'cv'
  | 'contact'
  | 'settings';

export interface AppDefinition {
  id: AppId;
  label: string;
  icon: string;
  defaultSize: { width: number; height: number };
  minSize: { width: number; height: number };
  mobilePriority: number;
}

export const APP_REGISTRY: Record<AppId, AppDefinition> = {
  profile: {
    id: 'profile',
    label: 'Perfil',
    icon: 'user-round',
    defaultSize: { width: 760, height: 570 },
    minSize: { width: 480, height: 400 },
    mobilePriority: 1,
  },
  projects: {
    id: 'projects',
    label: 'Proyectos',
    icon: 'blocks',
    defaultSize: { width: 780, height: 590 },
    minSize: { width: 500, height: 420 },
    mobilePriority: 2,
  },
  academy: {
    id: 'academy',
    label: 'Academy',
    icon: 'graduation-cap',
    defaultSize: { width: 690, height: 520 },
    minSize: { width: 460, height: 380 },
    mobilePriority: 4,
  },
  terminal: {
    id: 'terminal',
    label: 'Terminal',
    icon: 'square-terminal',
    defaultSize: { width: 680, height: 430 },
    minSize: { width: 440, height: 300 },
    mobilePriority: 3,
  },
  monitor: {
    id: 'monitor',
    label: 'Monitor del sistema',
    icon: 'activity',
    defaultSize: { width: 420, height: 350 },
    minSize: { width: 360, height: 280 },
    mobilePriority: 6,
  },
  finder: {
    id: 'finder',
    label: 'Finder',
    icon: 'folder',
    defaultSize: { width: 720, height: 500 },
    minSize: { width: 460, height: 360 },
    mobilePriority: 5,
  },
  timeline: {
    id: 'timeline',
    label: 'Timeline',
    icon: 'milestone',
    defaultSize: { width: 660, height: 520 },
    minSize: { width: 440, height: 360 },
    mobilePriority: 7,
  },
  cv: {
    id: 'cv',
    label: 'CV',
    icon: 'file-user',
    defaultSize: { width: 700, height: 560 },
    minSize: { width: 460, height: 380 },
    mobilePriority: 8,
  },
  contact: {
    id: 'contact',
    label: 'Contacto',
    icon: 'send',
    defaultSize: { width: 560, height: 430 },
    minSize: { width: 400, height: 320 },
    mobilePriority: 9,
  },
  settings: {
    id: 'settings',
    label: 'Ajustes',
    icon: 'settings',
    defaultSize: { width: 580, height: 460 },
    minSize: { width: 420, height: 340 },
    mobilePriority: 10,
  },
};
