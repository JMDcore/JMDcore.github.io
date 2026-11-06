import type { AppId } from '../../apps/registry';
import { usePortfolioRoute } from '../../routing/PortfolioRouter';
import { navigateToRoute } from '../../routing/portfolio-route';
import { MobileAppView } from './MobileAppView';
import { MobileHome } from './MobileHome';

interface MobileShellProps {
  onStartTour?(trigger: HTMLElement): void;
}

export function MobileShell({ onStartTour }: MobileShellProps = {}) {
  const route = usePortfolioRoute();
  const activeApp: AppId | null =
    route.kind === 'app' ? route.appId : route.kind === 'project' ? 'projects' : null;

  if (activeApp) {
    return (
      <MobileAppView
        appId={activeApp}
        onHome={() => navigateToRoute({ kind: 'home' })}
      />
    );
  }

  return (
    <MobileHome
      onOpen={(appId) => navigateToRoute({ kind: 'app', appId })}
      onStartTour={(trigger) => onStartTour?.(trigger)}
    />
  );
}
