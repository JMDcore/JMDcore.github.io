import {
  Activity,
  Blocks,
  FileUser,
  Folder,
  GraduationCap,
  Milestone,
  Send,
  Settings,
  SquareTerminal,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import { APP_REGISTRY, type AppId } from '../../apps/registry';
import { portfolioContent } from '../../content/portfolio';

const icons: Record<AppId, LucideIcon> = {
  profile: UserRound,
  projects: Blocks,
  academy: GraduationCap,
  terminal: SquareTerminal,
  monitor: Activity,
  finder: Folder,
  timeline: Milestone,
  cv: FileUser,
  contact: Send,
  settings: Settings,
};

const orderedApps = (Object.keys(APP_REGISTRY) as AppId[]).sort(
  (left, right) => APP_REGISTRY[left].mobilePriority - APP_REGISTRY[right].mobilePriority,
);
const priorityApps: AppId[] = ['profile', 'projects', 'terminal', 'academy'];

interface MobileHomeProps {
  onOpen(appId: AppId): void;
}

function AppButton({ appId, onOpen }: { appId: AppId; onOpen(appId: AppId): void }) {
  const app = APP_REGISTRY[appId];
  const Icon = icons[appId];
  return (
    <button type="button" aria-label={`Abrir ${app.label}`} onClick={() => onOpen(appId)}>
      <span className={`mobile-app-icon mobile-app-icon--${appId}`}><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></span>
      <small>{app.label}</small>
    </button>
  );
}

export function MobileHome({ onOpen }: MobileHomeProps) {
  return (
    <main className="mobile-home" aria-label="Inicio JMDCore OS">
      <header className="mobile-home__header">
        <div><span>JMDCore OS</span><h1>Hola, soy José Miguel.</h1></div>
        <span className="mobile-home__avatar" aria-hidden="true">JM</span>
      </header>

      <section className="mobile-widgets" aria-label="Resumen">
        <button
          className="mobile-widget mobile-widget--profile"
          type="button"
          onClick={() => onOpen('profile')}
        >
          <span className="app-eyebrow">PERFIL</span>
          <strong>{portfolioContent.profile.headline}</strong>
          <small>{portfolioContent.profile.focus.join(' · ')}</small>
        </button>
        <section className="mobile-widget mobile-widget--system" aria-label="Estado del sistema">
          <span className="app-eyebrow">SISTEMA</span>
          <strong><Activity size={17} aria-hidden="true" /> 100% operativo</strong>
          <small>Experiencia local · sin telemetría</small>
        </section>
      </section>

      <section className="mobile-home__apps">
        <div className="mobile-section-title"><strong>Aplicaciones</strong><span>10 instaladas</span></div>
        <nav className="mobile-app-grid" aria-label="Todas las aplicaciones">
          {orderedApps.map((appId) => <AppButton key={appId} appId={appId} onOpen={onOpen} />)}
        </nav>
      </section>

      <div className="mobile-dock glass-surface" role="toolbar" aria-label="Aplicaciones prioritarias">
        {priorityApps.map((appId) => <AppButton key={appId} appId={appId} onOpen={onOpen} />)}
      </div>
    </main>
  );
}
