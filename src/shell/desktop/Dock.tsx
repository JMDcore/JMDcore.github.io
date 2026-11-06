import {
  Activity,
  Blocks,
  FileUser,
  Folder,
  GraduationCap,
  LayoutDashboard,
  Milestone,
  Send,
  Settings,
  SquareTerminal,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import { APP_REGISTRY, type AppId } from '../../apps/registry';
import type { WindowInstance } from '../../window-manager/types';

const icons: Record<AppId, LucideIcon> = {
  profile: UserRound,
  projects: Blocks,
  academy: GraduationCap,
  terminal: SquareTerminal,
  monitor: Activity,
  finder: Folder,
  timeline: Milestone,
  cv: FileUser,
  contact: Send,
  settings: Settings,
};

interface DockProps {
  windows: WindowInstance[];
  focusedWindowId: string | null;
  onAppClick(appId: AppId): void;
  onOpenMissionControl(trigger: HTMLButtonElement): void;
}

export function Dock({ windows, focusedWindowId, onAppClick, onOpenMissionControl }: DockProps) {
  return (
    <div className="dock glass-surface" role="toolbar" aria-label="Aplicaciones">
      {(Object.keys(APP_REGISTRY) as AppId[]).map((appId) => {
        const definition = APP_REGISTRY[appId];
        const window = windows.find((candidate) => candidate.appId === appId);
        const Icon = icons[appId];
        const active = window?.id === focusedWindowId && !window.minimized;

        return (
          <button
            className={`dock__app dock__app--${appId}`}
            type="button"
            key={appId}
            aria-label={`Abrir ${definition.label}`}
            title={definition.label}
            data-open={Boolean(window).toString()}
            data-active={active.toString()}
            onClick={() => onAppClick(appId)}
          >
            <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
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
      >
        <LayoutDashboard size={21} strokeWidth={1.8} aria-hidden="true" />
      </button>
    </div>
  );
}
