import { Code2, ExternalLink } from 'lucide-react';
import { portfolioContent } from '../../content/portfolio';
import { usePortfolioRoute } from '../../routing/PortfolioRouter';
import { navigateToRoute } from '../../routing/portfolio-route';

export function ProjectsApp() {
  const route = usePortfolioRoute();
  const selectedId = route.kind === 'project' ? route.projectId : portfolioContent.projects[0].id;
  const selected =
    portfolioContent.projects.find(({ id }) => id === selectedId) ??
    portfolioContent.projects[0];
  const selectedIndex = portfolioContent.projects.findIndex(({ id }) => id === selected.id);
  const projectPosition = (selectedIndex + 1).toString().padStart(2, '0');
  const projectCount = portfolioContent.projects.length.toString().padStart(2, '0');

  return (
    <div className="os-app projects-app">
      <aside className="projects-app__sidebar" aria-label="Lista de proyectos">
        <p className="app-eyebrow">PROYECTOS</p>
        <h2>Productos y experimentos.</h2>
        <div className="projects-app__list">
          {portfolioContent.projects.map((project, index) => (
            <button
              type="button"
              key={project.id}
              className={project.id === selected.id ? 'is-active' : ''}
              aria-pressed={project.id === selected.id}
              onClick={() =>
                navigateToRoute({ kind: 'project', projectId: project.id })
              }
            >
              <span>0{index + 1}</span>
              <span><strong>{project.name}</strong><small>{project.category}</small></span>
            </button>
          ))}
        </div>
      </aside>
      <article className="projects-app__detail">
        <div className="projects-app__meta">
          <p>Proyecto {projectPosition} de {projectCount}</p>
          <div className="projects-app__status"><span />{selected.status}</div>
        </div>
        <h1>{selected.name}</h1>
        <p className="projects-app__summary">{selected.summary}</p>
        <div className="projects-app__visual" data-project={selected.id} aria-hidden="true">
          <div className="projects-app__visual-window"><span /><span /><span /></div>
          <strong>{selected.name}</strong>
          <small>{selected.category}</small>
        </div>
        <dl className="projects-app__specs">
          <div><dt>Problema</dt><dd>{selected.problem}</dd></div>
          <div><dt>Solución</dt><dd>{selected.solution}</dd></div>
        </dl>
        <footer className="projects-app__footer">
          <div className="projects-app__architecture">
            <strong>Arquitectura</strong>
            <div className="tag-list">
              {selected.stack.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
          </div>
          {selected.repositoryUrl ? (
            <a href={selected.repositoryUrl} target="_blank" rel="noreferrer">
              <Code2 size={16} /> Repositorio <ExternalLink size={14} />
            </a>
          ) : <span className="projects-app__repository-status">Repositorio no publicado</span>}
        </footer>
      </article>
    </div>
  );
}
