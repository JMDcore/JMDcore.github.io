import { Check, Columns3, Diff, ExternalLink, Radar, ShieldCheck } from 'lucide-react';
import { portfolioContent } from '../../content/portfolio';
import { usePortfolioRoute } from '../../routing/PortfolioRouter';
import { navigateToRoute } from '../../routing/portfolio-route';
import { useWindowStore } from '../../window-manager/store';

export function ProjectsApp() {
  const route = usePortfolioRoute();
  const dispatch = useWindowStore((state) => state.dispatch);
  const selectedId = route.kind === 'project' ? route.projectId : portfolioContent.projects[0].id;
  const selected =
    portfolioContent.projects.find(({ id }) => id === selectedId) ??
    portfolioContent.projects[0];
  const selectedIndex = portfolioContent.projects.findIndex(({ id }) => id === selected.id);
  const projectPosition = (selectedIndex + 1).toString().padStart(2, '0');
  const projectCount = portfolioContent.projects.length.toString().padStart(2, '0');
  const ProjectIcon = {
    spoofscope: Radar,
    clientflow: Columns3,
    changelens: Diff,
    hookshield: ShieldCheck,
  }[selected.id] ?? Radar;

  return (
    <div className="os-app projects-app" data-project={selected.id}>
      <aside className="projects-app__sidebar" aria-label="Lista de proyectos">
        <p className="app-eyebrow">PROYECTOS / {projectCount}</p>
        <h2>Trabajo seleccionado.</h2>
        <div className="projects-app__list">
          {portfolioContent.projects.map((project, index) => (
            <button
              type="button"
              key={project.id}
              className={project.id === selected.id ? 'is-active' : ''}
              aria-pressed={project.id === selected.id}
              onMouseDown={(event) => event.stopPropagation()}
              onClick={() => {
                if (project.id === selected.id) {
                  dispatch({ type: 'focus', windowId: 'window-projects' });
                }
                navigateToRoute({ kind: 'project', projectId: project.id });
              }}
            >
              <span>{(index + 1).toString().padStart(2, '0')}</span>
              <span>
                <strong>{project.name}</strong>
                <small>{project.category}</small>
              </span>
            </button>
          ))}
        </div>
      </aside>
      <article className="projects-app__detail">
        <div className="projects-app__meta">
          <p>Proyecto {projectPosition} de {projectCount}</p>
          <div className="projects-app__status"><span />{selected.status}</div>
        </div>
        <div className="projects-app__heading">
          <div>
            <p className="app-eyebrow">{selected.category}</p>
            <h1>{selected.name}</h1>
          </div>
          <a
            className="projects-app__repository-link"
            href={selected.repositoryUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Abrir repositorio de ${selected.name}`}
          >
            Abrir repositorio <ExternalLink size={14} />
          </a>
        </div>
        <p className="projects-app__summary">{selected.summary}</p>

        <section
          className="projects-app__identity"
          aria-label={`Identidad de ${selected.name}`}
        >
          <div className="projects-app__identity-intro">
            <span className="projects-app__identity-icon" aria-hidden="true">
              <ProjectIcon size={22} strokeWidth={1.7} />
            </span>
            <div>
              <strong>{selected.identity.label}</strong>
              <p>{selected.identity.description}</p>
            </div>
          </div>
          <ul aria-label={`Señales de ${selected.name}`}>
            {selected.identity.signals.map((signal) => <li key={signal}>{signal}</li>)}
          </ul>
        </section>

        <figure className="projects-app__preview">
          <div className="projects-app__preview-bar" aria-hidden="true">
            <span /><span /><span />
            <small>{selected.identity.frameLabel}</small>
          </div>
          <img src={selected.image} alt={selected.imageAlt} />
          <figcaption>Interfaz real del proyecto · captura del repositorio</figcaption>
        </figure>

        <div className="projects-app__case-study">
          <section>
            <p className="projects-app__section-index">01</p>
            <h2>Problema</h2>
            <p>{selected.problem}</p>
          </section>
          <section>
            <p className="projects-app__section-index">02</p>
            <h2>Producto</h2>
            <p>{selected.solution}</p>
          </section>
          <section>
            <p className="projects-app__section-index">03</p>
            <h2>Ingeniería</h2>
            <p>{selected.engineering}</p>
          </section>
        </div>

        <section className="projects-app__evidence">
          <div>
            <p className="app-eyebrow">COMPROBABLE</p>
            <h2>Evidencia técnica</h2>
          </div>
          <ul>
            {selected.evidence.map((item) => (
              <li key={item}><Check size={15} aria-hidden="true" />{item}</li>
            ))}
          </ul>
        </section>

        <footer className="projects-app__footer" aria-labelledby="project-technology-heading">
          <div className="projects-app__technology-heading">
            <div>
              <p className="app-eyebrow">STACK VERIFICADO</p>
              <h2 id="project-technology-heading">Tecnologías utilizadas</h2>
            </div>
            <span>{selected.stack.length.toString().padStart(2, '0')} componentes</span>
          </div>
          <ul aria-label={`Tecnologías de ${selected.name}`}>
            {selected.stack.map((technology, index) => (
              <li key={technology}>
                <span>{(index + 1).toString().padStart(2, '0')}</span>
                <strong>{technology}</strong>
              </li>
            ))}
          </ul>
        </footer>
      </article>
    </div>
  );
}
