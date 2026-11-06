import { APP_REGISTRY } from '../apps/registry';
import { defaultGeometryForApp } from './defaults';
import { clampGeometry, DESKTOP_MARGIN } from './geometry';
import type { DesktopState, WindowAction, WindowInstance } from './types';

function highestVisibleWindow(windows: WindowInstance[]) {
  return windows
    .filter(({ minimized }) => !minimized)
    .reduce<WindowInstance | null>(
      (highest, window) => (!highest || window.zIndex > highest.zIndex ? window : highest),
      null,
    );
}

function focusWindow(state: DesktopState, windowId: string): DesktopState {
  if (!state.windows.some(({ id }) => id === windowId)) {
    return state;
  }

  return {
    windows: state.windows.map((window) =>
      window.id === windowId
        ? { ...window, minimized: false, zIndex: state.nextZIndex }
        : window,
    ),
    focusedWindowId: windowId,
    nextZIndex: state.nextZIndex + 1,
  };
}

export function reduceWindowState(
  state: DesktopState,
  action: WindowAction,
): DesktopState {
  switch (action.type) {
    case 'open': {
      const existing = state.windows.find(({ appId }) => appId === action.appId);
      if (existing) {
        return focusWindow(state, existing.id);
      }

      const viewport = action.viewport ?? { width: 1440, height: 900 };
      const next: WindowInstance = {
        id: `window-${action.appId}`,
        appId: action.appId,
        geometry: defaultGeometryForApp(action.appId, viewport),
        minimized: false,
        maximized: false,
        zIndex: state.nextZIndex,
      };
      return {
        windows: [...state.windows, next],
        focusedWindowId: next.id,
        nextZIndex: state.nextZIndex + 1,
      };
    }
    case 'focus':
      return focusWindow(state, action.windowId);
    case 'minimize': {
      const windows = state.windows.map((window) =>
        window.id === action.windowId ? { ...window, minimized: true } : window,
      );
      const focusedWindowId =
        state.focusedWindowId === action.windowId
          ? highestVisibleWindow(windows)?.id ?? null
          : state.focusedWindowId;
      return { ...state, windows, focusedWindowId };
    }
    case 'restore':
      return focusWindow(state, action.windowId);
    case 'toggleMaximize': {
      const current = state.windows.find(({ id }) => id === action.windowId);
      if (!current) {
        return state;
      }
      const definition = APP_REGISTRY[current.appId];
      const geometry = current.maximized
        ? clampGeometry(
            current.restoreGeometry ?? defaultGeometryForApp(current.appId, action.viewport),
            action.viewport,
            definition.minSize,
          )
        : {
            x: DESKTOP_MARGIN,
            y: DESKTOP_MARGIN,
            width: Math.max(1, action.viewport.width - DESKTOP_MARGIN * 2),
            height: Math.max(1, action.viewport.height - DESKTOP_MARGIN * 2),
          };
      return {
        windows: state.windows.map((window) =>
          window.id === action.windowId
            ? {
                ...window,
                geometry,
                restoreGeometry: current.maximized ? undefined : current.geometry,
                maximized: !current.maximized,
                minimized: false,
                zIndex: state.nextZIndex,
              }
            : window,
        ),
        focusedWindowId: action.windowId,
        nextZIndex: state.nextZIndex + 1,
      };
    }
    case 'close': {
      const windows = state.windows.filter(({ id }) => id !== action.windowId);
      const focusedWindowId =
        state.focusedWindowId === action.windowId
          ? highestVisibleWindow(windows)?.id ?? null
          : state.focusedWindowId;
      return { ...state, windows, focusedWindowId };
    }
    case 'setGeometry': {
      return {
        ...state,
        windows: state.windows.map((window) =>
          window.id === action.windowId && !window.maximized
            ? {
                ...window,
                geometry: clampGeometry(
                  action.geometry,
                  action.viewport,
                  APP_REGISTRY[window.appId].minSize,
                ),
              }
            : window,
        ),
      };
    }
  }
}
