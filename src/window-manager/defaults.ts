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
      x: Math.round(viewport.width * 0.04),
      y: Math.round(viewport.height * 0.048),
      width: Math.min(910, Math.round(viewport.width * 0.635)),
      height: Math.min(710, Math.round(viewport.height * 0.8)),
    }),
  },
  {
    appId: 'monitor',
    zIndex: 1,
    place: (viewport) => ({
      x: viewport.width - 398,
      y: Math.round(viewport.height * 0.047),
      width: 360,
      height: 280,
    }),
  },
  {
    appId: 'projects',
    zIndex: 2,
    place: (viewport) => ({
      x: viewport.width - Math.min(850, Math.round(viewport.width * 0.59)) - 36,
      y: Math.round(viewport.height * 0.2),
      width: Math.min(850, Math.round(viewport.width * 0.59)),
      height: Math.min(650, Math.round(viewport.height * 0.73)),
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
