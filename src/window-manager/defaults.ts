import { APP_REGISTRY, type AppId } from '../apps/registry';
import { clampGeometry } from './geometry';
import type { DesktopState, Viewport, WindowGeometry, WindowInstance } from './types';

const capturedViewport: Viewport = { width: 1920, height: 861 };

function scaleCapturedGeometry(
  viewport: Viewport,
  geometry: WindowGeometry,
): WindowGeometry {
  return {
    x: Math.round(geometry.x * viewport.width / capturedViewport.width),
    y: Math.round(geometry.y * viewport.height / capturedViewport.height),
    width: Math.round(geometry.width * viewport.width / capturedViewport.width),
    height: Math.round(geometry.height * viewport.height / capturedViewport.height),
  };
}

const initialApps: Array<{
  appId: AppId;
  zIndex: number;
  place(viewport: Viewport): WindowGeometry;
}> = [
  {
    appId: 'profile',
    zIndex: 3,
    place: (viewport) => scaleCapturedGeometry(viewport, {
      x: 42,
      y: 22,
      width: 981,
      height: 710,
    }),
  },
  {
    appId: 'projects',
    zIndex: 2,
    place: (viewport) => scaleCapturedGeometry(viewport, {
      x: 593,
      y: 152,
      width: 850,
      height: 648,
    }),
  },
  {
    appId: 'academy',
    zIndex: 1,
    place: (viewport) => scaleCapturedGeometry(viewport, {
      x: 764,
      y: 65,
      width: 1025,
      height: 547,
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
