import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { AppId } from '../../apps/registry';
import { portfolioContent } from '../../content/portfolio';
import { navigateToRoute, type PortfolioRoute } from '../../routing/portfolio-route';
import { useWindowStore } from '../../window-manager/store';
import type { WindowInstance } from '../../window-manager/types';
import { MissionControl } from '../mission-control/MissionControl';
import { Spotlight } from '../spotlight/Spotlight';
import { buildSearchIndex } from '../spotlight/search';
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
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [missionControlOpen, setMissionControlOpen] = useState(false);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const opaque = requiresOpaqueGlass();
  const searchIndex = useMemo(() => buildSearchIndex(portfolioContent), []);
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

  const closeSpotlight = useCallback(() => {
    setSpotlightOpen(false);
    queueMicrotask(() => searchButtonRef.current?.focus());
  }, []);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLocaleLowerCase() === 'k') {
        event.preventDefault();
        setMissionControlOpen(false);
        setSpotlightOpen(true);
      } else if (event.key === 'Escape') {
        if (spotlightOpen) closeSpotlight();
        if (missionControlOpen) setMissionControlOpen(false);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [closeSpotlight, missionControlOpen, spotlightOpen]);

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

  function handleRoute(route: PortfolioRoute) {
    if (route.kind === 'app') handleAppClick(route.appId);
    if (route.kind === 'project') handleAppClick('projects');
    navigateToRoute(route);
    closeSpotlight();
  }

  function handleMissionSelect(window: WindowInstance) {
    dispatch({ type: window.minimized ? 'restore' : 'focus', windowId: window.id });
    setMissionControlOpen(false);
  }

  return (
    <main className="desktop-shell" aria-label="Escritorio JMDCore OS">
      <div className="desktop-shell__aurora desktop-shell__aurora--one" aria-hidden="true" />
      <div className="desktop-shell__aurora desktop-shell__aurora--two" aria-hidden="true" />
      <TopBar
        focusedWindow={focusedWindow}
        onOpenSpotlight={() => {
          setMissionControlOpen(false);
          setSpotlightOpen(true);
        }}
        onOpenMissionControl={() => {
          setSpotlightOpen(false);
          setMissionControlOpen(true);
        }}
        searchButtonRef={searchButtonRef}
      />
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
        onOpenMissionControl={() => {
          setSpotlightOpen(false);
          setMissionControlOpen(true);
        }}
      />
      {spotlightOpen ? (
        <Spotlight index={searchIndex} onActivate={handleRoute} onClose={closeSpotlight} />
      ) : null}
      {missionControlOpen ? (
        <MissionControl
          windows={windows}
          onClose={() => setMissionControlOpen(false)}
          onSelect={handleMissionSelect}
        />
      ) : null}
    </main>
  );
}
