import { create } from 'zustand';
import { getBrowserStorage } from '../lib/storage';
import { createInitialDesktopState } from './defaults';
import { clampGeometry } from './geometry';
import { DESKTOP_MARGIN } from './geometry';
import { loadPersistedGeometry, savePersistedGeometry } from './persistence';
import { reduceWindowState } from './reducer';
import type { DesktopState, Viewport, WindowAction } from './types';
import { APP_REGISTRY } from '../apps/registry';

interface WindowStore extends DesktopState {
  viewport: Viewport;
  dispatch(action: WindowAction): void;
  resetDesktop(viewport: Viewport): void;
  setViewport(viewport: Viewport): void;
}

function currentViewport(): Viewport {
  if (typeof window === 'undefined') {
    return { width: 1440, height: 900 };
  }
  return { width: window.innerWidth, height: window.innerHeight };
}

function initialState(viewport: Viewport): DesktopState {
  const state = createInitialDesktopState(viewport);
  const storage = getBrowserStorage();
  const persisted = storage ? loadPersistedGeometry(storage, viewport) : {};

  return {
    ...state,
    windows: state.windows.map((window) => ({
      ...window,
      geometry: persisted[window.appId] ?? window.geometry,
    })),
  };
}

const firstViewport = currentViewport();

export const useWindowStore = create<WindowStore>((set, get) => ({
  ...initialState(firstViewport),
  viewport: firstViewport,
  dispatch(action) {
    set((state) => {
      const effectiveAction =
        action.type === 'open' && !action.viewport
          ? { ...action, viewport: state.viewport }
          : action;
      const wasOpen =
        action.type === 'open' && state.windows.some(({ appId }) => appId === action.appId);
      let next = reduceWindowState(state, effectiveAction);
      const storage = getBrowserStorage();
      if (action.type === 'open' && !wasOpen && storage) {
        const persisted = loadPersistedGeometry(storage, state.viewport)[action.appId];
        if (persisted) {
          next = {
            ...next,
            windows: next.windows.map((window) =>
              window.appId === action.appId ? { ...window, geometry: persisted } : window,
            ),
          };
        }
      }
      if (storage) {
        savePersistedGeometry(storage, next.windows);
      }
      return next;
    });
  },
  resetDesktop(viewport) {
    const next = createInitialDesktopState(viewport);
    const storage = getBrowserStorage();
    storage?.removeItem('jmdcore-os:window-geometry');
    set({ ...next, viewport });
  },
  setViewport(viewport) {
    set((state) => ({
      viewport,
      windows: state.windows.map((window) => ({
        ...window,
        geometry: window.maximized
          ? {
              x: DESKTOP_MARGIN,
              y: DESKTOP_MARGIN,
              width: Math.max(1, viewport.width - DESKTOP_MARGIN * 2),
              height: Math.max(1, viewport.height - DESKTOP_MARGIN * 2),
            }
          : clampGeometry(
              window.geometry,
              viewport,
              APP_REGISTRY[window.appId].minSize,
            ),
        restoreGeometry: window.restoreGeometry
          ? clampGeometry(
              window.restoreGeometry,
              viewport,
              APP_REGISTRY[window.appId].minSize,
            )
          : undefined,
      })),
    }));
    const storage = getBrowserStorage();
    if (storage) {
      savePersistedGeometry(storage, get().windows);
    }
  },
}));
