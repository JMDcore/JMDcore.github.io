import { useEffect, useRef, useState } from 'react';
import { useWindowStore } from '../../window-manager/store';

export function SystemMonitorApp() {
  const windows = useWindowStore((state) => state.windows);
  const startedAt = useRef(Date.now());
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const update = () => setElapsed(Math.floor((Date.now() - startedAt.current) / 1000));
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const active = windows.filter(({ minimized }) => !minimized).length;

  return (
    <article className="system-monitor-app">
      <div className="app-eyebrow">ESTADO DEL PORTFOLIO</div>
      <div className="monitor-preview__score">100<span>%</span></div>
      <h1>Operativo</h1>
      <dl>
        <div><dt>Sesión local</dt><dd>{elapsed} s</dd></div>
        <div><dt>Ventanas visibles</dt><dd>{active}</dd></div>
        <div><dt>Datos externos</dt><dd>0</dd></div>
      </dl>
      <div className="monitor-preview__bars" aria-hidden="true">
        {[36, 58, 44, 72, 61, 88, 69, 94].map((height, index) => (
          <i key={index} style={{ height: `${height}%` }} />
        ))}
      </div>
      <p className="system-monitor-app__notice">No representa telemetría del servidor: son datos de esta sesión local.</p>
    </article>
  );
}
