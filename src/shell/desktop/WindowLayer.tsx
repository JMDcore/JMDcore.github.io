import { AcademyApp } from '../../apps/academy/AcademyApp';
import { ContactApp } from '../../apps/contact/ContactApp';
import { FinderApp } from '../../apps/finder/FinderApp';
import { ProfileApp } from '../../apps/profile/ProfileApp';
import { ProjectsApp } from '../../apps/projects/ProjectsApp';
import { SettingsApp } from '../../apps/settings/SettingsApp';
import { TerminalApp } from '../../apps/terminal/TerminalApp';
import { AppErrorBoundary } from '../../apps/AppErrorBoundary';
import { APP_REGISTRY } from '../../apps/registry';
import { useWindowStore } from '../../window-manager/store';
import type { AppId } from '../../apps/registry';
import type { WindowInstance } from '../../window-manager/types';
import { WindowFrame } from './WindowFrame';

function AppContent({ appId }: { appId: AppId }) {
  switch (appId) {
    case 'profile': return <ProfileApp />;
    case 'projects': return <ProjectsApp />;
    case 'finder': return <FinderApp />;
    case 'academy': return <AcademyApp />;
    case 'contact': return <ContactApp />;
    case 'terminal': return <TerminalApp />;
    case 'settings': return <SettingsApp />;
  }
}

interface WindowLayerProps {
  windows: WindowInstance[];
  focusedWindowId: string | null;
  opaque: boolean;
  onMinimizeWindow(window: WindowInstance): void;
  onToggleMaximizeWindow(window: WindowInstance): void;
  onCloseWindow(window: WindowInstance): void;
}

export function WindowLayer({
  windows,
  focusedWindowId,
  opaque,
  onMinimizeWindow,
  onToggleMaximizeWindow,
  onCloseWindow,
}: WindowLayerProps) {
  const { dispatch, viewport } = useWindowStore();

  return windows
    .map((window) => (
      <WindowFrame
        key={window.id}
        window={window}
        viewport={viewport}
        active={window.id === focusedWindowId}
        opaque={opaque}
        hidden={window.minimized}
        onFocus={() => dispatch({ type: 'focus', windowId: window.id })}
        onMinimize={() => onMinimizeWindow(window)}
        onMaximize={() => onToggleMaximizeWindow(window)}
        onClose={() => onCloseWindow(window)}
        onGeometryChange={(geometry) =>
          dispatch({ type: 'setGeometry', windowId: window.id, geometry, viewport })
        }
      >
        <AppErrorBoundary appLabel={APP_REGISTRY[window.appId].label}>
          <AppContent appId={window.appId} />
        </AppErrorBoundary>
      </WindowFrame>
    ));
}
