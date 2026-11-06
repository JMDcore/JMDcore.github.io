import { getBrowserStorage } from '../../lib/storage';

export interface VisualPreferences {
  reducedMotion: boolean;
  reducedTransparency: boolean;
  highContrast: boolean;
}

export const VISUAL_PREFERENCES_STORAGE_KEY = 'jmdcore-os:visual-preferences';
export const defaultVisualPreferences: VisualPreferences = {
  reducedMotion: false,
  reducedTransparency: false,
  highContrast: false,
};

export function loadVisualPreferences(): VisualPreferences {
  try {
    const storage = getBrowserStorage();
    if (!storage) return defaultVisualPreferences;
    const value = JSON.parse(storage.getItem(VISUAL_PREFERENCES_STORAGE_KEY) ?? '{}') as Record<string, unknown>;
    return {
      reducedMotion: value.reducedMotion === true,
      reducedTransparency: value.reducedTransparency === true,
      highContrast: value.highContrast === true,
    };
  } catch {
    return defaultVisualPreferences;
  }
}

export function applyVisualPreferences(
  preferences: VisualPreferences,
  persist = true,
) {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.motion = preferences.reducedMotion ? 'reduced' : 'full';
    document.documentElement.dataset.transparency = preferences.reducedTransparency ? 'reduced' : 'full';
    document.documentElement.dataset.contrast = preferences.highContrast ? 'high' : 'standard';
  }
  if (!persist) return;
  try {
    getBrowserStorage()?.setItem(
      VISUAL_PREFERENCES_STORAGE_KEY,
      JSON.stringify(preferences),
    );
  } catch {
    // Preferences remain usable for the current session when storage is unavailable.
  }
}

export function initializeVisualPreferences() {
  const preferences = loadVisualPreferences();
  applyVisualPreferences(preferences, false);
  return preferences;
}
