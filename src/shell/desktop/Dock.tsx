import { useEffect, useRef } from 'react';
import { APP_REGISTRY, type AppId } from '../../apps/registry';
import { AppIcon } from '../../design-system/AppIcon';
import type { WindowInstance } from '../../window-manager/types';
import { calculateDockMotion } from './dock-motion';
import { prefersReducedWindowMotion } from './window-transition';

interface DockProps {
  windows: WindowInstance[];
  focusedWindowId: string | null;
  onAppClick(appId: AppId): void;
  onOpenSpotlight(trigger: HTMLButtonElement): void;
  onOpenMissionControl(trigger: HTMLButtonElement): void;
}

const DOCK_APP_IDS: AppId[] = ['finder', 'profile', 'projects', 'academy', 'terminal', 'contact'];

export function Dock({
  windows,
  focusedWindowId,
  onAppClick,
  onOpenSpotlight,
  onOpenMissionControl,
}: DockProps) {
  const dockRef = useRef<HTMLDivElement>(null);
  const pointerFrameRef = useRef<number | null>(null);
  const pointerXRef = useRef(0);

  useEffect(() => () => {
    if (pointerFrameRef.current !== null) cancelAnimationFrame(pointerFrameRef.current);
  }, []);

  function dockButtons() {
    return [...(dockRef.current?.querySelectorAll<HTMLButtonElement>('.dock__app') ?? [])];
  }

  function settleDock() {
    if (pointerFrameRef.current !== null) {
      cancelAnimationFrame(pointerFrameRef.current);
      pointerFrameRef.current = null;
    }
    dockButtons().forEach((button) => {
      button.style.setProperty('--dock-scale', '1');
      button.style.setProperty('--dock-lift', '0px');
      button.style.setProperty('--dock-tooltip-offset', '0px');
      button.style.setProperty('--dock-influence', '0');
      button.style.zIndex = '';
    });
  }

  function moveDockWave(pointerX: number) {
    if (prefersReducedWindowMotion()) {
      settleDock();
      return;
    }

    dockRef.current?.getAnimations?.().forEach((animation) => animation.cancel());
    const buttons = dockButtons();
    const rects = buttons.map((button) => button.getBoundingClientRect());
    const centres = rects.map((rect) => {
      return rect.left + rect.width / 2;
    });
    calculateDockMotion(pointerX, centres).forEach((motion, index) => {
      const button = buttons[index];
      if (!button) return;
      button.style.setProperty('--dock-scale', motion.scale.toString());
      button.style.setProperty('--dock-lift', `${motion.lift}px`);
      button.style.setProperty(
        '--dock-tooltip-offset',
        `${motion.lift + (motion.scale - 1) * (rects[index]?.height ?? 0)}px`,
      );
      button.style.setProperty('--dock-influence', motion.influence.toString());
      button.style.zIndex = motion.influence > 0 ? Math.ceil(motion.influence * 10).toString() : '';
    });
  }

  function focusDockApp(button: HTMLButtonElement) {
    const rect = button.getBoundingClientRect();
    moveDockWave(rect.left + rect.width / 2);
  }

  function scheduleDockWave(pointerX: number) {
    pointerXRef.current = pointerX;
    if (pointerFrameRef.current !== null) return;

    pointerFrameRef.current = requestAnimationFrame(() => {
      pointerFrameRef.current = null;
      moveDockWave(pointerXRef.current);
    });
  }

  return (
    <div
      ref={dockRef}
      className="dock glass-surface"
      role="toolbar"
      aria-label="Aplicaciones"
      onPointerMove={(event) => scheduleDockWave(event.clientX)}
      onPointerLeave={settleDock}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) settleDock();
      }}
    >
      {DOCK_APP_IDS.map((appId) => {
        const definition = APP_REGISTRY[appId];
        const window = windows.find((candidate) => candidate.appId === appId);
        const active = window?.id === focusedWindowId && !window.minimized;

        return (
          <button
            className={`dock__app dock__app--${appId}`}
            type="button"
            key={appId}
            aria-label={`Abrir ${definition.label}`}
            title={definition.label}
            data-dock-app={appId}
            data-open={Boolean(window).toString()}
            data-active={active.toString()}
            onClick={() => onAppClick(appId)}
            onFocus={(event) => focusDockApp(event.currentTarget)}
          >
            <span className="dock__icon-motion" aria-hidden="true">
              <AppIcon iconId={appId} />
            </span>
            {window ? <span className="dock__indicator" aria-hidden="true" /> : null}
          </button>
        );
      })}
      <span className="dock__separator" aria-hidden="true" />
      <button
        className="dock__app dock__app--spotlight"
        type="button"
        aria-label="Abrir Spotlight"
        title="Spotlight · Ctrl/⌘ K"
        onClick={(event) => onOpenSpotlight(event.currentTarget)}
        onFocus={(event) => focusDockApp(event.currentTarget)}
      >
        <span className="dock__icon-motion" aria-hidden="true">
          <AppIcon iconId="spotlight" />
        </span>
      </button>
      <button
        className="dock__app dock__app--mission"
        type="button"
        aria-label="Mostrar Mission Control"
        title="Mission Control"
        onClick={(event) => onOpenMissionControl(event.currentTarget)}
        onFocus={(event) => focusDockApp(event.currentTarget)}
      >
        <span className="dock__icon-motion" aria-hidden="true">
          <AppIcon iconId="mission" />
        </span>
      </button>
    </div>
  );
}
