import type { PropsWithChildren } from 'react';
import { Rnd } from 'react-rnd';
import { APP_REGISTRY } from '../../apps/registry';
import type { Viewport, WindowGeometry, WindowInstance } from '../../window-manager/types';

interface WindowFrameProps extends PropsWithChildren {
  window: WindowInstance;
  viewport: Viewport;
  active: boolean;
  opaque: boolean;
  hidden?: boolean;
  onFocus(): void;
  onMinimize(): void;
  onMaximize(): void;
  onClose(): void;
  onGeometryChange(geometry: WindowGeometry): void;
}

export function WindowFrame({
  window,
  viewport,
  active,
  opaque,
  hidden,
  onFocus,
  onMinimize,
  onMaximize,
  onClose,
  onGeometryChange,
  children,
}: WindowFrameProps) {
  const app = APP_REGISTRY[window.appId];

  return (
    <Rnd
      bounds=".desktop-workspace"
      dragHandleClassName="window-frame__titlebar"
      cancel=".window-frame__controls,button,a,input,textarea,select"
      position={{ x: window.geometry.x, y: window.geometry.y }}
      size={{ width: window.geometry.width, height: window.geometry.height }}
      minWidth={Math.min(app.minSize.width, Math.max(1, viewport.width - 24))}
      minHeight={Math.min(app.minSize.height, Math.max(1, viewport.height - 24))}
      disableDragging={window.maximized}
      enableResizing={!window.maximized}
      style={{ zIndex: window.zIndex, display: hidden ? 'none' : undefined }}
      onDragStart={onFocus}
      onDragStop={(_event, data) =>
        onGeometryChange({ ...window.geometry, x: data.x, y: data.y })
      }
      onResizeStart={onFocus}
      onResizeStop={(_event, _direction, element, _delta, position) =>
        onGeometryChange({
          x: position.x,
          y: position.y,
          width: element.offsetWidth,
          height: element.offsetHeight,
        })
      }
    >
      <section
        className={`window-frame glass-surface ${active ? 'window-frame--active' : ''} ${window.maximized ? 'window-frame--maximized' : ''} ${opaque ? 'glass-surface--opaque' : ''}`}
        role="dialog"
        tabIndex={-1}
        aria-label={app.label}
        data-window-id={window.id}
        data-app={window.appId}
        onMouseDown={onFocus}
      >
        <div className="window-frame__titlebar" onDoubleClick={onMaximize}>
          <div className="window-frame__controls">
            <button
              className="window-control window-control--close"
              type="button"
              aria-label={`Cerrar ${app.label}`}
              onClick={onClose}
            />
            <button
              className="window-control window-control--minimize"
              type="button"
              aria-label={`Minimizar ${app.label}`}
              onClick={onMinimize}
            />
            <button
              className="window-control window-control--maximize"
              type="button"
              aria-label={`${window.maximized ? 'Restaurar' : 'Maximizar'} ${app.label}`}
              onClick={onMaximize}
            />
          </div>
          <strong>{app.label}</strong>
          <span className="window-frame__spacer" aria-hidden="true" />
        </div>
        <div className="window-frame__content" tabIndex={0}>{children}</div>
      </section>
    </Rnd>
  );
}
