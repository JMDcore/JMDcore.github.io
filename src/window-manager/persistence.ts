import { APP_REGISTRY, type AppId } from '../apps/registry';
import type { StorageLike } from '../lib/storage';
import { clampGeometry, isValidGeometry } from './geometry';
import type { Viewport, WindowGeometry, WindowInstance } from './types';

export const WINDOW_GEOMETRY_STORAGE_KEY = 'jmdcore-os:window-geometry';
const SCHEMA_VERSION = 2;

interface StoredGeometry {
  version: number;
  geometry: Partial<Record<AppId, WindowGeometry>>;
}

function readStoredGeometry(storage: StorageLike) {
  const raw = storage.getItem(WINDOW_GEOMETRY_STORAGE_KEY);
  if (!raw) return {};
  const parsed = JSON.parse(raw) as Partial<StoredGeometry>;
  if (parsed.version !== SCHEMA_VERSION || !parsed.geometry) return {};

  return Object.fromEntries(
    Object.entries(parsed.geometry).filter(
      ([appId, geometry]) =>
        Object.hasOwn(APP_REGISTRY, appId) && isValidGeometry(geometry),
    ),
  ) as Partial<Record<AppId, WindowGeometry>>;
}

export function savePersistedGeometry(
  storage: StorageLike,
  windows: WindowInstance[],
) {
  let previous: Partial<Record<AppId, WindowGeometry>> = {};
  try {
    previous = readStoredGeometry(storage);
  } catch {
    // Corrupt or obsolete data is replaced by the next valid snapshot.
  }

  try {
    const updates = Object.fromEntries(
      windows.map(({ appId, geometry, maximized, restoreGeometry }) => [
        appId,
        maximized && restoreGeometry ? restoreGeometry : geometry,
      ]),
    ) as Partial<Record<AppId, WindowGeometry>>;
    const payload: StoredGeometry = {
      version: SCHEMA_VERSION,
      geometry: { ...previous, ...updates },
    };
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
    const entries = Object.entries(readStoredGeometry(storage)).flatMap(([appId, geometry]) => {
      if (!Object.hasOwn(APP_REGISTRY, appId) || !isValidGeometry(geometry)) return [];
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
