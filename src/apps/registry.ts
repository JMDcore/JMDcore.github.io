export type AppId =
  | 'profile'
  | 'projects'
  | 'finder'
  | 'academy'
  | 'terminal'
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
    defaultSize: { width: 980, height: 700 },
    minSize: { width: 480, height: 400 },
    mobilePriority: 1,
  },
  projects: {
    id: 'projects',
    label: 'Proyectos',
    icon: 'blocks',
    defaultSize: { width: 940, height: 660 },
    minSize: { width: 500, height: 420 },
    mobilePriority: 2,
  },
  finder: {
    id: 'finder',
    label: 'Finder',
    icon: 'folder',
    defaultSize: { width: 860, height: 600 },
    minSize: { width: 460, height: 360 },
    mobilePriority: 3,
  },
  academy: {
    id: 'academy',
    label: 'Academy',
    icon: 'graduation-cap',
    defaultSize: { width: 820, height: 670 },
    minSize: { width: 460, height: 380 },
    mobilePriority: 5,
  },
  terminal: {
    id: 'terminal',
    label: 'Terminal',
    icon: 'square-terminal',
    defaultSize: { width: 780, height: 500 },
    minSize: { width: 440, height: 300 },
    mobilePriority: 4,
  },
  contact: {
    id: 'contact',
    label: 'Contacto',
    icon: 'send',
    defaultSize: { width: 780, height: 500 },
    minSize: { width: 400, height: 320 },
    mobilePriority: 9,
  },
  settings: {
    id: 'settings',
    label: 'Ajustes',
    icon: 'settings',
    defaultSize: { width: 680, height: 540 },
    minSize: { width: 420, height: 340 },
    mobilePriority: 10,
  },
};
