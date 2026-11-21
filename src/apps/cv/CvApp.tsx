import {
  BadgeCheck,
  BriefcaseBusiness,
  Code2,
  Cpu,
  GraduationCap,
  Mail,
  MapPin,
} from 'lucide-react';
import profilePhoto from '../../assets/jose-miguel-diaz-profile.png';
import { portfolioContent } from '../../content/portfolio';

export function CvApp() {
  const cv = portfolioContent.cv;

  return (
    <article className="cv-web" aria-label={`Perfil profesional de ${cv.name}`}>
      <header className="cv-web__topbar">
        <div className="cv-web__brand" aria-label="JMDCore">
          <span aria-hidden="true">JM</span>
          <div>
            <strong>JMDCORE</strong>
            <small>Perfil profesional</small>
          </div>
        </div>

        <nav className="cv-web__contact" aria-label="Contacto profesional">
          <a href={`mailto:${cv.contact.email}`}><Mail size={16} aria-hidden="true" /> Correo</a>
          <a href={cv.contact.github} target="_blank" rel="noreferrer"><Code2 size={16} aria-hidden="true" /> GitHub</a>
          <a href={cv.contact.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={16} aria-hidden="true" /> LinkedIn</a>
        </nav>
      </header>

      <section className="cv-web__hero" aria-labelledby="cv-web-name">
        <div className="cv-web__hero-copy">
          <p className="cv-web__eyebrow">SOFTWARE · IA APLICADA · AUTOMATIZACIÓN</p>
          <h1 id="cv-web-name">{cv.name}</h1>
          <h2>{cv.title}</h2>
          <p className="cv-web__summary">{cv.summary}</p>
          <div className="cv-web__signals" aria-label="Información principal">
            <span><MapPin size={15} aria-hidden="true" /> {cv.location}</span>
            <span><Cpu size={15} aria-hidden="true" /> Producto y sistemas útiles</span>
          </div>
        </div>

        <aside className="cv-web__portrait" aria-label="Identidad profesional">
          <div className="cv-web__portrait-frame">
            <img src={profilePhoto} alt={`Fotografía de ${cv.name}`} />
            <span aria-hidden="true">JMD</span>
          </div>
          <div className="cv-web__portrait-caption">
            <span>Enfoque actual</span>
            <strong>IA aplicada y automatización</strong>
            <small>Construcción de producto · Tenerife</small>
          </div>
        </aside>
      </section>

      <div className="cv-web__content">
        <section className="cv-web__projects" aria-labelledby="cv-web-projects-title">
          <header className="cv-web__section-heading">
            <div>
              <p>TRABAJO SELECCIONADO</p>
              <h2 id="cv-web-projects-title">Proyectos destacados</h2>
            </div>
            <span>Repositorios públicos y verificables</span>
          </header>

          <div className="cv-web__project-list">
            {cv.projects.map((project, index) => (
              <article
                className="cv-web__project"
                data-featured={project.featured}
                data-project={project.id}
                key={project.id}
              >
                <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Abrir repositorio de ${project.name}`}>
                  <header>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <p>{project.label}</p>
                  </header>
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <footer>
                    <ul aria-label={`Tecnologías de ${project.name}`}>
                      {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                    <strong>Abrir repositorio</strong>
                  </footer>
                </a>
              </article>
            ))}
          </div>
        </section>

        <aside className="cv-web__context" aria-label="Contexto profesional">
          <section className="cv-web__expertise" aria-labelledby="cv-web-expertise-title">
            <header>
              <p>ÁREAS DE TRABAJO</p>
              <h2 id="cv-web-expertise-title">Especialización</h2>
            </header>
            <div>
              {cv.skillGroups.map((group) => (
                <article key={group.title}>
                  <span aria-hidden="true" />
                  <h3>{group.title}</h3>
                  <p>{group.items.join(' · ')}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="cv-web__record" aria-labelledby="cv-web-education-title">
            <div className="cv-web__record-icon"><GraduationCap size={21} aria-hidden="true" /></div>
            <div>
              <p>PERFIL ACTUAL</p>
              <h2 id="cv-web-education-title">Formación actual</h2>
              <strong>{cv.education.title}</strong>
              <span>{cv.education.institution}</span>
              <small>{cv.education.status}</small>
            </div>
          </section>

          <section className="cv-web__record cv-web__record--credential" aria-labelledby="cv-web-credential-title">
            <div className="cv-web__record-icon"><BadgeCheck size={21} aria-hidden="true" /></div>
            <div>
              <p>CREDENCIAL VERIFICADA</p>
              <h2 id="cv-web-credential-title">Aprendizaje continuo</h2>
              <strong>{cv.credential.title}</strong>
              <a href={cv.credential.url} target="_blank" rel="noreferrer">{cv.credential.issuer}</a>
            </div>
          </section>
        </aside>
      </div>

      <footer className="cv-web__footer">
        <span>jmdcore.com</span>
        <p>Software pensado para resolver problemas reales, reducir trabajo manual y conectar sistemas.</p>
      </footer>
    </article>
  );
}
