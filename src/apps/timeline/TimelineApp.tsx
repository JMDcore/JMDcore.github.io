import {
  ArrowUpRight,
  BadgeCheck,
  Blocks,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { portfolioContent } from '../../content/portfolio';
import type { TimelineEntry } from '../../content/types';
import { navigateToRoute } from '../../routing/portfolio-route';
import { useWindowStore } from '../../window-manager/store';

const kindPresentation: Record<
  TimelineEntry['kind'],
  { label: string; icon: ComponentType<{ size?: number; 'aria-hidden'?: boolean }> }
> = {
  education: { label: 'Formación', icon: GraduationCap },
  project: { label: 'Proyecto', icon: Blocks },
  credential: { label: 'Credencial', icon: BadgeCheck },
};

function padded(value: number) {
  return value.toString().padStart(2, '0');
}

export function TimelineApp() {
  const dispatch = useWindowStore((state) => state.dispatch);
  const entries = [...portfolioContent.timeline].sort(
    (left, right) => right.sortOrder - left.sortOrder,
  );
  const projectCount = entries.filter(({ kind }) => kind === 'project').length;
  const credentialCount = entries.filter(({ kind }) => kind === 'credential').length;

  const openProject = (projectId: string) => {
    dispatch({ type: 'open', appId: 'projects' });
    navigateToRoute({ kind: 'project', projectId });
  };

  return (
    <article className="timeline-app">
      <header className="timeline-app__header" role="group">
        <p className="app-eyebrow">TRAYECTORIA VERIFICADA</p>
        <h1>Evolución con evidencia.</h1>
        <p>
          Formación, credenciales y proyectos conectados con una fuente pública o un resultado
          que puede revisarse.
        </p>
      </header>

      <section className="timeline-app__summary" role="region" aria-label="Resumen de trayectoria">
        <div><strong>{padded(entries.length)}</strong><span>Hitos verificados</span></div>
        <div><strong>{padded(projectCount)}</strong><span>Proyectos técnicos</span></div>
        <div><strong>{padded(credentialCount)}</strong><span>Credencial pública</span></div>
      </section>

      <section className="timeline-app__log" aria-labelledby="trajectory-log-title">
        <div className="timeline-app__log-heading">
          <span id="trajectory-log-title">Registro de actividad</span>
          <span><i aria-hidden="true" /> 2026 · activo</span>
        </div>

        <ol>
          {entries.map((entry, index) => {
            const presentation = kindPresentation[entry.kind];
            const Icon = presentation.icon;

            return (
              <li data-kind={entry.kind} key={entry.id}>
                <time>{entry.date}</time>
                <span className="timeline-app__marker" aria-hidden="true"><Icon size={17} /></span>
                <article className="timeline-app__entry">
                  <div className="timeline-app__entry-topline">
                    <span>{presentation.label}</span>
                    <small>{padded(index + 1)} / {padded(entries.length)}</small>
                  </div>
                  <h2>{entry.title}</h2>
                  <p>{entry.description}</p>
                  <div className="timeline-app__entry-footer">
                    <span className="timeline-app__evidence">
                      <ShieldCheck size={13} aria-hidden="true" /> {entry.evidence}
                    </span>
                    {entry.projectId && (
                      <button
                        type="button"
                        aria-label={`Explorar ${portfolioContent.projects.find(({ id }) => id === entry.projectId)?.name ?? entry.title}`}
                        onClick={() => openProject(entry.projectId!)}
                      >
                        Ver proyecto <ArrowUpRight size={13} aria-hidden="true" />
                      </button>
                    )}
                    {entry.verificationUrl && (
                      <a href={entry.verificationUrl} target="_blank" rel="noreferrer">
                        Verificar credencial <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                    {!entry.projectId && !entry.verificationUrl && (
                      <span className="timeline-app__current">En curso</span>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </section>
    </article>
  );
}
