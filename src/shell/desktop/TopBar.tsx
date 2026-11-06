import { Activity, LayoutDashboard, Search, Wifi } from 'lucide-react';
import type { RefObject } from 'react';
import { APP_REGISTRY } from '../../apps/registry';
import type { WindowInstance } from '../../window-manager/types';

interface TopBarProps {
  focusedWindow?: WindowInstance;
  onOpenSpotlight(): void;
  onOpenMissionControl(): void;
  searchButtonRef: RefObject<HTMLButtonElement | null>;
}

export function TopBar({
  focusedWindow,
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
    <header className="top-bar glass-surface" role="banner">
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
          onClick={onOpenMissionControl}
        >
          <LayoutDashboard size={14} aria-hidden="true" />
        </button>
        <Wifi size={14} aria-label="Conexión disponible" />
        <time>{time}</time>
      </div>
    </header>
  );
}
