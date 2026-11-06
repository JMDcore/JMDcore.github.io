import { Activity, Compass, LayoutDashboard, Search, Wifi } from 'lucide-react';
import type { RefObject } from 'react';
import { APP_REGISTRY } from '../../apps/registry';
import type { WindowInstance } from '../../window-manager/types';

interface TopBarProps {
  focusedWindow?: WindowInstance;
  onStartTour(trigger: HTMLButtonElement): void;
  onOpenSpotlight(): void;
  onOpenMissionControl(trigger: HTMLButtonElement): void;
  searchButtonRef: RefObject<HTMLButtonElement | null>;
}

export function TopBar({
  focusedWindow,
  onStartTour,
  onOpenSpotlight,
  onOpenMissionControl,
  searchButtonRef,
}: TopBarProps) {
  const activeLabel = focusedWindow
    ? APP_REGISTRY[focusedWindow.appId].label
    : 'Escritorio';
  const time = new Intl.DateTimeFormat('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date());

  return (
    <div className="top-bar glass-surface" role="toolbar" aria-label="Barra de menú">
      <div className="top-bar__group">
        <span className="top-bar__mark" aria-label="JMDCore OS">
          JM
        </span>
        <strong>{activeLabel}</strong>
        <span className="top-bar__menu">Archivo</span>
        <span className="top-bar__menu">Ventana</span>
        <span className="top-bar__menu">Ayuda</span>
      </div>
      <div className="top-bar__group top-bar__status" aria-label="Estado del sistema">
        <button
          className="top-bar__tour"
          type="button"
          aria-label="Descubrir JMDCore"
          onClick={(event) => onStartTour(event.currentTarget)}
        >
          <Compass size={13} aria-hidden="true" />
          <span>Descubrir</span>
        </button>
        <span className="top-bar__live"><Activity size={13} /> Operativo</span>
        <button
          ref={searchButtonRef}
          className="top-bar__action"
          type="button"
          aria-label="Abrir Spotlight"
          title="Spotlight · Ctrl/⌘ K"
          onClick={onOpenSpotlight}
        >
          <Search size={14} aria-hidden="true" />
        </button>
        <button
          className="top-bar__action"
          type="button"
          aria-label="Mostrar Mission Control"
          title="Mission Control"
          onClick={(event) => onOpenMissionControl(event.currentTarget)}
        >
          <LayoutDashboard size={14} aria-hidden="true" />
        </button>
        <Wifi size={14} aria-label="Conexión disponible" />
        <time>{time}</time>
      </div>
    </div>
  );
}
