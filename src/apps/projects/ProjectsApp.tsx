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
  const isPrincipalProject = selected.id === 'spoofscope';
  const isClientFlowProject = selected.id === 'clientflow';
  const isHookShieldProject = selected.id === 'hookshield';
  const isChangeLensProject = selected.id === 'changelens';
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
              onClick={(event) => {
                event.stopPropagation();
                dispatch({ type: 'focus', windowId: 'window-projects' });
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
          {isPrincipalProject ? (
            <span className="projects-app__identity-mark">PROYECTO PRINCIPAL · 01</span>
          ) : isClientFlowProject ? (
            <span className="projects-app__identity-mark projects-app__identity-mark--clientflow">
              PRODUCTO OPERATIVO · 03
            </span>
          ) : isHookShieldProject ? (
            <span className="projects-app__identity-mark projects-app__identity-mark--hookshield">
              SEGURIDAD DE ENTREGA · 02
            </span>
          ) : isChangeLensProject ? (
            <span className="projects-app__identity-mark projects-app__identity-mark--changelens">
              OBSERVABILIDAD WEB · 04
            </span>
          ) : (
            <ul aria-label={`Señales de ${selected.name}`}>
              {selected.identity.signals.map((signal) => <li key={signal}>{signal}</li>)}
            </ul>
          )}
        </section>

        {isPrincipalProject ? (
          <section
            className="projects-app__showcase"
            aria-label="Presentación destacada de SpoofScope"
          >
            <header className="projects-app__showcase-header">
              <div>
                <span>PROYECTO PRINCIPAL</span>
                <strong>Operaciones de inteligencia de dominio</strong>
              </div>
              <span className="projects-app__showcase-verification">
                <i aria-hidden="true" /> Evidencia verificable
              </span>
            </header>

            <div className="projects-app__showcase-stage">
              <figure className="projects-app__preview projects-app__preview--featured">
                <div className="projects-app__preview-bar" aria-hidden="true">
                  <span /><span /><span />
                  <small>{selected.identity.frameLabel}</small>
                </div>
                <img src={selected.image} alt={selected.imageAlt} />
                <figcaption>
                  <span>Interfaz real del proyecto</span>
                  <small>Captura del repositorio</small>
                </figcaption>
              </figure>

              <aside className="projects-app__showcase-rail" aria-label="Perfil defensivo">
                <div className="projects-app__showcase-radar" aria-hidden="true">
                  <Radar size={24} strokeWidth={1.5} />
                </div>
                <p>SUPERFICIE OBSERVADA</p>
                <strong>Dominio, DNS y TLS</strong>
                <ol aria-label="Capacidades destacadas de SpoofScope">
                  {selected.identity.signals.map((signal, index) => (
                    <li key={signal}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      {signal}
                    </li>
                  ))}
                </ol>
                <div className="projects-app__showcase-assurance">
                  <ShieldCheck size={16} aria-hidden="true" />
                  <span>{selected.evidence[0]}</span>
                </div>
              </aside>
            </div>
          </section>
        ) : isClientFlowProject ? (
          <section
            className="projects-app__clientflow-showcase"
            aria-label="Presentación destacada de ClientFlow"
          >
            <header className="projects-app__clientflow-header">
              <div className="projects-app__clientflow-title">
                <span aria-hidden="true"><Columns3 size={18} strokeWidth={1.6} /></span>
                <div>
                  <small>PRODUCTO WEB</small>
                  <strong>Pipeline comercial operativo</strong>
                </div>
              </div>
              <span className="projects-app__clientflow-status">
                <i aria-hidden="true" /> Demo local
              </span>
            </header>

            <figure className="projects-app__preview projects-app__preview--clientflow">
              <div className="projects-app__preview-bar" aria-hidden="true">
                <span /><span /><span />
                <small>{selected.identity.frameLabel}</small>
              </div>
              <img src={selected.image} alt={selected.imageAlt} />
              <figcaption>
                <span>Interfaz real del producto</span>
                <small>Demo local restaurable</small>
              </figcaption>
            </figure>

            <ol
              className="projects-app__clientflow-flow"
              aria-label="Capacidades destacadas de ClientFlow"
            >
              {selected.identity.signals.map((signal, index) => (
                <li key={signal}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{signal}</strong>
                  <small>{selected.evidence[index]}</small>
                </li>
              ))}
            </ol>
          </section>
        ) : isHookShieldProject ? (
          <section
            className="projects-app__hookshield-showcase"
            aria-label="Presentación destacada de HookShield"
          >
            <header className="projects-app__hookshield-header">
              <div>
                <span aria-hidden="true"><ShieldCheck size={19} strokeWidth={1.7} /></span>
                <div>
                  <small>TRUST BOUNDARY / WEBHOOK DELIVERY</small>
                  <strong>Entrega inspeccionada antes de ejecutar</strong>
                </div>
              </div>
              <span className="projects-app__hookshield-verdict">
                <i aria-hidden="true" /> Firma verificada
              </span>
            </header>

            <div className="projects-app__hookshield-stage">
              <figure className="projects-app__preview projects-app__preview--hookshield">
                <div className="projects-app__preview-bar" aria-hidden="true">
                  <span /><span /><span />
                  <small>{selected.identity.frameLabel}</small>
                </div>
                <img src={selected.image} alt={selected.imageAlt} />
                <figcaption>
                  <span>Inspector real de entregas</span>
                  <small>Decisión trazable</small>
                </figcaption>
              </figure>

              <aside className="projects-app__hookshield-rail">
                <p>RUTA DE CONFIANZA</p>
                <ol aria-label="Capacidades destacadas de HookShield">
                  {selected.identity.signals.map((signal, index) => (
                    <li key={signal}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <div>
                        <strong>{signal}</strong>
                        <small>{selected.evidence[index]}</small>
                      </div>
                    </li>
                  ))}
                </ol>
              </aside>
            </div>
          </section>
        ) : isChangeLensProject ? (
          <section
            className="projects-app__changelens-showcase"
            aria-label="Presentación destacada de ChangeLens"
          >
            <header className="projects-app__changelens-header">
              <div>
                <span aria-hidden="true"><Diff size={18} strokeWidth={1.7} /></span>
                <div>
                  <small>MONITOR / CAMBIO DETECTADO</small>
                  <strong>Una lectura visual de lo que cambió</strong>
                </div>
              </div>
              <span>CAPTURA · COMPARACIÓN · EVIDENCIA</span>
            </header>

            <figure className="projects-app__preview projects-app__preview--changelens">
              <div className="projects-app__preview-bar" aria-hidden="true">
                <span /><span /><span />
                <small>{selected.identity.frameLabel}</small>
              </div>
              <img src={selected.image} alt={selected.imageAlt} />
              <figcaption>
                <span>Comparación real de una fuente monitorizada</span>
                <small>Historial preservado</small>
              </figcaption>
            </figure>

            <ol
              className="projects-app__changelens-ledger"
              aria-label="Capacidades destacadas de ChangeLens"
            >
              {selected.identity.signals.map((signal, index) => (
                <li key={signal}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <strong>{signal}</strong>
                    <small>{selected.evidence[index]}</small>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ) : (
          <figure className="projects-app__preview">
            <div className="projects-app__preview-bar" aria-hidden="true">
              <span /><span /><span />
              <small>{selected.identity.frameLabel}</small>
            </div>
            <img src={selected.image} alt={selected.imageAlt} />
            <figcaption>Interfaz real del proyecto · captura del repositorio</figcaption>
          </figure>
        )}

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

        <section className="projects-app__footer" aria-labelledby="project-technology-heading">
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
        </section>

        <section className="projects-app__evidence" aria-labelledby="project-implementation-heading">
          <div>
            <p className="app-eyebrow">IMPLEMENTACIÓN</p>
            <h2 id="project-implementation-heading">Características comprobadas</h2>
          </div>
          <ul>
            {selected.evidence.map((item) => (
              <li key={item}><Check size={15} aria-hidden="true" />{item}</li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
