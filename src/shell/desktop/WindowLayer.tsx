import { portfolioContent } from '../../content/portfolio';
import { APP_REGISTRY } from '../../apps/registry';
import { AcademyApp } from '../../apps/academy/AcademyApp';
import { ContactApp } from '../../apps/contact/ContactApp';
import { ProfileApp } from '../../apps/profile/ProfileApp';
import { ProjectsApp } from '../../apps/projects/ProjectsApp';
import { useWindowStore } from '../../window-manager/store';
import type { AppId } from '../../apps/registry';
import type { WindowInstance } from '../../window-manager/types';
import { WindowFrame } from './WindowFrame';

function PlaceholderApp({ appId }: { appId: AppId }) {
  if (appId === 'profile') {
    return <ProfileApp />;
  }

  if (appId === 'projects') {
    return <ProjectsApp />;
  }

  if (appId === 'academy') {
    return <AcademyApp />;
  }

  if (appId === 'contact') {
    return <ContactApp />;
  }

  if (appId === 'monitor') {
    return (
      <div className="monitor-preview">
        <div className="app-eyebrow">ESTADO DEL SISTEMA</div>
        <div className="monitor-preview__score">100<span>%</span></div>
        <p>Portfolio local operativo</p>
        <div className="monitor-preview__bars" aria-hidden="true">
          {[36, 58, 44, 72, 61, 88, 69, 94].map((height, index) => (
            <i key={index} style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="app-placeholder">
      <span className={`app-placeholder__icon app-placeholder__icon--${appId}`} aria-hidden="true" />
      <h2>{APP_REGISTRY[appId].label}</h2>
      <p>Aplicación preparada para integrarse en JMDCore OS.</p>
    </div>
  );
}

interface WindowLayerProps {
  windows: WindowInstance[];
  focusedWindowId: string | null;
  opaque: boolean;
}

export function WindowLayer({ windows, focusedWindowId, opaque }: WindowLayerProps) {
  const { dispatch, viewport } = useWindowStore();

  return windows
    .filter(({ minimized }) => !minimized)
    .sort((first, second) => first.zIndex - second.zIndex)
    .map((window) => (
      <WindowFrame
        key={window.id}
        window={window}
        viewport={viewport}
        active={window.id === focusedWindowId}
        opaque={opaque}
        onFocus={() => dispatch({ type: 'focus', windowId: window.id })}
        onMinimize={() => dispatch({ type: 'minimize', windowId: window.id })}
        onMaximize={() => dispatch({ type: 'toggleMaximize', windowId: window.id, viewport })}
        onClose={() => dispatch({ type: 'close', windowId: window.id })}
        onGeometryChange={(geometry) =>
          dispatch({ type: 'setGeometry', windowId: window.id, geometry, viewport })
        }
      >
        <PlaceholderApp appId={window.appId} />
      </WindowFrame>
    ));
}
