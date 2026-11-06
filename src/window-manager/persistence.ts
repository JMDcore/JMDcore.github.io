import { APP_REGISTRY, type AppId } from '../apps/registry';
import type { StorageLike } from '../lib/storage';
import { clampGeometry, isValidGeometry } from './geometry';
import type { Viewport, WindowGeometry, WindowInstance } from './types';

export const WINDOW_GEOMETRY_STORAGE_KEY = 'jmdcore-os:window-geometry';
const SCHEMA_VERSION = 1;

interface StoredGeometry {
  version: number;
  geometry: Partial<Record<AppId, WindowGeometry>>;
}

export function savePersistedGeometry(
  storage: StorageLike,
  windows: WindowInstance[],
) {
  const geometry = Object.fromEntries(
    windows.map(({ appId, geometry }) => [appId, geometry]),
  ) as Partial<Record<AppId, WindowGeometry>>;
  const payload: StoredGeometry = { version: SCHEMA_VERSION, geometry };

  try {
    storage.setItem(WINDOW_GEOMETRY_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // A private or full browser storage must not break the desktop.
  }
}

export function loadPersistedGeometry(
  storage: StorageLike,
  viewport: Viewport,
): Partial<Record<AppId, WindowGeometry>> {
  try {
    const raw = storage.getItem(WINDOW_GEOMETRY_STORAGE_KEY);
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw) as Partial<StoredGeometry>;
    if (parsed.version !== SCHEMA_VERSION || !parsed.geometry) {
      return {};
    }

    const entries = Object.entries(parsed.geometry).flatMap(([appId, geometry]) => {
      if (!(appId in APP_REGISTRY) || !isValidGeometry(geometry)) {
        return [];
      }
      const typedAppId = appId as AppId;
      return [
        [
          typedAppId,
          clampGeometry(geometry, viewport, APP_REGISTRY[typedAppId].minSize),
        ] as const,
      ];
    });
    return Object.fromEntries(entries) as Partial<Record<AppId, WindowGeometry>>;
  } catch {
    return {};
  }
}
