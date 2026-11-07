import { useRef } from 'react';
import { APP_REGISTRY, type AppId } from '../../apps/registry';
import { AppIcon } from '../../design-system/AppIcon';
import type { WindowInstance } from '../../window-manager/types';
import { calculateDockMotion } from './dock-motion';
import { prefersReducedWindowMotion } from './window-transition';

interface DockProps {
  windows: WindowInstance[];
  focusedWindowId: string | null;
  onAppClick(appId: AppId): void;
  onOpenMissionControl(trigger: HTMLButtonElement): void;
}

export function Dock({ windows, focusedWindowId, onAppClick, onOpenMissionControl }: DockProps) {
  const dockRef = useRef<HTMLDivElement>(null);

  function dockButtons() {
    return [...(dockRef.current?.querySelectorAll<HTMLButtonElement>('.dock__app') ?? [])];
  }

  function settleDock() {
    dockButtons().forEach((button) => {
      button.style.setProperty('--dock-scale', '1');
      button.style.setProperty('--dock-lift', '0px');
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
    const centres = buttons.map((button) => {
      const rect = button.getBoundingClientRect();
      return rect.left + rect.width / 2;
    });
    calculateDockMotion(pointerX, centres).forEach((motion, index) => {
      const button = buttons[index];
      if (!button) return;
      button.style.setProperty('--dock-scale', motion.scale.toString());
      button.style.setProperty('--dock-lift', `${motion.lift}px`);
      button.style.setProperty('--dock-influence', motion.influence.toString());
      button.style.zIndex = motion.influence > 0 ? Math.ceil(motion.influence * 10).toString() : '';
    });
  }

  function focusDockApp(button: HTMLButtonElement) {
    const rect = button.getBoundingClientRect();
    moveDockWave(rect.left + rect.width / 2);
  }

  return (
    <div
      ref={dockRef}
      className="dock glass-surface"
      role="toolbar"
      aria-label="Aplicaciones"
      onPointerMove={(event) => moveDockWave(event.clientX)}
      onPointerLeave={settleDock}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) settleDock();
      }}
    >
      {(Object.keys(APP_REGISTRY) as AppId[]).map((appId) => {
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
