import type { CSSProperties } from 'react';
import { APP_REGISTRY } from '../../apps/registry';
import { AppIcon } from '../../design-system/AppIcon';
import type { WindowInstance } from '../../window-manager/types';

interface MissionControlProps {
  windows: WindowInstance[];
  focusedWindowId: string | null;
  onClose(): void;
  onSelect(window: WindowInstance): void;
}

export function MissionControl({ windows, focusedWindowId, onClose, onSelect }: MissionControlProps) {
  const orderedWindows = [...windows].sort((left, right) => right.zIndex - left.zIndex);

  return (
    <div className="overlay-scrim mission-control-scrim" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="mission-control" role="dialog" aria-modal="true" aria-label="Mission Control">
        <header role="group" className="mission-control__header">
          <span>VISTA GLOBAL</span>
          <h1>Todo tu portfolio, de un vistazo.</h1>
          <button type="button" aria-label="Cerrar Mission Control" autoFocus onClick={onClose}>Cerrar</button>
        </header>
        <div className="mission-control__grid">
          {orderedWindows.map((window, index) => {
            const app = APP_REGISTRY[window.appId];
            const action = window.minimized ? 'Restaurar' : 'Activar';
            const active = window.id === focusedWindowId && !window.minimized;
            return (
              <button
                type="button"
                className="mission-control__window glass-surface"
                aria-label={`${action} ${app.label}`}
                data-mission-index={index}
                data-active={active.toString()}
                data-minimized={window.minimized.toString()}
                key={window.id}
                onClick={() => onSelect(window)}
                style={{ '--mission-index': index } as CSSProperties}
              >
                <span className="mission-control__chrome" aria-hidden="true">
                  <i /><i /><i />
                  <small>{app.label}</small>
                </span>
                <span className="mission-control__preview">
                  <span className="mission-control__canvas" aria-hidden="true">
                    <i /><i /><i /><i />
                  </span>
                  <span className="mission-control__identity">
                    <span className="mission-control__icon" aria-hidden="true">
                      <AppIcon iconId={window.appId} size={58} />
                    </span>
                    <span className="mission-control__copy">
                      <strong>{app.label}</strong>
                      <small>{window.minimized ? 'Minimizada · lista para restaurar' : 'Disponible en el escritorio'}</small>
                    </span>
                  </span>
                  <span className="mission-control__state" aria-hidden="true">
                    {active ? 'EN PRIMER PLANO' : window.minimized ? 'EN EL DOCK' : `NIVEL ${window.zIndex}`}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
