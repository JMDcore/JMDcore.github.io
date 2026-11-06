import { Maximize2 } from 'lucide-react';
import { APP_REGISTRY } from '../../apps/registry';
import type { WindowInstance } from '../../window-manager/types';

interface MissionControlProps {
  windows: WindowInstance[];
  onClose(): void;
  onSelect(window: WindowInstance): void;
}

export function MissionControl({ windows, onClose, onSelect }: MissionControlProps) {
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
          {orderedWindows.map((window) => {
            const app = APP_REGISTRY[window.appId];
            const action = window.minimized ? 'Restaurar' : 'Activar';
            return (
              <button
                type="button"
                className="mission-control__window glass-surface"
                aria-label={`${action} ${app.label}`}
                data-minimized={window.minimized.toString()}
                key={window.id}
                onClick={() => onSelect(window)}
              >
                <span className="mission-control__chrome" aria-hidden="true">
                  <i /><i /><i />
                  <small>{app.label}</small>
                </span>
                <span className="mission-control__preview">
                  <Maximize2 size={24} aria-hidden="true" />
                  <strong>{app.label}</strong>
                  <small>{window.minimized ? 'Minimizada · lista para restaurar' : 'Ventana activa'}</small>
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
