import { RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { useWindowStore } from '../../window-manager/store';

interface VisualPreferences {
  reducedMotion: boolean;
  reducedTransparency: boolean;
  highContrast: boolean;
}

const STORAGE_KEY = 'jmdcore-os:visual-preferences';
const defaults: VisualPreferences = {
  reducedMotion: false,
  reducedTransparency: false,
  highContrast: false,
};

function loadPreferences(): VisualPreferences {
  try {
    return { ...defaults, ...JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}') };
  } catch {
    return defaults;
  }
}

function applyPreferences(preferences: VisualPreferences) {
  document.documentElement.dataset.motion = preferences.reducedMotion ? 'reduced' : 'full';
  document.documentElement.dataset.transparency = preferences.reducedTransparency ? 'reduced' : 'full';
  document.documentElement.dataset.contrast = preferences.highContrast ? 'high' : 'standard';
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
}

export function SettingsApp() {
  const resetDesktop = useWindowStore((state) => state.resetDesktop);
  const viewport = useWindowStore((state) => state.viewport);
  const [preferences, setPreferences] = useState(loadPreferences);

  function update(key: keyof VisualPreferences) {
    setPreferences((current) => {
      const next = { ...current, [key]: !current[key] };
      applyPreferences(next);
      return next;
    });
  }

  return (
    <article className="settings-app">
      <header role="group"><p className="app-eyebrow">AJUSTES</p><h1>Hazlo tuyo.</h1></header>
      <fieldset>
        <legend>Accesibilidad visual</legend>
        <label><span><strong>Reducir movimiento</strong><small>Elimina transiciones no esenciales.</small></span><input aria-label="Reducir movimiento" type="checkbox" checked={preferences.reducedMotion} onChange={() => update('reducedMotion')} /></label>
        <label><span><strong>Reducir transparencias</strong><small>Usa superficies más opacas y legibles.</small></span><input aria-label="Reducir transparencias" type="checkbox" checked={preferences.reducedTransparency} onChange={() => update('reducedTransparency')} /></label>
        <label><span><strong>Aumentar contraste</strong><small>Refuerza bordes, textos y controles.</small></span><input aria-label="Aumentar contraste" type="checkbox" checked={preferences.highContrast} onChange={() => update('highContrast')} /></label>
      </fieldset>
      <button className="settings-app__reset" type="button" onClick={() => resetDesktop(viewport)}>
        <RotateCcw size={17} aria-hidden="true" /> Restaurar escritorio
      </button>
    </article>
  );
}
