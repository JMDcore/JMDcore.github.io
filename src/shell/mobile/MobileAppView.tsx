import { ChevronLeft } from 'lucide-react';
import { AcademyApp } from '../../apps/academy/AcademyApp';
import { ContactApp } from '../../apps/contact/ContactApp';
import { FinderApp } from '../../apps/finder/FinderApp';
import { ProfileApp } from '../../apps/profile/ProfileApp';
import { ProjectsApp } from '../../apps/projects/ProjectsApp';
import { APP_REGISTRY, type AppId } from '../../apps/registry';
import { SettingsApp } from '../../apps/settings/SettingsApp';
import { TerminalApp } from '../../apps/terminal/TerminalApp';
import { AppErrorBoundary } from '../../apps/AppErrorBoundary';

function MobileAppContent({ appId }: { appId: AppId }) {
  switch (appId) {
    case 'profile': return <ProfileApp />;
    case 'projects': return <ProjectsApp />;
    case 'finder': return <FinderApp />;
    case 'academy': return <AcademyApp />;
    case 'terminal': return <TerminalApp />;
    case 'contact': return <ContactApp />;
    case 'settings': return <SettingsApp />;
  }
}

interface MobileAppViewProps {
  appId: AppId;
  onHome(): void;
}

export function MobileAppView({ appId, onHome }: MobileAppViewProps) {
  const app = APP_REGISTRY[appId];
  return (
    <main className="mobile-app-view" aria-label={`Aplicación ${app.label}`}>
      <header className="mobile-app-view__bar">
        <button
          type="button"
          aria-label="Volver al inicio"
          data-tour-focus-fallback
          onClick={onHome}
        >
          <ChevronLeft size={24} aria-hidden="true" />
          <span>Inicio</span>
        </button>
        <strong>{app.label}</strong>
        <span aria-hidden="true" />
      </header>
      <div className={`mobile-app-view__content mobile-app-view__content--${appId}`}>
        <AppErrorBoundary appLabel={app.label}>
          <MobileAppContent appId={appId} />
        </AppErrorBoundary>
      </div>
    </main>
  );
}
