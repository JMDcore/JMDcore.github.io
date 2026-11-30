import {
  Activity,
  Compass,
  MapPin,
} from 'lucide-react';
import profilePhoto from '../../assets/jose-miguel-diaz-profile.png';
import { APP_REGISTRY, type AppId } from '../../apps/registry';
import { portfolioContent } from '../../content/portfolio';
import { AppIcon } from '../../design-system/AppIcon';
import { BrandMark } from '../../design-system/BrandMark';

const orderedApps = (Object.keys(APP_REGISTRY) as AppId[]).sort(
  (left, right) => APP_REGISTRY[left].mobilePriority - APP_REGISTRY[right].mobilePriority,
);
const priorityApps: AppId[] = ['profile', 'projects', 'terminal', 'academy'];

interface MobileHomeProps {
  onOpen(appId: AppId): void;
  onStartTour?(trigger: HTMLElement): void;
}

function AppButton({ appId, onOpen }: { appId: AppId; onOpen(appId: AppId): void }) {
  const app = APP_REGISTRY[appId];
  return (
    <button type="button" aria-label={`Abrir ${app.label}`} onClick={() => onOpen(appId)}>
      <span className="mobile-app-icon"><AppIcon iconId={appId} /></span>
      <small>{app.label}</small>
    </button>
  );
}

export function MobileHome({ onOpen, onStartTour }: MobileHomeProps) {
  return (
    <main className="mobile-home" aria-label="Inicio JMDCore OS">
      <header className="mobile-home__header">
        <img
          className="mobile-home__portrait"
          src={profilePhoto}
          alt="Fotografía de José Miguel Díaz"
        />
        <div>
          <div className="mobile-home__brand">
            <BrandMark variant="symbol" />
            <span>JMDCore OS</span>
          </div>
          <h1>{portfolioContent.profile.name}</h1>
          <p>{portfolioContent.profile.role}</p>
        </div>
      </header>

      <button
        className="mobile-tour-cta glass-surface"
        type="button"
        onClick={(event) => onStartTour?.(event.currentTarget)}
      >
        <span className="mobile-tour-cta__icon"><Compass size={20} aria-hidden="true" /></span>
        <span><strong>Descubrir JMDCore</strong><small>Una visita guiada por el escritorio</small></span>
      </button>

      <section className="mobile-widgets" aria-label="Resumen">
        <button
          className="mobile-widget mobile-widget--profile"
          type="button"
          onClick={() => onOpen('profile')}
        >
          <span className="app-eyebrow">PERFIL PROFESIONAL</span>
          <strong>{portfolioContent.profile.headline}</strong>
          <span className="mobile-widget__meta">
            <small><MapPin size={14} aria-hidden="true" /> {portfolioContent.cv.location}</small>
            <small>Ver perfil</small>
          </span>
        </button>
        <section className="mobile-widget mobile-widget--system" aria-label="Estado del sistema">
          <span className="mobile-widget__status-icon"><Activity size={18} aria-hidden="true" /></span>
          <strong>100% operativo</strong>
          <small>Experiencia local · sin telemetría</small>
        </section>
      </section>

      <section className="mobile-home__apps">
        <div className="mobile-section-title"><strong>Aplicaciones</strong><span>{orderedApps.length} instaladas</span></div>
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
