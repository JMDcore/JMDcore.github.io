import { useEffect, useMemo } from 'react';
import type { AppId } from '../../apps/registry';
import { useWindowStore } from '../../window-manager/store';
import { Dock } from './Dock';
import { TopBar } from './TopBar';
import { WindowLayer } from './WindowLayer';

function desktopViewport() {
  return {
    width: Math.max(320, window.innerWidth),
    height: Math.max(420, window.innerHeight - 30),
  };
}

function requiresOpaqueGlass() {
  if (document.documentElement.classList.contains('no-backdrop-filter')) {
    return true;
  }
  return typeof CSS !== 'undefined' && !CSS.supports('backdrop-filter', 'blur(1px)');
}

export function DesktopShell() {
  const { windows, focusedWindowId, dispatch, setViewport } = useWindowStore();
  const opaque = requiresOpaqueGlass();
  const focusedWindow = useMemo(
    () => windows.find(({ id }) => id === focusedWindowId),
    [focusedWindowId, windows],
  );

  useEffect(() => {
    const resize = () => setViewport(desktopViewport());
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [setViewport]);

  function handleAppClick(appId: AppId) {
    const window = windows.find((candidate) => candidate.appId === appId);
    if (!window) {
      dispatch({ type: 'open', appId });
    } else if (window.minimized) {
      dispatch({ type: 'restore', windowId: window.id });
    } else {
      dispatch({ type: 'focus', windowId: window.id });
    }
  }

  return (
    <main className="desktop-shell" aria-label="Escritorio JMDCore OS">
      <div className="desktop-shell__aurora desktop-shell__aurora--one" aria-hidden="true" />
      <div className="desktop-shell__aurora desktop-shell__aurora--two" aria-hidden="true" />
      <TopBar focusedWindow={focusedWindow} />
      <div className="desktop-workspace">
        <WindowLayer
          windows={windows}
          focusedWindowId={focusedWindowId}
          opaque={opaque}
        />
        <div className="desktop-note glass-surface" aria-label="Ahora mismo">
          <span>AHORA MISMO</span>
          <strong>Construyendo productos y terminando el grado.</strong>
        </div>
      </div>
      <Dock
        windows={windows}
        focusedWindowId={focusedWindowId}
        onAppClick={handleAppClick}
      />
    </main>
  );
}
