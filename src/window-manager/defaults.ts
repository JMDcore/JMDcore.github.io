import { APP_REGISTRY, type AppId } from '../apps/registry';
import { clampGeometry } from './geometry';
import type { DesktopState, Viewport, WindowGeometry, WindowInstance } from './types';

const initialApps: Array<{
  appId: AppId;
  zIndex: number;
  place(viewport: Viewport): WindowGeometry;
}> = [
  {
    appId: 'profile',
    zIndex: 3,
    place: (viewport) => ({
      x: Math.round(viewport.width * 0.035),
      y: Math.round(viewport.height * 0.045),
      width: Math.min(1040, Math.round(viewport.width * 0.7)),
      height: Math.min(730, Math.round(viewport.height * 0.8)),
    }),
  },
  {
    appId: 'monitor',
    zIndex: 1,
    place: (viewport) => ({
      x: viewport.width - 480,
      y: Math.round(viewport.height * 0.055),
      width: 430,
      height: 340,
    }),
  },
  {
    appId: 'projects',
    zIndex: 2,
    place: (viewport) => ({
      x: viewport.width - Math.min(980, Math.round(viewport.width * 0.68)) - 54,
      y: viewport.height - Math.min(690, Math.round(viewport.height * 0.74)) - 48,
      width: Math.min(980, Math.round(viewport.width * 0.68)),
      height: Math.min(690, Math.round(viewport.height * 0.74)),
    }),
  },
];

export function defaultGeometryForApp(appId: AppId, viewport: Viewport): WindowGeometry {
  const definition = APP_REGISTRY[appId];
  const offset = Object.keys(APP_REGISTRY).indexOf(appId) * 24;

  return clampGeometry(
    {
      x: 120 + offset,
      y: 78 + offset,
      ...definition.defaultSize,
    },
    viewport,
    definition.minSize,
  );
}

export function createInitialDesktopState(viewport: Viewport): DesktopState {
  const windows: WindowInstance[] = initialApps.map(({ appId, place, zIndex }) => ({
    id: `window-${appId}`,
    appId,
    geometry: clampGeometry(
      place(viewport),
      viewport,
      APP_REGISTRY[appId].minSize,
    ),
    minimized: false,
    maximized: false,
    zIndex,
  }));

  return {
    windows,
    focusedWindowId: 'window-profile',
    nextZIndex: 4,
  };
}
