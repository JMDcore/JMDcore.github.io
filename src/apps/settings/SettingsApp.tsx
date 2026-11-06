import { RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useWindowStore } from '../../window-manager/store';
import {
  applyVisualPreferences,
  loadVisualPreferences,
  type VisualPreferences,
} from './preferences';

export function SettingsApp() {
  const resetDesktop = useWindowStore((state) => state.resetDesktop);
  const viewport = useWindowStore((state) => state.viewport);
  const [preferences, setPreferences] = useState(loadVisualPreferences);

  useEffect(() => applyVisualPreferences(preferences, false), [preferences]);

  function update(key: keyof VisualPreferences) {
    setPreferences((current) => {
      const next = { ...current, [key]: !current[key] };
      applyVisualPreferences(next);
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
