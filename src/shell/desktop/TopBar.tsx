import { Activity, Compass, LayoutDashboard, Search, Wifi } from 'lucide-react';
import type { RefObject } from 'react';
import { APP_REGISTRY } from '../../apps/registry';
import { BrandMark } from '../../design-system/BrandMark';
import type { WindowInstance } from '../../window-manager/types';
import { DesktopMenuBar } from './DesktopMenuBar';

interface TopBarProps {
  focusedWindow?: WindowInstance;
  onStartTour(trigger: HTMLButtonElement): void;
  onOpenSpotlight(): void;
  onOpenMissionControl(trigger: HTMLButtonElement): void;
  onResetDesktop(): void;
  onMinimizeFocused(): void;
  onToggleMaximizeFocused(): void;
  onCloseFocused(): void;
  onOpenContact(): void;
  searchButtonRef: RefObject<HTMLButtonElement | null>;
}

export function TopBar({
  focusedWindow,
  onStartTour,
  onOpenSpotlight,
  onOpenMissionControl,
  onResetDesktop,
  onMinimizeFocused,
  onToggleMaximizeFocused,
  onCloseFocused,
  onOpenContact,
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
        <span className="top-bar__mark">
          <BrandMark variant="symbol" title="JMDCore OS" />
        </span>
        <strong>{activeLabel}</strong>
        <DesktopMenuBar
          focusedWindow={focusedWindow}
          onOpenSpotlight={onOpenSpotlight}
          onResetDesktop={onResetDesktop}
          onMinimizeFocused={onMinimizeFocused}
          onToggleMaximizeFocused={onToggleMaximizeFocused}
          onCloseFocused={onCloseFocused}
          onOpenMissionControl={onOpenMissionControl}
          onStartTour={onStartTour}
          onOpenContact={onOpenContact}
        />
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
