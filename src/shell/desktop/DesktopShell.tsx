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
import { DesktopContactWidget } from './DesktopContactWidget';
import { animateDockLaunch } from './dock-motion';
import { TopBar } from './TopBar';
import { WindowLayer } from './WindowLayer';
import {
  animateWindowGeometry,
  animateWindowFromDock,
  animateWindowToDock,
  prefersReducedWindowMotion,
  type WindowExitKind,
} from './window-transition';

function desktopViewport() {
  return {
    width: Math.max(320, window.innerWidth),
    height: Math.max(1, window.innerHeight - 30),
  };
}

function requiresOpaqueGlass() {
  if (document.documentElement.classList.contains('no-backdrop-filter')) {
    return true;
  }
  return typeof CSS !== 'undefined' && !CSS.supports('backdrop-filter', 'blur(1px)');
}

interface DesktopShellProps {
  onStartTour?(trigger: HTMLElement): void;
}

export function DesktopShell({ onStartTour }: DesktopShellProps = {}) {
  const { windows, focusedWindowId, dispatch, resetDesktop, setViewport } = useWindowStore();
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [missionControlOpen, setMissionControlOpen] = useState(false);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const spotlightReturnFocusRef = useRef<HTMLButtonElement | null>(null);
  const missionReturnFocusRef = useRef<HTMLElement | null>(null);
  const transitioningWindowsRef = useRef(new Set<string>());
  const transitionSequenceRef = useRef(0);
  const windowTransitionTokensRef = useRef(new Map<string, number>());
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
    queueMicrotask(() => (spotlightReturnFocusRef.current ?? searchButtonRef.current)?.focus());
  }, []);

  const closeMissionControl = useCallback(() => {
    setMissionControlOpen(false);
    queueMicrotask(() => missionReturnFocusRef.current?.focus());
  }, []);

  const openMissionControl = useCallback((trigger: HTMLButtonElement) => {
    missionReturnFocusRef.current = trigger;
    setSpotlightOpen(false);
    setMissionControlOpen(true);
  }, []);

  const openSpotlight = useCallback((trigger: HTMLButtonElement | null) => {
    spotlightReturnFocusRef.current = trigger ?? searchButtonRef.current;
    setMissionControlOpen(false);
    setSpotlightOpen(true);
  }, []);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLocaleLowerCase() === 'k') {
        event.preventDefault();
        openSpotlight(searchButtonRef.current);
      } else if (event.key === 'Escape') {
        if (spotlightOpen) closeSpotlight();
        if (missionControlOpen) closeMissionControl();
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [closeMissionControl, closeSpotlight, missionControlOpen, openSpotlight, spotlightOpen]);

  function activateApp(appId: AppId) {
    const window = windows.find((candidate) => candidate.appId === appId);
    if (!window) {
      openWindowFromDock(appId);
    } else {
      invalidateWindowTransition(window.id);
      if (window.minimized) {
        dispatch({ type: 'restore', windowId: window.id });
      } else {
        dispatch({ type: 'focus', windowId: window.id });
      }
    }
  }

  function windowFrame(windowId: string) {
    return document.querySelector<HTMLElement>(`[data-window-id="${windowId}"]`);
  }

  function dockIcon(appId: AppId) {
    return document.querySelector<HTMLElement>(`[data-dock-app="${appId}"]`);
  }

  function beginWindowTransition(windowId: string) {
    const token = ++transitionSequenceRef.current;
    windowTransitionTokensRef.current.set(windowId, token);
    transitioningWindowsRef.current.add(windowId);
    return token;
  }

  function isCurrentWindowTransition(windowId: string, token: number) {
    return windowTransitionTokensRef.current.get(windowId) === token;
  }

  function finishWindowTransition(windowId: string, token: number) {
    if (!isCurrentWindowTransition(windowId, token)) return;
    windowTransitionTokensRef.current.delete(windowId);
    transitioningWindowsRef.current.delete(windowId);
  }

  function invalidateWindowTransition(windowId: string) {
    if (!transitioningWindowsRef.current.has(windowId)) return;
    windowTransitionTokensRef.current.set(windowId, ++transitionSequenceRef.current);
    windowFrame(windowId)?.getAnimations?.().forEach((animation) => animation.cancel());
    transitioningWindowsRef.current.delete(windowId);
  }

  function invalidateAllWindowTransitions() {
    [...transitioningWindowsRef.current].forEach(invalidateWindowTransition);
  }

  function openWindowFromDock(appId: AppId) {
    const windowId = `window-${appId}`;
    const icon = dockIcon(appId);

    if (prefersReducedWindowMotion()) {
      dispatch({ type: 'open', appId });
      return;
    }

    const token = beginWindowTransition(windowId);
    void animateDockLaunch(icon);
    dispatch({ type: 'open', appId });
    requestAnimationFrame(() => {
      if (!isCurrentWindowTransition(windowId, token)) return;
      void animateWindowFromDock(windowFrame(windowId), icon, 'open')
        .finally(() => finishWindowTransition(windowId, token));
    });
  }

  async function requestWindowExit(window: WindowInstance, kind: WindowExitKind) {
    if (transitioningWindowsRef.current.has(window.id)) return;
    const frame = windowFrame(window.id);
    const icon = dockIcon(window.appId);
    const action = { type: kind, windowId: window.id } as const;

    if (!frame || !icon || prefersReducedWindowMotion() || typeof frame.animate !== 'function') {
      dispatch(action);
      return;
    }

    const token = beginWindowTransition(window.id);
    try {
      await animateWindowToDock(frame, icon, kind);
      if (isCurrentWindowTransition(window.id, token)) dispatch(action);
    } finally {
      finishWindowTransition(window.id, token);
    }
  }

  function restoreWindowFromDock(window: WindowInstance) {
    if (transitioningWindowsRef.current.has(window.id)) return;
    const token = beginWindowTransition(window.id);
    dispatch({ type: 'restore', windowId: window.id });
    requestAnimationFrame(() => {
      if (!isCurrentWindowTransition(window.id, token)) return;
      void animateWindowFromDock(windowFrame(window.id), dockIcon(window.appId))
        .finally(() => finishWindowTransition(window.id, token));
    });
  }

  function requestToggleMaximize(window: WindowInstance) {
    invalidateWindowTransition(window.id);
    const frame = windowFrame(window.id);
    const from = frame?.parentElement?.getBoundingClientRect();
    const action = {
      type: 'toggleMaximize',
      windowId: window.id,
      viewport: desktopViewport(),
    } as const;

    if (!frame || !from || prefersReducedWindowMotion() || typeof frame.animate !== 'function') {
      dispatch(action);
      return;
    }

    const token = beginWindowTransition(window.id);
    dispatch(action);
    requestAnimationFrame(() => {
      if (!isCurrentWindowTransition(window.id, token)) return;
      void animateWindowGeometry(windowFrame(window.id), from)
        .finally(() => finishWindowTransition(window.id, token));
    });
  }

  function handleDockAppClick(appId: AppId) {
    const window = windows.find((candidate) => candidate.appId === appId);
    if (window?.minimized) {
      restoreWindowFromDock(window);
    } else {
      activateApp(appId);
    }
    navigateToRoute({ kind: 'app', appId });
  }

  function handleRoute(route: PortfolioRoute) {
    if (route.kind === 'app') activateApp(route.appId);
    if (route.kind === 'project') activateApp('projects');
    navigateToRoute(route);
    closeSpotlight();
  }

  function handleMissionSelect(window: WindowInstance) {
    dispatch({ type: window.minimized ? 'restore' : 'focus', windowId: window.id });
    setMissionControlOpen(false);
    queueMicrotask(() => {
      document.querySelector<HTMLElement>(`[data-window-id="${window.id}"]`)?.focus();
    });
  }

  return (
    <main className="desktop-shell" aria-label="Escritorio JMDCore OS">
      <div className="desktop-shell__aurora desktop-shell__aurora--one" aria-hidden="true" />
      <div className="desktop-shell__aurora desktop-shell__aurora--two" aria-hidden="true" />
      <div
        className="desktop-shell__surface"
        inert={spotlightOpen || missionControlOpen ? true : undefined}
      >
        <TopBar
          focusedWindow={focusedWindow}
          onStartTour={(trigger) => onStartTour?.(trigger)}
          onOpenSpotlight={() => openSpotlight(searchButtonRef.current)}
          onOpenMissionControl={openMissionControl}
          onResetDesktop={() => {
            invalidateAllWindowTransitions();
            resetDesktop(desktopViewport());
            navigateToRoute({ kind: 'home' });
          }}
          onMinimizeFocused={() => {
            if (focusedWindow) void requestWindowExit(focusedWindow, 'minimize');
          }}
          onToggleMaximizeFocused={() => {
            if (focusedWindow) requestToggleMaximize(focusedWindow);
          }}
          onCloseFocused={() => {
            if (focusedWindow) void requestWindowExit(focusedWindow, 'close');
          }}
          onOpenContact={() => handleDockAppClick('contact')}
          searchButtonRef={searchButtonRef}
        />
        <div className="desktop-workspace">
          <WindowLayer
            windows={windows}
            focusedWindowId={focusedWindowId}
            opaque={opaque}
            onMinimizeWindow={(window) => { void requestWindowExit(window, 'minimize'); }}
            onToggleMaximizeWindow={requestToggleMaximize}
            onCloseWindow={(window) => { void requestWindowExit(window, 'close'); }}
          />
          <DesktopContactWidget />
        </div>
        <Dock
          windows={windows}
          focusedWindowId={focusedWindowId}
          onAppClick={handleDockAppClick}
          onOpenSpotlight={openSpotlight}
          onOpenMissionControl={openMissionControl}
        />
      </div>
      {spotlightOpen ? (
        <Spotlight index={searchIndex} onActivate={handleRoute} onClose={closeSpotlight} />
      ) : null}
      {missionControlOpen ? (
        <MissionControl
          windows={windows}
          focusedWindowId={focusedWindowId}
          onClose={closeMissionControl}
          onSelect={handleMissionSelect}
        />
      ) : null}
    </main>
  );
}
