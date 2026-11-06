import { BriefcaseBusiness, Code2, ExternalLink, Mail } from 'lucide-react';
import { portfolioContent } from '../../content/portfolio';

export function ProfileApp() {
  const { profile, capabilities, contact } = portfolioContent;

  return (
    <article className="os-app profile-app">
      <header className="profile-app__hero" role="group">
        <div>
          <p className="app-eyebrow">PERFIL · JMDCORE</p>
          <h1>{profile.name}</h1>
          <p className="profile-app__headline">{profile.headline}</p>
          <p className="profile-app__summary">{profile.summary}</p>
          <div className="profile-preview__focus" aria-label="Áreas de interés">
            {profile.focus.map((item) => <span key={item}>{item}</span>)}
          </div>
          <div className="profile-app__evidence" aria-label="Evidencia del portfolio">
            <strong>{portfolioContent.projects.length} proyectos</strong>
            <strong>{capabilities.length} capacidades</strong>
            <strong>
              {portfolioContent.credentials.length}{' '}
              {portfolioContent.credentials.length === 1
                ? 'credencial verificada'
                : 'credenciales verificadas'}
            </strong>
          </div>
          <div className="profile-app__links" aria-label="Enlaces profesionales">
            <a href={contact.github} target="_blank" rel="noreferrer">
              <Code2 size={16} /> GitHub
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer">
              <BriefcaseBusiness size={16} /> LinkedIn
            </a>
            <a href={`mailto:${contact.email}`}>
              <Mail size={16} /> Contacto
            </a>
          </div>
        </div>
        <div className="profile-app__identity" aria-hidden="true">
          <span>JM</span>
          <small>JMDCore</small>
        </div>
      </header>

      <section className="profile-app__section" aria-labelledby="profile-focus">
        <div className="app-section-heading">
          <p className="app-eyebrow">CAPACIDADES</p>
          <h2 id="profile-focus">Ingeniería conectada a producto.</h2>
        </div>
        <div className="capability-grid">
          {capabilities.map((capability) => (
            <article key={capability.id}>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
              <div className="tag-list">
                {capability.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-app__section profile-app__education">
        <div>
          <p className="app-eyebrow">FORMACIÓN</p>
          <h2>Grado en Ingeniería Informática</h2>
          <p>{profile.university} · fase final de la carrera.</p>
        </div>
        <span className="status-pill">En curso</span>
      </section>

      <section className="profile-app__section profile-app__now">
        <div>
          <p className="app-eyebrow">AHORA</p>
          <h2>Abierto a construir lo siguiente.</h2>
          <p>{profile.currentStatus}</p>
        </div>
        <a href={`mailto:${contact.email}`}>
          Hablemos <ExternalLink size={15} />
        </a>
      </section>
    </article>
  );
}
