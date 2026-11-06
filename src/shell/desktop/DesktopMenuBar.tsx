import {
  Compass,
  LayoutDashboard,
  Maximize2,
  Minimize2,
  RotateCcw,
  Search,
  Send,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import type { WindowInstance } from '../../window-manager/types';
import { APP_REGISTRY } from '../../apps/registry';

type MenuId = 'file' | 'window' | 'help';

interface DesktopMenuBarProps {
  focusedWindow?: WindowInstance;
  onOpenSpotlight(): void;
  onResetDesktop(): void;
  onMinimizeFocused(): void;
  onToggleMaximizeFocused(): void;
  onCloseFocused(): void;
  onOpenMissionControl(trigger: HTMLButtonElement): void;
  onStartTour(trigger: HTMLButtonElement): void;
  onOpenContact(): void;
}

interface MenuItemProps {
  children: ReactNode;
  icon: ReactNode;
  shortcut?: string;
  disabled?: boolean;
  onSelect(): void;
}

interface MenuTriggerProps {
  id: MenuId;
  label: string;
  expanded: boolean;
  triggerRef(node: HTMLButtonElement | null): void;
  onToggle(): void;
  onSwitch(): void;
  onOpenWithKeyboard(): void;
}

function MenuTrigger({
  id,
  label,
  expanded,
  triggerRef,
  onToggle,
  onSwitch,
  onOpenWithKeyboard,
}: MenuTriggerProps) {
  return (
    <button
      ref={triggerRef}
      className="top-bar__menu"
      type="button"
      aria-haspopup="menu"
      aria-expanded={expanded}
      data-menu-trigger={id}
      onClick={onToggle}
      onPointerEnter={onSwitch}
      onKeyDown={(event) => {
        if (event.key === 'ArrowDown') {
          event.preventDefault();
          onOpenWithKeyboard();
        }
      }}
    >
      {label}
    </button>
  );
}

function MenuItem({ children, icon, shortcut, disabled, onSelect }: MenuItemProps) {
  return (
    <button
      className="desktop-menu__item"
      type="button"
      role="menuitem"
      disabled={disabled}
      onClick={onSelect}
    >
      <span className="desktop-menu__item-icon" aria-hidden="true">{icon}</span>
      <span>{children}</span>
      {shortcut ? <kbd aria-hidden="true">{shortcut}</kbd> : null}
    </button>
  );
}

export function DesktopMenuBar({
  focusedWindow,
  onOpenSpotlight,
  onResetDesktop,
  onMinimizeFocused,
  onToggleMaximizeFocused,
  onCloseFocused,
  onOpenMissionControl,
  onStartTour,
  onOpenContact,
}: DesktopMenuBarProps) {
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Partial<Record<MenuId, HTMLButtonElement | null>>>({});
  const focusedLabel = focusedWindow ? APP_REGISTRY[focusedWindow.appId].label : 'ventana';

  function closeMenu(restoreFocus = false) {
    const menuToRestore = openMenu;
    setOpenMenu(null);
    if (restoreFocus && menuToRestore) {
      queueMicrotask(() => buttonRefs.current[menuToRestore]?.focus());
    }
  }

  function run(action: () => void) {
    setOpenMenu(null);
    action();
  }

  function openAndFocusFirst(menuId: MenuId) {
    setOpenMenu(menuId);
    queueMicrotask(() => {
      containerRef.current
        ?.querySelector<HTMLElement>(`[data-menu-panel="${menuId}"] [role="menuitem"]:not(:disabled)`)
        ?.focus();
    });
  }

  useEffect(() => {
    if (!openMenu) return undefined;
    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) closeMenu();
    };
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openMenu]);

  function handleMenuKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    const items = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)')];
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    let nextIndex: number | undefined;
    if (event.key === 'ArrowDown') nextIndex = (index + 1) % items.length;
    if (event.key === 'ArrowUp') nextIndex = (index - 1 + items.length) % items.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = items.length - 1;
    if (nextIndex === undefined) return;
    event.preventDefault();
    items[nextIndex]?.focus();
  }

  return (
    <div className="desktop-menu-bar" ref={containerRef}>
      <div className="desktop-menu">
        <MenuTrigger
          id="file"
          label="Archivo"
          expanded={openMenu === 'file'}
          triggerRef={(node) => { buttonRefs.current.file = node; }}
          onToggle={() => setOpenMenu((current) => current === 'file' ? null : 'file')}
          onSwitch={() => { if (openMenu && openMenu !== 'file') setOpenMenu('file'); }}
          onOpenWithKeyboard={() => openAndFocusFirst('file')}
        />
        {openMenu === 'file' ? (
          <div
            className="desktop-menu__panel"
            role="menu"
            aria-label="Archivo"
            data-menu-panel="file"
            onKeyDown={handleMenuKeyboard}
          >
            <MenuItem icon={<Search size={15} />} shortcut="⌘ K" onSelect={() => run(onOpenSpotlight)}>
              Abrir Spotlight
            </MenuItem>
            <div className="desktop-menu__separator" role="separator" />
            <MenuItem icon={<RotateCcw size={15} />} onSelect={() => run(onResetDesktop)}>
              Restablecer escritorio
            </MenuItem>
          </div>
        ) : null}
      </div>

      <div className="desktop-menu">
        <MenuTrigger
          id="window"
          label="Ventana"
          expanded={openMenu === 'window'}
          triggerRef={(node) => { buttonRefs.current.window = node; }}
          onToggle={() => setOpenMenu((current) => current === 'window' ? null : 'window')}
          onSwitch={() => { if (openMenu && openMenu !== 'window') setOpenMenu('window'); }}
          onOpenWithKeyboard={() => openAndFocusFirst('window')}
        />
        {openMenu === 'window' ? (
          <div
            className="desktop-menu__panel desktop-menu__panel--wide"
            role="menu"
            aria-label="Ventana"
            data-menu-panel="window"
            onKeyDown={handleMenuKeyboard}
          >
            <MenuItem icon={<Minimize2 size={15} />} disabled={!focusedWindow} onSelect={() => run(onMinimizeFocused)}>
              {`Minimizar ${focusedLabel}`}
            </MenuItem>
            <MenuItem icon={<Maximize2 size={15} />} disabled={!focusedWindow} onSelect={() => run(onToggleMaximizeFocused)}>
              {`${focusedWindow?.maximized ? 'Restaurar' : 'Maximizar'} ${focusedLabel}`}
            </MenuItem>
            <MenuItem icon={<X size={15} />} disabled={!focusedWindow} onSelect={() => run(onCloseFocused)}>
              {`Cerrar ${focusedLabel}`}
            </MenuItem>
            <div className="desktop-menu__separator" role="separator" />
            <MenuItem
              icon={<LayoutDashboard size={15} />}
              onSelect={() => run(() => {
                const trigger = buttonRefs.current.window;
                if (trigger) onOpenMissionControl(trigger);
              })}
            >
              Mostrar Mission Control
            </MenuItem>
          </div>
        ) : null}
      </div>

      <div className="desktop-menu">
        <MenuTrigger
          id="help"
          label="Ayuda"
          expanded={openMenu === 'help'}
          triggerRef={(node) => { buttonRefs.current.help = node; }}
          onToggle={() => setOpenMenu((current) => current === 'help' ? null : 'help')}
          onSwitch={() => { if (openMenu && openMenu !== 'help') setOpenMenu('help'); }}
          onOpenWithKeyboard={() => openAndFocusFirst('help')}
        />
        {openMenu === 'help' ? (
          <div
            className="desktop-menu__panel"
            role="menu"
            aria-label="Ayuda"
            data-menu-panel="help"
            onKeyDown={handleMenuKeyboard}
          >
            <MenuItem
              icon={<Compass size={15} />}
              onSelect={() => run(() => {
                const trigger = buttonRefs.current.help;
                if (trigger) onStartTour(trigger);
              })}
            >
              Iniciar visita guiada
            </MenuItem>
            <MenuItem icon={<Send size={15} />} onSelect={() => run(onOpenContact)}>
              Abrir Contacto
            </MenuItem>
          </div>
        ) : null}
      </div>
    </div>
  );
}
