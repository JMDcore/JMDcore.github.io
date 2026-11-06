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
    place: () => ({ x: 110, y: 72, width: 760, height: 570 }),
  },
  {
    appId: 'monitor',
    zIndex: 1,
    place: (viewport) => ({
      x: viewport.width - 480,
      y: 58,
      width: 420,
      height: 350,
    }),
  },
  {
    appId: 'projects',
    zIndex: 2,
    place: (viewport) => ({
      x: viewport.width - 850,
      y: viewport.height - 650,
      width: 780,
      height: 590,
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
